import express from 'express';
import dotenv from 'dotenv';
import { intakeSchema, assistSchema, resourceSearchSchema, createCameraSchema, updateCameraSchema, toggleCameraSchema } from './schemas';
import { saveIntake } from './intake';
import { generateAssistResponse } from './ai';
import { runResourceSearch } from './resources';
import {
  createCamera,
  deleteCamera,
  getCameraById,
  getCameraStats,
  getCameraStreamUrl,
  listCameras,
  testCameraConnection,
  toggleCamera,
  updateCamera
} from './camera';
import { rtspCamerasMcpRouter } from './servers/rtsp-cameras';

dotenv.config();

const app = express();
app.use(express.json());

const port = process.env.PORT || 3001;

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/intake', async (req, res) => {
  try {
    const input = intakeSchema.parse(req.body);
    const result = await saveIntake(input);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/assist', async (req, res) => {
  try {
    const input = assistSchema.parse(req.body);
    const result = await generateAssistResponse(input);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/resources/search', async (req, res) => {
  try {
    const input = resourceSearchSchema.parse(req.body);
    const result = await runResourceSearch(input);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/cameras/stats', async (req, res) => {
  try {
    const stats = await getCameraStats();
    res.json(stats);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/cameras', async (req, res) => {
  try {
    const activeOnly = req.query.activeOnly === 'true';
    const cameras = await listCameras({ activeOnly });
    res.json(cameras);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/cameras', async (req, res) => {
  try {
    const input = createCameraSchema.parse(req.body);
    const camera = await createCamera(input);
    res.status(201).json(camera);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/cameras/:id', async (req, res) => {
  try {
    const camera = await getCameraById(req.params.id);
    if (!camera) {
      res.status(404).json({ error: 'Camera not found' });
      return;
    }
    res.json(camera);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.patch('/api/cameras/:id', async (req, res) => {
  try {
    const updates = updateCameraSchema.parse(req.body);
    const camera = await updateCamera(req.params.id, updates);
    res.json(camera);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/cameras/:id', async (req, res) => {
  try {
    const camera = await deleteCamera(req.params.id);
    res.json(camera);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/cameras/:id/toggle', async (req, res) => {
  try {
    const { isActive } = toggleCameraSchema.parse(req.body);
    const camera = await toggleCamera(req.params.id, isActive);
    res.json(camera);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/cameras/:id/stream-url', async (req, res) => {
  try {
    const includeAuth = req.query.includeAuth === 'true';
    const result = await getCameraStreamUrl(req.params.id, includeAuth);
    if (!result) {
      res.status(404).json({ error: 'Camera not found' });
      return;
    }
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/cameras/:id/test', async (req, res) => {
  try {
    const result = await testCameraConnection(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.use('/mcp/rtsp-cameras', rtspCamerasMcpRouter);

app.listen(port, () => {
  console.log(`Admin shared server listening at http://localhost:${port}`);
});
