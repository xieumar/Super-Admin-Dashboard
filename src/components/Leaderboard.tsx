import { Trophy, Medal, Award } from 'lucide-react';
import { cn } from './ui/utils';

interface LeaderboardEntry {
  rank: number;
  name: string;
  email: string;
  score: number;
  avatar: string;
}

const leaderboardData: LeaderboardEntry[] = [
  {
    rank: 1,
    name: 'David Brown',
    email: 'david.brown@example.com',
    score: 2850,
    avatar: 'DB',
  },
  {
    rank: 2,
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    score: 2420,
    avatar: 'AJ',
  },
  {
    rank: 3,
    name: 'Bob Smith',
    email: 'bob.smith@example.com',
    score: 2180,
    avatar: 'BS',
  },
  {
    rank: 4,
    name: 'Frank Davis',
    email: 'frank.d@example.com',
    score: 1950,
    avatar: 'FD',
  },
  {
    rank: 5,
    name: 'Carol Williams',
    email: 'carol.w@example.com',
    score: 1820,
    avatar: 'CW',
  },
];

export function Leaderboard() {
  const getRankIcon = (rank: number) => {
    if (rank === 1) {
      return <Trophy className="size-5 text-chart-5" />;
    } else if (rank === 2) {
      return <Medal className="size-5 text-chart-3" />;
    } else if (rank === 3) {
      return <Award className="size-5 text-chart-1" />;
    }
    return null;
  };

  const getRankStyles = (rank: number) => {
    if (rank === 1) {
      return 'border-chart-5/30 bg-chart-5/5 hover:bg-chart-5/10';
    } else if (rank === 2) {
      return 'border-chart-3/30 bg-chart-3/5 hover:bg-chart-3/10';
    } else if (rank === 3) {
      return 'border-chart-1/30 bg-chart-1/5 hover:bg-chart-1/10';
    }
    return 'border-border/40 hover:bg-accent/20';
  };

  return (
    <div className="space-y-3">
      {leaderboardData.map((entry) => (
        <div
          key={entry.rank}
          className={cn(
            'flex items-center gap-4 p-3 rounded-lg border hover:border-border transition-all duration-200 group',
            getRankStyles(entry.rank)
          )}
        >
          <div className="flex items-center gap-3 flex-shrink-0">
            {getRankIcon(entry.rank) || (
              <div className="size-5 flex items-center justify-center">
                <span className="text-sm text-muted-foreground">
                  #{entry.rank}
                </span>
              </div>
            )}
          </div>

          <div
            className={cn(
              'size-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm text-white',
              entry.rank === 1 && 'bg-chart-5',
              entry.rank === 2 && 'bg-chart-3',
              entry.rank === 3 && 'bg-chart-1',
              entry.rank > 3 && 'bg-primary'
            )}
          >
            {entry.avatar}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-foreground truncate">
              {entry.name}
            </p>
            <p className="text-sm text-muted-foreground truncate">
              {entry.email}
            </p>
          </div>

          <div className="flex-shrink-0 text-right">
            <p className="text-foreground">
              {entry.score.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">points</p>
          </div>
        </div>
      ))}
    </div>
  );
}
