const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Daniyal@08211';

const PUBLIC_DIR = path.join(__dirname, 'public');
const SEED_FILE = path.join(__dirname, 'guide-data.json');
const VOLUME_DIR = '/data';
const VOLUME_FILE = path.join(VOLUME_DIR, 'guide-data.json');
const LOCAL_FALLBACK_FILE = path.join(__dirname, 'guide-data.runtime.json');

app.disable('x-powered-by');
app.use(express.json({ limit: '5mb' }));
app.use(express.static(PUBLIC_DIR));

const CATALOG_SPEC = [
  { num: 1, name: 'PRIME 1M (25DW)', price: 'Rs. 150', category: 'Streaming', logo: 'prime' },
  { num: 2, name: 'PRIME 1M INDIAN (25DW)', price: 'Rs. 200', category: 'Streaming', logo: 'prime' },
  { num: 3, name: 'CAPCUT MONTHLY (25DW)', price: 'Rs. 400', category: 'Editing & AI', logo: 'capcut' },
  { num: 4, name: 'CAPCUT 1600 CREDITS (25DW)', price: 'Rs. 500', category: 'Editing & AI', logo: 'capcut' },
  { num: 5, name: 'CAPCUT 1M NO CREDITS (25DW)', price: 'Rs. 330', category: 'Editing & AI', logo: 'capcut' },
  { num: 6, name: 'CAPCUT INDIVIDUAL 6M (FW)', price: 'Rs. 2,800', category: 'Editing & AI', logo: 'capcut' },
  { num: 7, name: 'CAPCUT PRO 7 DAYS (5DW)', price: 'Rs. 80', category: 'Editing & AI', logo: 'capcut' },
  { num: 8, name: 'CAPCUT PRO YEARLY (FW)', price: 'Rs. 6,500', category: 'Editing & AI', logo: 'capcut' },
  { num: 9, name: 'PRIME 06 MONTHS SCREEN', price: 'Rs. 150', category: 'Streaming', logo: 'prime' },
  { num: 10, name: 'PRIME 6M FULL', price: 'Rs. 550', category: 'Streaming', logo: 'prime' },
  { num: 11, name: 'HBO MAX STANDARD SCREEN', price: 'Rs. 150', category: 'Streaming', logo: 'hbomax' },
  { num: 12, name: 'HBO MAX PREMIUM SCREEN', price: 'Rs. 200', category: 'Streaming', logo: 'hbomax' },
  { num: 13, name: 'DISNEY+ SCREEN (28DW)', price: 'Rs. 250', category: 'Streaming', logo: 'disney' },
  { num: 14, name: 'MGM+ USER', price: 'Rs. 250', category: 'Streaming', logo: 'mgm' },
  { num: 15, name: 'HULU NO-ADS SCREEN', price: 'Rs. 300', category: 'Streaming', logo: 'hulu' },
  { num: 16, name: 'SHEMAROO ME USER', price: 'Rs. 150', category: 'Streaming', logo: 'shemaroo' },
  { num: 17, name: 'ZEE5 1M USER (OTP ACCESS)', price: 'Rs. 150', category: 'Streaming', logo: 'zee5' },
  { num: 18, name: 'ATRANGI USER 1M', price: 'Rs. 200', category: 'Streaming', logo: 'atrangi' },
  { num: 19, name: 'CHAUPAL 1M (PAKISTANI)', price: 'Rs. 100', category: 'Streaming', logo: 'chaupal' },
  { num: 20, name: 'CHAUPAL 1M (INTERNATIONAL)', price: 'Rs. 250', category: 'Streaming', logo: 'chaupal' },
  { num: 21, name: 'CRUNCHYROLL 1M SCREEN', price: 'Rs. 120', category: 'Streaming', logo: 'crunchyroll' },
  { num: 22, name: 'CRUNCHYROLL 12M SCREEN (STRAIGHT)', price: 'Rs. 800', category: 'Streaming', logo: 'crunchyroll' },
  { num: 23, name: 'PARAMOUNT + SHOWTIME NO ADS', price: 'Rs. 200', category: 'Streaming', logo: 'paramount' },
  { num: 24, name: 'APPLE TV+ 1M USER', price: 'Rs. 100', category: 'Streaming', logo: 'appletv' },
  { num: 25, name: 'STARZ US 1M USER', price: 'Rs. 200', category: 'Streaming', logo: 'starz' },
  { num: 26, name: 'VIKI PASS PLUS (1M)', price: 'Rs. 200', category: 'Streaming', logo: 'viki' },
  { num: 27, name: 'PEACOCK NO ADS SCREEN', price: 'Rs. 150', category: 'Streaming', logo: 'peacock' },
  { num: 28, name: 'ULLU SINGLE USER', price: 'Rs. 150', category: 'Streaming', logo: 'ullu' },
  { num: 29, name: 'SPOTIFY 1M (FW)', price: 'Rs. 200', category: 'Music', logo: 'spotify' },
  { num: 30, name: 'SPOTIFY 3M 🇵🇰 (FW)', price: 'Rs. 550', category: 'Music', logo: 'spotify' },
  { num: 31, name: 'SPOTIFY 6M (INTERNATIONAL)', price: 'Rs. 1,250', category: 'Music', logo: 'spotify' },
  { num: 32, name: 'TAPMAD SINGLE USER', price: 'Rs. 100', category: 'Streaming', logo: 'tapmad' },
  { num: 33, name: 'GRAMMARLY SINGLE USER', price: 'Rs. 100', category: 'Productivity & AI', logo: 'grammarly' },
  { num: 34, name: 'HOTSTAR CA 🇨🇦 1M (OTP ACCESS)', price: 'Rs. 150', category: 'Streaming', logo: 'hotstar' },
  { num: 35, name: 'QUILLBOT SINGLE USER', price: 'Rs. 200', category: 'Productivity & AI', logo: 'quillbot' },
  { num: 36, name: 'ORIGINALITY AI SHARED USER', price: 'Rs. 450', category: 'Productivity & AI', logo: 'originality' },
  { num: 37, name: 'HMA KEY (ANDROID/PC)', price: 'Rs. 100', category: 'VPNs', logo: 'hma' },
  { num: 38, name: 'EXPRESS USER (EMAIL/PASS)', price: 'Rs. 200', category: 'VPNs', logo: 'expressvpn' },
  { num: 39, name: 'EXPRESS USER (ACTIVATION CODE)', price: 'Rs. 200', category: 'VPNs', logo: 'expressvpn' },
  { num: 40, name: 'PANDA VPN USER', price: 'Rs. 200', category: 'VPNs', logo: 'pandavpn' },
  { num: 41, name: 'WINDSCRIBE USER (MOBILE ONLY)', price: 'Rs. 200', category: 'VPNs', logo: 'windscribe' },
  { num: 42, name: 'HOTSPOTSHEILD SINGLE USER', price: 'Rs. 150', category: 'VPNs', logo: 'hotspotshield' },
  { num: 43, name: 'PIA VPN USER 1M', price: 'Rs. 150', category: 'VPNs', logo: 'pia' },
  { num: 44, name: 'NORD 1M USER', price: 'Rs. 100', category: 'VPNs', logo: 'nordvpn' },
  { num: 45, name: 'NORD 1M DEDICATED IP 🇺🇸', price: 'Rs. 300', category: 'VPNs', logo: 'nordvpn' },
  { num: 46, name: 'NORD YEARLY USER (STRAIGHT)', price: 'Rs. 1,000', category: 'VPNs', logo: 'nordvpn' },
  { num: 47, name: 'PROTON VPN USER', price: 'Rs. 100', category: 'VPNs', logo: 'proton' },
  { num: 48, name: 'PROTON 1M PRIVATE (FW)', price: 'Rs. 300', category: 'VPNs', logo: 'proton' },
  { num: 49, name: 'PROTON VPN YEARLY USER (STRAIGHT)', price: 'Rs. 1,000', category: 'VPNs', logo: 'proton' },
  { num: 50, name: 'IP VANISH USER', price: 'Rs. 250', category: 'VPNs', logo: 'ipvanish' },
  { num: 51, name: 'ITOP VPN USER', price: 'Rs. 200', category: 'VPNs', logo: 'itopvpn' },
  { num: 52, name: 'CHATGPT PRIVATE (25DW)', price: 'Rs. 2,000', category: 'Productivity & AI', logo: 'chatgpt' },
  { num: 53, name: 'SURF 1M USER', price: 'Rs. 100', category: 'VPNs', logo: 'surfshark' },
  { num: 54, name: 'LINKEDIN CAREER 3M (NEW USER)', price: 'Rs. 300', category: 'Productivity & AI', logo: 'linkedin' },
  { num: 55, name: 'VIDIQ MAX (25DW)', price: 'Rs. 350', category: 'Productivity & AI', logo: 'vidiq' },
  { num: 56, name: 'YOUTUBE 3M INDIVIDUAL', price: 'Rs. 1,100', category: 'Streaming', logo: 'youtube' },
  { num: 57, name: 'CHATGPT USER (25DW)', price: 'Rs. 500', category: 'Productivity & AI', logo: 'chatgpt' },
  { num: 58, name: 'SURF 2M PRIVATE (FW)', price: 'Rs. 700', category: 'VPNs', logo: 'surfshark' },
  { num: 59, name: 'SURFSHARK 2M REDEEM CODE', price: 'Rs. 500', category: 'VPNs', logo: 'surfshark' },
  { num: 60, name: 'FIGMA PRO PAID (25DW)', price: 'Rs. 1,000', category: 'Productivity & AI', logo: 'figma' },
  { num: 61, name: 'MUSE AI 1B TOKENS (2DW)', price: 'Rs. 150', category: 'Productivity & AI', logo: 'museai' }
];

