import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Video, Square, Camera, AlertCircle, Loader2 } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useCamera } from '@/camera/useCamera';
import { useUploadVideo } from '@/hooks/useQueries';
import { ExternalBlob } from '@/backend';

export default function VideoRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const navigate = useNavigate();
  const uploadVideoMutation = useUploadVideo();

  const { isActive, isSupported, error, isLoading, startCamera, stopCamera, videoRef, canvasRef } = useCamera({
    facingMode: 'environment',
    width: 1280,
    height: 720,
  });

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingDuration(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleStartRecording = async () => {
    if (!videoRef.current || !videoRef.current.srcObject) return;

    const stream = videoRef.current.srcObject as MediaStream;
    const recorder = new MediaRecorder(stream, {
      mimeType: 'video/webm;codecs=vp9',
    });

    const chunks: Blob[] = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunks.push(e.data);
      }
    };

    recorder.onstop = () => {
      setRecordedChunks(chunks);
    };

    recorder.start();
    setMediaRecorder(recorder);
    setIsRecording(true);
  };

  const handleStopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop();
      setIsRecording(false);
    }
  };

  const handleUploadRecording = async () => {
    if (recordedChunks.length === 0) return;

    try {
      setIsUploading(true);
      const videoBlob = new Blob(recordedChunks, { type: 'video/webm' });
      const arrayBuffer = await videoBlob.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

      const blob = ExternalBlob.fromBytes(uint8Array);

      const videoId = `recording-${Date.now()}`;
      const metadata = {
        title: `Recording ${new Date().toLocaleString()}`,
        duration: BigInt(recordingDuration),
        fileSize: BigInt(videoBlob.size),
      };

      await uploadVideoMutation.mutateAsync({ id: videoId, video: blob, metadata });

      await stopCamera();
      navigate({ to: '/dashboard' });
    } catch (err) {
      console.error('Upload failed:', err);
    } finally {
      setIsUploading(false);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (isSupported === false) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>Camera is not supported in your browser.</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      <div className="relative aspect-video bg-accent rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
          style={{ display: isActive ? 'block' : 'none' }}
        />
        <canvas ref={canvasRef} className="hidden" />

        {!isActive && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Camera className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Camera preview will appear here</p>
            </div>
          </div>
        )}

        {isRecording && (
          <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-4 py-2 rounded-full flex items-center gap-2 animate-pulse">
            <div className="w-3 h-3 bg-white rounded-full" />
            <span className="font-mono font-bold">{formatDuration(recordingDuration)}</span>
          </div>
        )}
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col gap-3">
        {!isActive && !recordedChunks.length && (
          <Button onClick={startCamera} disabled={isLoading} size="lg" className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Initializing Camera...
              </>
            ) : (
              <>
                <Camera className="w-5 h-5 mr-2" />
                Enable Camera
              </>
            )}
          </Button>
        )}

        {isActive && !isRecording && !recordedChunks.length && (
          <Button onClick={handleStartRecording} disabled={isLoading} size="lg" className="w-full">
            <Video className="w-5 h-5 mr-2" />
            Start Recording
          </Button>
        )}

        {isRecording && (
          <Button onClick={handleStopRecording} variant="destructive" size="lg" className="w-full">
            <Square className="w-5 h-5 mr-2" />
            Stop Recording
          </Button>
        )}

        {recordedChunks.length > 0 && (
          <div className="flex gap-3">
            <Button
              onClick={() => {
                setRecordedChunks([]);
                setRecordingDuration(0);
              }}
              variant="outline"
              size="lg"
              className="flex-1"
            >
              Record Again
            </Button>
            <Button onClick={handleUploadRecording} disabled={isUploading} size="lg" className="flex-1">
              {isUploading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>Upload & Analyze</>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
