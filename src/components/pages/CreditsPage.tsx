import { useState } from 'react';
import { Sidebar } from '../Sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { 
  Coins, 
  TrendingUp, 
  TrendingDown, 
  Users,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Search,
  Filter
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

interface CreditsPageProps {
  onNavigate: (page: Page) => void;
}

interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
  popular: boolean;
}

interface Transaction {
  id: string;
  user: string;
  type: 'credit' | 'debit';
  amount: number;
  reason: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
}

const packages: CreditPackage[] = [
  { id: '1', name: 'Starter', credits: 100, price: 9.99, popular: false },
  { id: '2', name: 'Pro', credits: 500, price: 39.99, popular: true },
  { id: '3', name: 'Business', credits: 1000, price: 69.99, popular: false },
  { id: '4', name: 'Enterprise', credits: 5000, price: 299.99, popular: false },
];

const transactions: Transaction[] = [
  {
    id: '1',
    user: 'Alice Johnson',
    type: 'credit',
    amount: 500,
    reason: 'Bonus reward',
    timestamp: '2024-12-16 14:30',
    status: 'completed',
  },
  {
    id: '2',
    user: 'Bob Smith',
    type: 'debit',
    amount: 150,
    reason: 'Service usage',
    timestamp: '2024-12-16 13:15',
    status: 'completed',
  },
  {
    id: '3',
    user: 'David Brown',
    type: 'credit',
    amount: 1000,
    reason: 'Package purchase',
    timestamp: '2024-12-16 11:45',
    status: 'completed',
  },
  {
    id: '4',
    user: 'Frank Davis',
    type: 'debit',
    amount: 75,
    reason: 'Premium feature',
    timestamp: '2024-12-16 10:20',
    status: 'completed',
  },
  {
    id: '5',
    user: 'Carol Williams',
    type: 'credit',
    amount: 250,
    reason: 'Monthly allocation',
    timestamp: '2024-12-16 09:00',
    status: 'completed',
  },
  {
    id: '6',
    user: 'Eve Martinez',
    type: 'credit',
    amount: 500,
    reason: 'Refund',
    timestamp: '2024-12-15 18:30',
    status: 'pending',
  },
];

export function CreditsPage({ onNavigate }: CreditsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch = txn.user.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || txn.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar currentPage="credits" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-border bg-[#303073] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl text-white">Credit Management</h1>
              <p className="text-sm text-white/70">
                Monitor and manage platform credits
              </p>
            </div>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-[#7141F8] hover:bg-[#7141F8]/90 text-white">
                  <Plus className="size-4 mr-2" />
                  Issue Credits
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Issue Credits</DialogTitle>
                  <DialogDescription>
                    Manually add credits to a user account
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="user">User Email</Label>
                    <Input id="user" placeholder="user@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Credit Amount</Label>
                    <Input id="amount" type="number" placeholder="100" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reason">Reason</Label>
                    <Input id="reason" placeholder="Bonus, Refund, etc." />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button className="bg-[#7141F8] hover:bg-[#7141F8]/90">
                    Issue Credits
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-muted/30">
          <div className="p-6 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        Total Credits Issued
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          1.2M
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="size-3.5 text-chart-4" />
                        <span className="text-sm text-chart-4">+15.3%</span>
                        <span className="text-sm text-muted-foreground">this month</span>
                      </div>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-1/10 flex items-center justify-center text-chart-1">
                      <Coins className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        Credits Used
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          847K
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="size-3.5 text-chart-4" />
                        <span className="text-sm text-chart-4">+8.7%</span>
                        <span className="text-sm text-muted-foreground">this month</span>
                      </div>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-2/10 flex items-center justify-center text-chart-2">
                      <TrendingDown className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        Active Balance
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          353K
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="size-3.5 text-chart-4" />
                        <span className="text-sm text-chart-4">+12.1%</span>
                        <span className="text-sm text-muted-foreground">this month</span>
                      </div>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-4/10 flex items-center justify-center text-chart-4">
                      <TrendingUp className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/60 hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        Users with Credits
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl tracking-tight text-foreground">
                          8,432
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="size-3.5 text-chart-4" />
                        <span className="text-sm text-chart-4">+6.8%</span>
                        <span className="text-sm text-muted-foreground">this month</span>
                      </div>
                    </div>
                    <div className="size-12 rounded-xl bg-chart-5/10 flex items-center justify-center text-chart-5">
                      <Users className="size-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Credit Packages */}
            <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
              <CardHeader>
                <CardTitle>Credit Packages</CardTitle>
                <CardDescription>
                  Available credit packages for users
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className={cn(
                        "p-4 rounded-lg border transition-all duration-200 hover:shadow-md",
                        pkg.popular
                          ? "border-[#7141F8] bg-[#7141F8]/5"
                          : "border-border/60 hover:border-border"
                      )}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-foreground">{pkg.name}</h3>
                        {pkg.popular && (
                          <Badge className="bg-[#7141F8] text-white border-0">
                            Popular
                          </Badge>
                        )}
                      </div>
                      <div className="mb-4">
                        <div className="text-3xl text-foreground mb-1">
                          {pkg.credits.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">credits</div>
                      </div>
                      <div className="text-2xl text-foreground mb-4">
                        ${pkg.price}
                      </div>
                      <Button 
                        variant={pkg.popular ? "default" : "outline"}
                        className={cn(
                          "w-full",
                          pkg.popular && "bg-[#7141F8] hover:bg-[#7141F8]/90"
                        )}
                      >
                        Edit Package
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Transactions */}
            <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>
                  All credit transactions across the platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Filters */}
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                        <Input
                          type="search"
                          placeholder="Search by user..."
                          className="pl-10"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                    </div>
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger className="w-[160px]">
                        <Filter className="size-4 mr-2" />
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="credit">Credits</SelectItem>
                        <SelectItem value="debit">Debits</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Table */}
                  <div className="border border-border/60 rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50 hover:bg-muted/50 border-b border-border/60">
                          <TableHead>Type</TableHead>
                          <TableHead>User</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Reason</TableHead>
                          <TableHead>Timestamp</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredTransactions.map((txn) => (
                          <TableRow 
                            key={txn.id}
                            className="hover:bg-accent/30 transition-colors border-b border-border/40"
                          >
                            <TableCell>
                              <div className={cn(
                                "size-8 rounded-full flex items-center justify-center",
                                txn.type === 'credit'
                                  ? 'bg-chart-4/10 text-chart-4'
                                  : 'bg-chart-1/10 text-chart-1'
                              )}>
                                {txn.type === 'credit' ? (
                                  <ArrowUpRight className="size-4" />
                                ) : (
                                  <ArrowDownLeft className="size-4" />
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="text-foreground">
                              {txn.user}
                            </TableCell>
                            <TableCell>
                              <span className={cn(
                                txn.type === 'credit' ? 'text-chart-4' : 'text-chart-1'
                              )}>
                                {txn.type === 'credit' ? '+' : '-'}
                                {txn.amount}
                              </span>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {txn.reason}
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {txn.timestamp}
                            </TableCell>
                            <TableCell>
                              <Badge className={cn(
                                'border',
                                txn.status === 'completed' && 'bg-chart-4/10 text-chart-4 border-chart-4/20',
                                txn.status === 'pending' && 'bg-chart-5/10 text-chart-5 border-chart-5/20',
                                txn.status === 'failed' && 'bg-destructive/10 text-destructive border-destructive/20'
                              )}>
                                {txn.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
