import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  AppState,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  ActivityIndicator,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';

import {
  loadResponsibilities,
  saveResponsibilities,
} from './utils/storage';

import {
  getDaysRemaining,
  getNextDueDate,
  getDueLabel,
} from './utils/dates';

import {
  syncReminders,
  getScheduledReminders,
  buildReminderPlan,
} from './utils/notifications';

const COLORS = {
  background: '#17131F',
  border: '#382D48',
  success: '#A8DFC5',
  urgent: '#F5B9C9',
  soon: '#F6D29A',
  card: '#282033',
  secondary: '#403052',
  primary: '#C9AAFF',
  mascot: '#8859CC',
  text: '#F6F1FF',
  muted: '#A79BB8',
  dark: '#251638',
};

const CATEGORIES = [
  { name: 'Housing', icon: 'home' },
  { name: 'Utilities', icon: 'zap' },
  { name: 'Credit card', icon: 'credit-card' },
  { name: 'Subscription', icon: 'tv' },
  { name: 'Other', icon: 'calendar' },
];

// Allow notifications while DueBuddy is open.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [responsibilities, setResponsibilities] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);

  const [reminderStatus, setReminderStatus] = useState(
    'Checking reminders...'
  );

  // Reminder center state.
  const [showReminders, setShowReminders] = useState(false);
  const [scheduleLoading, setScheduleLoading] = useState(false);
  const [scheduleError, setScheduleError] = useState('');
  const [scheduledCount, setScheduledCount] = useState(0);
  const [scheduledItems, setScheduledItems] = useState([]);

  const scheduleLock = useRef(false);

  // Responsibility form state.
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState('');
  const [day, setDay] = useState('');
  const [category, setCategory] = useState('Other');

  const [currentDate, setCurrentDate] = useState(new Date());

  const scrollRef = useRef(null);
  const saveLock = useRef(false);

  // Load saved information when the application starts.
  useEffect(() => {
    async function initialize() {
      try {
        const saved = await loadResponsibilities();

        setResponsibilities(saved);

        await refreshReminders(saved);

        setLoaded(true);
      } catch (error) {
        Alert.alert(
          'Storage error',
          'Unable to load your responsibilities. Please reopen the app.'
        );
      }
    }

    initialize();
  }, []);

  // Refresh reminders when returning to the application.
  useEffect(() => {
    if (!loaded) return;

    const subscription = AppState.addEventListener(
      'change',
      async (nextState) => {
        if (nextState === 'active') {
          setCurrentDate(new Date());

          if (saveLock.current) return;

          saveLock.current = true;
          setSaving(true);

          try {
            await refreshReminders(responsibilities);
          } finally {
            saveLock.current = false;
            setSaving(false);
          }
        }
      }
    );

    return () => subscription.remove();
  }, [loaded, responsibilities]);

  // Synchronize automatic reminders.
  async function refreshReminders(items) {
    try {
      const result = await syncReminders(items);

      if (!result.authorized) {
        setReminderStatus('Notifications disabled');
        return;
      }

      setReminderStatus(
        `${result.count} automatic reminders scheduled`
      );
    } catch (error) {
      console.error('Reminder scheduling error:', error);

      setReminderStatus('Reminder scheduling failed');

      Alert.alert(
        'Reminder error',
        'Your responsibilities are saved, but some reminders could not be scheduled. Reopen DueBuddy to retry.'
      );
    }
  }

  // Save changes and update notifications.
  async function updateResponsibilities(updated) {
    if (!loaded || saveLock.current) return false;

    saveLock.current = true;
    setSaving(true);

    try {
      await saveResponsibilities(updated);

      setResponsibilities(updated);

      await refreshReminders(updated);

      return true;
    } catch (error) {
      Alert.alert('Error', 'Unable to save changes.');
      return false;
    } finally {
      saveLock.current = false;
      setSaving(false);
    }
  }

  // Reset the add/edit form.
  function resetForm() {
    setName('');
    setDay('');
    setCategory('Other');
    setEditingId(null);
    setShowForm(false);
  }

  function openAddForm() {
    resetForm();
    setShowForm(true);

    scrollRef.current?.scrollTo({
      y: 0,
      animated: true,
    });
  }

  function openEditForm(item) {
    setEditingId(item.id);
    setName(item.name);
    setDay(String(item.day));
    setCategory(item.category);
    setShowForm(true);

    scrollRef.current?.scrollTo({
      y: 0,
      animated: true,
    });
  }

  // Add or update a responsibility.
  async function handleSave() {
    const dueDay = Number(day);

    if (!name.trim()) {
      Alert.alert(
        'Missing name',
        'Enter a responsibility name.'
      );
      return;
    }

    if (
      !Number.isInteger(dueDay) ||
      dueDay < 1 ||
      dueDay > 31
    ) {
      Alert.alert(
        'Invalid date',
        'Enter a day between 1 and 31.'
      );
      return;
    }

    const item = {
      id: editingId || Date.now().toString(),
      name: name.trim(),
      day: dueDay,
      category,
    };

    const updated = editingId
      ? responsibilities.map((current) =>
          current.id === editingId ? item : current
        )
      : [...responsibilities, item];

    const success = await updateResponsibilities(updated);

    if (success) {
      Keyboard.dismiss();
      resetForm();
    }
  }

  // Delete a responsibility and cancel its reminders.
  function handleDelete(item) {
    Alert.alert(
      'Delete responsibility?',
      `Remove ${item.name} from DueBuddy?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updated = responsibilities.filter(
              (current) => current.id !== item.id
            );

            const success =
              await updateResponsibilities(updated);

            if (success && editingId === item.id) {
              resetForm();
            }
          },
        },
      ]
    );
  }

  // Read existing scheduled notifications.
  // This function does not create additional reminders.
  async function viewScheduledReminders() {
    if (scheduleLock.current) return;

    scheduleLock.current = true;
    setScheduleLoading(true);
    setScheduleError('');

    try {
      const scheduled = await getScheduledReminders();

      const scheduledIds = new Set(
        scheduled.map((item) => item.identifier)
      );

      const plan = buildReminderPlan(responsibilities);
      const upcoming = [];

      for (const item of plan) {
        if (!scheduledIds.has(item.identifier)) continue;

        const timestamp =
          await Notifications.getNextTriggerDateAsync(
            item.trigger
          );

        if (
          typeof timestamp === 'number' &&
          Number.isFinite(timestamp)
        ) {
          const responsibility = responsibilities.find(
            (entry) =>
              entry.id === item.content.data?.responsibilityId
          );

          upcoming.push({
            id: item.identifier,
            name: responsibility?.name || 'Responsibility',
            message: item.content.body,
            timestamp,
          });
        }
      }

      upcoming.sort(
        (a, b) => a.timestamp - b.timestamp
      );

      setScheduledCount(scheduled.length);
      setScheduledItems(upcoming);
    } catch (error) {
      setScheduleError(
        'Unable to read the reminder schedule. Please try again.'
      );
    } finally {
      scheduleLock.current = false;
      setScheduleLoading(false);
    }
  }

  // Open the full-screen reminder center.
  function openReminderMenu() {
    setShowReminders(true);
    viewScheduledReminders();
  }

  // Preserve the working CP3 notification test.
  async function scheduleTestNotification() {
    try {
      const { status } =
        await Notifications.requestPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Permission required',
          'Please enable notifications in your iPhone settings.'
        );
        return;
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Hey, bestie! 💜',
          body: "Your bills miss you. Let's not ignore them.",
          sound: true,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 10,
          repeats: false,
        },
      });

      Alert.alert(
        'Reminder scheduled!',
        'Your notification will arrive in 10 seconds.'
      );
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  }

  // Sort responsibilities by upcoming deadline.
  const sortedResponsibilities =
    [...responsibilities].sort(
      (a, b) =>
        getDaysRemaining(a.day) -
        getDaysRemaining(b.day)
    );

  // Count responsibilities due within seven days.
  const upcomingCount = responsibilities.filter(
    (item) => getDaysRemaining(item.day) <= 7
  ).length;

  const todayLabel = currentDate.toLocaleDateString(
    'en-US',
    {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    }
  );

  // Change Buddy's message based on upcoming deadlines.
  const buddyMessage = !loaded
    ? 'Getting your responsibilities ready...'
    : responsibilities.length === 0
      ? 'Add a responsibility once. I’ll remember the dates.'
      : upcomingCount === 0
        ? 'Nothing due in the next 7 days. Enjoy the breathing room!'
        : upcomingCount === 1
          ? 'One deadline coming up. We’ve got this!'
          : 'A few deadlines are coming up. Let’s stay ahead!';

  const remindersHealthy = reminderStatus.includes(
    'automatic reminders scheduled'
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === 'ios' ? 'padding' : undefined
        }
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.brand}>
              <Text style={styles.logo}>
                duebuddy.
              </Text>

              <Text style={styles.date}>
                {todayLabel}
              </Text>
            </View>

            <Pressable
              style={styles.iconButton}
              onPress={openReminderMenu}
              accessibilityLabel="Manage reminders"
              disabled={!loaded || saving}
            >
              <Feather
                name="bell"
                size={22}
                color={COLORS.primary}
              />
            </Pressable>
          </View>

          {/* Add or edit responsibility form */}
          {showForm && (
            <View style={styles.formCard}>
              <View style={styles.formHeader}>
                <Text style={styles.formTitle}>
                  {editingId
                    ? 'Edit responsibility'
                    : 'New responsibility'}
                </Text>

                <Pressable
                  disabled={saving}
                  onPress={() => {
                    Keyboard.dismiss();
                    resetForm();
                  }}
                  accessibilityLabel="Close responsibility form"
                  accessibilityRole="button"
                >
                  <Feather
                    name="x"
                    color={COLORS.muted}
                    size={24}
                  />
                </Pressable>
              </View>

              <Text style={styles.inputLabel}>
                Name
              </Text>

              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="e.g. Electricity"
                placeholderTextColor={COLORS.muted}
                maxLength={50}
                editable={!saving}
              />

              <Text style={styles.inputLabel}>
                Monthly due day (1–31)
              </Text>

              <TextInput
                style={styles.input}
                value={day}
                onChangeText={setDay}
                keyboardType="number-pad"
                placeholder="e.g. 14"
                placeholderTextColor={COLORS.muted}
                maxLength={2}
                editable={!saving}
              />

              <Text style={styles.inputLabel}>
                Category
              </Text>

              <View style={styles.categories}>
                {CATEGORIES.map((item) => (
                  <Pressable
                    key={item.name}
                    disabled={saving}
                    onPress={() => setCategory(item.name)}
                    style={[
                      styles.category,
                      category === item.name &&
                        styles.selectedCategory,
                    ]}
                  >
                    <Feather
                      name={item.icon}
                      size={14}
                      color={
                        category === item.name
                          ? COLORS.dark
                          : COLORS.primary
                      }
                    />

                    <Text
                      style={[
                        styles.categoryText,
                        category === item.name &&
                          styles.selectedCategoryText,
                      ]}
                    >
                      {item.name}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <View style={styles.formReminderInfo}>
                <Feather
                  name="clock"
                  size={16}
                  color={COLORS.primary}
                />

                <Text style={styles.formReminderText}>
                  Reminders at 10 AM: 3 days before,
                  1 day before, and on the due date.
                </Text>
              </View>

              <Pressable
                style={[
                  styles.primaryButton,
                  (saving || !loaded) && styles.disabled,
                ]}
                onPress={handleSave}
                disabled={saving || !loaded}
              >
                <Text style={styles.primaryButtonText}>
                  {saving
                    ? 'Saving...'
                    : 'Save responsibility'}
                </Text>
              </Pressable>
            </View>
          )}

          {/* Welcome card */}
          <View style={styles.welcomeCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.greeting}>
                Hey, bestie!
              </Text>

              <Text style={styles.welcomeText}>
                {buddyMessage}
              </Text>
            </View>

            {/* DueBuddy mascot */}
            <View style={styles.mascot}>
              <View style={styles.eyes}>
                <View style={styles.eye}>
                  <View style={styles.pupil} />
                </View>

                <View style={styles.eye}>
                  <View style={styles.pupil} />
                </View>
              </View>

              <View style={styles.face}>
                <View style={styles.cheek} />
                <View style={styles.smile} />
                <View style={styles.cheek} />
              </View>
            </View>
          </View>

          {/* Summary cards */}
          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <Feather
                name="layers"
                size={19}
                color={COLORS.primary}
              />

              <Text style={styles.summaryNumber}>
                {responsibilities.length}
              </Text>

              <Text style={styles.summaryLabel}>
                Responsibilities
              </Text>
            </View>

            <View style={styles.summaryCard}>
              <Feather
                name="clock"
                size={19}
                color={COLORS.primary}
              />

              <Text style={styles.summaryNumber}>
                {upcomingCount}
              </Text>

              <Text style={styles.summaryLabel}>
                Due in 7 days
              </Text>
            </View>
          </View>

          {/* Automatic reminder status */}
          <Pressable
            style={styles.reminderCard}
            onPress={openReminderMenu}
            disabled={!loaded || saving}
            accessibilityRole="button"
            accessibilityLabel="View reminder schedule"
          >
            <View style={styles.reminderIcon}>
              <Feather
                name="bell"
                size={19}
                color={COLORS.primary}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.reminderHeading}>
                Reminder center
              </Text>

              <Text
                style={[
                  styles.reminderText,
                  !saving &&
                    remindersHealthy && {
                      color: COLORS.success,
                    },
                ]}
              >
                {saving
                  ? 'Updating reminders...'
                  : reminderStatus}
              </Text>
            </View>

            <Feather
              name="chevron-right"
              size={20}
              color={COLORS.muted}
            />
          </Pressable>

          {/* Responsibility list header */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Upcoming
            </Text>

            <Pressable
              style={[
                styles.addButton,
                (!loaded || saving) && styles.disabled,
              ]}
              onPress={openAddForm}
              disabled={!loaded || saving}
              accessibilityRole="button"
              accessibilityLabel="Add responsibility"
            >
              <Feather
                name="plus"
                size={18}
                color={COLORS.dark}
              />

              <Text style={styles.addButtonText}>
                Add
              </Text>
            </Pressable>
          </View>

          {!loaded && (
            <Text style={styles.date}>
              Loading saved responsibilities...
            </Text>
          )}

          {/* Empty state */}
          {loaded &&
            sortedResponsibilities.length === 0 && (
              <View style={styles.emptyCard}>
                <Feather
                  name="calendar"
                  size={32}
                  color={COLORS.primary}
                />

                <Text style={styles.emptyTitle}>
                  Nothing here yet!
                </Text>

                <Text style={styles.emptyText}>
                  Tap Add to set up your first monthly reminder.
                </Text>
              </View>
            )}

          {/* Responsibility cards */}
          {sortedResponsibilities.map((item) => {
            const categoryInfo =
              CATEGORIES.find(
                (current) =>
                  current.name === item.category
              ) || CATEGORIES[CATEGORIES.length - 1];

            const daysRemaining =
              getDaysRemaining(item.day);

            const nextDue = getNextDueDate(
              item.day
            ).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
            });

            const urgent = daysRemaining <= 1;

            const soon =
              daysRemaining > 1 &&
              daysRemaining <= 3;

            return (
              <View
                key={item.id}
                style={styles.responsibilityCard}
              >
                <View style={styles.responsibilityTop}>
                  <View style={styles.billIcon}>
                    <Feather
                      name={categoryInfo.icon}
                      size={22}
                      color={COLORS.primary}
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.billName}>
                      {item.name}
                    </Text>

                    <Text style={styles.billDate}>
                      {item.category} · Monthly on day {item.day}
                    </Text>
                  </View>

                  <View style={styles.deadline}>
                    <View
                      style={[
                        styles.duePill,
                        urgent && styles.urgentPill,
                        soon && styles.soonPill,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dueLabel,
                          urgent && {
                            color: COLORS.urgent,
                          },
                          soon && {
                            color: COLORS.soon,
                          },
                        ]}
                      >
                        {getDueLabel(item.day)}
                      </Text>
                    </View>

                    <Text style={styles.nextDate}>
                      {nextDue}
                    </Text>
                  </View>
                </View>

                <View style={styles.actions}>
                  <Pressable
                    style={styles.actionButton}
                    onPress={() => openEditForm(item)}
                    disabled={saving}
                    accessibilityLabel={`Edit ${item.name}`}
                    accessibilityRole="button"
                  >
                    <Feather
                      name="edit-2"
                      size={14}
                      color={COLORS.muted}
                    />

                    <Text style={styles.actionText}>
                      Edit
                    </Text>
                  </Pressable>

                  <Pressable
                    style={styles.actionButton}
                    onPress={() => handleDelete(item)}
                    disabled={saving}
                    accessibilityLabel={`Delete ${item.name}`}
                    accessibilityRole="button"
                  >
                    <Feather
                      name="trash-2"
                      size={14}
                      color="#E8A0AC"
                    />

                    <Text style={{ color: '#E8A0AC' }}>
                      Delete
                    </Text>
                  </Pressable>
                </View>
              </View>
            );
          })}

          <Text style={styles.footer}>
            Your responsibilities stay on this device.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Full-screen reminder center */}
      <Modal
        visible={showReminders}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={() => setShowReminders(false)}
      >
        <SafeAreaView style={styles.safeArea}>
          <StatusBar style="light" />

          {/* Reminder center header */}
          <View style={styles.modalHeader}>
            <Pressable
              style={styles.iconButton}
              onPress={() => setShowReminders(false)}
              accessibilityRole="button"
              accessibilityLabel="Back to dashboard"
            >
              <Feather
                name="arrow-left"
                size={22}
                color={COLORS.primary}
              />
            </Pressable>

            <Text style={styles.modalTitle}>
              Reminders
            </Text>

            <Pressable
              style={[
                styles.iconButton,
                (saving || scheduleLoading) &&
                  styles.disabled,
              ]}
              disabled={saving || scheduleLoading}
              onPress={viewScheduledReminders}
              accessibilityRole="button"
              accessibilityLabel="Refresh reminder schedule"
            >
              <Feather
                name="refresh-cw"
                size={20}
                color={COLORS.primary}
              />
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.modalContent}
          >
            {/* Reminder summary */}
            <View style={styles.scheduleHero}>
              <Feather
                name="bell"
                size={26}
                color={COLORS.dark}
              />

              <Text style={styles.scheduleNumber}>
                {scheduleLoading || scheduleError
                  ? '—'
                  : scheduledCount}
              </Text>

              <Text style={styles.scheduleLabel}>
                Scheduled reminders
              </Text>

              <Text style={styles.scheduleDescription}>
                A little nudge at 10 AM, 3 days before,
                1 day before and on the due date.
              </Text>
            </View>

            {/* Notification warning */}
            {!remindersHealthy && !saving && (
              <View style={styles.warningCard}>
                <Feather
                  name="alert-circle"
                  size={19}
                  color={COLORS.soon}
                />

                <Text style={styles.warningText}>
                  {reminderStatus}. Check notification
                  settings or reopen DueBuddy to retry.
                </Text>
              </View>
            )}

            {/* Test notification button */}
            <Pressable
              style={styles.testButton}
              onPress={scheduleTestNotification}
              accessibilityRole="button"
            >
              <Feather
                name="send"
                size={18}
                color={COLORS.primary}
              />

              <View style={{ flex: 1 }}>
                <Text style={styles.reminderHeading}>
                  Send test notification
                </Text>

                <Text style={styles.billDate}>
                  Arrives in 10 seconds
                </Text>
              </View>

              <Feather
                name="chevron-right"
                size={19}
                color={COLORS.muted}
              />
            </Pressable>

            <Text style={styles.sectionTitle}>
              Next notifications
            </Text>

            <Text style={styles.scheduleNote}>
              Each repeating reminder shows its next occurrence.
            </Text>

            {/* Scheduled reminders list */}
            {scheduleLoading ? (
              <ActivityIndicator
                size="large"
                color={COLORS.primary}
              />
            ) : scheduleError ? (
              <Text style={styles.warningText}>
                {scheduleError}
              </Text>
            ) : scheduledItems.length === 0 ? (
              <View style={styles.emptyCard}>
                <Feather
                  name="bell-off"
                  size={28}
                  color={COLORS.primary}
                />

                <Text style={styles.emptyTitle}>
                  No upcoming reminders
                </Text>

                <Text style={styles.emptyText}>
                  Add a monthly responsibility and
                  allow notifications.
                </Text>
              </View>
            ) : (
              scheduledItems.map((item) => {
                const date = new Date(item.timestamp);

                const dateLabel =
                  date.toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  });

                const timeLabel =
                  date.toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                  });

                return (
                  <View
                    style={styles.scheduleItem}
                    key={item.id}
                  >
                    <View style={styles.reminderIcon}>
                      <Feather
                        name="clock"
                        size={18}
                        color={COLORS.primary}
                      />
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={styles.billName}>
                        {item.name}
                      </Text>

                      <Text style={styles.scheduleDate}>
                        {dateLabel} · {timeLabel}
                      </Text>

                      <Text style={styles.scheduleMessage}>
                        {item.message}
                      </Text>
                    </View>
                  </View>
                );
              })
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

// DueBuddy interface styling.
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    padding: 22,
    paddingBottom: 50,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  brand: {
    flex: 1,
  },

  logo: {
    color: COLORS.primary,
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -1.5,
  },

  iconButton: {
    padding: 12,
    borderRadius: 14,
    backgroundColor: COLORS.card,
  },

  date: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 4,
  },

  welcomeCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 22,
    minHeight: 157,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },

  greeting: {
    color: COLORS.dark,
    fontSize: 25,
    fontWeight: '800',
  },

  welcomeText: {
    color: '#493363',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },

  mascot: {
    width: 88,
    height: 94,
    backgroundColor: COLORS.mascot,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: '#A27BE6',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '5deg' }],
  },

  eyes: {
    flexDirection: 'row',
    gap: 6,
  },

  eye: {
    width: 19,
    height: 26,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pupil: {
    width: 8,
    height: 12,
    borderRadius: 5,
    backgroundColor: COLORS.dark,
  },

  face: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 7,
  },

  cheek: {
    width: 9,
    height: 6,
    backgroundColor: '#ECA6E3',
    borderRadius: 5,
  },

  smile: {
    width: 18,
    height: 10,
    borderBottomWidth: 3,
    borderColor: COLORS.dark,
    borderRadius: 9,
  },

  summaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  summaryNumber: {
    color: COLORS.primary,
    fontSize: 30,
    marginTop: 9,
    fontWeight: '800',
  },

  summaryLabel: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 4,
  },

  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.card,
    padding: 14,
    borderRadius: 14,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  reminderIcon: {
    width: 42,
    height: 42,
    backgroundColor: COLORS.secondary,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  reminderHeading: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },

  reminderText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '500',
    marginTop: 5,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  sectionTitle: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 23,
    letterSpacing: -0.5,
  },

  addButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 13,
  },

  addButtonText: {
    color: COLORS.dark,
    fontWeight: '700',
    fontSize: 14,
  },

  disabled: {
    opacity: 0.5,
  },

  responsibilityCard: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  responsibilityTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  billIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  billName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },

  billDate: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
  },

  deadline: {
    alignItems: 'flex-end',
    gap: 6,
  },

  duePill: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 6,
    paddingHorizontal: 9,
    borderRadius: 10,
  },

  urgentPill: {
    backgroundColor: '#4C2B3C',
  },

  soonPill: {
    backgroundColor: '#443526',
  },

  dueLabel: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
  },

  nextDate: {
    color: COLORS.muted,
    fontSize: 11,
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 20,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.secondary,
  },

  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 6,
  },

  actionText: {
    color: COLORS.muted,
    fontSize: 13,
  },

  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },

  primaryButtonText: {
    color: COLORS.dark,
    fontWeight: '700',
    fontSize: 15,
  },

  formCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 18,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  formTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '700',
  },

  inputLabel: {
    color: COLORS.muted,
    fontSize: 13,
    marginBottom: 8,
  },

  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    borderRadius: 12,
    padding: 14,
    color: COLORS.text,
    fontSize: 16,
    marginBottom: 18,
  },

  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },

  category: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.secondary,
    borderRadius: 12,
    padding: 10,
  },

  selectedCategory: {
    backgroundColor: COLORS.primary,
  },

  categoryText: {
    color: COLORS.text,
    fontSize: 12,
  },

  selectedCategoryText: {
    color: COLORS.dark,
    fontWeight: '600',
  },

  formReminderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    marginTop: 4,
    marginBottom: 8,
  },

  formReminderText: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
    flex: 1,
  },

  emptyCard: {
    padding: 30,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    gap: 12,
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
  },

  emptyText: {
    color: COLORS.muted,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 14,
  },

  modalTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '800',
  },

  modalContent: {
    padding: 22,
    paddingTop: 6,
    paddingBottom: 40,
  },

  scheduleHero: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 22,
    marginBottom: 16,
  },

  scheduleNumber: {
    fontSize: 48,
    fontWeight: '800',
    color: COLORS.dark,
    marginTop: 9,
    letterSpacing: -2,
  },

  scheduleLabel: {
    color: COLORS.dark,
    fontSize: 19,
    fontWeight: '700',
  },

  scheduleDescription: {
    color: '#493363',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
  },

  warningCard: {
    backgroundColor: '#443526',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },

  warningText: {
    color: COLORS.soon,
    fontSize: 13,
    lineHeight: 20,
    flex: 1,
  },

  testButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 25,
  },

  scheduleNote: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 7,
    marginBottom: 15,
  },

  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    backgroundColor: COLORS.card,
    marginBottom: 10,
  },

  scheduleDate: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
  },

  scheduleMessage: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },

  footer: {
    color: COLORS.muted,
    textAlign: 'center',
    fontSize: 11,
    marginTop: 24,
  },
});