import { Sidebar } from '../Sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle2, 
  Lock,
  Key,
  Eye,
  UserX,
  AlertCircle,
  Globe,
  Smartphone
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import type { Page } from '../../App';
import { cn } from '../ui/utils';

interface SecurityPageProps {
  onNavigate: (page: Page) => void;
}

interface SecurityLog {
  id: string;
  event: string;
  severity: 'critical' | 'warning' | 'info';
  user: string;
  ip: string;
  location: string;
  timestamp: string;
}

interface LoginAttempt {
  id: string;
  user: string;
  status: 'success' | 'failed';
  method: string;
  device: string;
  location: string;
  timestamp: string;
}

const securityLogs: SecurityLog[] = [
  {
    id: '1',
    event: 'Multiple failed login attempts',
    severity: 'critical',
    user: 'unknown@example.com',
    ip: '192.168.1.100',
    location: 'Unknown',
    timestamp: '2024-12-16 14:30',
  },
  {
    id: '2',
    event: 'Password changed',
    severity: 'info',
    user: 'alice.johnson@example.com',
    ip: '10.0.0.45',
    location: 'New York, US',
    timestamp: '2024-12-16 13:15',
  },
  {
    id: '3',
    event: 'Suspicious activity detected',
    severity: 'warning',
    user: 'bob.smith@example.com',
    ip: '172.16.0.89',
    location: 'London, UK',
    timestamp: '2024-12-16 11:45',
  },
  {
    id: '4',
    event: 'Admin access granted',
    severity: 'info',
    user: 'david.brown@example.com',
    ip: '10.0.0.12',
    location: 'San Francisco, US',
    timestamp: '2024-12-16 10:20',
  },
  {
    id: '5',
    event: 'Account locked',
    severity: 'warning',
    user: 'eve.martinez@example.com',
    ip: '192.168.1.78',
    location: 'Paris, FR',
    timestamp: '2024-12-16 09:00',
  },
];

const loginAttempts: LoginAttempt[] = [
  {
    id: '1',
    user: 'alice.johnson@example.com',
    status: 'success',
    method: 'Password',
    device: 'Chrome on MacOS',
    location: 'New York, US',
    timestamp: '2024-12-16 14:30',
  },
  {
    id: '2',
    user: 'unknown@example.com',
    status: 'failed',
    method: 'Password',
    device: 'Firefox on Windows',
    location: 'Unknown',
    timestamp: '2024-12-16 14:25',
  },
  {
    id: '3',
    user: 'bob.smith@example.com',
    status: 'success',
    method: '2FA',
    device: 'Safari on iOS',
    location: 'London, UK',
    timestamp: '2024-12-16 13:45',
  },
  {
    id: '4',
    user: 'test@example.com',
    status: 'failed',
    method: 'Password',
    device: 'Chrome on Linux',
    location: 'Unknown',
    timestamp: '2024-12-16 13:20',
  },
];

