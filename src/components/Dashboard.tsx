import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { MetricsGrid } from './MetricsGrid';
import { UsersDataTable } from './UsersDataTable';
import { CreditsHistoryLog } from './CreditsHistoryLog';
import { Leaderboard } from './Leaderboard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Search, Bell, Settings } from 'lucide-react';
import { Badge } from './ui/badge';
import type { Page } from '../App';

interface DashboardProps {
  onUserSelect: (userId: string) => void;
  onNavigate: (page: Page) => void;
}

export function Dashboard({ onUserSelect, onNavigate }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar currentPage="dashboard" onNavigate={onNavigate} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-border bg-[#303073] px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/60" />
                <Input
                  type="search"
                  placeholder="Search users, transactions, or activities..."
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus-visible:ring-white/40 focus-visible:border-white/40"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex items-center gap-3 ml-6">
              <Button
                variant="ghost"
                size="icon"
                className="relative text-white hover:bg-white/10 hover:text-white"
              >
                <Bell className="size-5" />
                <Badge className="absolute -top-1 -right-1 size-5 flex items-center justify-center p-0 bg-destructive text-destructive-foreground border-0">
                  3
                </Badge>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10 hover:text-white"
              >
                <Settings className="size-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto bg-muted/30">
          <div className="p-6 space-y-6">
            {/* Page Title */}
            <div>
              <h1 className="text-3xl tracking-tight text-foreground">Super Admin Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Monitor and manage all platform activities
              </p>
            </div>

            {/* Metrics Grid */}
            <MetricsGrid />

            {/* Users Table */}
            <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
              <CardHeader>
                <CardTitle>Recent Users</CardTitle>
                <CardDescription>
                  View and manage user accounts across the platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <UsersDataTable onUserSelect={onUserSelect} searchQuery={searchQuery} />
              </CardContent>
            </Card>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Credits History */}
              <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <CardTitle>Credits History Log</CardTitle>
                  <CardDescription>
                    Recent credit transactions and adjustments
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CreditsHistoryLog />
                </CardContent>
              </Card>

              {/* Leaderboard */}
              <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <CardTitle>User Leaderboard</CardTitle>
                  <CardDescription>
                    Top users by activity and engagement
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Leaderboard />
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}