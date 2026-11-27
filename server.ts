import express from 'express';
import type { Request, Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const PRODUCT_PRICES: Record<string, { name: string; priceCents: number }> = {
  'vulcao-choco-supreme': { name: 'Vulcão Choco Supreme', priceCents: 1800 },
  'vulcao-de-ninho': { name: 'Vulcão de Ninho', priceCents: 1800 },
  'vulcao-dois-encantos': { name: 'Vulcão Dois Encantos', priceCents: 1800 },
  'vulcao-nuvem': { name: 'Vulcão Nuvem', priceCents: 1900 },
  'fatia-choco-ninho': { name: 'Fatia Choco & Ninho', priceCents: 1500 },
  'fatia-chocolatra': { name: 'Fatia Chocolátra', priceCents: 1500 },
  'fatia-tentacao-tropical': { name: 'Fatia Tentação Tropical', priceCents: 1500 },
  'brownie-classico-mila': { name: 'Brownie Clássico da Mila', priceCents: 1000 },
  'brownie-nocciola': { name: 'Brownie Nocciola', priceCents: 1300 },
  'combo-chocolatra': { name: 'Chocólatra', priceCents: 2490 },
  'cookie-dark-white': { name: 'Cookie Dark White', priceCents: 1000 },
  'cookie-explosao-avela': { name: 'Cookie Explosão de Avelã', priceCents: 1298 },
  'pizza-brownie-ninho-nutella': { name: 'Pizza Brownie de Ninho com Nutella', priceCents: 1690 },
  'pizza-brownie-dois-amores': { name: 'Pizza Brownie Dois Amores.', priceCents: 1300 },
  'pizza-brownie-kinder-bueno': { name: 'Pizza Brownie Kinder Bueno', priceCents: 1690 },
};

const dataDir = path.resolve(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });
const db = new DatabaseSync(path.join(dataDir, 'doceria.db'));
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA busy_timeout = 5000;

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    order_code TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    email TEXT NOT NULL,
    delivery_method TEXT NOT NULL,
    delivery_address TEXT,
    payment_method TEXT NOT NULL,
    notes TEXT,
    items_json TEXT NOT NULL,
    total_cents INTEGER NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    author_name TEXT NOT NULL,
    favorite_item TEXT NOT NULL,
    rating INTEGER NOT NULL,
    comment TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

// Ensure previously seeded sample reviews are removed so only real customer reviews appear
db.prepare("DELETE FROM reviews WHERE id IN ('rev-1', 'rev-2', 'rev-3')").run();


const app = express();
app.use(express.json({ limit: '64kb' }));

app.get('/api/reviews', (_req: Request, res: Response) => {
  const rows = db
    .prepare(
      'SELECT id, author_name, favorite_item, rating, comment, created_at FROM reviews ORDER BY created_at DESC LIMIT 30'
    )
    .all() as {
    id: string;
    author_name: string;
    favorite_item: string;
    rating: number;
    comment: string;
    created_at: string;
  }[];

  res.setHeader('Cache-Control', 'no-store');
  res.json({
    reviews: rows.map((r) => ({
      id: r.id,
      authorName: r.author_name,
      favoriteItem: r.favorite_item,
      rating: r.rating,
      comment: r.comment,
      createdAt: r.created_at,
    })),
  });
});

