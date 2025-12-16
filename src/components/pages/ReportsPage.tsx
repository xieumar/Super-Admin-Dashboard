import { useState } from 'react';
import { Sidebar } from '../Sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { 
  FileText, 
  Download, 
  Calendar, 
  Clock,
  CheckCircle2,
  XCircle,
  Plus
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import type { Page } from '../../App';
import { cn } from '../ui/utils';

interface ReportsPageProps {
  onNavigate: (page: Page) => void;
}

interface Report {
  id: string;
  name: string;
  type: 'users' | 'credits' | 'revenue' | 'activity';
  status: 'ready' | 'generating' | 'failed';
  createdAt: string;
  size: string;
  generatedBy: string;
}

interface ScheduledReport {
  id: string;
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  type: string;
  nextRun: string;
  enabled: boolean;
}

const reports: Report[] = [
  {
    id: '1',
    name: 'Monthly User Activity Report',
    type: 'users',
    status: 'ready',
    createdAt: '2024-12-16 10:30',
    size: '2.4 MB',
    generatedBy: 'System',
  },
  {
    id: '2',
    name: 'Credit Transaction Summary',
    type: 'credits',
    status: 'ready',
    createdAt: '2024-12-16 09:15',
    size: '1.8 MB',
    generatedBy: 'Admin',
  },
  {
    id: '3',
    name: 'Revenue Analytics Q4 2024',
    type: 'revenue',
    status: 'ready',
    createdAt: '2024-12-15 16:45',
    size: '3.2 MB',
    generatedBy: 'Admin',
  },
  {
    id: '4',
    name: 'User Engagement Metrics',
    type: 'activity',
    status: 'generating',
    createdAt: '2024-12-16 11:00',
    size: '-',
    generatedBy: 'System',
  },
  {
    id: '5',
    name: 'Weekly Performance Report',
    type: 'activity',
    status: 'failed',
    createdAt: '2024-12-16 08:20',
    size: '-',
    generatedBy: 'System',
  },
];

const scheduledReports: ScheduledReport[] = [
  {
    id: '1',
    name: 'Daily User Activity',
    frequency: 'daily',
    type: 'User Activity',
    nextRun: '2024-12-17 06:00',
    enabled: true,
  },
  {
    id: '2',
    name: 'Weekly Credit Summary',
    frequency: 'weekly',
    type: 'Credit Transactions',
    nextRun: '2024-12-20 08:00',
    enabled: true,
  },
  {
    id: '3',
    name: 'Monthly Revenue Report',
    frequency: 'monthly',
    type: 'Revenue Analytics',
    nextRun: '2025-01-01 09:00',
    enabled: false,
  },
];

