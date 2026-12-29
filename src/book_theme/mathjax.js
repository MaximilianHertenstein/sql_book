// mdBook hat MathJax 2.7.1 fest eingebaut (mathjax-support) und lädt es auf jeder Seite.
// Hier lädt die aktuelle Version, und nur auf Seiten mit Formeln: \\( … \\) oder \\[ … \\] im Markdown.
if (/\\[([]/.test(document.querySelector('main').textContent)) {
  document.head.append(Object.assign(document.createElement('script'), {
    src: 'https://cdn.jsdelivr.net/npm/mathjax@4.1.3/tex-chtml.js',
  }));
  // print.html druckt direkt nach dem Laden. Erst drucken, wenn die Formeln gesetzt sind.
  const print = window.print.bind(window);
  window.print = () => Promise.resolve(window.MathJax?.startup?.promise).then(print, print);
}
