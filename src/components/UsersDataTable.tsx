import { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowUpDown, Eye, MoreVertical } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { cn } from './ui/utils';

interface User {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive' | 'suspended';
  credits: number;
  lastActive: string;
  joinedDate: string;
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    status: 'active',
    credits: 1250,
    lastActive: '2 hours ago',
    joinedDate: 'Jan 15, 2024',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob.smith@example.com',
    status: 'active',
    credits: 850,
    lastActive: '5 hours ago',
    joinedDate: 'Feb 3, 2024',
  },
  {
    id: '3',
    name: 'Carol Williams',
    email: 'carol.w@example.com',
    status: 'inactive',
    credits: 420,
    lastActive: '2 days ago',
    joinedDate: 'Dec 20, 2023',
  },
  {
    id: '4',
    name: 'David Brown',
    email: 'david.brown@example.com',
    status: 'active',
    credits: 2100,
    lastActive: '1 hour ago',
    joinedDate: 'Mar 8, 2024',
  },
  {
    id: '5',
    name: 'Eve Martinez',
    email: 'eve.martinez@example.com',
    status: 'suspended',
    credits: 0,
    lastActive: '1 week ago',
    joinedDate: 'Nov 12, 2023',
  },
  {
    id: '6',
    name: 'Frank Davis',
    email: 'frank.d@example.com',
    status: 'active',
    credits: 675,
    lastActive: '3 hours ago',
    joinedDate: 'Jan 28, 2024',
  },
];

interface UsersDataTableProps {
  onUserSelect: (userId: string) => void;
  searchQuery: string;
}

type SortField = 'name' | 'credits' | 'lastActive' | null;

export function UsersDataTable({ onUserSelect, searchQuery }: UsersDataTableProps) {
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedUsers = useMemo(() => {
    let filtered = mockUsers;

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortField) {
      filtered = [...filtered].sort((a, b) => {
        let aVal: any = a[sortField];
        let bVal: any = b[sortField];

        if (sortField === 'name') {
          aVal = aVal.toLowerCase();
          bVal = bVal.toLowerCase();
        }

        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [searchQuery, sortField, sortDirection]);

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

  return (
    <div className="border border-border/60 rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50 border-b border-border/60">
            <TableHead>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSort('name')}
                className="h-8 px-2 -ml-2 hover:bg-accent/50 focus-visible:ring-ring/50"
              >
                <span>User</span>
                <ArrowUpDown className="ml-2 size-4" />
              </Button>
            </TableHead>
            <TableHead>Status</TableHead>
            <TableHead>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSort('credits')}
                className="h-8 px-2 -ml-2 hover:bg-accent/50 focus-visible:ring-ring/50"
              >
                <span>Credits</span>
                <ArrowUpDown className="ml-2 size-4" />
              </Button>
            </TableHead>
            <TableHead>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSort('lastActive')}
                className="h-8 px-2 -ml-2 hover:bg-accent/50 focus-visible:ring-ring/50"
              >
                <span>Last Active</span>
                <ArrowUpDown className="ml-2 size-4" />
              </Button>
            </TableHead>
            <TableHead>Joined</TableHead>
            <TableHead className="w-[60px]">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredAndSortedUsers.map((user) => (
            <TableRow 
              key={user.id}
              className="hover:bg-accent/30 transition-colors cursor-pointer border-b border-border/40 focus-within:bg-accent/40"
              onClick={() => onUserSelect(user.id)}
            >
              <TableCell>
                <div>
                  <div className="text-foreground">{user.name}</div>
                  <div className="text-sm text-muted-foreground">{user.email}</div>
                </div>
              </TableCell>
              <TableCell>{getStatusBadge(user.status)}</TableCell>
              <TableCell>
                <span className="text-foreground">
                  {user.credits.toLocaleString()}
                </span>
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
                  <DropdownMenuContent align="end" className="w-40">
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
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
