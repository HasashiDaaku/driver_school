/**
 * lib/api/apiUtils.ts — API Utilities
 * 
 * Provides helpers for mock interactions, specifically for 
 * simulating network conditions while using static seed data.
 */

/**
 * Wraps an async operation with randomized artificial latency.
 * Useful for testing loading boundaries, skeletons, and optimistic UI transitions.
 */
export async function withLatency<T>(
  fn: () => T | Promise<T>,
  minDelay = 250,
  maxDelay = 600
): Promise<T> {
  const delay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
  
  await new Promise((resolve) => setTimeout(resolve, delay));
  return fn();
}
