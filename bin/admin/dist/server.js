"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const schemas_1 = require("./schemas");
const intake_1 = require("./intake");
const ai_1 = require("./ai");
const resources_1 = require("./resources");
const camera_1 = require("./camera");
const rtsp_cameras_1 = require("./servers/rtsp-cameras");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
const port = process.env.PORT || 3001;
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});
app.post('/api/intake', async (req, res) => {
    try {
        const input = schemas_1.intakeSchema.parse(req.body);
        const result = await (0, intake_1.saveIntake)(input);
        res.json(result);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.post('/api/assist', async (req, res) => {
    try {
        const input = schemas_1.assistSchema.parse(req.body);
        const result = await (0, ai_1.generateAssistResponse)(input);
        res.json(result);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.post('/api/resources/search', async (req, res) => {
    try {
        const input = schemas_1.resourceSearchSchema.parse(req.body);
        const result = await (0, resources_1.runResourceSearch)(input);
        res.json(result);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.get('/api/cameras/stats', async (req, res) => {
    try {
        const stats = await (0, camera_1.getCameraStats)();
        res.json(stats);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.get('/api/cameras', async (req, res) => {
    try {
        const activeOnly = req.query.activeOnly === 'true';
        const cameras = await (0, camera_1.listCameras)({ activeOnly });
        res.json(cameras);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.post('/api/cameras', async (req, res) => {
    try {
        const input = schemas_1.createCameraSchema.parse(req.body);
        const camera = await (0, camera_1.createCamera)(input);
        res.status(201).json(camera);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.get('/api/cameras/:id', async (req, res) => {
    try {
        const camera = await (0, camera_1.getCameraById)(req.params.id);
        if (!camera) {
            res.status(404).json({ error: 'Camera not found' });
            return;
        }
        res.json(camera);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.patch('/api/cameras/:id', async (req, res) => {
    try {
        const updates = schemas_1.updateCameraSchema.parse(req.body);
        const camera = await (0, camera_1.updateCamera)(req.params.id, updates);
        res.json(camera);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.delete('/api/cameras/:id', async (req, res) => {
    try {
        const camera = await (0, camera_1.deleteCamera)(req.params.id);
        res.json(camera);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.post('/api/cameras/:id/toggle', async (req, res) => {
    try {
        const { isActive } = schemas_1.toggleCameraSchema.parse(req.body);
        const camera = await (0, camera_1.toggleCamera)(req.params.id, isActive);
        res.json(camera);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.get('/api/cameras/:id/stream-url', async (req, res) => {
    try {
        const includeAuth = req.query.includeAuth === 'true';
        const result = await (0, camera_1.getCameraStreamUrl)(req.params.id, includeAuth);
        if (!result) {
            res.status(404).json({ error: 'Camera not found' });
            return;
        }
        res.json(result);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.post('/api/cameras/:id/test', async (req, res) => {
    try {
        const result = await (0, camera_1.testCameraConnection)(req.params.id);
        res.json(result);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
app.use('/mcp/rtsp-cameras', rtsp_cameras_1.rtspCamerasMcpRouter);
app.listen(port, () => {
    console.log(`Admin shared server listening at http://localhost:${port}`);
});
