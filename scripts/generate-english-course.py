#!/usr/bin/env python3
"""One-time FR→EN canonical course generator.

Normal build/test/serve never calls the network. This tool translates checked-in French
artifacts through Google's unauthenticated endpoint with a persistent cache, retries,
and throttling. HTML tags, scripts, styles, code, URLs, Markdown code, formulas, and
identifier-like model names are kept out of translation payloads.
"""
from __future__ import annotations

import hashlib
import html
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import random
import re
import shutil
import subprocess
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "canonical" / "en"
CACHE_ROOT = ROOT / ".translation-cache"
LEVELS = ("beginner", "intermediate", "advanced")
HTML_SUPPORTS = (
    "webpage/index.html", "doc-prof/guide.html", "exercises/exercises.html",
    "quiz/quiz.html", "slides/slides.html",
)
MD_SOURCES = (
    "doc-prof/guide.md", "exercises/exercises.md", "quiz/quiz.md",
    "slides/slides.md", "slides/.slides.marp.md",
)
ENDPOINT = "https://translate.googleapis.com/translate_a/single"
PROTECTED = re.compile(
    r"(```[\s\S]*?```|`[^`\n]+`|https?://[^\s)>]+|<[^>]+>|\$\{[^{}]*\}|"
    r"\b(?:GPT|Claude|Gemini|Llama|Mistral|Qwen|FP|BF|INT|GGUF|AWQ|QLoRA)[-\w.]*\b|"
    r"\$[^\n$]+\$|\\\([^\n]+\\\)|\\\[[\s\S]*?\\\])"
)
FRENCH_MARKERS = re.compile(
    r"\b(?:le|la|les|des|du|une|avec|pour|dans|sur|vous|votre|être|cette|ces|qui|que|"
    r"retour|exercice|guide|professeur|vérification|débutant|intermédiaire|avancé|"
    r"reprendre|rejouer|suivant|terminé|bravo|indice|vrai|faux|attente|entraînement|"
    r"poids|sortie|exemples?|véhicules?|modèles?|données|jamais|raté|chat|chien|pas|"
    r"elle|son|sa|ton|ta|tes|notre|leur|aux|aujourd'hui|bonjour|salut|merci|proche|"
    r"choisi|choisie|scientifiques?|chercheurs?|atomes?|petits?|idée|nom|simple|efficace|"
    r"facile|retenir|intrigue|tout|monde|totalement|inexplicable|parfait|club|recruter|"
    r"curieux|conquérir|galaxie|oups|fonctionne|encore|problème|méthode|adaptée|ici|"
    r"bonne|approche|n'est|l'indice|question|réponse|sans|mauvais|contenu|existe|de|il|"
    r"mais|un|chaque|jour|aidait|soir|orage|devint|quantiques?|espace|pris|tranquillement|"
    r"servi|par|pingouin|majordome|pendant|concert|assez|loin|chiens)\b",
    re.I,
)
OBVIOUS_FRENCH = re.compile(
    r"\b(?:aux étapes|pour l['’]instructeur|version sans écran|version avec écrans|l['’]idée|"
    r"déroulé|un mini-procès|un workflow|vous|votre|cette|avec|dans|sans|réponse|données|"
    r"modèles?|bonne nouvelle|n['’]existe pas|toujours répondre|champ obligatoire|"
    r"certains champs sont|outil, ressource et prompt sont)\b",
    re.I,
)
GLOSSARY = {
    "Retour au programme": "Back to course",
    "Guide du professeur": "Instructor guide",
    "Vérification rapide": "Quick check",
    "Exercices corrigés": "Answered exercises",
    "DÉBUTANT": "BEGINNER", "Débutant": "Beginner", "débutant": "beginner",
    "INTERMÉDIAIRE": "INTERMEDIATE", "Intermédiaire": "Intermediate", "intermédiaire": "intermediate",
    "AVANCÉ": "ADVANCED", "Avancé": "Advanced", "avancé": "advanced",
    "certains champs sont optionnels": "some fields are optional",
    "Outil, ressource et prompt sont interchangeables — choix purement stylistique":
        "Tool, resource, and prompt are interchangeable — a purely stylistic choice",
    "manquant ou vide — champ obligatoire": "missing or empty — required field",
    "manquant — champ obligatoire": "missing — required field",
    "Description substantielle": "Substantive description",
    "Description trop courte": "Description too short",
    "Nommage": "Naming",
}

