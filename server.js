const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const express = require('express');

const app = express();
app.use(express.json({ limit: '2mb' }));

const PORT = Number(process.env.PORT || 3000);
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Daniyal@08211';

const DATA_DIR =
  process.env.DATA_DIR ||
  (fs.existsSync('/data') ? '/data' : __dirname);

const DATA_FILE = path.join(DATA_DIR, 'guide-data.json');
const publicDir = path.join(__dirname, 'public');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(publicDir, { recursive: true });

const RAW_CATALOG = [
  [1, "PRIME 1M (25DW)", "Rs. 150"],
  [2, "PRIME 1M INDIAN (25DW)", "Rs. 200"],
  [3, "CAPCUT 1M NO CREDITS (25DW)", "Rs. 330"],
  [4, "CAPCUT MONTHLY (25DW)", "Rs. 400"],
  [5, "CAPCUT 1600 CREDITS (25DW)", "Rs. 500"],
  [6, "CAPCUT INDIVIDUAL 6M (FW)", "Rs. 2,800"],
  [7, "CAPCUT PRO 7 DAYS (5DW)", "Rs. 80"],
  [8, "CAPCUT PRO YEARLY (FW)", "Rs. 6,500"],
  [9, "PRIME 06 MONTHS SCREEN", "Rs. 150"],
  [10, "PRIME 6M FULL", "Rs. 550"],
  [11, "HBO MAX STANDARD SCREEN", "Rs. 150"],
  [12, "HBO MAX PREMIUM SCREEN", "Rs. 200"],
  [13, "DISNEY+ SCREEN (28DW)", "Rs. 250"],
  [14, "MGM+ USER", "Rs. 250"],
  [15, "HULU NO-ADS SCREEN", "Rs. 300"],
  [16, "SHEMAROO ME USER", "Rs. 150"],
  [17, "ZEE5 1M USER (OTP ACCESS)", "Rs. 150"],
  [18, "ATRANGI USER 1M", "Rs. 200"],
  [19, "CHAUPAL 1M (PAKISTANI)", "Rs. 100"],
  [20, "CHAUPAL 1M (INTERNATIONAL)", "Rs. 250"],
  [21, "CRUNCHYROLL 1M SCREEN", "Rs. 120"],
  [22, "CRUNCHYROLL 12M SCREEN (STRAIGHT)", "Rs. 800"],
  [23, "PARAMOUNT + SHOWTIME NO ADS", "Rs. 200"],
  [24, "APPLE TV+ 1M USER", "Rs. 100"],
  [25, "STARZ US 1M USER", "Rs. 200"],
  [26, "VIKI PASS PLUS (1M)", "Rs. 200"],
  [27, "PEACOCK NO ADS SCREEN", "Rs. 150"],
  [28, "ULLU SINGLE USER", "Rs. 150"],
  [29, "SPOTIFY 1M (FW)", "Rs. 200"],
  [30, "SPOTIFY 3M 🇵🇰 (FW)", "Rs. 550"],
  [31, "SPOTIFY 6M (INTERNATIONAL)", "Rs. 1,250"],
  [32, "TAPMAD SINGLE USER", "Rs. 100"],
  [33, "GRAMMARLY SINGLE USER", "Rs. 100"],
  [34, "HOTSTAR CA 🇨🇦 1M (OTP ACCESS)", "Rs. 150"],
  [35, "QUILLBOT SINGLE USER", "Rs. 200"],
  [36, "ORIGINALITY AI SHARED USER", "Rs. 450"],
  [37, "HMA KEY (ANDROID/PC)", "Rs. 100"],
  [38, "EXPRESS USER (EMAIL/PASS)", "Rs. 200"],
  [39, "EXPRESS USER (ACTIVATION CODE)", "Rs. 200"],
  [40, "PANDA VPN USER", "Rs. 200"],
  [41, "WINDSCRIBE USER (MOBILE ONLY)", "Rs. 200"],
  [42, "HOTSPOTSHEILD SINGLE USER", "Rs. 150"],
  [43, "PIA VPN USER 1M", "Rs. 150"],
  [44, "NORD 1M USER", "Rs. 100"],
  [45, "NORD 1M DEDICATED IP 🇺🇸", "Rs. 300"],
  [46, "NORD YEARLY USER (STRAIGHT)", "Rs. 1,000"],
  [47, "PROTON VPN USER", "Rs. 100"],
  [48, "PROTON 1M PRIVATE (FW)", "Rs. 300"],
  [49, "PROTON VPN YEARLY USER (STRAIGHT)", "Rs. 1,000"],
  [50, "IP VANISH USER", "Rs. 250"],
  [51, "ITOP VPN USER", "Rs. 200"],
  [52, "CHATGPT PRIVATE (25DW)", "Rs. 2,000"],
  [53, "SURF 1M USER", "Rs. 100"],
  [54, "LINKEDIN CAREER 3M (NEW USER)", "Rs. 300"],
  [55, "VIDIQ MAX (25DW)", "Rs. 350"],
  [56, "YOUTUBE 3M INDIVIDUAL", "Rs. 1,100"],
  [57, "CHATGPT USER (25DW)", "Rs. 500"],
  [58, "SURF 2M PRIVATE (FW)", "Rs. 700"],
  [59, "SURFSHARK 2M REDEEM CODE", "Rs. 500"],
  [60, "FIGMA PRO PAID (25DW)", "Rs. 1,000"],
  [61, "MUSE AI 1B TOKENS (2DW)", "Rs. 150"]
];

