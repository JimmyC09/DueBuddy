
// Return a due date, including shorter months.
export function getMonthlyDueDate(year, month, day) {
  const lastDay = new Date(year, month + 1, 0).getDate();

  return new Date(
    year,
    month,
    Math.min(day, lastDay)
  );
}

// Calculate the next monthly due date.
export function getNextDueDate(day) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let dueDate = getMonthlyDueDate(
    today.getFullYear(),
    today.getMonth(),
    day
  );

  if (dueDate < today) {
    dueDate = getMonthlyDueDate(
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