# Exact learner-visible vocabulary used by the tokenizer exercise. Translating these
# one word at a time through a provider is ambiguous (for example, "est" can become
# "east"), while suffix fragments such as "-ique" are technical tokens and stay put.
JS_LITERAL_GLOSSARY = {
    "aujourd": "to", "hui": "day", "chats": "cats", "et": "and", "est": "is",
    "sont": "are", "je": "I", "tu": "you", "il": "he", "elle": "she", "nous": "we",
    "vous": "you", "mon": "my", "ma": "my", "mes": "my", "ton": "your", "ta": "your",
    "tes": "your", "son": "their", "sa": "their", "ce": "this", "quoi": "what",
    "adore": "love", "aime": "likes", "mange": "eats", "joue": "plays", "être": "be",
    "avoir": "have", "faire": "do", "dire": "say", "voir": "see", "bien": "well",
    "plus": "more", "artificielle": "artificial", "artificiel": "artificial",
    "ordinateur": "computer", "langage": "language", "texte": "text", "mot": "word",
    "mots": "words", "fois": "times", "chocolat": "chocolate", "fromage": "cheese",
    "maison": "house", "monde": "world", "temps": "time", "chose": "thing",
    "histoire": "story", "phrase": "sentence",
    "🖼 Image + 📝 Texte": "🖼 Image + 📝 Text",
    "« Dans l’historique, Ronds et Étoiles réussissent pareil. Conclusion : seule la compétence compte. »":
        "“Historically, Circles and Stars perform equally well. Conclusion: only skill matters.”",
    "📱 Vos applis": "📱 Your apps", "🌐 Vos traces en ligne": "🌐 Your online traces",
    "en permanence": "at all times", "n’utilise plus": "no longer used",
    "L’ami virtuel": "The virtual friend", "🤔 Sous conditions": "🤔 Under conditions",
    "❌ Contre": "❌ Against", "Sous-titres automatiques": "Automatic captions",
    "C'est quoi l'IA ?": "What is AI?",
    "recommander et personnaliser 🎯": "recommend and personalize 🎯",
    "⏰ C'est fini — applaudissements ! 👏": "⏰ Time is up — applause! 👏",
    "« L'IA propose, je choisis, je modifie, j'apporte ma touche »":
        "“AI proposes; I choose, edit, and add my own touch.”",
    "Ne rien inventer → tous champs null, fiable=false":
        "Invent nothing → all fields null, reliable=false",
    " » et « ": " » and « ", "aucun outil": "no tool", "compare et tranche": "compare and decide",
    ") est amorti en ": ") pays for itself in ",
    "Sous-agent A1 (prof. 2)": "Sub-agent A1 (depth 2)",
    "Sous-agent A2 (prof. 2)": "Sub-agent A2 (depth 2)",
    "Sous-agent B1 (prof. 2)": "Sub-agent B1 (depth 2)",
    "L'investigation exige 150 tours ; l'agent est mort au tour ":
        "The investigation requires 150 turns; the agent stopped at turn ",
    "Quelle refonte est correcte ?": "Which redesign is correct?",
    "Quelle configuration ?": "Which configuration?",
    "Quelle analyse est correcte ?": "Which analysis is correct?",
    "Quelle correction architecturale ?": "Which architectural fix?",
    "✔ Je sais faire": "✔ I can do this", "Tous": "All",
    "Bouchons en ville": "City traffic jams", "Fraude bancaire": "Bank fraud",
    "Comment l'IA apprend": "How AI learns",
    "Champs douteux → null + fiable=false": "Uncertain fields → null + reliable=false",
    "Chercheur": "Researcher", "recherche web, lecture": "web research, reading",
    "Rédacteur A": "Writer A", "Rédacteur B": "Writer B",
    "Vérificateur": "Verifier", "Publieur": "Publisher",
    "Orchestrateur": "Orchestrator", "Orchestrateur-routeur": "Orchestrator-router", "Juge": "Judge",
    "Juge — tranche": "Judge — decides",
    "Format d'examen ⚠": "Exam format ⚠", "Soutenance /100": "Defense /100",
    "🎛 Orchestrateur": "🎛 Orchestrator",
    "🎛 Orchestrateur racine (profondeur 0)": "🎛 Root orchestrator (depth 0)",
    "Orchestrateur en pause": "Orchestrator paused",
    "Juridique": "Legal", "Financier": "Financial",
    "Inventorier l'arborescence": "Inventory the directory tree",
    "Planifier": "Plan", "🗺 Agent planificateur": "🗺 Planning agent",
    "⚙️ Agent exécuteur": "⚙️ Executing agent",
    "↓ artefacts produits": "↓ produced artifacts",
    "Domaine A": "Domain A", "Domaine B": "Domain B", "Domaine C": "Domain C",
    "Confiance < seuil": "Confidence < threshold", "Supprimer": "Delete",
    "🚨 ESCALADE": "🚨 ESCALATE", "✅ AUTONOME": "✅ AUTONOMOUS",
    "Service en panne 🔥": "Service down 🔥", "Service sain ✅": "Service healthy ✅",
    "✓ 150 tours atteints. Contexte final : ": "✓ 150 turns reached. Final context: ",
}

