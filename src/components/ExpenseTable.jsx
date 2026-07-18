import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

export default function ExpenseTable({ expenses, onEdit, onDelete }) {
  if (!expenses || expenses.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
        No transactions found. Add one to get started!
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
            <th style={{ padding: '1rem', fontWeight: 500 }}>Date</th>
            <th style={{ padding: '1rem', fontWeight: 500 }}>Title</th>
            <th style={{ padding: '1rem', fontWeight: 500 }}>Category</th>
            <th style={{ padding: '1rem', fontWeight: 500 }}>Amount</th>
            <th style={{ padding: '1rem', fontWeight: 500, textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'var(--transition)' }}>
              <td style={{ padding: '1rem', whiteSpace: 'nowrap' }}>{new Date(expense.date).toLocaleDateString()}</td>
              <td style={{ padding: '1rem', fontWeight: 500 }}>{expense.title}</td>
              <td style={{ padding: '1rem' }}>
                <span style={{ 
                  background: 'var(--bg-input)', padding: '0.25rem 0.75rem', 
                  borderRadius: 'var(--radius-full)', fontSize: '0.75rem' 
                }}>
                  {expense.category}
                </span>
              </td>
              <td style={{ 
                padding: '1rem', 
                fontWeight: 600,
                color: expense.type === 'income' ? 'var(--success)' : 'var(--text-primary)'
              }}>
                {expense.type === 'income' ? '+' : '-'}${Number(expense.amount).toFixed(2)}
              </td>
              <td style={{ padding: '1rem', textAlign: 'right' }}>
                <button onClick={() => onEdit(expense)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', marginRight: '0.5rem' }}>
                  <Edit2 size={16} />
                </button>
                <button onClick={() => onDelete(expense.id)} style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}>
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
