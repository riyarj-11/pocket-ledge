import { Expense, getCategoryInfo } from '@/types/expense';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, UtensilsCrossed, Car, Tv, ShoppingBag, Receipt, Heart, MoreHorizontal } from 'lucide-react';
import { format } from 'date-fns';

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

const categoryIcons = {
  food: UtensilsCrossed,
  transport: Car,
  entertainment: Tv,
  shopping: ShoppingBag,
  bills: Receipt,
  health: Heart,
  other: MoreHorizontal,
};

export function ExpenseList({ expenses, onDeleteExpense }: ExpenseListProps) {
  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (expenses.length === 0) {
    return (
      <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-sm text-center">
        <div className="text-muted-foreground">
          <Receipt className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="font-medium">No expenses yet</p>
          <p className="text-sm mt-1">Add your first expense to get started</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-4 border-b border-border/50">
        <h3 className="text-lg font-display font-semibold">Recent Expenses</h3>
      </div>
      <div className="divide-y divide-border/50 max-h-[400px] overflow-y-auto">
        {sortedExpenses.map((expense, index) => {
          const categoryInfo = getCategoryInfo(expense.category);
          const Icon = categoryIcons[expense.category];
          
          return (
            <div
              key={expense.id}
              className="p-4 flex items-center gap-4 hover:bg-muted/30 transition-colors animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${categoryInfo.color}20` }}
              >
                <Icon className="w-5 h-5" style={{ color: categoryInfo.color }} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{expense.description}</p>
                <p className="text-sm text-muted-foreground">
                  {categoryInfo.label} • {format(new Date(expense.date), 'MMM d, yyyy')}
                </p>
              </div>
              
              <div className="text-right flex items-center gap-2">
                <span className="font-display font-semibold text-expense">
                  -₹{expense.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={() => onDeleteExpense(expense.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
