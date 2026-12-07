import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function stripOnnxWasmAssets(): Plugin {
  return {
    name: 'strip-onnx-wasm-assets',
    generateBundle(_options, bundle) {
      for (const fileName of Object.keys(bundle)) {
        if (/ort-wasm.*\.wasm$/i.test(fileName)) {
          delete bundle[fileName]
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    stripOnnxWasmAssets(),
  ],
  build: {
    chunkSizeWarningLimit: 800,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');
          if (normalized.includes('node_modules/react/') || normalized.includes('node_modules/react-dom/')) {
            return 'react-vendor';
          }
          if (normalized.includes('node_modules/lucide-react/')) {
            return 'icons-vendor';
          }
          if (normalized.includes('node_modules/@huggingface/transformers')) {
            return 'transformers-ai';
          }
          if (normalized.includes('/src/data/storyAudioManifest')) {
            return 'story-audio';
          }
          if (normalized.includes('/src/data/lessonAudioManifest')) {
            return 'lesson-audio';
          }
          if (normalized.includes('/src/data/storyQuizzes')) {
            return 'story-quizzes';
          }
          if (
            normalized.includes('/src/data/seedBibleStories') ||
            normalized.includes('/src/utils/storyIllustrationAsset') ||
            /\/src\/data\/[a-zA-Z]*Stories\.ts$/.test(normalized)
          ) {
            return 'bible-stories';
          }
          if (
            normalized.includes('/src/data/seedLifeLessons') ||
            /\/src\/data\/[a-zA-Z]*Lessons[a-zA-Z]*\.ts$/.test(normalized)
          ) {
            return 'life-lessons';
          }
          if (normalized.includes('/src/data/seedEntities')) {
            return 'bible-entities';
          }
          if (normalized.includes('/src/data/publicDomainHymnal')) {
            return 'hymnal-data';
          }
          if (
            normalized.includes('/src/data/chapterDeepDives') ||
            normalized.includes('/src/data/deepDiveFurtherReading') ||
            normalized.includes('/src/data/localDeepDiveFallback')
          ) {
            return 'deep-dives-data';
          }
        },
      },
    },
  },
})
