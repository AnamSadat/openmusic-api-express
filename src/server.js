import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import logger from 'morgan';

dotenv.config();

const app = express();
const startTime = Date.now();
const port = process.env.PORT || 3000;
const host = process.env.HOST || 'localhost';

app.use(express.json());
app.use(
  cors({
    origin: true,
  }),
);
app.use(logger('dev'));

app.get('/', (_, res) => {
  res.json({
    message: 'Server running is successfully!!!',
  });
});

app.get('/health', (_, res) => {
  const requestStart = performance.now();

  const uptime = Date.now() - startTime;
  const seconds = Math.floor(uptime / 1000) % 60;
  const minutes = Math.floor(uptime / (1000 * 60)) % 60;
  const hours = Math.floor(uptime / (1000 * 60 * 60));

  const memory = process.memoryUsage();
  const latency = performance.now() - requestStart;

  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: `${hours}h ${minutes}m ${seconds}s`,
    latency: `${latency.toFixed(2)} ms`,
    memory: {
      heapUsed: `${Math.round(memory.heapUsed / 1024 / 1024)} MB`,
      heapTotal: `${Math.round(memory.heapTotal / 1024 / 1024)} MB`,
    },
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://${host}:${port}`);
});
