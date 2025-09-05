export function formatNotificationDateTime(value) {
  const now = new Date();
  const receivedTime = new Date(value);
  const timeDiff = now - receivedTime;

  const minutes = Math.floor(timeDiff / (60 * 1000));
  const hours = Math.floor(timeDiff / (60 * 60 * 1000));

  const isToday = now.toDateString() === receivedTime.toDateString();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = yesterday.toDateString() === receivedTime.toDateString();

  const timeOnlyOptions = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  };

  const fullDateOptions = {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  };

  const texts = {
    justNow: "Just now",
    minuteAgo: (m) => `${m} minute${m !== 1 ? "s" : ""} ago`,
    hourAgo: (h) => `${h} hour${h !== 1 ? "s" : ""} ago`,
    yesterdayAt: (time) => `Yesterday at ${time}`,
  };

  if (isToday) {
    if (minutes < 1) {
      return texts.justNow;
    } else if (minutes < 60) {
      return texts.minuteAgo(minutes);
    } else {
      return texts.hourAgo(hours);
    }
  } else if (isYesterday) {
    return texts.yesterdayAt(
      receivedTime.toLocaleTimeString(undefined, timeOnlyOptions)
    );
  } else {
    return receivedTime.toLocaleString(undefined, fullDateOptions);
  }
}