let activeStorageFile = LOCAL_FALLBACK_FILE;
let memoryState = { _priceMigrated: true, products: [] };

function normalizeKey(str) {
  return String(str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function resolveStorageFile() {
  try {
    if (fs.existsSync(VOLUME_DIR)) {
      fs.accessSync(VOLUME_DIR, fs.constants.R_OK | fs.constants.W_OK);
      return VOLUME_FILE;
    }
  } catch (err) {
    console.warn('Volume /data not writable, using local fallback:', err.message);
  }
  return LOCAL_FALLBACK_FILE;
}

function readJsonSafe(filePath) {
  try {
    if (!fs.existsSync(filePath)) return null;
    const content = fs.readFileSync(filePath, 'utf8');
    if (!content || !content.trim()) return null;
    return JSON.parse(content);
  } catch (err) {
    console.warn(`Could not parse JSON from ${filePath}:`, err.message);
    return null;
  }
}

function writeJsonSafe(filePath, data) {
  try {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.warn(`Failed writing to ${filePath}:`, err.message);
    return false;
  }
}

function buildSyncedState(existingRaw) {
  const existingList = Array.isArray(existingRaw)
    ? existingRaw
    : (existingRaw && Array.isArray(existingRaw.products) ? existingRaw.products : []);

  const byNum = new Map();
  const byName = new Map();

  for (const item of existingList) {
    if (!item || typeof item !== 'object') continue;
    const num = Number(item.num || item.number || item.id);
    if (!Number.isNaN(num) && num > 0) {
      byNum.set(num, item);
    }
    const label = item.name || item.title;
    if (label) {
      byName.set(normalizeKey(label), item);
    }
  }

  const priceAlreadyMigrated = Boolean(
    existingRaw &&
    typeof existingRaw === 'object' &&
    !Array.isArray(existingRaw) &&
    existingRaw._priceMigrated
  );

  const products = CATALOG_SPEC.map(spec => {
    const match = byName.get(normalizeKey(spec.name)) || byNum.get(spec.num) || {};
    const hasCustomPrice = priceAlreadyMigrated && typeof match.price === 'string' && match.price.trim().length > 0;

    return {
      ...match,
      id: spec.num,
      num: spec.num,
      name: spec.name,
      price: hasCustomPrice ? match.price.trim() : spec.price,
      category: match.category || spec.category,
      logo: match.logo || spec.logo,
      summary: 'Tap for Details',
      rules: Array.isArray(match.rules) ? match.rules : [
        'Follow login instructions carefully after purchase.',
        'Do not change account email, password, or billing details unless stated.',
        'Contact Ninja Store Support (0304-4205119) for replacement within warranty window.'
      ],
      instructions: Array.isArray(match.instructions) ? match.instructions : [
        `Order #${spec.num} (${spec.name}) via the WhatsApp Bot.`,
        'Use the credentials or activation link sent by the bot.',
        'Keep screenshots ready if you need warranty replacement.'
      ]
    };
  });

  const baseMeta = existingRaw && typeof existingRaw === 'object' && !Array.isArray(existingRaw)
    ? existingRaw
    : {};

  return {
    ...baseMeta,
    _priceMigrated: true,
    products
  };
}

function initStore() {
  activeStorageFile = resolveStorageFile();
  const existing =
    readJsonSafe(activeStorageFile) ||
    readJsonSafe(VOLUME_FILE) ||
    readJsonSafe(LOCAL_FALLBACK_FILE) ||
    readJsonSafe(SEED_FILE) ||
    { products: [] };

  memoryState = buildSyncedState(existing);
  writeJsonSafe(activeStorageFile, memoryState);
}

initStore();

app.get('/health', (req, res) => {
  res.status(200).json({ ok: true, storage: activeStorageFile, count: memoryState.products.length });
});

app.get('/api/guides', (req, res) => {
  res.json(memoryState);
});

app.post('/api/login', (req, res) => {
  const { password } = req.body || {};
  if (typeof password === 'string' && password === ADMIN_PASSWORD) {
    return res.json({ success: true });
  }
  return res.status(401).json({ success: false, error: 'Invalid password' });
});

app.post('/api/guides', (req, res) => {
  const auth = req.headers['x-admin-password'];
  if (auth !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const payload = req.body;
  if (!payload || !Array.isArray(payload.products)) {
    return res.status(400).json({ error: 'Invalid payload: products array required' });
  }

  const normalizedProducts = payload.products.map((p, idx) => {
    const num = Number(p.num || p.id || idx + 1);
    return {
      ...p,
      id: num,
      num,
      name: String(p.name || '').trim(),
      price: String(p.price || '').trim(),
      summary: String(p.summary || '').trim() || 'Tap for Details',
      rules: Array.isArray(p.rules) ? p.rules : [],
      instructions: Array.isArray(p.instructions) ? p.instructions : []
    };
  });

  memoryState = {
    ...payload,
    _priceMigrated: true,
    products: normalizedProducts
  };

  writeJsonSafe(activeStorageFile, memoryState);
  return res.json({ success: true, count: memoryState.products.length });
});

app.use((req, res) => {
  if (req.method !== 'GET') {
    return res.status(404).json({ error: 'Not found' });
  }
  const indexPath = path.join(PUBLIC_DIR, 'index.html');
  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }
  return res.status(404).send('Not found');
});

app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Ninja Store Guide listening on 0.0.0.0:${PORT} (storage: ${activeStorageFile})`);
});