TECHNICAL_JS_LITERALS_BY_LESSON = {
    ("intermediate", "session-01", "webpage/index.html"):
        {"et", "est", "elle", "mange", "bien"},
    ("intermediate", "session-04", "webpage/index.html"): {"maison"},
}


def apply_glossary(value: str) -> str:
    for source, target in GLOSSARY.items():
        value = value.replace(source, target)
    return value


def preserve_edge_whitespace(source: str, translated: str) -> str:
    """Keep inline spacing that translation providers commonly trim."""
    if not source.strip():
        return source
    leading = source[:len(source) - len(source.lstrip())]
    trailing = source[len(source.rstrip()):]
    return f"{leading}{translated.strip()}{trailing}"


def preserve_inline_tag_whitespace(source: str, translated: str) -> str:
    """Restore source whitespace touching preserved inline HTML tags."""
    cursor = 0
    for match in re.finditer(r"</?(?:a|b|code|em|i|span|strong)\b[^>]*>", source, re.I):
        tag = match.group(0)
        position = translated.find(tag, cursor)
        if position < 0:
            continue
        if match.start() > 0 and source[match.start() - 1].isspace():
            if position > 0 and not translated[position - 1].isspace():
                translated = f"{translated[:position]} {translated[position:]}"
                position += 1
        end = position + len(tag)
        if match.end() < len(source) and source[match.end()].isspace():
            if end < len(translated) and not translated[end].isspace():
                translated = f"{translated[:end]} {translated[end:]}"
        cursor = end
    tags = r"(?:strong|em|code|b|i)"
    translated = re.sub(rf"([A-Za-z])(</?{tags}\b[^>]*>)", r"\1 \2", translated)
    translated = re.sub(rf"(</{tags}>)([A-Za-z])", r"\1 \2", translated)
    return translated


def should_translate_js(value: str) -> bool:
    """Select French prose only; AST context filtering protects technical literals."""
    return bool(value in JS_LITERAL_GLOSSARY or FRENCH_MARKERS.search(value)
                or re.search(r"[àâçéèêëîïôùûüÿœ]", value, re.I))


def is_protected_js_fragment(source: str, start: int, end: int, value: str) -> bool:
    """Keep subword teaching tokens even when the same word is translated elsewhere."""
    window = source[max(0, start - 16):min(len(source), end + 16)]
    return value == "tu" and '"sti","tu","tion"' in window


def extract_js_literals(source: str) -> list[dict[str, Any]]:
    """Use Acorn to locate actual JS literals/template quasis, never comments or keys."""
    result = subprocess.run(
        ["node", str(ROOT / "scripts/js-literals.cjs")],
        input=source, text=True, capture_output=True, check=True, timeout=30,
    )
    parsed = json.loads(result.stdout)
    if not isinstance(parsed, list):
        raise RuntimeError("JavaScript literal extractor returned a non-list result")
    return parsed


def escape_template_text(value: str) -> str:
    """Encode translated prose inside a template quasi without touching interpolation."""
    return value.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")