export function SecurityPage({ onNavigate }: SecurityPageProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar currentPage="security" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-border bg-[#303073] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl text-white">Security Center</h1>
              <p className="text-sm text-white/70">
                Monitor security events and manage access controls
              </p>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-muted/30">
          <div className="p-6 space-y-6">
            {/* Security Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        Security Score
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          92
                        </span>
                        <span className="text-muted-foreground">/100</span>
                      </div>
                      <p className="text-sm text-chart-4">Excellent</p>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-4/10 flex items-center justify-center text-chart-4">
                      <Shield className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        Critical Alerts
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          {securityLogs.filter(l => l.severity === 'critical').length}
                        </span>
                      </div>
                      <p className="text-sm text-destructive">Needs attention</p>
                    </div>
                    <div className="size-12 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive">
                      <AlertTriangle className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        Failed Logins (24h)
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          {loginAttempts.filter(l => l.status === 'failed').length}
                        </span>
                      </div>
                      <p className="text-sm text-chart-5">Within normal range</p>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-5/10 flex items-center justify-center text-chart-5">
                      <UserX className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        2FA Enabled
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          87%
                        </span>
                      </div>
                      <p className="text-sm text-chart-4">Great coverage</p>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-2/10 flex items-center justify-center text-chart-2">
                      <Lock className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Security Settings */}
            <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>
                  Configure platform-wide security policies
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-lg bg-chart-4/10 flex items-center justify-center text-chart-4">
                      <Lock className="size-5" />
                    </div>
                    <div>
                      <Label htmlFor="two-factor" className="cursor-pointer">
                        Require Two-Factor Authentication
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Enforce 2FA for all user accounts
                      </p>
                    </div>
                  </div>
                  <Switch id="two-factor" defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-lg bg-chart-5/10 flex items-center justify-center text-chart-5">
                      <Key className="size-5" />
                    </div>
                    <div>
                      <Label htmlFor="password-policy" className="cursor-pointer">
                        Strong Password Policy
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Require complex passwords with special characters
                      </p>
                    </div>
                  </div>
                  <Switch id="password-policy" defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-lg bg-chart-2/10 flex items-center justify-center text-chart-2">
                      <Eye className="size-5" />
                    </div>
                    <div>
                      <Label htmlFor="session-timeout" className="cursor-pointer">
                        Auto Session Timeout
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically log out inactive users after 30 minutes
                      </p>
                    </div>
                  </div>
                  <Switch id="session-timeout" defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-lg bg-chart-1/10 flex items-center justify-center text-chart-1">
                      <Globe className="size-5" />
                    </div>
                    <div>
                      <Label htmlFor="ip-whitelist" className="cursor-pointer">
                        IP Whitelist
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Restrict access to approved IP addresses only
                      </p>
                    </div>
                  </div>
                  <Switch id="ip-whitelist" />
                </div>
              </CardContent>
            </Card>

            {/* Security Logs */}
            <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
              <CardHeader>
                <CardTitle>Security Event Log</CardTitle>
                <CardDescription>
                  Recent security events and alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border border-border/60 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50 hover:bg-muted/50 border-b border-border/60">
                        <TableHead>Severity</TableHead>
                        <TableHead>Event</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>IP Address</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Timestamp</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {securityLogs.map((log) => (
                        <TableRow 
                          key={log.id}
                          className="hover:bg-accent/30 transition-colors border-b border-border/40"
                        >
                          <TableCell>
                            <Badge className={cn(
                              'border',
                              log.severity === 'critical' && 'bg-destructive/10 text-destructive border-destructive/20',
                              log.severity === 'warning' && 'bg-chart-5/10 text-chart-5 border-chart-5/20',
                              log.severity === 'info' && 'bg-chart-2/10 text-chart-2 border-chart-2/20'
                            )}>
                              {log.severity === 'critical' && <AlertTriangle className="size-3 mr-1" />}
                              {log.severity === 'warning' && <AlertCircle className="size-3 mr-1" />}
                              {log.severity === 'info' && <CheckCircle2 className="size-3 mr-1" />}
                              {log.severity}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-foreground">{log.event}</TableCell>
                          <TableCell className="text-muted-foreground">{log.user}</TableCell>
                          <TableCell className="text-muted-foreground font-mono text-sm">
                            {log.ip}
                          </TableCell>
                          <TableCell className="text-muted-foreground">{log.location}</TableCell>
                          <TableCell className="text-muted-foreground">{log.timestamp}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Login Attempts */}
            <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
              <CardHeader>
                <CardTitle>Recent Login Attempts</CardTitle>
                <CardDescription>
                  Monitor authentication attempts across the platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border border-border/60 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50 hover:bg-muted/50 border-b border-border/60">
                        <TableHead>Status</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead>Device</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Timestamp</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loginAttempts.map((attempt) => (
                        <TableRow 
                          key={attempt.id}
                          className="hover:bg-accent/30 transition-colors border-b border-border/40"
                        >
                          <TableCell>
                            <Badge className={cn(
                              'border',
                              attempt.status === 'success'
                                ? 'bg-chart-4/10 text-chart-4 border-chart-4/20'
                                : 'bg-destructive/10 text-destructive border-destructive/20'
                            )}>
                              {attempt.status === 'success' ? (
                                <CheckCircle2 className="size-3 mr-1" />
                              ) : (
                                <AlertCircle className="size-3 mr-1" />
                              )}
                              {attempt.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-foreground">{attempt.user}</TableCell>
                          <TableCell className="text-muted-foreground">{attempt.method}</TableCell>
                          <TableCell className="text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Smartphone className="size-4" />
                              {attempt.device}
                            </div>
                          </TableCell>
                          <TableCell className="text-muted-foreground">{attempt.location}</TableCell>
                          <TableCell className="text-muted-foreground">{attempt.timestamp}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
