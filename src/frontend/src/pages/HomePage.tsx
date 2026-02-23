import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Activity, BarChart3, Video, FileText, Zap } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Activity,
      title: '33-Point Skeletal Tracking',
      description: 'Advanced AI-powered pose estimation using MediaPipe technology',
    },
    {
      icon: Zap,
      title: 'Bowling Analysis',
      description: 'Release point, high point detection, and speed radar calculations',
    },
    {
      icon: BarChart3,
      title: 'Batting Metrics',
      description: 'Head stability, bat speed, bat path, and stance analysis',
    },
    {
      icon: Video,
      title: 'Frame-by-Frame Analysis',
      description: 'Slow-motion scrubber for detailed biomechanical review',
    },
    {
      icon: FileText,
      title: 'PDF Reports',
      description: 'Export comprehensive analysis reports with color-coded metrics',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-chart-1 via-chart-2 to-chart-3 bg-clip-text text-transparent">
            Professional Cricket Biomechanics Analysis
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Analyze bowling and batting techniques with AI-powered pose estimation. Get detailed insights into your
            cricket performance with professional-grade metrics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => navigate({ to: '/upload' })} className="text-lg px-8">
              <Upload className="w-5 h-5 mr-2" />
              Start Analysis
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate({ to: '/dashboard' })} className="text-lg px-8">
              <BarChart3 className="w-5 h-5 mr-2" />
              View Dashboard
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card/50 backdrop-blur-sm border-border hover:border-chart-1 transition-all">
              <CardHeader>
                <feature.icon className="w-12 h-12 text-chart-1 mb-4" />
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-gradient-to-br from-card to-accent/20 border-chart-1">
          <CardHeader>
            <CardTitle className="text-2xl">How It Works</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-chart-1 text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  1
                </div>
                <h3 className="font-semibold mb-2">Upload Video</h3>
                <p className="text-sm text-muted-foreground">Upload or record your cricket action</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-chart-2 text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  2
                </div>
                <h3 className="font-semibold mb-2">AI Processing</h3>
                <p className="text-sm text-muted-foreground">33-point skeletal tracking analyzes movement</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-chart-3 text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  3
                </div>
                <h3 className="font-semibold mb-2">View Metrics</h3>
                <p className="text-sm text-muted-foreground">Color-coded dashboard shows technique quality</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-chart-4 text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  4
                </div>
                <h3 className="font-semibold mb-2">Export Report</h3>
                <p className="text-sm text-muted-foreground">Download comprehensive PDF analysis</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
