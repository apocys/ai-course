# Teacher's Guide — Session 5 🟢
# “AI that sees, hears and creates”

**Program:** Applied AI — Beginner Level (from 12 years old, general public)
**Instructor:** Yann Isola
**Recommended duration:** 2 hours (adaptable 1h30 – 2h30)
**Prerequisites:** Sessions 1 to 4 (concepts: AI, machine learning, data, text generative AI)

---

## 1. Educational objectives

At the end of the session, each participant should be able to:

1. **Explain** what a **multimodal** AI is in your own words (an AI that processes several types of content: text, image, sound, video).
2. **Describe** in 3 simple steps how an AI “sees” an image (pixels → visual cues → recognition).
3. **Cite** at least 3 concrete applications of computer vision and 2 of voice recognition.
4. **Name** the major generation tools (images, music, video) and understand that they create from a text description. ⚠
5. **Define** what a deepfake is, explain why it's a problem, and list 4 clues to spot one.
6. **Identify** positive applications: accessibility, medicine, artistic creation.
7. **Create** a mini-project combining several AI-generated content (practical activity).

> ⚠ **Volatile content**: tool names, their capabilities and prices change very quickly. Check the state of the art **before each session** (15 minutes of wakefulness is enough). The sections marked ⚠ in this guide are the ones to double-check.

---

## 2. Overview and common thread

**Code of the session:** *“So far, we have spoken to the AI with text. Today, we discover that she also has eyes, ears, a voice... and a paintbrush. »*

The session alternates short presentations, demos, discussions and a large final creative activity. The highlight is the **deepfake detective game** (interactive web page): it creates emotion and anchors the message of caution.

### Timed course (based on 2 hours)

| Time | Sequence | Format |
|---|---|---|
| 0:00 – 0:10 | Tagline: “Does AI have senses? » | Discussion |
| 0:10 – 0:25 | Multimodal AI: definition + examples | Presentation + demo |
| 0:25 – 0:45 | How AI “sees”: pixels → features → recognition | Lecture + pixel explorer (web page) |
| 0:45 – 1:00 | Image generation ⚠ + voice recognition and synthesis | Presentation + demos |
| 1:00 – 1:10 | **Pause** | — |
| 1:10 – 1:25 | Music, video, and deepfakes | Presentation + detective game (web page) |
| 1:25 – 1:35 | Positive applications: accessibility, medicine, art | Presentation + discussion |
| 1:35 – 1:55 | **Activity: create with AI** (exercise 3) | Workshop |
| 1:55 – 2:00 | Summary + quiz (or quiz at home) | Quiz |

---

## 3. Detailed content, sequence by sequence

### 3.1 Hook (10 min) — “Does AI have senses? »

Ask the group: *“Have you ever used an AI that doesn’t read text, but sees or listens? »*

Expected answers (bring them out, don’t give them):
- Unlock a phone with your face
- Dictate a voice message / ask Siri or Google something
- Photo filters (Snapchat, TikTok, Instagram)
- Shazam which recognizes a song
- Automatic subtitles on YouTube

**Key message:** multimodal AI is not science fiction, everyone in the room is already using it, often without knowing it.

### 3.2 Multimodal AI (15 min)**Simple definition:** “multi” = several, “modal” = content types (modes). A multimodal AI can work with **text, images, sound and video** — as input (it understands them) and/or output (it creates them).

Effective analogy: *“Early text AIs were like texting someone in the dark. Multimodal AI is the same person but can now look at your photos, listen to your voice and respond to you by drawing. »*

**Chart to build on the board with the group:**

| Human sense | AI equivalent | Everyday example |
|---|---|---|
| The view 👁 | Computer vision | Face unlock |
| Hearing 👂 | Voice recognition | “Hey Siri…” |
| The word 🗣 | Speech synthesis | Talking GPS |
| The drawing ✍ | Image generation | ChatGPT Images, Midjourney ⚠ |

**Important nuance to give:** AI does not “see” or “hear” like us. It transforms everything into **numbers** and looks for patterns in these numbers. No consciousness, no feeling — calculation. This is the bridge with the following sequence.

### 3.3 How AI “sees” (20 min) — technical heart of the session

This is the most “technical” passage: stay very visual. Use the **pixel explorer** of the web page.

**Step 1 — Pixels.** A digital image is a grid of small colored squares: **pixels** (from the English *picture element*, “image element”). Each pixel is described by 3 numbers: the amount of red, green and blue (the **RGB** code, in English RGB — *Red, Green, Blue*), each from 0 to 255. For the computer, a photo of a cat = a huge table of numbers. Nothing else.