export function ReportsPage({ onNavigate }: ReportsPageProps) {
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredReports = reports.filter((report) => {
    return typeFilter === 'all' || report.type === typeFilter;
  });

  const getTypeBadge = (type: Report['type']) => {
    const variants = {
      users: 'bg-chart-2/10 text-chart-2 border-chart-2/20',
      credits: 'bg-chart-1/10 text-chart-1 border-chart-1/20',
      revenue: 'bg-chart-4/10 text-chart-4 border-chart-4/20',
      activity: 'bg-chart-5/10 text-chart-5 border-chart-5/20',
    };

    const labels = {
      users: 'Users',
      credits: 'Credits',
      revenue: 'Revenue',
      activity: 'Activity',
    };

    return (
      <Badge className={cn('border', variants[type])}>
        {labels[type]}
      </Badge>
    );
  };

  const getStatusBadge = (status: Report['status']) => {
    if (status === 'ready') {
      return (
        <Badge className="bg-chart-4/10 text-chart-4 border-chart-4/20 border">
          <CheckCircle2 className="size-3 mr-1" />
          Ready
        </Badge>
      );
    } else if (status === 'generating') {
      return (
        <Badge className="bg-chart-5/10 text-chart-5 border-chart-5/20 border">
          <Clock className="size-3 mr-1" />
          Generating
        </Badge>
      );
    } else {
      return (
        <Badge className="bg-destructive/10 text-destructive border-destructive/20 border">
          <XCircle className="size-3 mr-1" />
          Failed
        </Badge>
      );
    }
  };

  const getFrequencyBadge = (frequency: ScheduledReport['frequency']) => {
    const variants = {
      daily: 'bg-chart-2/10 text-chart-2 border-chart-2/20',
      weekly: 'bg-chart-5/10 text-chart-5 border-chart-5/20',
      monthly: 'bg-chart-1/10 text-chart-1 border-chart-1/20',
    };

    return (
      <Badge className={cn('border capitalize', variants[frequency])}>
        {frequency}
      </Badge>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar currentPage="reports" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-border bg-[#303073] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl text-white">Reports</h1>
              <p className="text-sm text-white/70">
                Generate and manage platform reports
              </p>
            </div>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-[#7141F8] hover:bg-[#7141F8]/90 text-white">
                  <Plus className="size-4 mr-2" />
                  Generate Report
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Generate New Report</DialogTitle>
                  <DialogDescription>
                    Create a custom report for your data
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="report-name">Report Name</Label>
                    <Input id="report-name" placeholder="My Custom Report" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="report-type">Report Type</Label>
                    <Select>
                      <SelectTrigger id="report-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="users">User Activity</SelectItem>
                        <SelectItem value="credits">Credit Transactions</SelectItem>
                        <SelectItem value="revenue">Revenue Analytics</SelectItem>
                        <SelectItem value="activity">Engagement Metrics</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date-range">Date Range</Label>
                    <Select>
                      <SelectTrigger id="date-range">
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7days">Last 7 Days</SelectItem>
                        <SelectItem value="30days">Last 30 Days</SelectItem>
                        <SelectItem value="quarter">This Quarter</SelectItem>
                        <SelectItem value="year">This Year</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button className="bg-[#7141F8] hover:bg-[#7141F8]/90">
                    Generate
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-muted/30">
          <div className="p-6 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Total Reports
                      </p>
                      <p className="text-3xl text-foreground">
                        {reports.length}
                      </p>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-2/10 flex items-center justify-center text-chart-2">
                      <FileText className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Scheduled
                      </p>
                      <p className="text-3xl text-foreground">
                        {scheduledReports.filter(r => r.enabled).length}
                      </p>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-5/10 flex items-center justify-center text-chart-5">
                      <Calendar className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Ready to Download
                      </p>
                      <p className="text-3xl text-foreground">
                        {reports.filter(r => r.status === 'ready').length}
                      </p>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-4/10 flex items-center justify-center text-chart-4">
                      <Download className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Reports */}
            <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Reports</CardTitle>
                    <CardDescription>
                      View and download generated reports
                    </CardDescription>
                  </div>
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Filter" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="users">Users</SelectItem>
                      <SelectItem value="credits">Credits</SelectItem>
                      <SelectItem value="revenue">Revenue</SelectItem>
                      <SelectItem value="activity">Activity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="border border-border/60 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50 hover:bg-muted/50 border-b border-border/60">
                        <TableHead>Report Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead>Size</TableHead>
                        <TableHead>Generated By</TableHead>
                        <TableHead className="w-[100px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredReports.map((report) => (
                        <TableRow 
                          key={report.id}
                          className="hover:bg-accent/30 transition-colors border-b border-border/40"
                        >
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <FileText className="size-5 text-muted-foreground" />
                              <span className="text-foreground">{report.name}</span>
                            </div>
                          </TableCell>
                          <TableCell>{getTypeBadge(report.type)}</TableCell>
                          <TableCell>{getStatusBadge(report.status)}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {report.createdAt}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {report.size}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {report.generatedBy}
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={report.status !== 'ready'}
                              className="hover:bg-accent"
                            >
                              <Download className="size-4 mr-1" />
                              Download
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Scheduled Reports */}
            <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
              <CardHeader>
                <CardTitle>Scheduled Reports</CardTitle>
                <CardDescription>
                  Automatically generated reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border border-border/60 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50 hover:bg-muted/50 border-b border-border/60">
                        <TableHead>Report Name</TableHead>
                        <TableHead>Frequency</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Next Run</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[100px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {scheduledReports.map((report) => (
                        <TableRow 
                          key={report.id}
                          className="hover:bg-accent/30 transition-colors border-b border-border/40"
                        >
                          <TableCell className="text-foreground">
                            {report.name}
                          </TableCell>
                          <TableCell>{getFrequencyBadge(report.frequency)}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {report.type}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {report.nextRun}
                          </TableCell>
                          <TableCell>
                            <Badge className={cn(
                              'border',
                              report.enabled
                                ? 'bg-chart-4/10 text-chart-4 border-chart-4/20'
                                : 'bg-muted text-muted-foreground border-border'
                            )}>
                              {report.enabled ? 'Enabled' : 'Disabled'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              className="hover:bg-accent"
                            >
                              Configure
                            </Button>
                          </TableCell>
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
