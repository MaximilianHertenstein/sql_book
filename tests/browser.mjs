// Prüft Abfragen, Datumswerte, Fehlermeldungen und das wiederholte Vorbereiten: mdbook build && node tests/browser.mjs
import { testBook } from './firefox.mjs';

await testBook(async ({ open, inPage, until }) => {
  const snippet = (i) => {
    const element = document.querySelectorAll('codapi-snippet')[i];
    return `${element.getAttribute('state')}: ${element.querySelector('codapi-output').textContent.replace('✕', '').trim()}`;
  };
  const run = async (i, expected, sql) => {
    await until(/true/, (i) => Boolean(document.querySelectorAll('codapi-snippet')[i].querySelector('button')), i);
    await inPage((i, sql) => {
      const element = document.querySelectorAll('codapi-snippet')[i];
      if (sql) element.code = sql;
      element.querySelector('button').click();
    }, i, sql);
    await until(expected, snippet, i);
  };

  await open('sql_taschenrechner_info.html');
  await until(/true/, () => Boolean(document.querySelector('mjx-container')));
  await run(5, /side length[^]*25/); // SQLite
  await run(25, /^succeded: yearmonthday1949923$/);
  await run(26, /^succeded: curdate\d{4}-\d\d-\d\d$/);
  await run(0, /^succeded: d2026-01-31$/, "SELECT DATE '2026-01-31' AS d;");
  await run(0, /^failed: .*syntax error/, 'SELEC 1;');
  await until(/^true$/, () => [...document.querySelectorAll('codapi-snippet')].every((e) => e.snippet.el.isContentEditable));

  await open('crud.html');
  await run(0, /^succeded: $/);
  await run(1, /^succeded: $/);
  await run(2, /^succeded: fachpunkteDeutsch9$/);
  await run(3, /^succeded: $/);
  await run(4, /^succeded: $/);
  await run(5, /^succeded: idfachpunkte1Englisch132Deutsch103Sport14$/);
  await run(6, /^succeded: $/);
  await run(7, /^succeded: idfachpunkte1Englisch132Deutsch10$/);
  await run(0, /^succeded: $/); // Vorbereiten geht auch ein zweites Mal.
  await run(8, /1[^]*Mathe[^]*12[^]*2[^]*Deutsch[^]*9/); // SQLite

  await open('gruppierungen.html');
  await run(1, /^failed: .*does not exist/);
  await run(0, /^succeded: $/);
  await run(1, /^succeded: bezeichnungcount/);
  await inPage(() => document.querySelector('codapi-snippet').removeAttribute('state'));
  await run(0, /^succeded: $/);
});
