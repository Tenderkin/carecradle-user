export const isSubscriptionEnded = (endDateString) => {
  if (!endDateString) return true; // treat missing date as expired

  const endDate = new Date(endDateString);
  const today = new Date();

  // Normalize times to avoid timezone issues
  endDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return today > endDate;
};
