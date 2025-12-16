import { Sidebar } from '../Sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { 
  TrendingUp, 
  Users, 
  Activity, 
  DollarSign,
  Download,
  Calendar
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import type { Page } from '../../App';
import { cn } from '../ui/utils';

interface AnalyticsPageProps {
  onNavigate: (page: Page) => void;
}

const userGrowthData = [
  { month: 'Jan', users: 1200, activeUsers: 980 },
  { month: 'Feb', users: 1890, activeUsers: 1520 },
  { month: 'Mar', users: 2340, activeUsers: 1890 },
  { month: 'Apr', users: 3120, activeUsers: 2450 },
  { month: 'May', users: 4280, activeUsers: 3320 },
  { month: 'Jun', users: 5640, activeUsers: 4280 },
  { month: 'Jul', users: 7230, activeUsers: 5450 },
  { month: 'Aug', users: 8920, activeUsers: 6780 },
  { month: 'Sep', users: 10540, activeUsers: 8120 },
  { month: 'Oct', users: 11280, activeUsers: 8940 },
  { month: 'Nov', users: 11940, activeUsers: 9520 },
  { month: 'Dec', users: 12458, activeUsers: 9880 },
];

const revenueData = [
  { month: 'Jan', revenue: 4200 },
  { month: 'Feb', revenue: 5800 },
  { month: 'Mar', revenue: 7200 },
  { month: 'Apr', revenue: 8900 },
  { month: 'May', revenue: 10500 },
  { month: 'Jun', revenue: 12800 },
  { month: 'Jul', revenue: 14200 },
  { month: 'Aug', revenue: 16500 },
  { month: 'Sep', revenue: 18900 },
  { month: 'Oct', revenue: 20100 },
  { month: 'Nov', revenue: 22400 },
  { month: 'Dec', revenue: 24800 },
];

const activityData = [
  { day: 'Mon', sessions: 1240 },
  { day: 'Tue', sessions: 1580 },
  { day: 'Wed', sessions: 1420 },
  { day: 'Thu', sessions: 1890 },
  { day: 'Fri', sessions: 1650 },
  { day: 'Sat', sessions: 920 },
  { day: 'Sun', sessions: 780 },
];

const deviceData = [
  { name: 'Desktop', value: 4840, color: 'hsl(var(--chart-1))' },
  { name: 'Mobile', value: 6420, color: 'hsl(var(--chart-2))' },
  { name: 'Tablet', value: 1198, color: 'hsl(var(--chart-3))' },
];

export function AnalyticsPage({ onNavigate }: AnalyticsPageProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar currentPage="analytics" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-border bg-[#303073] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl text-white">Analytics Dashboard</h1>
              <p className="text-sm text-white/70">
                Platform insights and performance metrics
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white"
              >
                <Calendar className="size-4 mr-2" />
                Last 30 Days
              </Button>
              <Button
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white"
              >
                <Download className="size-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-muted/30">
          <div className="p-6 space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        Total Revenue
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          $24.8K
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="size-3.5 text-chart-4" />
                        <span className="text-sm text-chart-4">+18.2%</span>
                        <span className="text-sm text-muted-foreground">vs last month</span>
                      </div>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-4/10 flex items-center justify-center text-chart-4">
                      <DollarSign className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        Active Users
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          9,880
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="size-3.5 text-chart-4" />
                        <span className="text-sm text-chart-4">+10.5%</span>
                        <span className="text-sm text-muted-foreground">vs last month</span>
                      </div>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-2/10 flex items-center justify-center text-chart-2">
                      <Users className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        Avg. Session Time
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          18m
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="size-3.5 text-chart-4" />
                        <span className="text-sm text-chart-4">+5.3%</span>
                        <span className="text-sm text-muted-foreground">vs last month</span>
                      </div>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-5/10 flex items-center justify-center text-chart-5">
                      <Activity className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        Conversion Rate
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          3.8%
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="size-3.5 text-chart-4" />
                        <span className="text-sm text-chart-4">+0.8%</span>
                        <span className="text-sm text-muted-foreground">vs last month</span>
                      </div>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-1/10 flex items-center justify-center text-chart-1">
                      <TrendingUp className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* User Growth */}
              <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <CardTitle>User Growth</CardTitle>
                  <CardDescription>
                    Total users vs active users over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={userGrowthData}>
                        <defs>
                          <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--chart-4))" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="hsl(var(--chart-4))" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                        <XAxis 
                          dataKey="month" 
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <YAxis 
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'hsl(var(--popover))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                        <Legend />
                        <Area 
                          type="monotone" 
                          dataKey="users" 
                          stroke="hsl(var(--chart-2))" 
                          strokeWidth={2}
                          fillOpacity={1}
                          fill="url(#colorUsers)" 
                          name="Total Users"
                        />
                        <Area 
                          type="monotone" 
                          dataKey="activeUsers" 
                          stroke="hsl(var(--chart-4))" 
                          strokeWidth={2}
                          fillOpacity={1}
                          fill="url(#colorActive)" 
                          name="Active Users"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Revenue Chart */}
              <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <CardTitle>Monthly Revenue</CardTitle>
                  <CardDescription>
                    Revenue trend over the past year
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                        <XAxis 
                          dataKey="month" 
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <YAxis 
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'hsl(var(--popover))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                          formatter={(value) => `$${value}`}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="revenue" 
                          stroke="hsl(var(--chart-4))" 
                          strokeWidth={3}
                          dot={{ fill: 'hsl(var(--chart-4))', r: 5 }}
                          activeDot={{ r: 7 }}
                          name="Revenue"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Activity Chart */}
              <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <CardTitle>Weekly Activity</CardTitle>
                  <CardDescription>
                    Daily session count for the past week
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={activityData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                        <XAxis 
                          dataKey="day" 
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <YAxis 
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'hsl(var(--popover))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                        <Bar 
                          dataKey="sessions" 
                          fill="hsl(var(--chart-1))" 
                          radius={[8, 8, 0, 0]}
                          name="Sessions"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Device Distribution */}
              <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <CardTitle>Device Distribution</CardTitle>
                  <CardDescription>
                    User sessions by device type
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={deviceData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {deviceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'hsl(var(--popover))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="ml-6 space-y-3">
                      {deviceData.map((device, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div 
                            className="size-4 rounded-full" 
                            style={{ backgroundColor: device.color }}
                          />
                          <div>
                            <div className="text-sm text-foreground">{device.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {device.value.toLocaleString()} sessions
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
