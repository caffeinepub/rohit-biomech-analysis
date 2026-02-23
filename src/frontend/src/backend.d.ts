import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface MetricResult {
    metric: string;
    value: number;
}
export interface VideoMetadata {
    title: string;
    duration: bigint;
    fileSize: bigint;
}
export interface VideoAnalysis {
    id: string;
    creator: Principal;
    metrics: Array<MetricResult>;
    video: ExternalBlob;
    metadata: VideoMetadata;
}
export interface backendInterface {
    getAllVideoAnalyses(): Promise<Array<VideoAnalysis>>;
    getUserVideoAnalyses(user: Principal): Promise<Array<VideoAnalysis>>;
    getVideoAnalysis(id: string): Promise<VideoAnalysis>;
    uploadVideo(id: string, video: ExternalBlob, metadata: VideoMetadata): Promise<void>;
}
