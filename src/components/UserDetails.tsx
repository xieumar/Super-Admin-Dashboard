import { ArrowLeft, Mail, Calendar, Activity, CreditCard, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Sidebar } from './Sidebar';
import { Progress } from './ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Page } from '../App';

interface UserDetailsProps {
  userId: string;
  onBack: () => void;
  onNavigate: (page: Page) => void;
}

const engagementData = [
  { date: 'Mon', value: 45 },
  { date: 'Tue', value: 62 },
  { date: 'Wed', value: 58 },
  { date: 'Thu', value: 75 },
  { date: 'Fri', value: 68 },
  { date: 'Sat', value: 52 },
  { date: 'Sun', value: 48 },
];

const activityLog = [
  { action: 'Logged in', timestamp: '2 hours ago', type: 'info' },
  { action: 'Used 50 credits', timestamp: '3 hours ago', type: 'warning' },
  { action: 'Updated profile', timestamp: '5 hours ago', type: 'info' },
  { action: 'Purchased 500 credits', timestamp: '1 day ago', type: 'success' },
  { action: 'Completed tutorial', timestamp: '2 days ago', type: 'info' },
];

export function UserDetails({ userId, onBack, onNavigate }: UserDetailsProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-border bg-[#303073] px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="text-white hover:bg-white/10 hover:text-white focus-visible:ring-white/40"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <div>
              <h1 className="text-xl text-white">User Details</h1>
              <p className="text-sm text-white/70">
                Viewing detailed information for user #{userId}
              </p>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto bg-muted/30">
          <div className="p-6 space-y-6">
            {/* User Profile Card */}
            <Card className="shadow-sm border-border/60">
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <div className="size-24 rounded-full bg-[#7141F8] flex items-center justify-center text-white text-2xl flex-shrink-0">
                    AJ
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-2xl text-foreground">Alice Johnson</h2>
                        <Badge className="bg-chart-4/10 text-chart-4 border-chart-4/20 border">
                          Active
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Mail className="size-4" />
                          <span>alice.johnson@example.com</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="size-4" />
                          <span>Joined Jan 15, 2024</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border/60">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">
                          Total Credits
                        </p>
                        <p className="text-2xl text-foreground">1,250</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">
                          Credits Used
                        </p>
                        <p className="text-2xl text-foreground">3,840</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">
                          Last Active
                        </p>
                        <p className="text-2xl text-foreground">2h ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Engagement Chart */}
              <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <CardTitle>Engagement Score</CardTitle>
                  <CardDescription>
                    Weekly activity and interaction metrics
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl text-foreground">68</span>
                      <span className="text-muted-foreground">/100</span>
                    </div>
                    <Progress value={68} className="h-2" />
                    
                    <div className="h-[200px] mt-6">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={engagementData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                          <XAxis 
                            dataKey="date" 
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
                          <Line 
                            type="monotone" 
                            dataKey="value" 
                            stroke="hsl(var(--chart-2))" 
                            strokeWidth={2}
                            dot={{ fill: 'hsl(var(--chart-2))', r: 4 }}
                            activeDot={{ r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Statistics Grid */}
              <div className="space-y-6">
                <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                  <CardHeader>
                    <CardTitle>Statistics</CardTitle>
                    <CardDescription>
                      Key performance indicators
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-chart-2/10 flex items-center justify-center">
                          <Activity className="size-5 text-chart-2" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Total Sessions
                          </p>
                          <p className="text-xl text-foreground">248</p>
                        </div>
                      </div>
                      <TrendingUp className="size-5 text-chart-4" />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
                          <CreditCard className="size-5 text-chart-3" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Transactions
                          </p>
                          <p className="text-xl text-foreground">42</p>
                        </div>
                      </div>
                      <TrendingUp className="size-5 text-chart-4" />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-chart-5/10 flex items-center justify-center">
                          <TrendingUp className="size-5 text-chart-5" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Avg. Session
                          </p>
                          <p className="text-xl text-foreground">18m</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Activity Log */}
            <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Timeline of user actions and events
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activityLog.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-3 rounded-lg border border-border/40 hover:border-border hover:bg-accent/20 transition-all duration-200"
                    >
                      <div className={`size-2 rounded-full mt-2 flex-shrink-0 ${
                        activity.type === 'success' ? 'bg-chart-4' :
                        activity.type === 'warning' ? 'bg-chart-5' :
                        'bg-chart-2'
                      }`} />
                      <div className="flex-1">
                        <p className="text-foreground">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">
                          {activity.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}