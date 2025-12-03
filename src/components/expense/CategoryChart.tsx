import { Expense, CATEGORIES, Category } from '@/types/expense';
import { Card } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface CategoryChartProps {
  expenses: Expense[];
}

export function CategoryChart({ expenses }: CategoryChartProps) {
  const categoryTotals = CATEGORIES.map((cat) => {
    const total = expenses
      .filter((exp) => exp.category === cat.value)
      .reduce((sum, exp) => sum + exp.amount, 0);
    return {
      name: cat.label,
      value: total,
      color: cat.color,
    };
  }).filter((cat) => cat.value > 0);

  const totalAmount = categoryTotals.reduce((sum, cat) => sum + cat.value, 0);

  if (expenses.length === 0) {
    return (
      <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm">
        <h3 className="text-lg font-display font-semibold mb-4">Spending by Category</h3>
        <div className="h-[200px] flex items-center justify-center text-muted-foreground">
          <p>Add expenses to see breakdown</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm">
      <h3 className="text-lg font-display font-semibold mb-4">Spending by Category</h3>
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryTotals}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {categoryTotals.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => [`₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 'Amount']}
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 space-y-2">
        {categoryTotals.map((cat) => (
          <div key={cat.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
              <span className="text-muted-foreground">{cat.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium">₹{cat.value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              <span className="text-muted-foreground text-xs">
                ({((cat.value / totalAmount) * 100).toFixed(0)}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
