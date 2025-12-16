import { useState } from 'react';
import { Sidebar } from '../Sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Search, 
  Filter, 
  Download, 
  UserPlus,
  MoreVertical,
  Eye,
  Ban,
  Check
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import type { Page } from '../../App';
import { cn } from '../ui/utils';

interface UsersPageProps {
  onUserSelect: (userId: string) => void;
  onNavigate: (page: Page) => void;
}

interface User {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive' | 'suspended';
  role: 'user' | 'admin' | 'moderator';
  credits: number;
  lastActive: string;
  joinedDate: string;
  totalSessions: number;
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    status: 'active',
    role: 'admin',
    credits: 1250,
    lastActive: '2 hours ago',
    joinedDate: 'Jan 15, 2024',
    totalSessions: 248,
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob.smith@example.com',
    status: 'active',
    role: 'user',
    credits: 850,
    lastActive: '5 hours ago',
    joinedDate: 'Feb 3, 2024',
    totalSessions: 156,
  },
  {
    id: '3',
    name: 'Carol Williams',
    email: 'carol.w@example.com',
    status: 'inactive',
    role: 'user',
    credits: 420,
    lastActive: '2 days ago',
    joinedDate: 'Dec 20, 2023',
    totalSessions: 89,
  },
  {
    id: '4',
    name: 'David Brown',
    email: 'david.brown@example.com',
    status: 'active',
    role: 'moderator',
    credits: 2100,
    lastActive: '1 hour ago',
    joinedDate: 'Mar 8, 2024',
    totalSessions: 412,
  },
  {
    id: '5',
    name: 'Eve Martinez',
    email: 'eve.martinez@example.com',
    status: 'suspended',
    role: 'user',
    credits: 0,
    lastActive: '1 week ago',
    joinedDate: 'Nov 12, 2023',
    totalSessions: 67,
  },
  {
    id: '6',
    name: 'Frank Davis',
    email: 'frank.d@example.com',
    status: 'active',
    role: 'user',
    credits: 675,
    lastActive: '3 hours ago',
    joinedDate: 'Jan 28, 2024',
    totalSessions: 198,
  },
  {
    id: '7',
    name: 'Grace Lee',
    email: 'grace.lee@example.com',
    status: 'active',
    role: 'user',
    credits: 920,
    lastActive: '30 minutes ago',
    joinedDate: 'Feb 14, 2024',
    totalSessions: 203,
  },
  {
    id: '8',
    name: 'Henry Wilson',
    email: 'henry.w@example.com',
    status: 'inactive',
    role: 'user',
    credits: 340,
    lastActive: '5 days ago',
    joinedDate: 'Jan 5, 2024',
    totalSessions: 45,
  },
];

export function UsersPage({ onUserSelect, onNavigate }: UsersPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesStatus && matchesRole;
  });

  const getStatusBadge = (status: User['status']) => {
    const variants = {
      active: 'bg-chart-4/10 text-chart-4 border-chart-4/20',
      inactive: 'bg-muted text-muted-foreground border-border',
      suspended: 'bg-destructive/10 text-destructive border-destructive/20',
    };

    const labels = {
      active: 'Active',
      inactive: 'Inactive',
      suspended: 'Suspended',
    };

    return (
      <Badge className={cn('border', variants[status])}>
        {labels[status]}
      </Badge>
    );
  };

  const getRoleBadge = (role: User['role']) => {
    const variants = {
      admin: 'bg-chart-5/10 text-chart-5 border-chart-5/20',
      moderator: 'bg-chart-2/10 text-chart-2 border-chart-2/20',
      user: 'bg-muted text-muted-foreground border-border',
    };

    const labels = {
      admin: 'Admin',
      moderator: 'Moderator',
      user: 'User',
    };

    return (
      <Badge className={cn('border', variants[role])}>
        {labels[role]}
      </Badge>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar currentPage="users" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-border bg-[#303073] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl text-white">User Management</h1>
              <p className="text-sm text-white/70">
                {filteredUsers.length} users found
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white"
              >
                <Download className="size-4 mr-2" />
                Export
              </Button>
              <Button className="bg-[#7141F8] hover:bg-[#7141F8]/90 text-white">
                <UserPlus className="size-4 mr-2" />
                Add User
              </Button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-muted/30">
          <div className="p-6 space-y-6">
            {/* Filters */}
            <Card className="shadow-sm border-border/60">
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-4">
                  <div className="flex-1 min-w-[250px]">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search by name or email..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[160px]">
                      <Filter className="size-4 mr-2" />
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="w-[160px]">
                      <Filter className="size-4 mr-2" />
                      <SelectValue placeholder="Role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="moderator">Moderator</SelectItem>
                      <SelectItem value="user">User</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Users Table */}
            <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
              <CardHeader>
                <CardTitle>All Users</CardTitle>
                <CardDescription>
                  Manage user accounts, roles, and permissions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border border-border/60 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50 hover:bg-muted/50 border-b border-border/60">
                        <TableHead>User</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Credits</TableHead>
                        <TableHead>Sessions</TableHead>
                        <TableHead>Last Active</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead className="w-[60px]">
                          <span className="sr-only">Actions</span>
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.map((user) => (
                        <TableRow 
                          key={user.id}
                          className="hover:bg-accent/30 transition-colors cursor-pointer border-b border-border/40"
                          onClick={() => onUserSelect(user.id)}
                        >
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="size-10 rounded-full bg-[#7141F8] flex items-center justify-center text-white flex-shrink-0">
                                {user.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div>
                                <div className="text-foreground">{user.name}</div>
                                <div className="text-sm text-muted-foreground">{user.email}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{getRoleBadge(user.role)}</TableCell>
                          <TableCell>{getStatusBadge(user.status)}</TableCell>
                          <TableCell>
                            <span className="text-foreground">
                              {user.credits.toLocaleString()}
                            </span>
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {user.totalSessions}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {user.lastActive}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {user.joinedDate}
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="size-8 hover:bg-accent focus-visible:ring-ring/50"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <MoreVertical className="size-4" />
                                  <span className="sr-only">Open menu</span>
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-48">
                                <DropdownMenuItem 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onUserSelect(user.id);
                                  }}
                                  className="focus:bg-accent focus:text-accent-foreground"
                                >
                                  <Eye className="mr-2 size-4" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem className="focus:bg-accent focus:text-accent-foreground">
                                  <Check className="mr-2 size-4" />
                                  Activate User
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                  <Ban className="mr-2 size-4" />
                                  Suspend User
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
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