*Pixel Explorer demonstration: gradually zoom in on the image until you see the individual squares and their RGB values.*

**Step 2 — Visual cues (features).** The AI learns to spot patterns in these numbers: first very simple things (outlines, lines, spots of color), then by combining: shapes (an eye, a pointy ear, whiskers), then whole objects (a cat!). In English we call these indices **features** (“characteristics”). It’s a stack: simple → medium → complex.

Analogy: *“It’s like learning to read: first the letters, then the syllables, then the words, then the sentences. The AI ​​does the same with images: lines → shapes → objects. »*

**Step 3 — Recognition.** After seeing millions of labeled images (“this is a cat”, “this is a dog”), the AI knows how to associate the detected patterns with a response, with a **confidence score**: “97% cat”. Reminder from session 2: this is learning from examples, not magic.

**Concrete applications to be detailed:**
- **Facial unlocking:** the phone measures the geometry of the face (distances between the eyes, shape of the nose, etc.) and compares it to that recorded.
- **Autonomous cars:** cameras + AI detect pedestrians, signs, white lines, other vehicles — dozens of times per second.
- **Medical imaging:** the AI ​​identifies anomalies on x-rays or scanners that are sometimes invisible to the eye, and helps the doctor (it does not replace him — the diagnosis remains human).

**Limit to mention:** the vision AI can go wrong in surprising ways (a sticker on a STOP sign can confuse it). She recognizes patterns, she doesn’t “understand” the scene like we do.### 3.4 Image generation (8 min) ⚠

**Principle:** you write a description (a **prompt**), the AI draws the image. She learned by analyzing millions of image + description pairs, and she learned to go the opposite way: from text to image.

**Popularization of the operation (optional, for the curious):** many of these AIs work by **diffusion**: they start from a “fog” of random pixels and “denoise” it little by little, guided by your description, until the image appears. Like a Polaroid that reveals itself, but driven by the text.

**Tools to cite ⚠ (check before the session):**
- **ChatGPT Images** (OpenAI) — replaced DALL-E in 2026
- **Midjourney** — renowned for artistic rendering
- **Stable Diffusion** — open source (open code), usable on your own computer

**Points of vigilance to convey:**
- The hands, the text in the image, the fine details: long weak points (rapidly improving ⚠).
- Copyright issues: AIs learned on images created by humans — ongoing debate, keep it factual.

### 3.5 Speech recognition and speech synthesis (7 min)

**Voice recognition (the machine listens):** your voice = a sound wave = more numbers. The AI ​​has learned, over thousands of hours of speaking, to associate these waves with words. Simple chain to draw on the board: **sound → numbers → text**.

Applications: voice assistants (Siri, Alexa, Google Assistant), voice dictation, and above all **automatic subtitles** - a small revolution: YouTube, video conferencing, live TV... access to content for deaf or hard of hearing people, and for all those who watch without sound.

**Speech synthesis (the machine speaks):** the reverse path, **text → sound**. In English: *text-to-speech* (TTS, “text to speech”). ⚠ Current voices have become very natural: intonations, pauses, emotions. Some tools can **clone a voice** from a few seconds of recording — which makes the direct link with deepfakes (sequence 3.7).

Applications: GPS, reading articles and audiobooks, voice for people who cannot speak (the historical example of Stephen Hawking speaks to all ages).

### 3.6 Music and video: current frontiers (7 min) ⚠

**Very volatile** section — to re-check systematically.

- **Music:** tools like **Suno** or **Udio** ⚠ generate complete songs (lyrics, vocals, instruments) from a description. Play an excerpt if possible — the “wow” effect is guaranteed.
- **Video:** tools like **Veo** (Google), **Runway** or **Meta Muse Image** ⚠ generate short realistic videos from text. This is THE frontier of the moment: spectacular but still imperfect results (bizarre physics, objects that appear/disappear, strange hands and crowds).

> 📌 **State-of-the-art benchmark (July 2026, to be re-checked ⚠):** the major general models are now counted in families. On the OpenAI side, **GPT-5.6** (July 9, 2026) declines *Sol / Terra / Luna* and **Sol Ultra**: reasoning effort up to `max`, and an “ultra mode” which mobilizes sub-agents; **Terra** is roughly aiming for the GPT-5.5 level at half price.On the xAI side, **Grok 4.5** (July 8, 2026) is positioned “Opus-class”, very strong in code and agentic, with API at approximately **2 $/M tokens d'entrée** et **6 $/M output tokens**, and a *low / medium / high* reasoning effort; xAI also acquired Cursor. On the Meta side, **Muse Spark 1.1** (Meta Superintelligence Labs, July 9, 2026) becomes the multimodal and agentic-coding successor to Llama; **Spark 1.0** was from April 2026, **Muse Image** from July 7, and the **Meta Model API** is in preview. Don't memorize version numbers — they change every month. Remember the logic: each publisher offers a powerful and expensive **large model**, and cheaper **lighter variants** for simple tasks. It’s this “right model for the right task” reasoning that matters, not the name of the day.

