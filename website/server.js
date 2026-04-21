const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const { MongoClient } = require('mongodb');

const rootDir = __dirname;
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const dbName = process.env.MONGO_DB || 'placement_prep';
const port = process.env.PORT || 3000;

const client = new MongoClient(mongoUri, {
  serverApi: { version: '1', strict: true, deprecationErrors: true }
});

function sendJSON(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(body);
}

function parseJSONBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      if (!body || !body.trim()) {
        resolve({});
        return;
      }

      const contentType = (req.headers['content-type'] || '').toLowerCase();
      if (contentType.includes('application/x-www-form-urlencoded')) {
        const params = new URLSearchParams(body);
        const result = {};
        for (const [key, value] of params.entries()) {
          result[key] = value;
        }
        resolve(result);
        return;
      }

      try {
        resolve(JSON.parse(body));
      } catch (error) {
        console.error('Invalid JSON request body:', body);
        reject(error);
      }
    });
    req.on('error', reject);
  });
}

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.pdf': 'application/pdf',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.ico': 'image/x-icon'
  };
  return types[ext] || 'application/octet-stream';
}

function serveStatic(req, res) {
  let parsedUrl = url.parse(req.url);
  let pathname = parsedUrl.pathname;
  if (pathname === '/') {
    pathname = '/index.html';
  }
  const safePath = path.normalize(decodeURIComponent(pathname)).replace(/^\.\.+/, '');
  const filePath = path.join(rootDir, safePath);

  if (!filePath.startsWith(rootDir)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    res.writeHead(200, { 'Content-Type': getContentType(filePath) });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
}

function getUserCollection() {
  return client.db(dbName).collection('users');
}

async function ensureDatabase() {
  const db = client.db(dbName);
  const collections = await db.listCollections({ name: 'users' }).toArray();
  if (!collections.length) {
    await db.createCollection('users');
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    console.log(`Created users collection in database: ${dbName}`);
  }
}

async function handleApi(req, res) {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  if (req.method === 'OPTIONS') {
    sendJSON(res, 204, {});
    return;
  }

  if (pathname === '/api/signup' && req.method === 'POST') {
    try {
      const body = await parseJSONBody(req);
      const email = (body.email || '').trim().toLowerCase();
      const name = (body.name || '').trim();
      const password = body.password || '';

      if (!name || !email || !password) {
        sendJSON(res, 400, { message: 'Name, email, and password are required.' });
        return;
      }

      const users = getUserCollection();
      const existing = await users.findOne({ email });
      if (existing) {
        sendJSON(res, 409, { message: 'An account with this email already exists.' });
        return;
      }

      const userDoc = {
        email,
        name,
        password,
        completedCourses: []
      };
      await users.insertOne(userDoc);
      sendJSON(res, 201, { email, name });
    } catch (error) {
      console.error('Signup error:', error);
      sendJSON(res, 400, { message: 'Invalid request body.' });
    }
    return;
  }

  if (pathname === '/api/login' && req.method === 'POST') {
    try {
      const body = await parseJSONBody(req);
      const email = (body.email || '').trim().toLowerCase();
      const password = body.password || '';
      const users = getUserCollection();
      const user = await users.findOne({ email });

      if (!user || user.password !== password) {
        sendJSON(res, 401, { message: 'Invalid email or password.' });
        return;
      }

      sendJSON(res, 200, { email, name: user.name, completedCourses: user.completedCourses || [] });
    } catch (error) {
      console.error('Login error:', error);
      sendJSON(res, 400, { message: 'Invalid request body.' });
    }
    return;
  }

  if (pathname === '/api/profile' && req.method === 'GET') {
    const email = (parsedUrl.query.email || '').trim().toLowerCase();
    if (!email) {
      sendJSON(res, 400, { message: 'Email is required.' });
      return;
    }

    const users = getUserCollection();
    const user = await users.findOne({ email });
    if (!user) {
      sendJSON(res, 404, { message: 'User not found.' });
      return;
    }

    sendJSON(res, 200, {
      email,
      name: user.name,
      completedCourses: user.completedCourses || []
    });
    return;
  }

  if (pathname === '/api/complete-course' && req.method === 'POST') {
    try {
      const body = await parseJSONBody(req);
      const email = (body.email || '').trim().toLowerCase();
      const topic = (body.topic || '').trim();

      if (!email || !topic) {
        sendJSON(res, 400, { message: 'Email and topic are required.' });
        return;
      }

      const users = getUserCollection();
      const update = await users.findOneAndUpdate(
        { email },
        { $addToSet: { completedCourses: topic } },
        { returnDocument: 'after' }
      );

      if (!update.value) {
        sendJSON(res, 404, { message: 'User not found.' });
        return;
      }

      sendJSON(res, 200, { completedCourses: update.value.completedCourses || [] });
    } catch (error) {
      console.error('Complete-course error:', error);
      sendJSON(res, 400, { message: 'Invalid request body.' });
    }
    return;
  }

  serveStatic(req, res);
}

async function startServer() {
  try {
    await client.connect();
    console.log(`Connected to MongoDB at ${mongoUri}`);
    console.log(`Using MongoDB database: ${dbName}`);
    await ensureDatabase();
    const server = http.createServer((req, res) => {
      if (req.url.startsWith('/api/')) {
        handleApi(req, res).catch(error => {
          console.error('API error:', error);
          sendJSON(res, 500, { message: 'Internal server error.' });
        });
        return;
      }
      serveStatic(req, res);
    });

    server.listen(port, () => {
      console.log(`Placement Prep backend running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