function slugify(num, name) {
  const clean = name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 36);
  return `${num}-${clean}`;
}

function inferCategoryAndStyle(name) {
  const u = name.toUpperCase();
  if (/(CAPCUT|FIGMA|VIDIQ)/.test(u)) {
    return {
      category: 'Design & Creator Tools',
      color: '#00c4cc',
      badge: u.includes('CAPCUT') ? 'CC' : u.includes('FIGMA') ? 'FG' : 'VQ'
    };
  }
  if (/(CHATGPT|GRAMMARLY|QUILLBOT|ORIGINALITY|LINKEDIN|MUSE AI)/.test(u)) {
    return {
      category: 'AI & Productivity',
      color: '#10a37f',
      badge: u.includes('CHATGPT') ? 'AI' : u.includes('GRAMMARLY') ? 'GR' : u.includes('QUILLBOT') ? 'QB' : 'OA'
    };
  }
  if (/(VPN|HMA|EXPRESS|PANDA|WINDSCRIBE|HOTSPOT|PIA|NORD|PROTON|IP VANISH|ITOP|SURF|SURFSHARK)/.test(u)) {
    return {
      category: 'VPN & Security',
      color: '#0284c7',
      badge: u.includes('NORD') ? 'NV' : u.includes('PROTON') ? 'PR' : u.includes('SURF') ? 'SS' : 'VP'
    };
  }
  return {
    category: 'Streaming & Media',
    color: '#e11d48',
    badge: u.includes('PRIME') ? 'PV' : u.includes('HBO') ? 'HB' : u.includes('SPOTIFY') ? 'SP' : u.includes('YOUTUBE') ? 'YT' : 'ST'
  };
}

function buildDefaultProducts() {
  return RAW_CATALOG.map(([num, name, price]) => {
    const meta = inferCategoryAndStyle(name);
    const warrantyMatch = name.match(/\(([^)]*(?:DW|FW|STRAIGHT)[^)]*)\)/i);
    const coverageText = warrantyMatch
      ? `Plan tag: ${warrantyMatch[1]} — follow all rules below to keep active coverage.`
      : 'Active coverage for the purchased plan duration when all usage rules are followed.';

    return {
      id: slugify(num, name),
      number: num,
      name,
      price,
      category: meta.category,
      color: meta.color,
      badge: meta.badge,
      summary: `${price} • Tap to view login steps, account rules, and warranty details.`,
      steps: [
        `Send Product #${num} (${name}) when ordering and keep your order reference ready.`,
        'Sign in using the exact credentials, invite, or activation details delivered by Ninja Store Service.',
        'Use only on the allowed device/profile/region specified for your plan.'
      ],
      rules: [
        'Do NOT change account email, password, 2FA/security settings, or billing details.',
        'Do NOT exceed the permitted device or screen limit.',
        'Do not share login details publicly or tamper with other profiles/settings.'
      ],
      policy: [
        coverageText,
        'Report any issue immediately with a clear screenshot and your order details.',
        'Violating account rules or altering credentials voids warranty/replacement.'
      ]
    };
  });
}

