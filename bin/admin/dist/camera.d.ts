import type { CreateCameraInput, UpdateCameraInput } from './schemas';
export type ConnectionTestResult = {
    cameraId: string;
    host?: string;
    port?: number;
    reachable: boolean;
    latencyMs?: number;
    error?: string;
};
export declare function createCamera(input: CreateCameraInput): Promise<{
    name: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    location: string;
    rtspUrl: string;
    username: string | null;
    password: string | null;
    resolution: string;
    fps: number;
    isActive: boolean;
}>;
export declare function listCameras(options?: {
    activeOnly?: boolean;
}): Promise<{
    name: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    location: string;
    rtspUrl: string;
    username: string | null;
    password: string | null;
    resolution: string;
    fps: number;
    isActive: boolean;
}[]>;
export declare function getCameraById(cameraId: string): Promise<{
    name: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    location: string;
    rtspUrl: string;
    username: string | null;
    password: string | null;
    resolution: string;
    fps: number;
    isActive: boolean;
} | null>;
export declare function updateCamera(cameraId: string, updates: UpdateCameraInput): Promise<{
    name: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    location: string;
    rtspUrl: string;
    username: string | null;
    password: string | null;
    resolution: string;
    fps: number;
    isActive: boolean;
}>;
export declare function deleteCamera(cameraId: string): Promise<{
    name: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    location: string;
    rtspUrl: string;
    username: string | null;
    password: string | null;
    resolution: string;
    fps: number;
    isActive: boolean;
}>;
export declare function toggleCamera(cameraId: string, isActive: boolean): Promise<{
    name: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    location: string;
    rtspUrl: string;
    username: string | null;
    password: string | null;
    resolution: string;
    fps: number;
    isActive: boolean;
}>;
export declare function getCameraStreamUrl(cameraId: string, includeAuth?: boolean): Promise<{
    cameraId: string;
    name: string;
    url: string;
    resolution: string;
    fps: number;
} | null>;
export declare function testCameraConnection(cameraId: string): Promise<ConnectionTestResult>;
export declare function getCameraStats(): Promise<{
    total: number;
    active: number;
    inactive: number;
    resolutions: string[];
    locations: string[];
}>;
