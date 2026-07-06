import express from 'express';
import dotenv from 'dotenv';
import { intakeSchema, assistSchema, resourceSearchSchema } from './schemas';
import { saveIntake } from './intake';
import { generateAssistResponse } from './ai';
import { runResourceSearch } from './resources';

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

app.listen(port, () => {
  console.log(`Admin shared server listening at http://localhost:${port}`);
});
