/**
 * Formats transaction date
 * - Today: "Today"
 * - Yesterday: "Yesterday"
 * - Last week: display the day name (e.g., "Tuesday")
 * - Older entries: display the date (e.g., "10/1/22")
 */

export function formatTransactionDate(dateString: string): string {
  const transactionDate = new Date(dateString);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const transactionDay = new Date(transactionDate.getFullYear(), transactionDate.getMonth(), transactionDate.getDate());
  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

  if (transactionDay.getTime() === today.getTime()) {
    return 'Today';
  } else if (transactionDay.getTime() === yesterday.getTime()) {
    return 'Yesterday';
  } else if (transactionDate >= oneWeekAgo) {
    // Display day name for last week
    return transactionDate.toLocaleDateString('en-US', { weekday: 'long' });
  } else {
    // Display date for older entries (M/D/YY format)
    const month = transactionDate.getMonth() + 1;
    const day = transactionDate.getDate();
    const year = transactionDate.getFullYear().toString().slice(-2);
    return `${month}/${day}/${year}`;
  }
}

