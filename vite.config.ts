import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

function apiPlugin(): Plugin {
  return {
    name: 'hangout-api-routes',
    configureServer(server) {
      server.middlewares.use('/api/discover', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end('Method Not Allowed');
          return;
        }

        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', async () => {
          try {
            const { query } = JSON.parse(body || '{}');
            const apiKey = process.env.GEMINI_API_KEY;

            if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                curatedPath: {
                  pathTitle: `Curated Reading Path: Exploring "${query}"`,
                  pathDescription: 'Recommended sequential narrative to understand foundational context, policy impact, and cultural resonance.',
                  steps: [
                    { stepNumber: 1, title: 'Beyond the Return in Accra', itemType: 'article', id: 'accra-cultural-capital-story-mode', reason: 'Provides essential historical and diaspora background.' },
                    { stepNumber: 2, title: 'Inside Accra Sound Labs', itemType: 'video', id: 'inside-accra-sound-labs', reason: 'Visual & auditory documentation of the creative process.' },
                    { stepNumber: 3, title: 'The Hangout Daily Brief', itemType: 'podcast', id: 'the-hangout-brief-ep-42', reason: 'Daily analytical synthesis from senior correspondents.' }
                  ]
                },
                aiSynthesizedTheme: 'Pan-African cultural sovereignty and economic acceleration.'
              }));
              return;
            }

            const { GoogleGenAI } = await import('@google/genai');
            const ai = new GoogleGenAI();
            const prompt = `You are the chief editorial discovery engine for "Hangout GH — Africa's Stories. Your World."
A reader is searching for: "${query}".
Generate a 3-step structured reading path connecting articles, videos, and podcasts.
Output valid JSON:
{
  "curatedPath": {
    "pathTitle": "Curated Reading Path: ...",
    "pathDescription": "1-2 sentence description",
    "steps": [
      { "stepNumber": 1, "title": "Headline", "itemType": "article", "id": "accra-cultural-capital-story-mode", "reason": "Why read this first" },
      { "stepNumber": 2, "title": "Video Feature", "itemType": "video", "id": "inside-accra-sound-labs", "reason": "Why watch next" },
      { "stepNumber": 3, "title": "Audio Briefing", "itemType": "podcast", "id": "the-hangout-brief-ep-42", "reason": "Why listen" }
    ]
  },
  "aiSynthesizedTheme": "1-sentence editorial synthesis"
}`;

            const response = await ai.models.generateContent({
              model: 'gemini-3.8-flash',
              contents: prompt,
              config: { responseMimeType: 'application/json' }
            });

            res.setHeader('Content-Type', 'application/json');
            res.end(response.text || '{}');
          } catch {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Fallback to local discovery' }));
          }
        });
      });
    }
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), apiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: false,
      watch: null,
    },
  };
});