app.post('/api/reviews', (req: Request, res: Response) => {
  const body = req.body as {
    authorName?: unknown;
    favoriteItem?: unknown;
    rating?: unknown;
    comment?: unknown;
  };

  const authorName =
    typeof body.authorName === 'string' ? body.authorName.trim() : '';
  const favoriteItem =
    typeof body.favoriteItem === 'string' ? body.favoriteItem.trim() : '';
  const ratingRaw = Number(body.rating ?? 5);
  const rating = Number.isInteger(ratingRaw)
    ? Math.min(Math.max(ratingRaw, 1), 5)
    : 5;
  const comment =
    typeof body.comment === 'string' ? body.comment.trim() : '';

  if (authorName.length < 2 || authorName.length > 80) {
    res.status(400).json({ error: 'Informe seu nome para publicar a avaliação.' });
    return;
  }

  if (comment.length < 5 || comment.length > 400) {
    res
      .status(400)
      .json({ error: 'Escreva um breve comentário (mínimo 5 caracteres).' });
    return;
  }

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const safeItem = favoriteItem || 'Doceria da Mila';

  db.prepare(
    `INSERT INTO reviews (id, author_name, favorite_item, rating, comment, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(id, authorName, safeItem, rating, comment, createdAt);

  res.status(201).json({
    review: {
      id,
      authorName,
      favoriteItem: safeItem,
      rating,
      comment,
      createdAt,
    },
  });
});

// Orders API — does NOT require phone number at all
app.post('/api/orders', (req: Request, res: Response) => {
  const body = req.body as {
    customerName?: unknown;
    deliveryMethod?: unknown;
    deliveryAddress?: unknown;
    paymentMethod?: unknown;
    notes?: unknown;
    items?: unknown;
  };

  const customerName =
    typeof body.customerName === 'string' ? body.customerName.trim() : '';
  const deliveryMethod =
    body.deliveryMethod === 'entrega' ? 'entrega' : 'retirada';
  const deliveryAddress =
    typeof body.deliveryAddress === 'string' ? body.deliveryAddress.trim() : '';
  const paymentMethod =
    body.paymentMethod === 'mercado-pago' ? 'mercado-pago' : 'pix';
  const notes =
    typeof body.notes === 'string' ? body.notes.trim().slice(0, 300) : '';
  const rawItems = Array.isArray(body.items) ? body.items : [];

  if (customerName.length < 2 || customerName.length > 100) {
    res
      .status(400)
      .json({ error: 'Informe seu nome para montar o pedido.' });
    return;
  }

  if (deliveryMethod === 'entrega' && deliveryAddress.length < 5) {
    res
      .status(400)
      .json({ error: 'Informe o endereço para entrega.' });
    return;
  }

  const validItems: {
    id: string;
    name: string;
    quantity: number;
    unitPriceCents: number;
  }[] = [];
  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object') continue;
    const itemId =
      typeof (entry as { id?: unknown }).id === 'string'
        ? (entry as { id: string }).id
        : '';
    const qtyRaw = Number((entry as { quantity?: unknown }).quantity ?? 0);
    const quantity = Number.isInteger(qtyRaw)
      ? Math.min(Math.max(qtyRaw, 0), 30)
      : 0;
    const catalogProduct = PRODUCT_PRICES[itemId];
    if (catalogProduct && quantity > 0) {
      validItems.push({
        id: itemId,
        name: catalogProduct.name,
        quantity,
        unitPriceCents: catalogProduct.priceCents,
      });
    }
  }

  if (validItems.length === 0) {
    res
      .status(400)
      .json({ error: 'Adicione pelo menos um doce ao seu pedido.' });
    return;
  }

  const totalCents = validItems.reduce(
    (sum, item) => sum + item.unitPriceCents * item.quantity,
    0
  );
  const id = crypto.randomUUID();
  const orderCode = `DM-${Math.floor(1000 + Math.random() * 9000)}`;
  const createdAt = new Date().toISOString();

  try {
    db.prepare(
      `INSERT INTO orders (
        id, order_code, customer_name, whatsapp, email, delivery_method, delivery_address, payment_method, notes, items_json, total_cents, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      orderCode,
      customerName,
      'WhatsApp direto',
      '',
      deliveryMethod,
      deliveryMethod === 'entrega' ? deliveryAddress : null,
      paymentMethod,
      notes || null,
      JSON.stringify(validItems),
      totalCents,
      createdAt
    );

    res.status(201).json({
      order: {
        id,
        orderCode,
        customerName,
        deliveryMethod,
        deliveryAddress: deliveryMethod === 'entrega' ? deliveryAddress : null,
        paymentMethod,
        notes,
        items: validItems.map((item) => ({
          ...item,
          unitPrice: item.unitPriceCents / 100,
        })),
        total: totalCents / 100,
        createdAt,
      },
    });
  } catch {
    res
      .status(500)
      .json({ error: 'Não foi possível registrar o pedido no momento.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Doceria da Mila server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
