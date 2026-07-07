"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCamera = createCamera;
exports.listCameras = listCameras;
exports.getCameraById = getCameraById;
exports.updateCamera = updateCamera;
exports.deleteCamera = deleteCamera;
exports.toggleCamera = toggleCamera;
exports.getCameraStreamUrl = getCameraStreamUrl;
exports.testCameraConnection = testCameraConnection;
exports.getCameraStats = getCameraStats;
const node_net_1 = require("node:net");
const prisma_1 = require("./prisma");
async function createCamera(input) {
    return prisma_1.prisma.camera.create({ data: input });
}
async function listCameras(options) {
    return prisma_1.prisma.camera.findMany({
        where: options?.activeOnly ? { isActive: true } : undefined,
        orderBy: { createdAt: 'asc' }
    });
}
async function getCameraById(cameraId) {
    return prisma_1.prisma.camera.findUnique({ where: { id: cameraId } });
}
async function updateCamera(cameraId, updates) {
    const existing = await prisma_1.prisma.camera.findUnique({ where: { id: cameraId } });
    if (!existing) {
        throw new Error('Camera not found');
    }
    return prisma_1.prisma.camera.update({ where: { id: cameraId }, data: updates });
}
async function deleteCamera(cameraId) {
    const existing = await prisma_1.prisma.camera.findUnique({ where: { id: cameraId } });
    if (!existing) {
        throw new Error('Camera not found');
    }
    return prisma_1.prisma.camera.delete({ where: { id: cameraId } });
}
async function toggleCamera(cameraId, isActive) {
    const existing = await prisma_1.prisma.camera.findUnique({ where: { id: cameraId } });
    if (!existing) {
        throw new Error('Camera not found');
    }
    return prisma_1.prisma.camera.update({ where: { id: cameraId }, data: { isActive } });
}
async function getCameraStreamUrl(cameraId, includeAuth) {
    const camera = await prisma_1.prisma.camera.findUnique({ where: { id: cameraId } });
    if (!camera) {
        return null;
    }
    let url = camera.rtspUrl;
    if (includeAuth && camera.username && camera.password) {
        const urlObj = new URL(url);
        urlObj.username = camera.username;
        urlObj.password = camera.password;
        url = urlObj.toString();
    }
    return {
        cameraId: camera.id,
        name: camera.name,
        url,
        resolution: camera.resolution,
        fps: camera.fps
    };
}
async function testCameraConnection(cameraId) {
    const camera = await prisma_1.prisma.camera.findUnique({ where: { id: cameraId } });
    if (!camera) {
        throw new Error('Camera not found');
    }
    let host;
    let port;
    try {
        const parsed = new URL(camera.rtspUrl);
        host = parsed.hostname;
        port = parsed.port ? Number(parsed.port) : 554;
    }
    catch {
        return { cameraId: camera.id, reachable: false, error: 'Could not parse RTSP URL' };
    }
    if (!host) {
        return { cameraId: camera.id, reachable: false, error: 'RTSP URL has no host' };
    }
    const startedAt = Date.now();
    const timeoutMs = 5000;
    return new Promise((resolve) => {
        const socket = new node_net_1.Socket();
        const finish = (result) => {
            socket.destroy();
            resolve({ cameraId: camera.id, host, port, ...result });
        };
        socket.setTimeout(timeoutMs);
        socket.once('connect', () => finish({ reachable: true, latencyMs: Date.now() - startedAt }));
        socket.once('timeout', () => finish({ reachable: false, error: `Connection timed out after ${timeoutMs}ms` }));
        socket.once('error', (error) => finish({ reachable: false, error: error.message }));
        socket.connect(port, host);
    });
}
async function getCameraStats() {
    const cameras = await prisma_1.prisma.camera.findMany();
    const active = cameras.filter((camera) => camera.isActive).length;
    return {
        total: cameras.length,
        active,
        inactive: cameras.length - active,
        resolutions: [...new Set(cameras.map((camera) => camera.resolution))],
        locations: [...new Set(cameras.map((camera) => camera.location))]
    };
}
