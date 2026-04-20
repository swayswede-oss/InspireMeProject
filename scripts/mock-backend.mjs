import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, '..', 'db.json');
const db = JSON.parse(readFileSync(dbPath, 'utf8'));

const users = Array.isArray(db.users) ? [...db.users] : [];
const lessons = Array.isArray(db.lessons) ? [...db.lessons] : [];

const jsonHeaders = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
};

function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, jsonHeaders);
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];

    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch (error) {
        reject(error);
      }
    });
    req.on('error', reject);
  });
}

function createToken(user) {
  return `mock-token.${Buffer.from(JSON.stringify({ email: user.email, role: user.role }), 'utf8').toString('base64url')}`;
}

function getAuthUser(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.slice('Bearer '.length);
  if (!token.startsWith('mock-token.')) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(token.slice('mock-token.'.length), 'base64url').toString('utf8'));
    return users.find((user) => user.email === payload.email && user.role === payload.role) ?? null;
  } catch {
    return null;
  }
}

function requireAuth(req, res) {
  const user = getAuthUser(req);
  if (!user) {
    sendJson(res, 401, { message: 'Unauthorized' });
    return null;
  }

  return user;
}

const server = createServer(async (req, res) => {
  if (!req.url) {
    sendJson(res, 400, { message: 'Missing request URL' });
    return;
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204, jsonHeaders);
    res.end();
    return;
  }

  const url = new URL(req.url, 'http://localhost:8080');
  const { pathname } = url;

  if (req.method === 'GET' && pathname === '/') {
    sendJson(res, 200, { message: 'Mock backend is running.' });
    return;
  }

  if (req.method === 'POST' && pathname === '/auth/login') {
    try {
      const body = await readBody(req);
      const identity = String(body.email || body.username || '').trim().toLowerCase();
      const password = String(body.password || '').trim();

      if (!identity || !password) {
        sendJson(res, 400, { message: 'Email and password are required.' });
        return;
      }

      const user = users.find((entry) => String(entry.email).toLowerCase() === identity);
      if (!user) {
        sendJson(res, 401, { message: 'Invalid credentials.' });
        return;
      }

      sendJson(res, 200, {
        token: createToken(user),
        email: user.email,
        username: user.email,
        role: user.role,
      });
      return;
    } catch {
      sendJson(res, 400, { message: 'Invalid JSON body.' });
      return;
    }
  }

  if (req.method === 'GET' && pathname === '/api/test/secure') {
    const user = requireAuth(req, res);
    if (!user) {
      return;
    }

    sendJson(res, 200, {
      message: `Connected as ${user.role}.`,
      user: user.email,
    });
    return;
  }

  if (req.method === 'GET' && pathname === '/api/test/teacher-only') {
    const user = requireAuth(req, res);
    if (!user) {
      return;
    }

    if (user.role !== 'TEACHER') {
      sendJson(res, 403, { message: 'Teacher access required.' });
      return;
    }

    sendJson(res, 200, {
      message: 'Teacher-only backend route verified.',
      user: user.email,
    });
    return;
  }

  if (req.method === 'GET' && pathname === '/api/lessons') {
    const user = requireAuth(req, res);
    if (!user) {
      return;
    }

    sendJson(res, 200, lessons);
    return;
  }

  if (req.method === 'GET' && pathname.startsWith('/api/lessons/student/')) {
    const user = requireAuth(req, res);
    if (!user) {
      return;
    }

    const studentId = pathname.split('/').pop();
    sendJson(res, 200, lessons.filter((lesson) => lesson.studentId === studentId));
    return;
  }

  if (req.method === 'GET' && pathname.startsWith('/api/lessons/teacher/')) {
    const user = requireAuth(req, res);
    if (!user) {
      return;
    }

    const teacherId = pathname.split('/').pop();
    sendJson(res, 200, lessons.filter((lesson) => lesson.teacherId === teacherId));
    return;
  }

  if (req.method === 'GET' && pathname.startsWith('/api/lessons/')) {
    const user = requireAuth(req, res);
    if (!user) {
      return;
    }

    const lessonId = pathname.split('/').pop();
    const lesson = lessons.find((entry) => entry.id === lessonId);

    if (!lesson) {
      sendJson(res, 404, { message: 'Lesson not found.' });
      return;
    }

    sendJson(res, 200, lesson);
    return;
  }

  if (req.method === 'POST' && pathname === '/api/lessons/schedule') {
    const user = requireAuth(req, res);
    if (!user) {
      return;
    }

    try {
      const body = await readBody(req);
      const lesson = {
        id: `l${Date.now()}`,
        teacherId: body.teacherId,
        studentId: body.studentId,
        scheduledAt: body.scheduledAt,
        durationMinutes: Number(body.durationMinutes),
        status: 'SCHEDULED',
      };
      lessons.push(lesson);
      sendJson(res, 201, lesson);
      return;
    } catch {
      sendJson(res, 400, { message: 'Invalid JSON body.' });
      return;
    }
  }

  if (req.method === 'DELETE' && pathname.startsWith('/api/lessons/')) {
    const user = requireAuth(req, res);
    if (!user) {
      return;
    }

    const lessonId = pathname.split('/').pop();
    const index = lessons.findIndex((entry) => entry.id === lessonId);

    if (index === -1) {
      sendJson(res, 404, { message: 'Lesson not found.' });
      return;
    }

    lessons.splice(index, 1);
    res.writeHead(204, jsonHeaders);
    res.end();
    return;
  }

  sendJson(res, 404, { message: 'Not found.' });
});

server.listen(8080, () => {
  console.log('Mock backend listening on http://localhost:8080');
  console.log('Available users: boss1@inspireme.local, student1@inspireme.local, teacher1@inspireme.local, admin1@inspireme.local');
  console.log('Use any non-empty password to log in.');
});