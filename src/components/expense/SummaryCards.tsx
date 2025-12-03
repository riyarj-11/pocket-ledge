import { Expense, CATEGORIES } from '@/types/expense';
import { Card } from '@/components/ui/card';
import { TrendingDown, Receipt, Calendar } from 'lucide-react';

interface SummaryCardsProps {
  expenses: Expense[];
}

export function SummaryCards({ expenses }: SummaryCardsProps) {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const thisMonth = new Date().getMonth();
  const thisYear = new Date().getFullYear();
  
  const monthlyExpenses = expenses.filter(exp => {
    const expDate = new Date(exp.date);
    return expDate.getMonth() === thisMonth && expDate.getFullYear() === thisYear;
  });
  
  const monthlyTotal = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const avgTransaction = expenses.length > 0 ? totalExpenses / expenses.length : 0;

  const cards = [
    {
      title: 'Total Spent',
      value: totalExpenses,
      subtitle: 'All time',
      icon: TrendingDown,
      gradient: 'from-expense/20 to-expense/5',
    },
    {
      title: 'This Month',
      value: monthlyTotal,
      subtitle: `${monthlyExpenses.length} transactions`,
      icon: Calendar,
      gradient: 'from-chart-2/20 to-chart-2/5',
    },
    {
      title: 'Avg Transaction',
      value: avgTransaction,
      subtitle: `${expenses.length} total`,
      icon: Receipt,
      gradient: 'from-chart-3/20 to-chart-3/5',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          className={`p-6 border-0 bg-gradient-to-br ${card.gradient} backdrop-blur-sm animate-slide-up`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">{card.title}</p>
              <p className="text-3xl font-display font-bold mt-2">
                ₹{card.value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{card.subtitle}</p>
            </div>
            <div className="p-2 rounded-lg bg-background/50">
              <card.icon className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
