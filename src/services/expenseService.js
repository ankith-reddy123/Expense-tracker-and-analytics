// Mock LocalStorage Implementation to bypass Firebase
const STORAGE_KEY = 'expense_tracker_data';
let listeners = [];

function getLocalData() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function setLocalData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  notifyListeners(data);
}

function notifyListeners(data) {
  listeners.forEach(callback => callback(data));
}

// Generate random ID
function generateId() {
  return Math.random().toString(36).substring(2, 15);
}

export async function addExpense(userId, expenseData) {
  const current = getLocalData();
  const newExpense = {
    id: generateId(),
    ...expenseData,
    userId,
    createdAt: new Date().toISOString()
  };
  setLocalData([newExpense, ...current]);
  return newExpense;
}

export async function updateExpense(expenseId, expenseData) {
  const current = getLocalData();
  const updated = current.map(item => 
    item.id === expenseId 
      ? { ...item, ...expenseData, updatedAt: new Date().toISOString() }
      : item
  );
  setLocalData(updated);
}

export async function deleteExpense(expenseId) {
  const current = getLocalData();
  const filtered = current.filter(item => item.id !== expenseId);
  setLocalData(filtered);
}

// Real-time listener mock
export function subscribeToExpenses(userId, callback) {
  const current = getLocalData();
  
  // Sort by date descending
  const sorted = [...current].sort((a, b) => new Date(b.date) - new Date(a.date));
  callback(sorted);
  
  const listener = (data) => {
    const s = [...data].sort((a, b) => new Date(b.date) - new Date(a.date));
    callback(s);
  };
  
  listeners.push(listener);
  
  return () => {
    listeners = listeners.filter(fn => fn !== listener);
  };
}
