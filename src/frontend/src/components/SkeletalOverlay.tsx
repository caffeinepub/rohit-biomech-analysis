import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Info } from 'lucide-react';

export default function SkeletalOverlay() {
  return (
    <Card className="mt-4 bg-accent/50">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Info className="w-5 h-5" />
          Skeletal Tracking
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          33-point skeletal tracking overlay will be displayed during video playback. The AI analyzes body landmarks
          including shoulders, elbows, wrists, hips, knees, and ankles to provide comprehensive biomechanical insights.
        </p>
      </CardContent>
    </Card>
  );
}
