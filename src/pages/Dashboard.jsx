import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useExpenses } from '../hooks/useExpenses';
import ExpenseModal from '../components/ExpenseModal';
import ExpenseTable from '../components/ExpenseTable';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const COLORS = ['#6366f1', '#22c55e', '#ef4444', '#f59e0b', '#8b5cf6', '#ec4899', '#0ea5e9'];

export default function Dashboard() {
  const { expenses, loading, summary, add, update, remove } = useExpenses();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const handleSave = async (data) => {
    try {
      if (editingExpense) {
        await update(editingExpense.id, data);
      } else {
        await add(data);
      }
    } catch (error) {
      console.error("Failed to save expense:", error);
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      await remove(id);
    }
  };

  const openNewModal = () => {
    setEditingExpense(null);
    setIsModalOpen(true);
  };

  // Prepare chart data
  const categoryData = expenses
    .filter(e => e.type === 'expense')
    .reduce((acc, curr) => {
      const existing = acc.find(item => item.name === curr.category);
      if (existing) existing.value += Number(curr.amount);
      else acc.push({ name: curr.category, value: Number(curr.amount) });
      return acc;
    }, [])
    .sort((a, b) => b.value - a.value);

  return (
    <div className="animate-fade-in">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>Dashboard</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back! Track your finances.</p>
        </div>
        <button className="btn btn-primary" onClick={openNewModal}>
          <Plus size={18} /> New Transaction
        </button>
      </header>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-card">
          <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Total Balance</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700, margin: 0 }}>
            ${summary.balance.toFixed(2)}
          </p>
        </div>
        <div className="glass-card">
          <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Income</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700, margin: 0, color: 'var(--success)' }}>
            +${summary.totalIncome.toFixed(2)}
          </p>
        </div>
        <div className="glass-card">
          <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Expenses</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700, margin: 0, color: 'var(--danger)' }}>
            -${summary.totalExpense.toFixed(2)}
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem', alignItems: 'start' }}>
        {/* Transactions List */}
        <div className="glass-card">
          <h3 style={{ marginBottom: '1rem' }}>Recent Transactions</h3>
          {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading transactions...</div>
          ) : (
            <ExpenseTable 
              expenses={expenses} 
              onEdit={handleEdit} 
              onDelete={handleDelete} 
            />
          )}
        </div>

        {/* Small Analytics Preview */}
        <div className="glass-card" style={{ height: '100%' }}>
          <h3 style={{ marginBottom: '1rem' }}>Expenses by Category</h3>
          {categoryData.length > 0 ? (
            <div style={{ height: '250px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Legend */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
                {categoryData.slice(0, 4).map((item, index) => (
                  <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: COLORS[index % COLORS.length] }}></div>
                      <span style={{ color: 'var(--text-secondary)' }}>{item.name}</span>
                    </div>
                    <span style={{ fontWeight: 500 }}>${item.value.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No expense data to display</div>
          )}
        </div>
      </div>

      <ExpenseModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialData={editingExpense}
      />
    </div>
  );
}
