export interface Expense {
  id?: string;
  title: string;
  amount: number;
  category: string;
  paidBy: string;
  paidByName: string;
  splitAmong: string[]; // UIDs
  createdAt: any;
  createdByUid: string;
}

export interface Member {
  name: string;
  email: string;
  joinedAt: any;
  isCreator: boolean;
}

export interface Transfer {
  from: string;
  fromName: string;
  to: string;
  toName: string;
  amount: number;
}

export function calculateSettlements(
  expenses: Expense[],
  members: Record<string, Member>
): Transfer[] {
  // 1. Calculate each member's net balance
  // positive = they should receive money (they paid more than their share)
  // negative = they owe money (they paid less than their share)
  const balances: Record<string, number> = {};

  // Initialize all members with 0
  Object.keys(members).forEach((uid) => {
    balances[uid] = 0;
  });

  expenses.forEach((expense) => {
    const { amount, paidBy, splitAmong } = expense;
    if (splitAmong.length === 0) return;

    // The payer gets credited the full amount
    if (balances[paidBy] !== undefined) {
      balances[paidBy] += amount;
    }

    // Each person involved gets debited their share
    const share = amount / splitAmong.length;
    splitAmong.forEach((uid) => {
      if (balances[uid] !== undefined) {
        balances[uid] -= share;
      }
    });
  });

  // 2. Separate into debtors and creditors
  const creditors: { uid: string; amount: number }[] = [];
  const debtors: { uid: string; amount: number }[] = [];

  Object.entries(balances).forEach(([uid, balance]) => {
    // Round to avoid float precision issues
    const rounded = Math.round(balance * 100) / 100;
    if (rounded > 0.01) {
      creditors.push({ uid, amount: rounded });
    } else if (rounded < -0.01) {
      debtors.push({ uid, amount: Math.abs(rounded) });
    }
  });

  // Sort by amount descending
  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  // 3. Greedily match debtors to creditors
  const transfers: Transfer[] = [];
  let i = 0; // debtors index
  let j = 0; // creditors index

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];

    const amount = Math.min(debtor.amount, creditor.amount);

    transfers.push({
      from: debtor.uid,
      fromName: members[debtor.uid]?.name || 'Unknown',
      to: creditor.uid,
      toName: members[creditor.uid]?.name || 'Unknown',
      amount: Math.round(amount * 100) / 100,
    });

    debtor.amount -= amount;
    creditor.amount -= amount;

    if (debtor.amount < 0.01) i++;
    if (creditor.amount < 0.01) j++;
  }

  return transfers;
}
