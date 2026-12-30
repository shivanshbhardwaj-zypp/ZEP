// Full years between a "YYYY-MM-DD" date of birth and today.
export const ageFrom = (dob, today = new Date()) => {
  const [y, m, d] = dob.split("-").map(Number);
  const before = today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d);
  return today.getFullYear() - y - (before ? 1 : 0);
};