class Translator:
    def __init__(self) -> None:
        self.provider = os.environ.get("TRANSLATION_PROVIDER", "google-batch")
        safe_provider = re.sub(r"[^a-z0-9-]+", "-", self.provider.lower()).strip("-")
        self.cache_path = CACHE_ROOT / f"fr-en-{safe_provider}.json"
        self.cache_path.parent.mkdir(parents=True, exist_ok=True)
        self.cache: dict[str, str] = json.loads(self.cache_path.read_text()) if self.cache_path.exists() else {}
        self.calls = 0
        self.dirty = 0
        if self.provider == "argos":
            import argostranslate.translate
            self.argos = argostranslate.translate

    def save(self) -> None:
        self.cache_path.write_text(json.dumps(self.cache, ensure_ascii=False, indent=2) + "\n")
        self.dirty = 0

    def _request(self, text: str) -> str:
        if self.provider == "argos":
            self.calls += 1
            return self.argos.translate(text, "fr", "en")
        if self.provider == "google-batch":
            error: Exception | None = None
            for attempt in range(6):
                try:
                    result = subprocess.run(
                        ["node", str(ROOT / "scripts/google-translate-one.cjs")],
                        input=json.dumps(text), text=True, capture_output=True, check=True, timeout=60,
                    )
                    self.calls += 1
                    time.sleep(0.12)
                    return json.loads(result.stdout)
                except (subprocess.SubprocessError, json.JSONDecodeError) as exc:
                    error = exc
                    time.sleep(min(15, (2 ** attempt) + random.random()))
            raise RuntimeError(f"batch translation failed after retries: {error}")
        payload = urllib.parse.urlencode({"client": "gtx", "sl": "fr", "tl": "en", "dt": "t", "q": text}).encode()
        request = urllib.request.Request(ENDPOINT, data=payload, headers={"User-Agent": "Mozilla/5.0 course-build/1.0"})
        error: Exception | None = None
        for attempt in range(6):
            try:
                with urllib.request.urlopen(request, timeout=45) as response:
                    data = json.loads(response.read())
                self.calls += 1
                time.sleep(0.09)
                return "".join(part[0] for part in data[0] if part and part[0])
            except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
                error = exc
                time.sleep(min(12, (2 ** attempt) + random.random()))
        raise RuntimeError(f"translation failed after retries: {error}")

    def _request_many(self, values: list[str]) -> list[str]:
        if self.provider != "google-batch":
            return [self._request(value) for value in values]
        error: Exception | None = None
        for attempt in range(6):
            try:
                result = subprocess.run(
                    ["node", str(ROOT / "scripts/google-translate-one.cjs")],
                    input=json.dumps(values), text=True, capture_output=True, check=True, timeout=90,
                )
                self.calls += 1
                time.sleep(0.12)
                output = json.loads(result.stdout)
                if not isinstance(output, list) or len(output) != len(values):
                    raise RuntimeError("batch translator returned the wrong cardinality")
                return output
            except (subprocess.SubprocessError, json.JSONDecodeError, RuntimeError) as exc:
                error = exc
                time.sleep(min(15, (2 ** attempt) + random.random()))
        raise RuntimeError(f"batch array translation failed after retries: {error}")

    def _translate_segments(self, value: str) -> str:
        matches = list(PROTECTED.finditer(value))
        if not matches:
            return self._request(value)
        plain: list[str] = []
        cursor = 0
        for match in matches:
            plain.append(value[cursor:match.start()])
            cursor = match.end()
        plain.append(value[cursor:])
        translated_plain = self._request_many([part for part in plain if part.strip()])
        translated_iter = iter(translated_plain)
        output: list[str] = []
        for index, match in enumerate(matches):
            output.append(next(translated_iter) if plain[index].strip() else plain[index])
            output.append(match.group(0))
        output.append(next(translated_iter) if plain[-1].strip() else plain[-1])
        return "".join(output)

    def many(self, values: list[str], cache_namespace: str = "") -> list[str]:
        if self.provider == "google-batch":
            results = list(values)
            google_pending: list[tuple[int, str, str, list[str]]] = []
            for index, value in enumerate(values):
                if not value.strip() or not re.search(r"[A-Za-zÀ-ÿ]", value):
                    continue
                key_source = f"{cache_namespace}\0{value}" if cache_namespace else value
                key = hashlib.sha256(key_source.encode()).hexdigest()
                if key in self.cache:
                    results[index] = self.cache[key]
                    continue
                protected = [match.group(0) for match in PROTECTED.finditer(value)]
                marker_index = iter(range(len(protected)))
                masked = PROTECTED.sub(lambda _match: f"ZXQPROT{next(marker_index):04d}QXZ", value)
                google_pending.append((index, key, masked, protected))
            for start in range(0, len(google_pending), 200):
                group = google_pending[start:start + 200]
                translated_group = self._request_many([masked for _, _, masked, _ in group])
                for (index, key, _, protected), translated in zip(group, translated_group):
                    if not all(f"ZXQPROT{item_index:04d}QXZ" in translated for item_index in range(len(protected))):
                        translated = self._translate_segments(values[index])
                    else:
                        for item_index, original in enumerate(protected):
                            marker = f"ZXQPROT{item_index:04d}QXZ"
                            translated = translated.replace(marker, original)
                    results[index] = translated
                    self.cache[key] = translated
                    self.dirty += 1
                if self.dirty >= 50:
                    self.save()
            return results
        results = list(values)
        pending: list[tuple[int, str, str]] = []
        for index, value in enumerate(values):
            if not value.strip() or not re.search(r"[A-Za-zÀ-ÿ]", value):
                continue
            key_source = f"{cache_namespace}\0{value}" if cache_namespace else value
            key = hashlib.sha256(key_source.encode()).hexdigest()
            if key in self.cache:
                results[index] = self.cache[key]
            elif PROTECTED.search(value):
                results[index] = self.text(value)
            else:
                pending.append((index, key, value))
        for start in range(0, len(pending), 40):
            group = pending[start:start + 40]
            markers = [f"ZXQSEP{position:04d}QXZ" for position in range(len(group) - 1)]
            if self.provider == "google-batch":
                parts = self._request_many([value for _, _, value in group])
            else:
                payload = "".join(value + (f"\n{markers[position]}\n" if position < len(markers) else "") for position, (_, _, value) in enumerate(group))
                translated = self._request(payload)
                parts = [translated]
                for marker in markers:
                    next_parts = parts[-1].split(marker, 1)
                    if len(next_parts) != 2:
                        parts = []
                        break
                    parts[-1:] = next_parts
                if len(parts) != len(group):
                    parts = [self._request(value) for _, _, value in group]
            for (index, key, _), translated_value in zip(group, parts):
                results[index] = translated_value
                self.cache[key] = translated_value
                self.dirty += 1
            if self.dirty >= 50:
                self.save()
        return results

    def text(self, value: str) -> str:
        if not value.strip() or not re.search(r"[A-Za-zÀ-ÿ]", value):
            return value
        key = hashlib.sha256(value.encode()).hexdigest()
        if key in self.cache:
            return self.cache[key]
        if len(value) > 3500:
            chunks: list[str] = []
            cursor = 0
            while cursor < len(value):
                end = min(cursor + 3500, len(value))
                if end < len(value):
                    boundary = max(value.rfind("\n\n", cursor, end), value.rfind(". ", cursor, end))
                    if boundary > cursor + 800:
                        end = boundary + (2 if value[boundary:boundary + 2] == ". " else 2)
                chunks.append(value[cursor:end])
                cursor = end
            if self.provider == "google-batch":
                masked_chunks: list[str] = []
                protected_groups: list[list[str]] = []
                for chunk in chunks:
                    protected = [match.group(0) for match in PROTECTED.finditer(chunk)]
                    protected_groups.append(protected)
                    marker_index = iter(range(len(protected)))
                    masked_chunks.append(PROTECTED.sub(lambda _match: f"ZXQPROT{next(marker_index):04d}QXZ", chunk))
                translated_chunks = self._request_many(masked_chunks)
                for chunk_index, protected in enumerate(protected_groups):
                    markers_intact = all(f"ZXQPROT{item_index:04d}QXZ" in translated_chunks[chunk_index] for item_index in range(len(protected)))
                    if not markers_intact:
                        translated_chunks[chunk_index] = self._translate_segments(chunks[chunk_index])
                        continue
                    for item_index, original in enumerate(protected):
                        marker = f"ZXQPROT{item_index:04d}QXZ"
                        translated_chunks[chunk_index] = translated_chunks[chunk_index].replace(marker, original)
                translated = "".join(translated_chunks)
            else:
                translated = "".join(self.many(chunks))
            self.cache[key] = translated
            self.dirty += 1
            return translated
        matches = list(PROTECTED.finditer(value))
        if matches and self.provider in {"argos", "google-batch"}:
            protected = [match.group(0) for match in matches]
            marker_index = iter(range(len(protected)))
            masked = PROTECTED.sub(lambda _match: f"ZXQPROT{next(marker_index):04d}QXZ", value)
            translated = self._request(masked)
            if not all(f"ZXQPROT{index:04d}QXZ" in translated for index in range(len(protected))):
                translated = self._translate_segments(value)
            else:
                for index, original in enumerate(protected):
                    marker = f"ZXQPROT{index:04d}QXZ"
                    translated = translated.replace(marker, original)
        elif matches:
            output: list[str] = []
            cursor = 0
            for match in matches:
                before = value[cursor:match.start()]
                output.append(self._request(before) if before.strip() else before)
                output.append(match.group(0))
                cursor = match.end()
            after = value[cursor:]
            output.append(self._request(after) if after.strip() else after)
            translated = "".join(output)
        else:
            translated = self._request(value)
        self.cache[key] = translated
        self.dirty += 1
        if self.dirty >= 50:
            self.save()
        return translated


