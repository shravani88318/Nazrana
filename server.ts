import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_TONES = new Set([
  'Heartfelt',
  'Romantic',
  'Cute',
  'Funny',
  'Emotional',
  'Friendship',
  'Birthday Wishes',
  'Anniversary Wishes',
  'Thank You',
  'Congratulations',
]);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.post('/api/suggest-message', async (req, res) => {
    try {
      const rawTone = sanitizeText(req.body?.tone, 40);
      const tone = ALLOWED_TONES.has(rawTone) ? rawTone : 'Heartfelt';
      const recipientName = sanitizeText(req.body?.recipientName, 60);
      const senderName = sanitizeText(req.body?.senderName, 60);
      const occasion = sanitizeText(req.body?.occasion, 60);
      const currentDraft = sanitizeText(req.body?.currentDraft, 200);

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'The AI Message Assistant is temporarily unavailable because no Gemini API key is configured on the server.',
        });
      }

      const contextLines = [
        `Desired tone: ${tone}`,
        recipientName ? `Recipient name: ${recipientName}` : '',
        senderName ? `Sender name: ${senderName}` : '',
        occasion ? `Occasion: ${occasion}` : '',
        currentDraft ? `Optional hint/draft from sender: ${currentDraft}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction:
          'You are a refined gift-card copywriter for NAZRANA, a luxury boutique gifting brand whose tagline is "A Feeling, Beautifully Wrapped." Write exactly 3 distinct, emotionally resonant greeting card messages matching the requested tone. Each message MUST be strictly 220 characters or fewer (so it fits comfortably inside a printed 250-character greeting card). Avoid hashtags, emojis spam (at most 1 tasteful emoji if fitting for Cute/Funny, none for luxury/heartfelt tones), and never use the word "Royal". Do not wrap messages in quotation marks.',
        input: `Write 3 short printed greeting card message suggestions using these details:\n${contextLines}`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              suggestions: {
                type: 'array',
                items: { type: 'string' },
                minItems: 3,
                maxItems: 3,
              },
            },
            required: ['suggestions'],
          },
        },
        store: false,
      });

      const rawOutput = interaction.output_text ?? '';
      let suggestions: string[] = [];
      try {
        const parsed = JSON.parse(rawOutput) as { suggestions?: unknown };
        if (Array.isArray(parsed.suggestions)) {
          suggestions = parsed.suggestions
            .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
            .map((s) => s.trim().replace(/^["']|["']$/g, '').slice(0, 250))
            .slice(0, 3);
        }
      } catch {
        suggestions = [];
      }

      if (suggestions.length === 0) {
        return res.status(502).json({
          error: 'Could not generate card suggestions right now. Please try again.',
        });
      }

      return res.json({ suggestions });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to generate suggestions right now.';
      return res.status(500).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get(/.*/, (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NAZRANA server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start NAZRANA server:', err);
  process.exit(1);
});