**Key message:** what is “impossible” today may be commonplace in a year. Hence the importance of learning to **verify** what we see — perfect transition to deepfakes.

### 3.6-bis World models — the next frontier (7 min) ⚠

> 🎯 **Why this sequence?** The participants have just seen an AI writing, drawing, speaking, filming. Natural question: “does she really *understand* the world?” » This is the subject of **world models**, one of the major research projects in 2026. Volatile section but the basic idea is sustainable.

**The starting point to pose to the room:** a text model, as impressive as it may be, lives in a **universe of words**. He has read billions of sentences, but he has never **inhabited** a world. Little riddle to read aloud to show:

> “I'm going to wash my car; the car wash is 1 km away. How many kilometers do I walk **on foot**? »

Many AIs (and distracted humans!) respond “1 km” by associating words. The correct answer is **zero**: to wash your car, you go there **by car**. To answer correctly, it is not enough to manipulate words — you have to **reconstruct the scene**: what a car is, a station, the act of driving, the goal of the action. This is exactly what a pure language model lacks.

**The simple definition (to be noted):** a **model of the world** is an **internal representation of how the world works**, which allows us to **anticipate the consequences of an action**. *If I push this glass, will it slide, roll or fall? If I turn the wheel, where does the car go?*

**The analogy that works for all ages — the baby and the cat:**
- A **baby** does not learn the equations of gravity. He drops objects, starts again, and discovers on his own that things fall, that some are solid, others soft. **Before he even speaks**, he already inhabits a physical world.
- A **cat** does not know the words "inertia" or "trajectory", but it knows how to jump on a table, aim at a surface, anticipate the fall of an object pushed to the edge. He has a model of the world **without language**.

→ Have participants say: *our understanding of the world is older than our words.* When you go down a staircase, you do not calculate gravity: your body **simulates** balance and movement.

**Why it matters (the central message):** as long as we stay within the **text**, the error is tolerable — a vague sentence can be corrected, an invented source can be verified.But as soon as we move to the **physical world**, tolerance for error collapses. Striking example to tell: a **robot** that has to catch a glass cannot produce a “plausible” response — it must know the exact position of the glass, the force to apply, the fragility of the object. If he is wrong, he does not make a grammatical mistake: **he breaks the glass**.

**The image → video → robotics link (to be drawn like a staircase):**
1. An **image** already gives a structure of space: objects, positions, depths.
2. A **video** adds **time**: things move, fall, bounce, disappear then reappear.
3. **Robotics** adds **action**: the model is no longer content to observe, it must **try, make mistakes, correct** and experience the consequences.

It is in this meeting between **language + vision + video + action** that many researchers locate the next generation of AI: no longer just “what word comes next?” ”, but “**if I do this, what will happen?**” We also talk about **spatial intelligence**.

**Final message of the sequence (to hammer home, without jargon):** today's AI knows how to describe the world; the models of the world seek to **anticipate** this. It is perhaps the “missing piece” between a brilliant chatbot and an AI that acts in real life (cars, domestic robots, physical assistants).

> ⚠ **Safeguard for the trainer:** remain general public. No formalism. If a participant asks “does this already exist?” »: yes, in the form of research prototypes and video generation models which begin to respect (imperfectly) physics – hence the “objects which appear/disappear” seen in sequence 3.6. The subject is **young**: present it as direction, not as a finished product.

### 3.7 Deepfakes (8 min) — critical moment of the session

**Definition:** a **deepfake** (from *deep learning*, “deep learning”, + *fake*, “false”) is content – image, voice or video – created or modified by AI to make someone believe in something false: making a person say words that they have never said, placing them in a scene that never existed.

**Why this is a problem:**
- **Disinformation:** false statements by political figures, false “evidence”.
- **Scams:** cloning the voice of a loved one to ask for money (very real telephone scams).
- **Harassment:** false images of real people, including minors — remember that this is **illegal** and seriously punishable.
- **Erosion of trust:** the real underlying danger — when everything can be false, we can also deny what is true (“it’s a deepfake!” in the face of real proof).

