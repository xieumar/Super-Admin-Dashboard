import { Card, CardContent } from './ui/card';
import { Users, UserPlus, CreditCard, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from './ui/utils';

const metrics = [
  {
    label: 'Total Users',
    value: '12,458',
    change: '+12.5%',
    trend: 'up',
    icon: Users,
    color: 'text-chart-1',
  },
  {
    label: 'New Users Today',
    value: '324',
    change: '+8.2%',
    trend: 'up',
    icon: UserPlus,
    color: 'text-chart-2',
  },
  {
    label: 'Total Credits Issued',
    value: '1.2M',
    change: '+15.3%',
    trend: 'up',
    icon: CreditCard,
    color: 'text-chart-3',
  },
  {
    label: 'Active Sessions',
    value: '2,847',
    change: '-3.1%',
    trend: 'down',
    icon: TrendingUp,
    color: 'text-chart-4',
  },
];

export function MetricsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card 
            key={metric.label} 
            className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200 hover:border-border"
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-muted-foreground text-sm mb-1">
                    {metric.label}
                  </p>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl tracking-tight text-foreground">
                      {metric.value}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {metric.trend === 'up' ? (
                      <ArrowUp className="size-3.5 text-chart-4" />
                    ) : (
                      <ArrowDown className="size-3.5 text-destructive" />
                    )}
                    <span 
                      className={cn(
                        "text-sm",
                        metric.trend === 'up' ? 'text-chart-4' : 'text-destructive'
                      )}
                    >
                      {metric.change}
                    </span>
                    <span className="text-muted-foreground text-sm">vs last week</span>
                  </div>
                </div>
                <div className={cn(
                  "size-12 rounded-xl bg-muted/50 flex items-center justify-center flex-shrink-0",
                  metric.color
                )}>
                  <Icon className="size-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
