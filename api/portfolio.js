import crypto from "node:crypto";
import { neon } from "@neondatabase/serverless";

function verifyPasscode(input, expected) {
  if (typeof input !== "string" || typeof expected !== "string" || !expected) {
    return false;
  }
  const a = crypto.scryptSync(input, "kb-portfolio-salt", 64);
  const b = crypto.scryptSync(expected, "kb-portfolio-salt", 64);
  return crypto.timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) {
    return res.status(500).json({ error: "DATABASE_URL is not configured" });
  }

  const sql = neon(dbUrl);

  if (req.method === "GET") {
    try {
      const rows = await sql`SELECT content FROM portfolio_data WHERE id = 1`;
      return res.status(200).json(rows[0]?.content ?? null);
    } catch (err) {
      return res.status(500).json({ error: "Failed to load portfolio data" });
    }
  }

  if (req.method === "POST") {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const { passcode, data } = body;

    if (!verifyPasscode(passcode, process.env.ADMIN_PASSCODE || "")) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return res.status(400).json({ error: "Invalid portfolio payload" });
    }

    try {
      await sql`
        INSERT INTO portfolio_data (id, content, updated_at)
        VALUES (1, ${JSON.stringify(data)}::jsonb, NOW())
        ON CONFLICT (id)
        DO UPDATE SET content = EXCLUDED.content, updated_at = NOW()
      `;
      return res.status(200).json({ ok: true });
    } catch (err) {
      return res.status(500).json({ error: "Failed to save portfolio data" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}