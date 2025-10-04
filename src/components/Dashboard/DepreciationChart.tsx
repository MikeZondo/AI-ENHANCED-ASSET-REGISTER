import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { mockAssets } from "@/data/mockAssets";
import { getAssetAge } from "@/utils/depreciation";

const DepreciationChart = () => {
  // Calculate depreciation data over time
  const depreciationData = mockAssets.map(asset => {
    const age = getAssetAge(asset.purchaseDate);
    const depreciationRate = (asset.depreciation / asset.purchasePrice) * 100;
    
    return {
      name: asset.name.substring(0, 15) + '...',
      age,
      currentValue: asset.currentValue,
      originalValue: asset.purchasePrice,
      depreciationRate: Math.round(depreciationRate)
    };
  });

  // Category distribution data
  const categoryData = mockAssets.reduce((acc, asset) => {
    const existingCategory = acc.find(item => item.name === asset.category);
    if (existingCategory) {
      existingCategory.value += asset.currentValue;
      existingCategory.count += 1;
    } else {
      acc.push({
        name: asset.category,
        value: asset.currentValue,
        count: 1
      });
    }
    return acc;
  }, [] as { name: string; value: number; count: number }[]);

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--primary-glow))', 'hsl(var(--accent))', 'hsl(var(--success))', 'hsl(var(--warning))'];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Asset Value vs Age</CardTitle>
          <CardDescription>
            Depreciation tracking across all assets
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={depreciationData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="age" 
                  className="text-muted-foreground"
                  label={{ value: 'Age (years)', position: 'insideBottom', offset: -5 }}
                />
                <YAxis 
                  className="text-muted-foreground"
                  label={{ value: 'Value ($)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="currentValue" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Asset Distribution</CardTitle>
          <CardDescription>
            Value distribution by category
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Value']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DepreciationChart;