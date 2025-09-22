import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  Users, 
  Layers, 
  Activity,
  ChevronLeft,
  RefreshCw,
  ExternalLink,
  Bell,
  Settings,
  User
} from "lucide-react";

const Dashboard = () => {
  const sidebarItems = [
    { icon: BarChart3, label: "Overview", active: true },
    { icon: Users, label: "Accounts" },
    { icon: Layers, label: "Blocks" },
    { icon: Activity, label: "Transactions" },
    { icon: Settings, label: "Contracts" },
    { icon: Settings, label: "Tools" }
  ];

  const stats = [
    {
      title: "Current Block",
      value: "0",
      subtitle: "Latest block height",
      icon: Layers,
      color: "text-blue-500"
    },
    {
      title: "Chain ID",
      value: "31337",
      subtitle: "unknown",
      icon: Activity,
      color: "text-green-500"
    },
    {
      title: "Accounts",
      value: "10",
      subtitle: "Pre-funded accounts",
      icon: Users,
      color: "text-purple-500"
    },
    {
      title: "Gas Price",
      value: "2.0",
      subtitle: "Gwei average",
      icon: BarChart3,
      color: "text-orange-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-surface/30 p-4 lg:p-8">
      <div className="mx-auto max-w-[1400px]">
        {/* Modern Glass Container */}
        <div className="relative overflow-hidden rounded-3xl bg-surface/40 backdrop-blur-2xl border border-border/20 shadow-2xl">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
          
          {/* Header Bar */}
          <div className="relative border-b border-border/10 bg-surface/60 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" className="text-text-secondary hover:text-text-primary">
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Collapse
                </Button>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="sm">
                  <Bell className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <User className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="relative flex">
            {/* Sidebar */}
            <div className="w-64 border-r border-border/10 bg-surface/20 p-6">
              <div className="space-y-2">
                {sidebarItems.map((item, index) => (
                  <button
                    key={index}
                    className={`w-full flex items-center space-x-3 rounded-xl px-4 py-3 text-left transition-all duration-200 ${
                      item.active
                        ? "bg-primary/10 text-primary border border-primary/20 shadow-sm"
                        : "text-text-secondary hover:text-text-primary hover:bg-surface/40"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <div className="rounded-xl bg-surface/40 p-4 border border-border/10">
                  <p className="text-sm font-medium text-text-primary">AnvilX</p>
                  <p className="text-xs text-text-secondary mt-1">Foundry Monitor</p>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-3xl font-bold text-text-primary">AnvilX Dashboard</h1>
                  <p className="text-text-secondary mt-1">Foundry Anvil Node Monitor</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-500/20">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                    Connected
                  </Badge>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <Card key={index} className="relative overflow-hidden bg-surface/60 border-border/10 backdrop-blur-sm hover:bg-surface/80 transition-all duration-300 group">
                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className={`inline-flex p-2 rounded-lg bg-surface/40 ${stat.color} mb-4`}>
                            <stat.icon className="h-5 w-5" />
                          </div>
                          <p className="text-sm font-medium text-text-secondary mb-1">{stat.title}</p>
                          <p className="text-2xl font-bold text-text-primary mb-1">{stat.value}</p>
                          <p className="text-xs text-text-secondary">{stat.subtitle}</p>
                        </div>
                      </div>
                    </div>
                    {/* Subtle Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Card>
                ))}
              </div>

              {/* Latest Blocks Section */}
              <Card className="bg-surface/60 border-border/10 backdrop-blur-sm">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-semibold text-text-primary">Latest Blocks</h2>
                      <p className="text-text-secondary text-sm mt-1">Recent blocks on your node</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button variant="ghost" size="sm">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Refresh
                      </Button>
                      <Button variant="ghost" size="sm">
                        View All Blocks
                        <ExternalLink className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </div>

                  {/* Table Header */}
                  <div className="grid grid-cols-6 gap-4 pb-4 border-b border-border/10 text-sm font-medium text-text-secondary">
                    <div>Block</div>
                    <div>Age</div>
                    <div>Txns</div>
                    <div>Miner</div>
                    <div>Gas Used</div>
                    <div>Hash</div>
                  </div>

                  {/* Table Row */}
                  <div className="grid grid-cols-6 gap-4 py-4 text-sm text-text-primary hover:bg-surface/40 rounded-lg transition-colors duration-200">
                    <div className="font-medium">#0</div>
                    <div className="text-text-secondary">9s ago</div>
                    <div>0</div>
                    <div className="font-mono text-xs text-text-secondary truncate">0x00000000...000000</div>
                    <div>
                      <span className="text-text-primary">0.00 Gwei</span>
                      <div className="text-xs text-text-secondary">of 30000000.00 Gwei</div>
                    </div>
                    <div className="font-mono text-xs text-text-secondary truncate">0xa8114fd...2a1938</div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;