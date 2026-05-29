import dns from 'dns';
import mongoose from 'mongoose';

// Helps on Windows/networks where default DNS fails SRV lookups for Atlas
dns.setServers(['8.8.8.8', '1.1.1.1']);
dns.setDefaultResultOrder('ipv4first');

const mongooseOptions = {
  serverSelectionTimeoutMS: 15000,
};

export async function connectDb() {
  const srvUri = process.env.MONGODB_URI;
  const directUri = process.env.MONGODB_URI_DIRECT;

  if (!srvUri && !directUri) {
    throw new Error('Set MONGODB_URI in server/.env');
  }

  const attempts = [];
  if (srvUri) attempts.push({ label: 'MONGODB_URI (srv)', uri: srvUri });
  if (directUri) attempts.push({ label: 'MONGODB_URI_DIRECT', uri: directUri });

  let lastError;
  for (const { label, uri } of attempts) {
    try {
      await mongoose.connect(uri, mongooseOptions);
      console.log(`MongoDB connected via ${label}`);
      return;
    } catch (err) {
      lastError = err;
      console.warn(`MongoDB ${label} failed:`, err.message);
      if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect().catch(() => {});
      }
    }
  }

  throw lastError;
}

export function printMongoHelp(err) {
  const msg = err?.message || '';
  console.warn('\n--- MongoDB connection help ---');
  if (msg.includes('querySrv') || msg.includes('ECONNREFUSED')) {
    console.warn('DNS cannot resolve MongoDB Atlas (SRV record blocked or wrong cluster hostname).');
    console.warn('Try these fixes:');
    console.warn('  1. Atlas → Network Access → Add IP Address → "Allow Access from Anywhere" (0.0.0.0/0)');
    console.warn('  2. Atlas → Database → Connect → copy the EXACT host (e.g. cluster0.pokxemg.mongodb.net)');
    console.warn('  3. Windows: set DNS to 8.8.8.8 / 1.1.1.1, disable VPN, retry');
    console.warn('  4. Atlas → Connect → Drivers → use "Standard connection string" and set MONGODB_URI_DIRECT in .env');
  }
  if (msg.includes('authentication failed')) {
    console.warn('Wrong username/password — reset DB user password in Atlas → Database Access.');
  }
  console.warn('Until fixed, login/register and data save will not work.\n');
}
