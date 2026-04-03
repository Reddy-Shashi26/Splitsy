import { collection, doc, addDoc, deleteDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { db, auth } from './firebase';

export interface CreateExpensePayload {
  title: string;
  amount: number;
  category: string;
  paidBy: string;
  paidByName: string;
  splitAmong: string[];
}

export const ExpenseService = {
  async addExpense(roomId: string, expense: CreateExpensePayload) {
    const user = auth.currentUser;
    if (!user) throw new Error('Not authenticated');

    const expensesRef = collection(db, `rooms/${roomId}/expenses`);
    const docRef = await addDoc(expensesRef, {
      ...expense,
      amount: Number(expense.amount),
      createdAt: serverTimestamp(),
      createdByUid: user.uid,
    });
    return docRef.id;
  },

  async deleteExpense(roomId: string, expenseId: string) {
    const user = auth.currentUser;
    if (!user) throw new Error('Not authenticated');

    // First retrieve expense and room to check permissions
    const roomRef = doc(db, `rooms/${roomId}`);
    const roomSnap = await getDoc(roomRef);
    if (!roomSnap.exists()) throw new Error('Room not found');
    const roomData = roomSnap.data();

    const expRef = doc(db, `rooms/${roomId}/expenses/${expenseId}`);
    const expSnap = await getDoc(expRef);
    if (!expSnap.exists()) throw new Error('Expense not found');
    const expData = expSnap.data();

    const isCreator = roomData.createdBy === user.uid;
    const isOwner = expData.createdByUid === user.uid;

    if (isCreator || (isOwner && roomData.allowMemberDelete)) {
      await deleteDoc(expRef);
    } else {
      throw new Error('Permission denied to delete this expense');
    }
  }
};
