import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Package, AlertTriangle, DollarSign, BarChart3 } from "lucide-react";
import { mockAssets } from "@/data/mockAssets";

const DashboardStats = () => {
  const totalAssets = mockAssets.length;
  const totalValue = mockAssets.reduce((sum, asset) => sum + asset.currentValue, 0);
  const totalDepreciation = mockAssets.reduce((sum, asset) => sum + asset.depreciation, 0);
  const activeAssets = mockAssets.filter(asset => asset.status === 'active').length;
  const maintenanceAssets = mockAssets.filter(asset => asset.status === 'maintenance').length;
  const depreciationRate = ((totalDepreciation / (totalValue + totalDepreciation)) * 100);

  const stats = [
    {
      title: "Total Assets",
      value: totalAssets.toString(),
      icon: Package,
      change: "+12%",
      changeType: "positive" as const,
      description: "from last month"
    },
    {
      title: "Total Value",
      value: `$${totalValue.toLocaleString()}`,
      icon: DollarSign,
      change: "-2.1%",
      changeType: "negative" as const,
      description: "depreciation this year"
    },
    {
      title: "Active Assets",
      value: activeAssets.toString(),
      icon: TrendingUp,
      change: "+5.2%",
      changeType: "positive" as const,
      description: "operational efficiency"
    },
    {
      title: "Needs Maintenance",
      value: maintenanceAssets.toString(),
      icon: AlertTriangle,
      change: "0%",
      changeType: "neutral" as const,
      description: "scheduled this month"
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index} className="relative overflow-hidden bg-gradient-card border-0 shadow-md hover:shadow-lg transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <stat.icon className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline space-x-2">
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <Badge 
                variant={stat.changeType === 'positive' ? 'default' : stat.changeType === 'negative' ? 'destructive' : 'secondary'}
                className="text-xs"
              >
                {stat.changeType === 'positive' && <TrendingUp className="h-3 w-3 mr-1" />}
                {stat.changeType === 'negative' && <TrendingDown className="h-3 w-3 mr-1" />}
                {stat.changeType === 'neutral' && <BarChart3 className="h-3 w-3 mr-1" />}
                {stat.change}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {stat.description}
            </p>
          </CardContent>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
        </Card>
      ))}
    </div>
  );
};

export default DashboardStats;