import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import { ensureDatabaseSeeded } from './seed/ensureSeed.js';

const PORT = process.env.PORT || 5000;

await connectDB();
await ensureDatabaseSeeded();
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
