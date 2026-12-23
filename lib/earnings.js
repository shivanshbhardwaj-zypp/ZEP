// [from rider, to rider, ₹ per active rider per day]
export const SLABS = [[1, 50, 15], [51, 100, 20], [101, 500, 25]];

// shortcut: assumes the slabs are incremental (each rider earns their own slab's rate); switch to a flat rate if Finance says the top slab applies to all riders.
export const dailyEarning = (n) => SLABS.reduce((sum, [a, b, r]) => sum + Math.max(0, Math.min(n, b) - a + 1) * r, 0);
