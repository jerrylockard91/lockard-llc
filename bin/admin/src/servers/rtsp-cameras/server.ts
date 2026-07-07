import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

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
} from '../../camera';
import { createCameraSchema, updateCameraSchema } from '../../schemas';

function ok(payload: Record<string, unknown>): CallToolResult {
  return { content: [{ type: 'text', text: JSON.stringify({ success: true, ...payload }) }] };
}

function fail(error: unknown): CallToolResult {
  const message = error instanceof Error ? error.message : String(error);
  return { isError: true, content: [{ type: 'text', text: JSON.stringify({ success: false, error: message }) }] };
}

export function createRtspCamerasServer() {
  const server = new McpServer({ name: 'rtsp-cameras', version: '1.0.0' });

  server.registerTool(
    'addCamera',
    { description: 'Add a new RTSP camera to the system', inputSchema: createCameraSchema.shape },
    async (args) => {
      const camera = await createCamera(args);
      return ok({ message: `Added ${camera.name}`, camera });
    }
  );

  server.registerTool(
    'listCameras',
    { description: 'List all cameras', inputSchema: { activeOnly: z.boolean().optional() } },
    async ({ activeOnly }) => {
      const cameras = await listCameras({ activeOnly });
      return ok({ count: cameras.length, cameras });
    }
  );

  server.registerTool(
    'getCamera',
    { description: 'Get details of a specific camera', inputSchema: { cameraId: z.string() } },
    async ({ cameraId }) => {
      const camera = await getCameraById(cameraId);
      if (!camera) {
        return fail('Camera not found');
      }
      return ok({ camera });
    }
  );

  server.registerTool(
    'updateCamera',
    {
      description: 'Update camera properties',
      inputSchema: { cameraId: z.string(), updates: updateCameraSchema }
    },
    async ({ cameraId, updates }) => {
      try {
        const camera = await updateCamera(cameraId, updates);
        return ok({ message: 'Updated', camera });
      } catch (error) {
        return fail(error);
      }
    }
  );

  server.registerTool(
    'deleteCamera',
    { description: 'Remove a camera', inputSchema: { cameraId: z.string() } },
    async ({ cameraId }) => {
      try {
        const deleted = await deleteCamera(cameraId);
        return ok({ message: `Deleted ${deleted.name}` });
      } catch (error) {
        return fail(error);
      }
    }
  );

  server.registerTool(
    'toggleCamera',
    {
      description: 'Enable or disable a camera',
      inputSchema: { cameraId: z.string(), isActive: z.boolean() }
    },
    async ({ cameraId, isActive }) => {
      try {
        const camera = await toggleCamera(cameraId, isActive);
        return ok({ message: `${camera.name} is ${isActive ? 'on' : 'off'}`, camera });
      } catch (error) {
        return fail(error);
      }
    }
  );

  server.registerTool(
    'getStreamUrl',
    {
      description: 'Get RTSP stream URL',
      inputSchema: { cameraId: z.string(), includeAuth: z.boolean().optional() }
    },
    async ({ cameraId, includeAuth }) => {
      const result = await getCameraStreamUrl(cameraId, includeAuth);
      if (!result) {
        return fail('Camera not found');
      }
      return ok(result);
    }
  );

  server.registerTool(
    'getStats',
    { description: 'Get system statistics', inputSchema: {} },
    async () => {
      const stats = await getCameraStats();
      return ok({ stats });
    }
  );

  server.registerTool(
    'testConnection',
    {
      description: "Test network reachability of a camera's RTSP endpoint (TCP dial to host:port)",
      inputSchema: { cameraId: z.string() }
    },
    async ({ cameraId }) => {
      try {
        const result = await testCameraConnection(cameraId);
        return ok(result);
      } catch (error) {
        return fail(error);
      }
    }
  );

  return server;
}