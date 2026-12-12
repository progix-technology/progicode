import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import { ensureDatabaseSeeded } from './seed/ensureSeed.js';

const PORT = process.env.PORT || 5000;

// SRV DNS lookup can outlast the driver's server-selection timeout.
const connectionDeadline = setTimeout(() => {
  console.error('MongoDB startup exceeded 30 seconds. Check DNS and Atlas network access.');
  process.exit(1);
}, 30000);
try {
  await connectDB();
} finally {
  clearTimeout(connectionDeadline);
}
await ensureDatabaseSeeded();
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