class VisibleHTMLTranslator(HTMLParser):
    SKIP = {"script", "style", "code", "pre", "math"}
    VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}

    def __init__(self, translator: Translator, level: str, session: str, relative: str) -> None:
        super().__init__(convert_charrefs=False)
        self.translator = translator
        self.level = level
        self.session = session
        self.relative = relative
        self.output: list[str] = []
        self.texts: list[str] = []
        self.js_replacements: dict[int, str] = {}
        self.stack: list[str] = []
        self.locale_added = False

    def handle_decl(self, decl: str) -> None: self.output.append(f"<!{decl}>")
    def handle_comment(self, data: str) -> None: self.output.append(f"<!--{data}-->")
    def handle_entityref(self, name: str) -> None: self.output.append(f"&{name};")
    def handle_charref(self, name: str) -> None: self.output.append(f"&#{name};")
    def handle_pi(self, data: str) -> None: self.output.append(f"<?{data}>")

    def translate_attributes(self, raw: str) -> str:
        def replace(match: re.Match[str]) -> str:
            position = len(self.texts)
            self.texts.append(match.group(3))
            return f'{match.group(1)}={match.group(2)}ZXQTEXT{position:06d}QXZ{match.group(2)}'
        return re.sub(r'\b(content|aria-label|alt|title|placeholder)\s*=\s*(["\'])(.*?)\2', replace, raw, flags=re.I)

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        raw = self.get_starttag_text() or f"<{tag}>"
        if tag == "html":
            raw = re.sub(r"\blang\s*=\s*(['\"])fr(?:-FR)?\1", 'lang="en"', raw, flags=re.I)
        raw = rewrite_links(raw)
        raw = self.translate_attributes(raw)
        self.output.append(raw)
        if tag not in self.VOID:
            self.stack.append(tag)
        if tag == "body" and not self.locale_added:
            fr = f"/fr/{self.level}/{self.session}/{self.relative}"
            self.output.append(f'<a class="locale-switch" hreflang="fr" href="{fr}" style="position:fixed;z-index:9999;right:1rem;top:1rem;padding:.55rem .85rem;border-radius:999px;background:#fff;color:#0f7a6c;border:2px solid #0f7a6c;font:700 14px system-ui;text-decoration:none">Français</a>')
            self.locale_added = True

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        raw = self.get_starttag_text() or f"<{tag}>"
        self.output.append(self.translate_attributes(rewrite_links(raw)))

    def handle_endtag(self, tag: str) -> None:
        self.output.append(f"</{tag}>")
        if tag in self.stack:
            reverse_index = self.stack[::-1].index(tag)
            del self.stack[len(self.stack) - reverse_index - 1:]

    def handle_data(self, data: str) -> None:
        if self.stack and self.stack[-1] == "script" and ("bespoke-marp" in data or data.lstrip().startswith("!function()")):
            # Marp's bundled/minified runtime is code, not course prose. Regex-based
            # string extraction cannot safely rewrite template literals in this bundle.
            self.output.append(data)
        elif self.stack and self.stack[-1] == "script":
            cursor = 0
            for literal in extract_js_literals(data):
                value = str(literal["value"])
                start = int(literal["start"])
                end = int(literal["end"])
                lesson_key = (self.level, self.session, self.relative)
                if (not should_translate_js(value)
                        or value in TECHNICAL_JS_LITERALS_BY_LESSON.get(lesson_key, set())
                        or is_protected_js_fragment(data, start, end, value)):
                    continue
                position = len(self.texts)
                self.texts.append(value)
                self.js_replacements[position] = str(literal["kind"])
                self.output.append(data[cursor:start])
                self.output.append(f"ZXQTEXT{position:06d}QXZ")
                cursor = end
            self.output.append(data[cursor:])
        elif any(tag in self.SKIP for tag in self.stack):
            self.output.append(data)
        else:
            position = len(self.texts)
            self.texts.append(data)
            self.output.append(f"ZXQTEXT{position:06d}QXZ")


