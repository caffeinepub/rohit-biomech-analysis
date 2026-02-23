import { useGetAllVideoAnalyses } from '@/hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useNavigate } from '@tanstack/react-router';
import { Play, AlertCircle, Upload, FileVideo } from 'lucide-react';
import BowlingMetrics from '@/components/BowlingMetrics';
import BattingMetrics from '@/components/BattingMetrics';
import ExportButton from '@/components/ExportButton';

export default function DashboardPage() {
  const { data: analyses, isLoading, error } = useGetAllVideoAnalyses();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-6">
          <Skeleton className="h-12 w-64" />
          <div className="grid md:grid-cols-2 gap-6">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Failed to load analyses. Please try again.</AlertDescription>
        </Alert>
      </div>
    );
  }

  if (!analyses || analyses.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <FileVideo className="w-24 h-24 text-muted-foreground mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">No Analyses Yet</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Upload or record a cricket video to start analyzing your technique
          </p>
          <Button size="lg" onClick={() => navigate({ to: '/upload' })}>
            <Upload className="w-5 h-5 mr-2" />
            Upload Video
          </Button>
        </div>
      </div>
    );
  }

  const latestAnalysis = analyses[0];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Analysis Dashboard</h1>
            <p className="text-lg text-muted-foreground">
              Viewing: {latestAnalysis.metadata.title}
            </p>
          </div>
          <div className="flex gap-3">
            <ExportButton analysis={latestAnalysis} />
            <Button onClick={() => navigate({ to: `/analysis/${latestAnalysis.id}` })}>
              <Play className="w-4 h-4 mr-2" />
              Detailed Analysis
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <BowlingMetrics metrics={latestAnalysis.metrics} />
          <BattingMetrics metrics={latestAnalysis.metrics} />
        </div>

        {analyses.length > 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Previous Analyses</CardTitle>
              <CardDescription>View your analysis history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analyses.slice(1).map((analysis) => (
                  <div
                    key={analysis.id}
                    className="flex items-center justify-between p-4 bg-accent rounded-lg hover:bg-accent/80 transition-colors cursor-pointer"
                    onClick={() => navigate({ to: `/analysis/${analysis.id}` })}
                  >
                    <div>
                      <p className="font-medium">{analysis.metadata.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {(Number(analysis.metadata.fileSize) / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Play className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
