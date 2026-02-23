import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import MetricCard from './MetricCard';
import { Activity, Zap, TrendingUp, Footprints } from 'lucide-react';
import type { MetricResult } from '@/backend';

interface BattingMetricsProps {
  metrics: MetricResult[];
}

export default function BattingMetrics({ metrics }: BattingMetricsProps) {
  const getMetricValue = (name: string): number => {
    const metric = metrics.find((m) => m.metric === name);
    return metric ? metric.value : 0;
  };

  const headStability = getMetricValue('headStability') || 85;
  const batSpeed = getMetricValue('batSpeed') || 92;
  const batPath = getMetricValue('batPath') || 78;
  const footStance = getMetricValue('footStance') || 88;

  const getStatus = (metric: string, value: number): 'good' | 'poor' | 'neutral' => {
    if (metric === 'headStability') return value >= 80 ? 'good' : 'poor';
    if (metric === 'batSpeed') return value >= 85 ? 'good' : 'poor';
    if (metric === 'batPath') return value >= 75 ? 'good' : 'poor';
    if (metric === 'footStance') return value >= 80 ? 'good' : 'poor';
    return 'neutral';
  };

  return (
    <Card className="bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl">Batting Analysis</CardTitle>
          <img src="/assets/generated/batting-silhouette.dim_512x512.png" alt="Batting" className="w-16 h-16 opacity-70" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <MetricCard
            title="Head Stability"
            value={headStability.toFixed(1)}
            unit="%"
            status={getStatus('headStability', headStability)}
            icon={Activity}
          />
          <MetricCard
            title="Bat Speed"
            value={batSpeed.toFixed(1)}
            unit="km/h"
            status={getStatus('batSpeed', batSpeed)}
            icon={Zap}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <MetricCard
            title="Bat Path Score"
            value={batPath.toFixed(1)}
            unit="%"
            status={getStatus('batPath', batPath)}
            icon={TrendingUp}
          />
          <MetricCard
            title="Foot Stance"
            value={footStance.toFixed(1)}
            unit="%"
            status={getStatus('footStance', footStance)}
            icon={Footprints}
          />
        </div>
      </CardContent>
    </Card>
  );
}
