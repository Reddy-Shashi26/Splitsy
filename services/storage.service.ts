import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SoloExpense {
  id: string;
  title: string;
  amount: number;
  date: string; // ISO string
  categoryId: string;
}

const SOLO_EXPENSES_KEY = '@splitsy_solo_expenses';

export const StorageService = {
  // Save a new expense locally
  async saveSoloExpense(expense: Omit<SoloExpense, 'id'>): Promise<SoloExpense> {
    try {
      const newExpense: SoloExpense = {
        ...expense,
        id: Math.random().toString(36).substring(2, 15),
      };

      const existing = await this.getSoloExpenses();
      const updated = [newExpense, ...existing];
      
      await AsyncStorage.setItem(SOLO_EXPENSES_KEY, JSON.stringify(updated));
      return newExpense;
    } catch (e) {
      console.error('Error saving solo expense:', e);
      throw e;
    }
  },

  // Retrieve all local expenses
  async getSoloExpenses(): Promise<SoloExpense[]> {
    try {
      const data = await AsyncStorage.getItem(SOLO_EXPENSES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error getting solo expenses:', e);
      return [];
    }
  },

  // Delete a specific local expense
  async deleteSoloExpense(id: string): Promise<void> {
    try {
      const existing = await this.getSoloExpenses();
      const updated = existing.filter(exp => exp.id !== id);
      await AsyncStorage.setItem(SOLO_EXPENSES_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Error deleting solo expense:', e);
      throw e;
    }
  },

  // Placeholder for the "Sync to Firebase" logic
  async markAsSynced(): Promise<void> {
    // We will build this feature out later as requested by the user
  }
};
