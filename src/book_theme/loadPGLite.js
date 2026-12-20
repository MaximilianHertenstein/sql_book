let dbPromise;
const getDb = () => dbPromise ??=
  import("https://cdn.jsdelivr.net/npm/@electric-sql/pglite@0.6.3/dist/index.js")
    .then(m => new m.PGlite())
    .catch(e => { dbPromise = undefined; throw e; });

(window.codapi ??= {}).engines ??= {};
window.codapi.engines.pglite = {
  exec: async ({ files } = {}) => {
    try {
      const db = await getDb();
      const sql = files?.[""] ?? "";

      const results = await db.exec(sql, { rowMode: "array" });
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
