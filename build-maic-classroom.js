/**
 * build-maic-classroom.js — package an exported stage as a `.maic.zip`
 * classroom archive that OpenMAIC can import directly.
 *
 * The Stage JSON under maic/ is the portable course payload; OpenMAIC's import
 * path (lib/import/use-import-classroom.ts) expects a ZIP containing a
 * `manifest.json` with { stage, scenes, agents, mediaIndex }. This wraps the
 * former into the latter and casts the teaching roster.
 *
 * Usage: node build-maic-classroom.js [stage-id ...]   (default: all)
 */
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = __dirname;
const STAGE_DIR = path.join(ROOT, 'maic');
const OUT_DIR = path.join(ROOT, 'maic', 'classrooms');
const FORMAT_VERSION = 1;

/**
 * The roster is what turns a static deck into a played classroom: a teacher who
 * explains and two students who ask the questions a real beginner would ask.
 * Personas are written in French because the beginner track is French.
 */
const AGENTS = [
  {
    name: 'Yann',
    role: 'teacher',
    persona:
      "Formateur en IA appliquée. Explique sans jargon, avec des analogies du quotidien. " +
      "Quand une notion est abstraite, il donne toujours un exemple concret avant la définition. " +
      "Il corrige les erreurs sans jamais humilier, et rappelle qu'on vérifie une réponse d'IA plutôt que de la croire.",
    avatar: '🧑‍🏫',
    color: '#0f7a6c',
    priority: 1,
  },
  {
    name: 'Léa',
    role: 'student',
    persona:
      "Débutante curieuse et sans complexe. Elle pose la question que tout le monde ose pas poser " +
      "(« attends, ça veut dire quoi exactement ? ») et demande un exemple dès qu'un mot technique tombe. " +
      "Elle reformule avec ses mots pour vérifier qu'elle a compris.",
    avatar: '🙋‍♀️',
    color: '#a45125',
    priority: 2,
  },
  {
    name: 'Marc',
    role: 'student',
    persona:
      "Sceptique bienveillant, vient d'un métier non technique. Il demande systématiquement " +
      "« et concrètement, ça sert à quoi dans mon travail ? » et cherche les limites de ce qu'on avance. " +
      "Il repère les promesses trop belles et demande des preuves.",
    avatar: '🧔',
    color: '#17212d',
    priority: 3,
  },
];

/** Every scene is discussed by the whole roster; the teacher leads. */
function multiAgentFor(sceneType) {
  return {
    enabled: true,
    agentIndices: [0, 1, 2],
    directorPrompt:
      sceneType === 'quiz'
        ? "Après chaque question, laisser les étudiants proposer une réponse et se tromper à voix haute, " +
          "puis faire expliquer par le formateur POURQUOI la bonne réponse est bonne — l'explication compte plus que le score."
        : "Le formateur explique, les étudiants interrompent avec de vraies questions de débutant. " +
          "Ne jamais enchaîner deux slides sans qu'un étudiant ait demandé un exemple ou une clarification.",
  };
}

function manifestFromStage(stage) {
  return {
    formatVersion: FORMAT_VERSION,
    exportedAt: new Date().toISOString(),
    appVersion: 'cours.spawnkit.ai',
    stage: {
      name: stage.name,
      description: stage.description,
      language: stage.languageDirective,
      createdAt: stage.createdAt,
      updatedAt: stage.updatedAt,
    },
    agents: AGENTS,
    scenes: stage.scenes
      .slice()
      .sort((a, b) => a.order - b.order)
      .map(scene => ({
        type: scene.content.type,
        title: scene.title,
        order: scene.order,
        content: scene.content,
        multiAgent: multiAgentFor(scene.content.type),
      })),
    mediaIndex: {},
  };
}

function zipDir(srcDir, zipPath) {
  fs.rmSync(zipPath, { force: true });
  // -X strips extended attributes so the archive is byte-stable across runs.
  execFileSync('zip', ['-qrX', zipPath, '.'], { cwd: srcDir });
}

function main() {
  const wanted = process.argv.slice(2);
  const files = fs
    .readdirSync(STAGE_DIR)
    .filter(f => f.endsWith('.json') && f !== 'index.json')
    .filter(f => !wanted.length || wanted.includes(path.basename(f, '.json')));

  if (!files.length) {
    console.error('no matching stage found');
    process.exitCode = 1;
    return;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const built = [];

  for (const file of files) {
    const stage = JSON.parse(fs.readFileSync(path.join(STAGE_DIR, file), 'utf8'));
    const manifest = manifestFromStage(stage);

    const staging = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'maic-'));
    fs.writeFileSync(
      path.join(staging, 'manifest.json'),
      `${JSON.stringify(manifest, null, 2)}\n`
    );

    const zipPath = path.join(OUT_DIR, `${stage.id}.maic.zip`);
    zipDir(staging, zipPath);
    fs.rmSync(staging, { recursive: true, force: true });

    const size = fs.statSync(zipPath).size;
    const quiz = manifest.scenes.find(s => s.type === 'quiz');
    built.push({ id: stage.id, file: `${stage.id}.maic.zip`, size });
    console.log(
      `  ${stage.id}: ${manifest.scenes.length} scenes, ` +
        `${quiz ? quiz.content.questions.length : 0} questions, ` +
        `${AGENTS.length} agents -> ${path.basename(zipPath)} (${size}B)`
    );
  }

  fs.writeFileSync(
    path.join(OUT_DIR, 'index.json'),
    `${JSON.stringify({ formatVersion: FORMAT_VERSION, classrooms: built }, null, 2)}\n`
  );
  console.log(`\nclassrooms written: ${built.length}`);
}

if (require.main === module) main();

module.exports = { manifestFromStage, AGENTS, OUT_DIR };
