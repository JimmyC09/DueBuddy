
// Calculate the next monthly due date.
export function getNextDueDate(day) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let dueDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    day
  );

  // If this month's deadline passed, use next month.
  if (dueDate < today) {
    dueDate = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      day
    );
  }

  return dueDate;
}

// Calculate remaining calendar days.
export function getDaysRemaining(day) {
  const today = new Date();
  const due = getNextDueDate(day);

  const todayUTC = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const dueUTC = Date.UTC(
    due.getFullYear(),
    due.getMonth(),
    due.getDate()
  );

  return Math.round(
    (dueUTC - todayUTC) / 86400000
  );
}

// Generate a readable deadline label.
export function getDueLabel(day) {
  const days = getDaysRemaining(day);

  if (days === 0) return 'Due today';
  if (days === 1) return 'Tomorrow';

  return `${days} days`;
}
