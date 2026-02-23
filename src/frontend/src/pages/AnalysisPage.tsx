import { useParams } from '@tanstack/react-router';
import { useGetVideoAnalysis } from '@/hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import VideoPlayer from '@/components/VideoPlayer';
import SkeletalOverlay from '@/components/SkeletalOverlay';
import BowlingMetrics from '@/components/BowlingMetrics';
import BattingMetrics from '@/components/BattingMetrics';
import ExportButton from '@/components/ExportButton';

export default function AnalysisPage() {
  const { id } = useParams({ from: '/analysis/$id' });
  const { data: analysis, isLoading, error } = useGetVideoAnalysis(id);
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-6">
          <Skeleton className="h-12 w-64" />
          <Skeleton className="h-96" />
          <div className="grid md:grid-cols-2 gap-6">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Failed to load analysis. Please try again.</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate({ to: '/dashboard' })}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-4xl font-bold">Detailed Analysis</h1>
              <p className="text-lg text-muted-foreground">{analysis.metadata.title}</p>
            </div>
          </div>
          <ExportButton analysis={analysis} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Video Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <VideoPlayer video={analysis.video} />
                <SkeletalOverlay />
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <BowlingMetrics metrics={analysis.metrics} />
            <BattingMetrics metrics={analysis.metrics} />
          </div>
        </div>
      </div>
    </div>
  );
}
