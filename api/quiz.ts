import type { IncomingMessage, ServerResponse } from 'node:http';
import { QUIZ_QUESTIONS } from '../src/data/yeotContent';

type AnswerChoice = 'myth' | 'fact';

interface RequestWithBody extends IncomingMessage {
  body?: unknown;
}

const MAX_BODY_BYTES = 16 * 1024;

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: RequestWithBody): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        throw new Error('PAYLOAD_TOO_LARGE');
      }
      return JSON.parse(req.body);
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buffer.length;
    if (totalBytes > MAX_BODY_BYTES) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(buffer);
  }

  if (chunks.length === 0) {
    return null;
  }

  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidChoice(value: unknown): value is AnswerChoice {
  return value === 'myth' || value === 'fact';
}

export default async function handler(
  req: RequestWithBody,
  res: ServerResponse
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'Method Not Allowed' });
    return;
  }

  let parsedBody: unknown;
  try {
    parsedBody = await readJsonBody(req);
  } catch (err) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { error: 'Request body is too large.' });
      return;
    }
    sendJson(res, 400, { error: 'Invalid JSON request body.' });
    return;
  }

  if (!isPlainObject(parsedBody) || !isPlainObject(parsedBody.answers)) {
    sendJson(res, 400, {
      error: 'Expected a JSON object with an "answers" map.',
    });
    return;
  }

  const submittedAnswers = parsedBody.answers;

  for (const question of QUIZ_QUESTIONS) {
    const rawChoice = Object.prototype.hasOwnProperty.call(
      submittedAnswers,
      question.id
    )
      ? submittedAnswers[question.id]
      : undefined;

    if (rawChoice !== undefined && !isValidChoice(rawChoice)) {
      sendJson(res, 400, {
        error: `Answer for "${question.id}" must be "myth" or "fact".`,
      });
      return;
    }
  }

  let score = 0;
  const results = QUIZ_QUESTIONS.map((question) => {
    const userAnswer = Object.prototype.hasOwnProperty.call(
      submittedAnswers,
      question.id
    )
      ? (submittedAnswers[question.id] as AnswerChoice | undefined)
      : undefined;

    const correct = userAnswer === question.correctAnswer;
    if (correct) {
      score += 1;
    }

    return {
      id: question.id,
      userAnswer: userAnswer ?? null,
      correctAnswer: question.correctAnswer,
      correct,
      explanation: question.explanation,
    };
  });

  const total = QUIZ_QUESTIONS.length;
  sendJson(res, 200, {
    score,
    total,
    percentage: Math.round((score / total) * 100),
    results,
  });
}
