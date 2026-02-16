import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

// Fix for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const buildPath = path.join(__dirname, '../../dist');

// Middleware
app.use(express.json());

app.use(express.static(buildPath));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});