def rewrite_links(text: str) -> str:
    text = re.sub(r'(["\'])/(beginner|intermediate|advanced)/', r'\1/en/\2/', text)
    text = text.replace('href="/"', 'href="/en/"').replace("href='/'", "href='/en/'")
    return text


def translate_html(source: Path, target: Path, translator: Translator, level: str, session: str) -> None:
    relative = source.relative_to(ROOT / level / session).as_posix()
    parser = VisibleHTMLTranslator(translator, level, session, relative)
    parser.feed(source.read_text())
    parser.close()
    rendered = "".join(parser.output)
    translations = translator.many(parser.texts)
    js_positions = list(parser.js_replacements)
    if js_positions:
        provider_positions = [
            position for position in js_positions
            if parser.texts[position] not in JS_LITERAL_GLOSSARY
        ]
        if provider_positions:
            js_translations = translator.many(
                [parser.texts[position] for position in provider_positions],
                cache_namespace="javascript-ast-v1",
            )
            for position, translated in zip(provider_positions, js_translations):
                translations[position] = translated
        for position in js_positions:
            if parser.texts[position] in JS_LITERAL_GLOSSARY:
                translations[position] = JS_LITERAL_GLOSSARY[parser.texts[position]]
    residual_positions = [
        position for position, translated in enumerate(translations)
        if position not in parser.js_replacements
        and FRENCH_MARKERS.search(parser.texts[position])
        and FRENCH_MARKERS.search(translated)
    ]
    if residual_positions:
        residual_translations = translator.many(
            [parser.texts[position] for position in residual_positions],
            cache_namespace="html-residual-fr-v1",
        )
        for position, translated in zip(residual_positions, residual_translations):
            translations[position] = translated
    for position, translated in enumerate(translations):
        if position not in parser.js_replacements and OBVIOUS_FRENCH.search(translated):
            translations[position] = translator.many(
                [parser.texts[position]],
                cache_namespace="html-obvious-fr-v2",
            )[0]
    for position, translated in enumerate(translations):
        translated = preserve_edge_whitespace(parser.texts[position], translated)
        translated = preserve_inline_tag_whitespace(parser.texts[position], translated)
        if parser.js_replacements.get(position) == "string":
            translated = json.dumps(translated, ensure_ascii=False)
        elif parser.js_replacements.get(position) == "template":
            translated = escape_template_text(translated)
        rendered = rendered.replace(f"ZXQTEXT{position:06d}QXZ", apply_glossary(translated), 1)
    rendered = preserve_inline_tag_whitespace("", apply_glossary(rendered))
    if not re.search(r'<html\b[^>]*\blang=["\']en["\']', rendered, re.I):
        raise RuntimeError(f"missing lang=en after translation: {source}")
    if not parser.locale_added:
        raise RuntimeError(f"missing body/locale switch: {source}")
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(re.sub(r"[ \t]+(?=\n)", "", rendered))


def translate_markdown(source: Path, target: Path, translator: Translator) -> None:
    text = source.read_text()
    pieces = re.split(r"(```[\s\S]*?```)", text)
    translated = apply_glossary("".join(piece if piece.startswith("```") else translator.text(piece) for piece in pieces))
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(re.sub(r"[ \t]+(?=\n)", "", translated))


def main() -> None:
    translator = Translator()
    completed = 0
    try:
        for level in LEVELS:
            for index in range(1, 11):
                session = f"session-{index:02d}"
                source_root = ROOT / level / session
                target_root = OUT / level / session
                for relative in HTML_SUPPORTS:
                    translate_html(source_root / relative, target_root / relative, translator, level, session)
                    completed += 1
                for relative in MD_SOURCES:
                    translate_markdown(source_root / relative, target_root / relative, translator)
                    completed += 1
                print(f"translated {level}/{session} ({completed}/300 artifacts, {translator.calls} network calls)", flush=True)
    finally:
        translator.save()
    print(f"English canonical corpus generated: {completed} artifacts; cache={len(translator.cache)} entries")


if __name__ == "__main__":
    main()
