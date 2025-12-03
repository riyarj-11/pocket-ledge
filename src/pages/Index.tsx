import { useState } from 'react';
import { Expense } from '@/types/expense';
import { SummaryCards } from '@/components/expense/SummaryCards';
import { ExpenseForm } from '@/components/expense/ExpenseForm';
import { ExpenseList } from '@/components/expense/ExpenseList';
import { CategoryChart } from '@/components/expense/CategoryChart';
import { Wallet } from 'lucide-react';

const SAMPLE_EXPENSES: Expense[] = [
  { id: '1', amount: 45.99, description: 'Grocery shopping', category: 'food', date: new Date() },
  { id: '2', amount: 12.50, description: 'Uber ride', category: 'transport', date: new Date(Date.now() - 86400000) },
  { id: '3', amount: 89.00, description: 'Electric bill', category: 'bills', date: new Date(Date.now() - 172800000) },
  { id: '4', amount: 24.99, description: 'Netflix subscription', category: 'entertainment', date: new Date(Date.now() - 259200000) },
];

const Index = () => {
  const [expenses, setExpenses] = useState<Expense[]>(SAMPLE_EXPENSES);

  const handleAddExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-6xl py-8 px-4">
        {/* Header */}
        <header className="mb-8 animate-slide-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-primary/10">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-display font-bold">Expense Tracker</h1>
          </div>
          <p className="text-muted-foreground">
            Track your spending and take control of your finances
          </p>
        </header>

        {/* Summary Cards */}
        <section className="mb-8">
          <SummaryCards expenses={expenses} />
        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Form & Chart */}
          <div className="space-y-6">
            <ExpenseForm onAddExpense={handleAddExpense} />
            <CategoryChart expenses={expenses} />
          </div>

          {/* Right Column - Expense List */}
          <div className="lg:col-span-2">
            <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
