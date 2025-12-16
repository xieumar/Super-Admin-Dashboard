import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { cn } from './ui/utils';

interface CreditTransaction {
  id: string;
  user: string;
  type: 'credit' | 'debit';
  amount: number;
  reason: string;
  timestamp: string;
}

const transactions: CreditTransaction[] = [
  {
    id: '1',
    user: 'Alice Johnson',
    type: 'credit',
    amount: 500,
    reason: 'Bonus reward',
    timestamp: '2 hours ago',
  },
  {
    id: '2',
    user: 'Bob Smith',
    type: 'debit',
    amount: 150,
    reason: 'Service usage',
    timestamp: '3 hours ago',
  },
  {
    id: '3',
    user: 'David Brown',
    type: 'credit',
    amount: 1000,
    reason: 'Referral bonus',
    timestamp: '5 hours ago',
  },
  {
    id: '4',
    user: 'Frank Davis',
    type: 'debit',
    amount: 75,
    reason: 'Premium feature',
    timestamp: '6 hours ago',
  },
  {
    id: '5',
    user: 'Carol Williams',
    type: 'credit',
    amount: 250,
    reason: 'Monthly allocation',
    timestamp: '8 hours ago',
  },
];

export function CreditsHistoryLog() {
  return (
    <div className="space-y-3">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="flex items-start gap-4 p-3 rounded-lg border border-border/40 hover:border-border hover:bg-accent/20 transition-all duration-200 group"
        >
          <div
            className={cn(
              'size-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors',
              transaction.type === 'credit'
                ? 'bg-chart-4/10 text-chart-4 group-hover:bg-chart-4/20'
                : 'bg-chart-1/10 text-chart-1 group-hover:bg-chart-1/20'
            )}
          >
            {transaction.type === 'credit' ? (
              <ArrowUpRight className="size-5" />
            ) : (
              <ArrowDownLeft className="size-5" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <p className="text-foreground truncate">
                  {transaction.user}
                </p>
                <p className="text-sm text-muted-foreground">
                  {transaction.reason}
                </p>
              </div>
              <span
                className={cn(
                  'flex-shrink-0',
                  transaction.type === 'credit'
                    ? 'text-chart-4'
                    : 'text-chart-1'
                )}
              >
                {transaction.type === 'credit' ? '+' : '-'}
                {transaction.amount}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {transaction.timestamp}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
