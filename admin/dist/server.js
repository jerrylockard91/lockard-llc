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
app.listen(port, () => {
    console.log(`Admin shared server listening at http://localhost:${port}`);
});
