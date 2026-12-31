# CRUD: Daten einfügen, lesen, ändern und löschen

Programme, die mit einer Datenbank arbeiten, brauchen meist vier Operationen.
Sie werden mit der Abkürzung *CRUD* zusammengefasst.

| Operation | Bedeutung | SQL-Befehl |
|---|---|---|
| **C**reate | Zeilen einfügen | `INSERT` |
| **R**ead | Zeilen lesen | `SELECT` |
| **U**pdate | Zeilen ändern | `UPDATE` |
| **D**elete | Zeilen löschen | `DELETE` |

Führe die Befehle auf dieser Seite der Reihe nach aus.

<details>
<summary>Datenbank vorbereiten</summary>

```sql
DROP TABLE IF EXISTS noten;

CREATE TABLE noten (
    id int,
    fach varchar(255),
    punkte int,
    PRIMARY KEY (id)
);
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

</details>

## Create: Zeilen einfügen

Hinter dem Tabellennamen kannst du in Klammern angeben, welche Spalten du füllst.
Die Werte hinter `VALUES` stehen dann in derselben Reihenfolge.

```sql
INSERT INTO noten (id, fach, punkte)
VALUES
(1, 'Mathe', 12),
(2, 'Deutsch', 9),
(3, 'Sport', 14);
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

Spalten, die du weglässt, bleiben leer.
Sie haben dann den Wert `NULL`.

## Read: Zeilen lesen

Mit `SELECT` liest du Zeilen aus einer Tabelle.
Wenn du nach dem Primärschlüssel filterst, erhältst du höchstens eine Zeile.

```sql
SELECT fach, punkte
FROM noten
WHERE id = 2;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

## Update: Zeilen ändern

Mit `UPDATE` änderst du Werte in vorhandenen Zeilen.
Hinter `UPDATE` steht der Tabellenname und hinter `SET` die Spalte mit ihrem neuen Wert.
Mit `WHERE` legst du fest, welche Zeilen geändert werden.

```sql
UPDATE noten
SET punkte = 10
WHERE id = 2;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

Du kannst auch mehrere Spalten gleichzeitig ändern.
Trenne sie durch Kommas.
Im neuen Wert darf der alte Wert der Spalte vorkommen.

```sql
UPDATE noten
SET fach = 'Englisch', punkte = punkte + 1
WHERE id = 1;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

So sieht die Tabelle jetzt aus:

```sql
SELECT *
FROM noten
ORDER BY id;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

Ohne `WHERE` änderst du **alle** Zeilen der Tabelle.

## Delete: Zeilen löschen

Mit `DELETE FROM` löschst du Zeilen.
Auch hier legst du mit `WHERE` fest, welche Zeilen betroffen sind.

```sql
DELETE FROM noten
WHERE id = 3;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

```sql
SELECT *
FROM noten
ORDER BY id;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

Ohne `WHERE` löschst du **alle** Zeilen.
Die leere Tabelle bleibt bestehen.
Mit `DROP TABLE noten;` löschst du die ganze Tabelle.

## Eine Tabelle für ein Programm anlegen

Ein Programm führt `CREATE TABLE` oft bei jedem Start aus.
Damit beim zweiten Start kein Fehler auftritt, schreibst du `IF NOT EXISTS` dazu.
Die Tabelle wird dann nur angelegt, wenn sie noch fehlt.

Das folgende Beispiel verwendet das Datenbanksystem SQLite.

```sql
CREATE TABLE IF NOT EXISTS noten (
    id INTEGER PRIMARY KEY,
    fach TEXT,
    punkte INTEGER
);

INSERT INTO noten (fach, punkte)
VALUES
('Mathe', 12),
('Deutsch', 9);

SELECT * FROM noten;
```
<codapi-snippet engine="wasi" sandbox="sqlite" editor="none">
</codapi-snippet>

Wenn der Primärschlüssel nur aus einer Spalte besteht, kannst du `PRIMARY KEY` direkt hinter diese Spalte schreiben.
Bei `INTEGER PRIMARY KEY` vergibt SQLite die Nummern selbst. Deshalb fehlt `id` beim Einfügen.
Der Datentyp `TEXT` speichert Texte ohne maximale Länge.
