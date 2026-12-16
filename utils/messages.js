
export function getReminderMessage(item, daysBefore) {
  const name = item.name;

  if (daysBefore === 3) {
    return {
      title: 'Hey, bestie! 💜',
      body: `${name} is due in 3 days. Consider this your friendly warning.`,
    };
  }

  if (daysBefore === 1) {
    return {
      title: "Tomorrow's the day! 👀",
      body: `Let's not pretend we forgot about ${name}. It's due tomorrow.`,
    };
  }

  return {
    title: "It's responsibility time! 💅",
    body: `${name} is due today. Future you says thank you.`,
  };
}
