let dbPromise;
const getDb = () => dbPromise ??=
  import("https://cdn.jsdelivr.net/npm/@electric-sql/pglite@0.6.3/dist/index.js")
    .then(async m => {
      const db = new m.PGlite();
      // Diese Funktionen aus MySQL kennt PostgreSQL nicht.
      await db.exec(`
        CREATE FUNCTION year(date) RETURNS int LANGUAGE sql RETURN extract(year FROM $1);
        CREATE FUNCTION month(date) RETURNS int LANGUAGE sql RETURN extract(month FROM $1);
        CREATE FUNCTION day(date) RETURNS int LANGUAGE sql RETURN extract(day FROM $1);
        CREATE FUNCTION curdate() RETURNS date LANGUAGE sql RETURN current_date;
      `);
      return db;
    })
    .catch(e => { dbPromise = undefined; throw e; });

// DATE, TIMESTAMP und TIMESTAMPTZ als Text statt als Date-Objekt
const text = value => value;
const parsers = { 1082: text, 1114: text, 1184: text };

(window.codapi ??= {}).engines ??= {};
window.codapi.engines.pglite = {
  exec: async ({ files } = {}) => {
    try {
      const db = await getDb();
      const sql = files?.[""] ?? "";

      const results = await db.exec(sql, { rowMode: "array", parsers });
      const { fields, rows } = results.at(-1) ?? { fields: [], rows: [] };

      const seen = new Set();
      const headers = fields.map(({ name }) => {
        let header = name;
        for (let i = 1; seen.has(header); i++) header = `${name}_${i}`;
        seen.add(header);
        return header;
      });

      const stdout = rows.map(row =>
        Object.fromEntries(headers.map((h, i) => [h, row[i]]))
      );

      return { ok: true, duration: 0, stdout, stderr: "" };
    } catch (e) {
      return { ok: false, duration: 0, stdout: "", stderr: String(e) };
    }
  }
};
