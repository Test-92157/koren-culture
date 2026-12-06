import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  ENGLISH_EXPRESSIONS,
  QUIZ_QUESTIONS,
  STORY_CARDS,
} from '../src/data/yeotContent';

function sendJson(
  res: ServerResponse,
  statusCode: number,
  payload: unknown,
  cacheControl = 'public, max-age=300, s-maxage=3600'
): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', cacheControl);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(payload));
}

export default function handler(req: IncomingMessage, res: ServerResponse): void {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    sendJson(res, 405, { error: 'Method Not Allowed' }, 'no-store');
    return;
  }

  const requestUrl = new URL(req.url ?? '/api/content', 'http://localhost');
  const includeAnswers = requestUrl.searchParams.get('includeAnswers') !== 'false';

  const quiz = includeAnswers
    ? QUIZ_QUESTIONS
    : QUIZ_QUESTIONS.map(({ id, statement }) => ({ id, statement }));

  sendJson(res, 200, {
    stories: STORY_CARDS,
    quiz,
    expressions: ENGLISH_EXPRESSIONS,
  });
}
