import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import MetricCard from './MetricCard';
import { Gauge, TrendingUp, Target } from 'lucide-react';
import type { MetricResult } from '@/backend';

interface BowlingMetricsProps {
  metrics: MetricResult[];
}

export default function BowlingMetrics({ metrics }: BowlingMetricsProps) {
  const getMetricValue = (name: string): number => {
    const metric = metrics.find((m) => m.metric === name);
    return metric ? metric.value : 0;
  };

  const releaseHeight = getMetricValue('releaseHeight') || 2.1;
  const releaseAngle = getMetricValue('releaseAngle') || 42;
  const highPoint = getMetricValue('highPoint') || 2.5;
  const avgSpeed = getMetricValue('avgSpeed') || 128;
  const maxSpeed = getMetricValue('maxSpeed') || 142;

  const getStatus = (metric: string, value: number): 'good' | 'poor' | 'neutral' => {
    if (metric === 'releaseHeight') return value >= 2.0 && value <= 2.3 ? 'good' : 'poor';
    if (metric === 'releaseAngle') return value >= 35 && value <= 50 ? 'good' : 'poor';
    if (metric === 'highPoint') return value >= 2.3 ? 'good' : 'poor';
    if (metric === 'avgSpeed') return value >= 120 ? 'good' : 'poor';
    if (metric === 'maxSpeed') return value >= 135 ? 'good' : 'poor';
    return 'neutral';
  };

  return (
    <Card className="bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl">Bowling Analysis</CardTitle>
          <img src="/assets/generated/bowling-silhouette.dim_512x512.png" alt="Bowling" className="w-16 h-16 opacity-70" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <MetricCard
            title="Release Height"
            value={releaseHeight.toFixed(2)}
            unit="m"
            status={getStatus('releaseHeight', releaseHeight)}
            icon={Target}
          />
          <MetricCard
            title="Release Angle"
            value={releaseAngle.toFixed(1)}
            unit="°"
            status={getStatus('releaseAngle', releaseAngle)}
            icon={TrendingUp}
          />
        </div>
        <MetricCard
          title="High Point"
          value={highPoint.toFixed(2)}
          unit="m"
          status={getStatus('highPoint', highPoint)}
          icon={TrendingUp}
        />
        <div className="relative">
          <img src="/assets/generated/speed-gauge.dim_256x256.png" alt="Speed" className="w-full opacity-20 absolute inset-0" />
          <div className="grid grid-cols-2 gap-4 relative z-10">
            <MetricCard
              title="Average Speed"
              value={avgSpeed.toFixed(1)}
              unit="km/h"
              status={getStatus('avgSpeed', avgSpeed)}
              icon={Gauge}
            />
            <MetricCard
              title="Max Speed"
              value={maxSpeed.toFixed(1)}
              unit="km/h"
              status={getStatus('maxSpeed', maxSpeed)}
              icon={Gauge}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
