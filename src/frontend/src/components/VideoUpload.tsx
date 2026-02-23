import { useState, useRef, ChangeEvent } from 'react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { Upload, CheckCircle, AlertCircle, FileVideo } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useUploadVideo } from '@/hooks/useQueries';
import { ExternalBlob } from '@/backend';

export default function VideoUpload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const uploadVideoMutation = useUploadVideo();

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['video/mp4', 'video/quicktime', 'video/x-msvideo', 'video/webm'];
    if (!validTypes.includes(file.type)) {
      setError('Please select a valid video file (MP4, MOV, AVI, or WEBM)');
      return;
    }

    const maxSize = 500 * 1024 * 1024; // 500MB
    if (file.size > maxSize) {
      setError('File size must be less than 500MB');
      return;
    }

    setSelectedFile(file);
    setError(null);
    setUploadProgress(0);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      setError(null);
      const arrayBuffer = await selectedFile.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

      const blob = ExternalBlob.fromBytes(uint8Array).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });

      const videoId = `video-${Date.now()}`;
      const metadata = {
        title: selectedFile.name,
        duration: BigInt(0),
        fileSize: BigInt(selectedFile.size),
      };

      await uploadVideoMutation.mutateAsync({ id: videoId, video: blob, metadata });

      navigate({ to: '/dashboard' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed. Please try again.');
      setUploadProgress(0);
    }
  };

  return (
    <div className="space-y-6">
      <div
        className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-chart-1 transition-colors cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/quicktime,video/x-msvideo,video/webm"
          onChange={handleFileSelect}
          className="hidden"
        />
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center">
            <img src="/assets/generated/cricket-ball-icon.dim_128x128.png" alt="Cricket" className="w-12 h-12" />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Click to upload video</h3>
            <p className="text-sm text-muted-foreground">MP4, MOV, AVI, or WEBM (max 500MB)</p>
          </div>
        </div>
      </div>

      {selectedFile && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-accent rounded-lg">
            <FileVideo className="w-8 h-8 text-chart-1" />
            <div className="flex-1">
              <p className="font-medium">{selectedFile.name}</p>
              <p className="text-sm text-muted-foreground">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
            </div>
            {uploadProgress === 100 && <CheckCircle className="w-6 h-6 text-green-500" />}
          </div>

          {uploadProgress > 0 && uploadProgress < 100 && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Uploading...</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} />
            </div>
          )}

          <Button
            onClick={handleUpload}
            disabled={uploadVideoMutation.isPending || uploadProgress > 0}
            className="w-full"
            size="lg"
          >
            {uploadVideoMutation.isPending ? (
              <>Processing...</>
            ) : (
              <>
                <Upload className="w-5 h-5 mr-2" />
                Upload and Analyze
              </>
            )}
          </Button>
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
