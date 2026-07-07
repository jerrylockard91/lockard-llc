"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRtspCamerasServer = createRtspCamerasServer;
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const zod_1 = require("zod");
const camera_1 = require("../../camera");
const schemas_1 = require("../../schemas");
function ok(payload) {
    return { content: [{ type: 'text', text: JSON.stringify({ success: true, ...payload }) }] };
}
function fail(error) {
    const message = error instanceof Error ? error.message : String(error);
    return { isError: true, content: [{ type: 'text', text: JSON.stringify({ success: false, error: message }) }] };
}
function createRtspCamerasServer() {
    const server = new mcp_js_1.McpServer({ name: 'rtsp-cameras', version: '1.0.0' });
    server.registerTool('addCamera', { description: 'Add a new RTSP camera to the system', inputSchema: schemas_1.createCameraSchema.shape }, async (args) => {
        const camera = await (0, camera_1.createCamera)(args);
        return ok({ message: `Added ${camera.name}`, camera });
    });
    server.registerTool('listCameras', { description: 'List all cameras', inputSchema: { activeOnly: zod_1.z.boolean().optional() } }, async ({ activeOnly }) => {
        const cameras = await (0, camera_1.listCameras)({ activeOnly });
        return ok({ count: cameras.length, cameras });
    });
    server.registerTool('getCamera', { description: 'Get details of a specific camera', inputSchema: { cameraId: zod_1.z.string() } }, async ({ cameraId }) => {
        const camera = await (0, camera_1.getCameraById)(cameraId);
        if (!camera) {
            return fail('Camera not found');
        }
        return ok({ camera });
    });
    server.registerTool('updateCamera', {
        description: 'Update camera properties',
        inputSchema: { cameraId: zod_1.z.string(), updates: schemas_1.updateCameraSchema }
    }, async ({ cameraId, updates }) => {
        try {
            const camera = await (0, camera_1.updateCamera)(cameraId, updates);
            return ok({ message: 'Updated', camera });
        }
        catch (error) {
            return fail(error);
        }
    });
    server.registerTool('deleteCamera', { description: 'Remove a camera', inputSchema: { cameraId: zod_1.z.string() } }, async ({ cameraId }) => {
        try {
            const deleted = await (0, camera_1.deleteCamera)(cameraId);
            return ok({ message: `Deleted ${deleted.name}` });
        }
        catch (error) {
            return fail(error);
        }
    });
    server.registerTool('toggleCamera', {
        description: 'Enable or disable a camera',
        inputSchema: { cameraId: zod_1.z.string(), isActive: zod_1.z.boolean() }
    }, async ({ cameraId, isActive }) => {
        try {
            const camera = await (0, camera_1.toggleCamera)(cameraId, isActive);
            return ok({ message: `${camera.name} is ${isActive ? 'on' : 'off'}`, camera });
        }
        catch (error) {
            return fail(error);
        }
    });
    server.registerTool('getStreamUrl', {
        description: 'Get RTSP stream URL',
        inputSchema: { cameraId: zod_1.z.string(), includeAuth: zod_1.z.boolean().optional() }
    }, async ({ cameraId, includeAuth }) => {
        const result = await (0, camera_1.getCameraStreamUrl)(cameraId, includeAuth);
        if (!result) {
            return fail('Camera not found');
        }
        return ok(result);
    });
    server.registerTool('getStats', { description: 'Get system statistics', inputSchema: {} }, async () => {
        const stats = await (0, camera_1.getCameraStats)();
        return ok({ stats });
    });
    server.registerTool('testConnection', {
        description: "Test network reachability of a camera's RTSP endpoint (TCP dial to host:port)",
        inputSchema: { cameraId: zod_1.z.string() }
    }, async ({ cameraId }) => {
        try {
            const result = await (0, camera_1.testCameraConnection)(cameraId);
            return ok(result);
        }
        catch (error) {
            return fail(error);
        }
    });
    return server;
}
