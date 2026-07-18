import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { subscribeToExpenses, addExpense, updateExpense, deleteExpense } from '../services/expenseService';

export function useExpenses() {
  const { currentUser } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;
    
    setLoading(true);
    const unsubscribe = subscribeToExpenses(currentUser.uid, (data) => {
      setExpenses(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const add = async (data) => {
    if (!currentUser) throw new Error("No authenticated user");
    return addExpense(currentUser.uid, data);
  };

  const update = async (id, data) => {
    return updateExpense(id, data);
  };

  const remove = async (id) => {
    return deleteExpense(id);
  };

  const summary = useMemo(() => {
    const totalIncome = expenses
      .filter(e => e.type === 'income')
      .reduce((sum, e) => sum + Number(e.amount), 0);
      
    const totalExpense = expenses
      .filter(e => e.type === 'expense')
      .reduce((sum, e) => sum + Number(e.amount), 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    };
  }, [expenses]);

  return {
    expenses,
    loading,
    summary,
    add,
    update,
    remove
  };
}
