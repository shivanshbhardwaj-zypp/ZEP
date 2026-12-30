// [from rider, to rider, ₹ per active rider per day]
export const SLABS = [[1, 50, 15], [51, 100, 20], [101, 500, 25]];

// Slab-wise, as in the Annexure (Part B) of the Terms: a higher rate applies only to the riders within that slab.
export const dailyEarning = (n) => SLABS.reduce((sum, [a, b, r]) => sum + Math.max(0, Math.min(n, b) - a + 1) * r, 0);
