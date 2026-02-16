import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to capitalize strings
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Configuration
const VIDEOS_DIR = path.join(__dirname, 'public', 'videos');
const OUTPUT_FILE = path.join(__dirname, 'src', 'app', 'data', 'courses.ts');
const MANUAL_COURSES_FILE = path.join(__dirname, 'src', 'app', 'data', 'manual_courses.json');

// Read manual courses (for remote videos and metadata)
let manualSubjects = [];
try {
    const data = fs.readFileSync(MANUAL_COURSES_FILE, 'utf8');
    manualSubjects = JSON.parse(data);
} catch (e) {
    console.warn('⚠️ No manual_courses.json found or invalid JSON. proceeding without manual data.');
}

// Function to scan directory structure
function scanVideos() {
    const subjectsMap = new Map();

    // 1. Initialize with manual subjects
    manualSubjects.forEach(sub => {
        subjectsMap.set(sub.id, JSON.parse(JSON.stringify(sub))); // Deep copy
    });

    // 2. Scan public/videos
    if (!fs.existsSync(VIDEOS_DIR)) {
        console.warn(`⚠️ Directory ${VIDEOS_DIR} not found. Skipping local video scan.`);
        return Array.from(subjectsMap.values());
    }

    const subjectFolders = fs.readdirSync(VIDEOS_DIR, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory());

    subjectFolders.forEach(subDirent => {
        const subjectId = subDirent.name;
        const subjectPath = path.join(VIDEOS_DIR, subjectId);

        // Get or create subject
        let subject = subjectsMap.get(subjectId);
        if (!subject) {
            subject = {
                id: subjectId,
                title: capitalize(subjectId),
                description: `Curso de ${capitalize(subjectId)}`,
                color: '#6B7280', // Default color (gray-500)
                topics: []
            };
            subjectsMap.set(subjectId, subject);
        }

        // Scan topics
        const topicFolders = fs.readdirSync(subjectPath, { withFileTypes: true })
            .filter(dirent => dirent.isDirectory());

        topicFolders.forEach((topicDirent, topicIndex) => {
            const topicId = topicDirent.name;
            const topicPath = path.join(subjectPath, topicId);

            // Check if topic exists (from manual)
            let topic = subject.topics.find(t => t.id === topicId);
            if (!topic) {
                topic = {
                    id: topicId,
                    title: capitalize(topicId),
                    order: subject.topics.length + 1,
                    lessons: []
                };
                subject.topics.push(topic);
            }

            // Scan lessons (files)
            const lessonFiles = fs.readdirSync(topicPath, { withFileTypes: true })
                .filter(dirent => dirent.isFile() && /\.(mp4|webm|ogg)$/i.test(dirent.name));

            lessonFiles.forEach(lessonDirent => {
                const filename = lessonDirent.name;
                // Parse filename: "01 - Lesson.mp4" or "01 Lesson.mp4"
                const match = filename.match(/^(\d+)[._\-\s]*(.+)\.(mp4|webm|ogg)$/i);

                let order = 0;
                let title = filename;
                if (match) {
                    order = parseInt(match[1], 10);
                    title = match[2].replace(/_/g, ' ').trim(); // Replace underscores with spaces
                }

                // Generate ID
                const lessonId = `${subjectId.substring(0, 3)}-${topicId.substring(0, 3)}-${order}`.toLowerCase();

                // Check duplication
                if (!topic.lessons.find(l => l.videoUrl.endsWith(filename))) {
                    topic.lessons.push({
                        id: lessonId,
                        title: title,
                        duration: 0, // Default duration
                        videoUrl: `/videos/${subjectId}/${topicId}/${encodeURIComponent(filename)}`,
                        order: order
                    });
                }
            });

            // Sort lessons by order
            topic.lessons.sort((a, b) => a.order - b.order);
        });

        // Sort topics by order
        subject.topics.sort((a, b) => a.order - b.order);
    });

    return Array.from(subjectsMap.values());
}

// Generate the TypeScript file content
function generateFile(subjects) {
    const content = `import { Subject } from '../types';

// ARQUIVO GERADO AUTOMATICAMENTE - NÃO EDITE MANUALMENTE SE QUISER ADICIONAR VÍDEOS LOCAIS
// Para adicionar vídeos:
// 1. Coloque os arquivos em public/videos/[Materia]/[Topico]/
// 2. Nomeie os arquivos como "01 Nome da Aula.mp4"
// 3. Rode "npm run generate-lessons"

export const subjects: Subject[] = ${JSON.stringify(subjects, null, 2)};

// Função para buscar uma matéria por ID
export function getSubjectById(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

// Função para buscar um assunto específico
export function getTopicById(subjectId: string, topicId: string) {
  const subject = getSubjectById(subjectId);
  return subject?.topics.find((t) => t.id === topicId);
}

// Função para buscar uma aula específica
export function getLessonById(subjectId: string, topicId: string, lessonId: string) {
  const topic = getTopicById(subjectId, topicId);
  return topic?.lessons.find((l) => l.id === lessonId);
}

// Função para obter todas as aulas de uma matéria
export function getAllLessonsForSubject(subjectId: string) {
  const subject = getSubjectById(subjectId);
  if (!subject) return [];

  return subject.topics.flatMap((topic) =>
    topic.lessons.map((lesson) => ({
      ...lesson,
      topicId: topic.id,
      topicTitle: topic.title,
    }))
  );
}
`;

    fs.writeFileSync(OUTPUT_FILE, content, 'utf8');
    console.log(`✅ File generated successfully at ${OUTPUT_FILE}`);
}

// Run
console.log('🔄 Scanning videos and generating course data...');
const subjects = scanVideos();
generateFile(subjects);
console.log('✨ Done!');
