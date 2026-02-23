import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import VideoUpload from '@/components/VideoUpload';
import VideoRecorder from '@/components/VideoRecorder';
import { Upload, Video } from 'lucide-react';

export default function UploadPage() {
  const [activeTab, setActiveTab] = useState('upload');

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Upload Cricket Video</h1>
          <p className="text-lg text-muted-foreground">
            Upload an existing video or record a new one for biomechanical analysis
          </p>
        </div>

        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Choose Input Method</CardTitle>
            <CardDescription>Select how you want to provide your cricket action video</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="upload" className="flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Upload Video
                </TabsTrigger>
                <TabsTrigger value="record" className="flex items-center gap-2">
                  <Video className="w-4 h-4" />
                  Record Video
                </TabsTrigger>
              </TabsList>
              <TabsContent value="upload">
                <VideoUpload />
              </TabsContent>
              <TabsContent value="record">
                <VideoRecorder />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