function loadProducts() {
  if (!fs.existsSync(DATA_FILE)) {
    const initial = buildDefaultProducts();
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8').replace(/^\uFEFF/, '');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (err) {
    console.error('Error reading guide-data.json, using defaults:', err.message);
  }
  return buildDefaultProducts();
}

function saveProducts(products) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2), 'utf8');
}

const adminTokens = new Set();

function isAuthorizedAdmin(req) {
  const headerPw = String(req.headers['x-admin-password'] || '').trim();
  if (headerPw && headerPw === ADMIN_PASSWORD) return true;
  const authHeader = String(req.headers.authorization || '');
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  return Boolean(token && adminTokens.has(token));
}

function requireAdmin(req, res, next) {
  if (!isAuthorizedAdmin(req)) {
    return res.status(401).json({ error: 'Unauthorized. Please log in to the admin panel.' });
  }
  return next();
}

app.use(express.static(publicDir));

app.get('/api/health', (req, res) => {
  const products = loadProducts();
  res.json({
    ok: true,
    service: 'ninja-store-guide',
    domainHint: 'guide.myninja.store',
    dataFile: DATA_FILE,
    productCount: products.length
  });
});

app.get('/api/products', (req, res) => {
  res.json({ products: loadProducts() });
});

app.post('/api/admin/login', (req, res) => {
  const { password } = req.body || {};
  if (!password || String(password).trim() !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Invalid admin password.' });
  }
  const token = crypto.randomBytes(24).toString('hex');
  adminTokens.add(token);
  return res.json({ token });
});

// Save/update a single product
app.post('/api/admin/products', requireAdmin, (req, res) => {
  const item = req.body?.product || req.body;
  if (!item || !String(item.name || '').trim()) {
    return res.status(400).json({ error: 'Product name is required.' });
  }

  const products = loadProducts();
  const nextNum = Number(item.number) || (products.reduce((m, p) => Math.max(m, Number(p.number) || 0), 0) + 1);
  const cleanName = String(item.name).trim();
  const cleanId = String(item.id || slugify(nextNum, cleanName)).trim();

  const normalized = {
    id: cleanId,
    number: nextNum,
    name: cleanName,
    price: String(item.price || '').trim() || 'Rs. 0',
    category: String(item.category || 'Streaming & Media').trim(),
    color: String(item.color || '#38bdf8').trim(),
    badge: String(item.badge || cleanName.slice(0, 2).toUpperCase()).trim().slice(0, 4),
    summary: String(item.summary || `${String(item.price || '').trim()} • Tap to view instructions and rules.`).trim(),
    steps: Array.isArray(item.steps) ? item.steps.map(s => String(s).trim()).filter(Boolean) : [],
    rules: Array.isArray(item.rules) ? item.rules.map(r => String(r).trim()).filter(Boolean) : [],
    policy: Array.isArray(item.policy) ? item.policy.map(p => String(p).trim()).filter(Boolean) : []
  };

  const idx = products.findIndex(p => p.id === cleanId || Number(p.number) === nextNum);
  if (idx >= 0) {
    products[idx] = normalized;
  } else {
    products.push(normalized);
  }

  products.sort((a, b) => (Number(a.number) || 9999) - (Number(b.number) || 9999));
  saveProducts(products);

  return res.json({ ok: true, product: normalized, total: products.length });
});

// Delete a product by id
app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
  const targetId = decodeURIComponent(String(req.params.id || ''));
  const products = loadProducts();
  const filtered = products.filter(p => p.id !== targetId);
  if (filtered.length === products.length) {
    return res.status(404).json({ error: 'Product not found.' });
  }
  saveProducts(filtered);
  return res.json({ ok: true, total: filtered.length });
});

// Reset catalog back to the 61 default products
app.post('/api/admin/products/reset-defaults', requireAdmin, (req, res) => {
  const defaults = buildDefaultProducts();
  saveProducts(defaults);
  return res.json({ ok: true, total: defaults.length });
});

app.use((req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Ninja Store Guide running on http://0.0.0.0:${PORT}`);
  console.log(`Data file: ${DATA_FILE}`);
});