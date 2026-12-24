import express from 'express';
import { GoogleGenAI } from '@google/genai';
import { buildGroundedAdvisoryPrompt, type AdvisoryPayload } from './advisoryPrompt.ts';
import { buildToolsPrompt, type ToolAdvisoryRequest } from './toolsPrompt.ts';

const app = express();
app.use(express.json({ limit: '64kb' }));

const PORT = Number(process.env.PORT || 3001);
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey && apiKey !== 'MY_GEMINI_API_KEY' ? new GoogleGenAI({ apiKey }) : null;

app.get('/api/health', (_req, res) => {
    res.json({ ok: true, aiConfigured: Boolean(ai) });
});

app.post('/api/advisory', async (req, res) => {
    if (!ai) {
        res.status(503).json({ error: 'GEMINI_API_KEY not configured on server; use local fallback.' });
        return;
    }
    const payload = req.body as AdvisoryPayload | undefined;
    if (!payload || !payload.language || !payload.loanSummary) {
        res.status(400).json({ error: 'Invalid advisory payload.' });
        return;
    }
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: buildGroundedAdvisoryPrompt(payload),
            config: { responseMimeType: 'application/json', temperature: 0.2 },
        });
        const parsed = JSON.parse(response.text?.trim() || '{}');
        if (typeof parsed.summaryHeadline !== 'string' || !Array.isArray(parsed.actionSteps)) {
            res.status(502).json({ error: 'Invalid AI schema.' });
            return;
        }
        res.json({ source: 'gemini', language: payload.language, ...parsed });
    } catch (err) {
        console.error('Advisory error:', err);
        res.status(502).json({ error: 'Failed to generate AI narrative.' });
    }
});

app.post('/api/tools-advisory', async (req, res) => {
    if (!ai) {
        res.status(503).json({ error: 'GEMINI_API_KEY not configured on server; use local fallback.' });
        return;
    }
    const body = req.body as ToolAdvisoryRequest | undefined;
    if (!body || !body.tool || !body.language || !body.context) {
        res.status(400).json({ error: 'Invalid tools advisory request.' });
        return;
    }
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: buildToolsPrompt(body),
            config: { responseMimeType: 'application/json', temperature: 0.2 },
        });
        const parsed = JSON.parse(response.text?.trim() || '{}');
        if (typeof parsed.headline !== 'string' || !Array.isArray(parsed.tips)) {
            res.status(502).json({ error: 'Invalid AI schema.' });
            return;
        }
        res.json({ source: 'gemini', ...parsed });
    } catch (err) {
        console.error('Tools advisory error:', err);
        res.status(502).json({ error: 'Failed to generate tool advisory.' });
    }
});

app.listen(PORT, () => {
    console.log(`GraminSaathi server running on http://localhost:${PORT}`);
});

