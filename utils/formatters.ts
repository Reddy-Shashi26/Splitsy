export function formatCurrency(amount: number): string {
  if (amount === undefined || amount === null) return '₹ 0.00';
  
  // Custom format since Intl on some older JS engines inside React Native buggy with standard INR
  return '₹ ' + Math.abs(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function formatDate(timestamp: any): string {
  if (!timestamp) return '';
  // Handle Firestore Timestamp or Date or fallback
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  
  // Format: 'Oct 12, 2023'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatTime(timestamp: any): string {
  if (!timestamp) return '';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}
