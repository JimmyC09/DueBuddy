import * as Notifications from 'expo-notifications';
import { getMonthlyDueDate } from './dates';
import { getReminderMessage } from './messages';

const PREFIX = 'duebuddy-';
const REMINDER_OFFSETS = [3, 1, 0];
const REMINDER_HOUR = 10;

const MAX_REMINDERS = 60;
const MONTHS_AHEAD = 12;

// Request notification permission.
export async function ensureNotificationPermission() {
  let permission = await Notifications.getPermissionsAsync();

  if (!permission.granted) {
    permission = await Notifications.requestPermissionsAsync();
  }

  return permission.granted;
}

// Build the notification schedule.
export function buildReminderPlan(responsibilities) {
  const now = new Date();

  const monthly = [];
  const dated = [];

  for (const item of responsibilities) {
    for (const offset of REMINDER_OFFSETS) {
      const message = getReminderMessage(item, offset);

      const content = {
        ...message,
        sound: true,
        data: {
          responsibilityId: item.id,
          daysBefore: offset,
        },
      };

      // Use monthly recurrence when the reminder
      // always falls on the same calendar day.
      if (item.day <= 28 && item.day - offset >= 1) {
        monthly.push({
          identifier: `${PREFIX}${item.id}-monthly-${offset}-${item.day}`,
          content,
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.MONTHLY,
            day: item.day - offset,
            hour: REMINDER_HOUR,
            minute: 0,
          },
        });

        continue;
      }

      // Handle shorter months and reminders that
      // cross into the previous month.
      for (let month = 0; month <= MONTHS_AHEAD; month++) {
        const reminderDate = getMonthlyDueDate(
          now.getFullYear(),
          now.getMonth() + month,
          item.day
        );

        reminderDate.setDate(
          reminderDate.getDate() - offset
        );

        reminderDate.setHours(REMINDER_HOUR, 0, 0, 0);

        // Never schedule notifications in the past.
        if (reminderDate <= now) continue;

        dated.push({
          identifier:
            `${PREFIX}${item.id}-${offset}-${reminderDate.getTime()}`,
          content,
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: reminderDate,
          },
        });
      }
    }
  }

  // Prioritize the earliest individual reminders.
  dated.sort(
    (a, b) => a.trigger.date - b.trigger.date
  );

  if (monthly.length > MAX_REMINDERS) {
    throw new Error('Too many recurring responsibilities.');
  }

  const availableSlots = MAX_REMINDERS - monthly.length;

  return [
    ...monthly,
    ...dated.slice(0, availableSlots),
  ];
}

// Synchronize notifications with saved responsibilities.
export async function syncReminders(responsibilities) {
  const plan = buildReminderPlan(responsibilities);

  const existing =
    await Notifications.getAllScheduledNotificationsAsync();

  // Only manage DueBuddy's automatic reminders.
  const managed = existing.filter(
    (item) => item.identifier.startsWith(PREFIX)
  );

  const unchanged = new Set();

  // Keep valid reminders and cancel outdated ones.
  for (const item of managed) {
    const desired = plan.find(
      (current) => current.identifier === item.identifier
    );

    if (
      desired &&
      desired.content.title === item.content.title &&
      desired.content.body === item.content.body
    ) {
      unchanged.add(item.identifier);
    } else {
      await Notifications.cancelScheduledNotificationAsync(
        item.identifier
      );
    }
  }

  // Request permission before scheduling.
  if (plan.length > 0) {
    const authorized = await ensureNotificationPermission();

    if (!authorized) {
      return {
        authorized: false,
        count: 0,
      };
    }
  }

  // Schedule only new or changed reminders.
  for (const item of plan) {
    if (!unchanged.has(item.identifier)) {
      await Notifications.scheduleNotificationAsync(item);
    }
  }

  // Verify reminders actually exist on the device.
  const scheduled = await getScheduledReminders();

  const scheduledIds = new Set(
    scheduled.map((item) => item.identifier)
  );

  if (plan.some((item) => !scheduledIds.has(item.identifier))) {
    throw new Error('Some reminders could not be scheduled.');
  }

  return {
    authorized: true,
    count: scheduled.length,
  };
}

// Get the currently scheduled automatic reminders.
export async function getScheduledReminders() {
  const notifications =
    await Notifications.getAllScheduledNotificationsAsync();

  return notifications.filter(
    (item) => item.identifier.startsWith(PREFIX)
  );
}