**How to spot them - the 4 reflexes of the detective:**
1. **Visual details:** hands (too many or fewer fingers), teeth, ears, asymmetrical jewelry, illegible text in the background, inconsistent shadows and reflections. ⚠ These defects diminish over time — emphasize reflexes 3 and 4 which remain valid.
2. **The movement (video):** strange blinking of the eyes, lips poorly synchronized with the sound, facial contours that “float”.
3. **Source:** who published? A reliable media or an anonymous account created yesterday? Does the information exist elsewhere?
4. **Common sense:** is this likely? Shocking content that is “too good” should arouse doubt.**Strong emotion (anger, fear, indignation) is the signal to check before sharing.**

*Integrated activity: the **deepfake detective game** on the web page (real or AI?). Allow 5 minutes, play in teams, debrief the clues.*

**Final message, to hammer home:** the objective is not to become paranoid, it is to become **verifier**. To doubt ≠ to no longer believe anything. Doubt = check before believing and especially before sharing.

### 3.8 Positive applications (10 min)

It's essential to end on the positive after deepfakes — multimodal AI is changing lives:

- **Accessibility:**
- Real-time subtitling for deaf or hard of hearing people (classes, meetings, TV).
- AI audio description: applications that describe out loud what the phone camera “sees” for blind or visually impaired people (read a menu, recognize a ticket, describe a street).
- Speech synthesis for people deprived of speech.
- **Medicine:** helps in the detection of cancers on x-rays and mammograms, analysis of retinal images, saving time for doctors. Always repeat: **AI assists, humans decide.**
- **Art and creativity:** new tools for artists, musicians, filmmakers — prototype an idea in minutes, illustrate a story, compose a model. Open question to throw to the group: *“Is an AI-generated image art? »* (no official response — let the debate live for 2-3 minutes).

### 3.9 Final activity: create with AI (20 min)

See **exercises.md, exercise 3** (creative mini-project). In summary: each participant or pair creates a mini-work combining at least two AI-generated contents (e.g.: an image + a text, or an image + a musical idea), then presents in 1 minute: *what I asked for → what I got → what I had to correct*.

**If no access to AI tools in the classroom:** use the “paper” version described in the exercise (write the prompts and predict the results, then compare with examples prepared by the instructor), or the creative gallery on the web page.

### 3.10 Summary and quiz (5 min)

The 6 ideas to remember (have them reformulated by the participants):
1. Multimodal AI sees, listens, speaks and creates — not just text.
2. For AI, everything is numbers: pixels, sound waves. It detects patterns, it does not “feel” anything.
3. Computer vision: pixels → visual cues → recognition.
4. Image/music/video generation: a text description is enough — the tools are evolving at full speed. ⚠
5. Deepfakes: check the source, keep a critical mind, do not share out of emotion.
6. Models of the world: describe the world (text) ≠ anticipate it (act). The next frontier connects image, video and action — like a baby who understands space before speaking. ⚠

Quiz: 12 multiple choice questions (see quiz.md) — in class or at home.

---

## 4. Materials and preparation- Video projector + sound (essential for audio demos).
- The interactive web page of the session (works offline): `webpage/index.html`.
- ⚠ **Pre-session monitoring (15 min):** check the names/capabilities of the tools mentioned (ChatGPT Images, Midjourney, Stable Diffusion, Suno, Veo, etc.), prepare 1-2 recent examples of deepfakes that have made the news, test the tools planned for the activity.
- For creative activity: access to at least one free image generation tool ⚠, or the “paper” alternatives from exercise 3.
- Printouts: exercises (1/participant), quiz if done on paper.

## 5. Teaching pitfalls and difficult questions

| Location | Recommended response |
|---|---|
| “So the AI ​​really sees? » | No — it calculates on numbers and detects patterns. No consciousness, no visual experience. The word “see” is a convenient image. |
| “Are deepfakes illegal? » | Creating a deepfake is not always illegal (assumed parody, cinema); using it to deceive, scam, harass or create intimate content without consent is. Do not play lawyer: give the main principles. |
| “AI will replace artists? » | Open question. History shows that new tools (photo, synthesizer) have transformed art without killing it. Recognize real concerns (illustration professions) without catastrophism or denial. |
| A participant wants to create a deepfake “for fun” | Frame immediately: never with the face or voice of a real person without their consent. This is the absolute rule, including “just for fun”. |
| “How can you be 100% sure that an image is real? » | We can't always. Hence the importance of the source and the cross-checking — it is the skill of the century. |
| Age gaps in the group | 12-15 year olds shine at the detective game; adults hang on medicine/voice scams. Use both angles. |

## 6. Links with other sessions

- **Sessions 1-2:** we find learning by examples — here applied to images and sounds.
- **Session 4:** generative text AI — this session extends generation to images, sound and video.
- **Next session:** ethics and critical thinking — today's deepfakes serve as an ideal introduction.

Have a good session! 🎨🎙👁