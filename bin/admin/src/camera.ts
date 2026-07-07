import { Socket } from 'node:net';

import { prisma } from './prisma';
import type { CreateCameraInput, UpdateCameraInput } from './schemas';

export type ConnectionTestResult = {
  cameraId: string;
  host?: string;
  port?: number;
  reachable: boolean;
  latencyMs?: number;
  error?: string;
};

export async function createCamera(input: CreateCameraInput) {
  return prisma.camera.create({ data: input });
}

export async function listCameras(options?: { activeOnly?: boolean }) {
  return prisma.camera.findMany({
    where: options?.activeOnly ? { isActive: true } : undefined,
    orderBy: { createdAt: 'asc' }
  });
}

export async function getCameraById(cameraId: string) {
  return prisma.camera.findUnique({ where: { id: cameraId } });
}

export async function updateCamera(cameraId: string, updates: UpdateCameraInput) {
  const existing = await prisma.camera.findUnique({ where: { id: cameraId } });
  if (!existing) {
    throw new Error('Camera not found');
  }
  return prisma.camera.update({ where: { id: cameraId }, data: updates });
}

export async function deleteCamera(cameraId: string) {
  const existing = await prisma.camera.findUnique({ where: { id: cameraId } });
  if (!existing) {
    throw new Error('Camera not found');
  }
  return prisma.camera.delete({ where: { id: cameraId } });
}

export async function toggleCamera(cameraId: string, isActive: boolean) {
  const existing = await prisma.camera.findUnique({ where: { id: cameraId } });
  if (!existing) {
    throw new Error('Camera not found');
  }
  return prisma.camera.update({ where: { id: cameraId }, data: { isActive } });
}

export async function getCameraStreamUrl(cameraId: string, includeAuth?: boolean) {
  const camera = await prisma.camera.findUnique({ where: { id: cameraId } });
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

export async function testCameraConnection(cameraId: string): Promise<ConnectionTestResult> {
  const camera = await prisma.camera.findUnique({ where: { id: cameraId } });
  if (!camera) {
    throw new Error('Camera not found');
  }

  let host: string;
  let port: number;
  try {
    const parsed = new URL(camera.rtspUrl);
    host = parsed.hostname;
    port = parsed.port ? Number(parsed.port) : 554;
  } catch {
    return { cameraId: camera.id, reachable: false, error: 'Could not parse RTSP URL' };
  }

  if (!host) {
    return { cameraId: camera.id, reachable: false, error: 'RTSP URL has no host' };
  }

  const startedAt = Date.now();
  const timeoutMs = 5000;

  return new Promise((resolve) => {
    const socket = new Socket();

    const finish = (result: Omit<ConnectionTestResult, 'cameraId' | 'host' | 'port'>) => {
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

export async function getCameraStats() {
  const cameras = await prisma.camera.findMany();
  const active = cameras.filter((camera) => camera.isActive).length;

  return {
    total: cameras.length,
    active,
    inactive: cameras.length - active,
    resolutions: [...new Set(cameras.map((camera) => camera.resolution))],
    locations: [...new Set(cameras.map((camera) => camera.location))]
  };
}