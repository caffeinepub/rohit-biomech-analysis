import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { CheckCircle, XCircle, LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  status: 'good' | 'poor' | 'neutral';
  icon?: LucideIcon;
  unit?: string;
}

export default function MetricCard({ title, value, status, icon: Icon, unit }: MetricCardProps) {
  const statusColors = {
    good: 'text-green-500 border-green-500/50 bg-green-500/10',
    poor: 'text-destructive border-destructive/50 bg-destructive/10',
    neutral: 'text-chart-1 border-chart-1/50 bg-chart-1/10',
  };

  const StatusIcon = status === 'good' ? CheckCircle : status === 'poor' ? XCircle : null;

  return (
    <Card className={`border-2 ${statusColors[status]} transition-all hover:scale-105`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
          {StatusIcon && <StatusIcon className="w-5 h-5" />}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-3xl font-bold">
              {value}
              {unit && <span className="text-lg ml-1">{unit}</span>}
            </p>
          </div>
          {Icon && <Icon className="w-8 h-8 opacity-50" />}
        </div>
      </CardContent>
    </Card>
  );
}
