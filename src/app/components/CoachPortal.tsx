import { AlertTriangle, TrendingDown, TrendingUp, Search, Filter, ArrowLeft } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Badge } from "@/app/components/ui/badge";
import { useState } from "react";

interface CoachPortalProps {
  onBack: () => void;
}

interface Client {
  id: string;
  name: string;
  priority: 'high' | 'medium' | 'low';
  lastSession: string;
  formScore: number;
  trend: 'up' | 'down' | 'stable';
  aiFlag: string | null;
  completionRate: number;
}

export function CoachPortal({ onBack }: CoachPortalProps) {
  const [filter, setFilter] = useState<'all' | 'priority'>('priority');

  const clients: Client[] = [
    {
      id: '1',
      name: 'Sarah Mitchell',
      priority: 'high',
      lastSession: '2 hours ago',
      formScore: 62,
      trend: 'down',
      aiFlag: 'Knee valgus detected in 4/5 squat sets',
      completionRate: 45
    },
    {
      id: '2',
      name: 'Marcus Johnson',
      priority: 'high',
      lastSession: '5 hours ago',
      formScore: 71,
      trend: 'down',
      aiFlag: 'Missed target weight 3 sessions in a row',
      completionRate: 60
    },
    {
      id: '3',
      name: 'Alex Rivera',
      priority: 'medium',
      lastSession: '1 hour ago',
      formScore: 87,
      trend: 'up',
      aiFlag: null,
      completionRate: 92
    },
    {
      id: '4',
      name: 'Emma Chen',
      priority: 'high',
      lastSession: '3 hours ago',
      formScore: 58,
      trend: 'down',
      aiFlag: 'Readiness score below 50 for 4 days',
      completionRate: 38
    },
    {
      id: '5',
      name: 'David Park',
      priority: 'low',
      lastSession: 'Yesterday',
      formScore: 91,
      trend: 'up',
      aiFlag: null,
      completionRate: 95
    },
    {
      id: '6',
      name: 'Jessica Torres',
      priority: 'medium',
      lastSession: '4 hours ago',
      formScore: 84,
      trend: 'stable',
      aiFlag: null,
      completionRate: 88
    },
    {
      id: '7',
      name: 'Ryan Williams',
      priority: 'low',
      lastSession: '6 hours ago',
      formScore: 89,
      trend: 'up',
      aiFlag: null,
      completionRate: 91
    },
    {
      id: '8',
      name: 'Olivia Brown',
      priority: 'medium',
      lastSession: 'Today',
      formScore: 79,
      trend: 'stable',
      aiFlag: null,
      completionRate: 82
    }
  ];

  const filteredClients = filter === 'priority' 
    ? clients.filter(c => c.priority === 'high')
    : clients;

  const priorityCount = clients.filter(c => c.priority === 'high').length;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-zinc-200 p-4 sticky top-0 z-10 shadow">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-3 -ml-2 text-zinc-600 hover:text-zinc-900 font-semibold"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
        <h1 className="text-2xl font-bold mb-1 text-zinc-900">Coach Portal</h1>
        <p className="text-zinc-600 text-sm font-semibold">Managing 52 active athletes</p>
      </div>

      <div className="p-4">
        {/* Alert Banner */}
        <Card className="bg-red-50 border-red-200 p-4 mb-6 shadow">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-red-700 mb-1">
                {priorityCount} Priority Clients Need Attention
              </h3>
              <p className="text-sm text-zinc-700 font-medium">
                AI has flagged form regression or missed targets that may require intervention.
              </p>
            </div>
          </div>
        </Card>

        {/* Search and Filter */}
        <div className="mb-4 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <Input 
              placeholder="Search athletes..."
              className="pl-10 bg-white border-zinc-300 text-zinc-900 font-medium"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={filter === 'priority' ? 'default' : 'outline'}
              onClick={() => setFilter('priority')}
              className={filter === 'priority' 
                ? 'bg-red-600 hover:bg-red-700 text-white font-bold shadow' 
                : 'border-zinc-300 text-zinc-700 font-bold bg-white shadow'
              }
            >
              <Filter className="w-4 h-4 mr-2" />
              Priority ({priorityCount})
            </Button>
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              className={filter === 'all' 
                ? 'bg-blue-600 hover:bg-blue-700 text-white font-bold shadow' 
                : 'border-zinc-300 text-zinc-700 font-bold bg-white shadow'
              }
            >
              All Athletes (52)
            </Button>
          </div>
        </div>

        {/* Client List */}
        <div className="space-y-3">
          {filteredClients.map(client => (
            <Card 
              key={client.id}
              className={`p-4 border shadow ${
                client.priority === 'high' 
                  ? 'bg-red-50 border-red-200' 
                  : 'bg-white border-zinc-200'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-zinc-900 mb-1">{client.name}</h3>
                  <p className="text-xs text-zinc-600 font-semibold">{client.lastSession}</p>
                </div>
                <div className="flex items-center gap-2">
                  {client.trend === 'down' && (
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  )}
                  {client.trend === 'up' && (
                    <TrendingUp className="w-5 h-5 text-emerald-600" />
                  )}
                  <Badge 
                    variant={client.priority === 'high' ? 'destructive' : 'secondary'}
                    className={`font-bold ${
                      client.priority === 'high' 
                        ? 'bg-red-600 text-white' 
                        : client.priority === 'medium'
                        ? 'bg-amber-500 text-white'
                        : 'bg-zinc-400 text-white'
                    }`}
                  >
                    {client.priority.toUpperCase()}
                  </Badge>
                </div>
              </div>

              {client.aiFlag && (
                <div className="bg-white border border-amber-200 rounded p-3 mb-3 shadow-sm">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-zinc-800 font-semibold">{client.aiFlag}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-zinc-600 mb-1 font-semibold">Form Score</p>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-xl font-bold ${
                      client.formScore >= 80 
                        ? 'text-emerald-600' 
                        : client.formScore >= 60
                        ? 'text-amber-600'
                        : 'text-red-600'
                    }`}>
                      {client.formScore}
                    </span>
                    <span className="text-zinc-500 text-sm font-semibold">/100</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-zinc-600 mb-1 font-semibold">Completion Rate</p>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-xl font-bold ${
                      client.completionRate >= 80 
                        ? 'text-emerald-600' 
                        : client.completionRate >= 60
                        ? 'text-amber-600'
                        : 'text-red-600'
                    }`}>
                      {client.completionRate}%
                    </span>
                  </div>
                </div>
              </div>

              <Button 
                variant="outline" 
                className="w-full mt-3 border-zinc-300 text-zinc-700 bg-white hover:bg-zinc-50 font-bold shadow"
              >
                View Full Analysis
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
