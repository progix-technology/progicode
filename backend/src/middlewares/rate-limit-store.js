import { createClient } from 'redis';
import { RedisStore } from 'rate-limit-redis';

let initialized = false;
let client;

export function getRateLimitStore(prefix = 'rl:') {
  if (!process.env.REDIS_URL) return undefined;
  if (initialized && client) return new RedisStore({ prefix, sendCommand: (...args) => client.sendCommand(args) });
  initialized = true;
  client = createClient({ url: process.env.REDIS_URL });
  client.on('error', (err) => console.error('[Redis rate limiter]:', err.message));
  client.connect().catch((err) => console.error('[Redis rate limiter connection]:', err.message));
  store = new RedisStore({ prefix, sendCommand: (...args) => client.sendCommand(args) });
  return store;
}
