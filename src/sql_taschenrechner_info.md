# SQL als Taschenrechner

## Addition, Multiplikation und Subtraktion

Du kannst *SQL* wie einen Taschenrechner nutzen.
Schreibe den Rechenausdruck hinter das Schlüsselwort `SELECT` und beende die Abfrage mit einem Semikolon.
Das Ergebnis erscheint als Tabelle.

```sql
SELECT 1 + 1;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

Du kannst auch mehrere Ausdrücke in einer Abfrage berechnen.
Trenne die Ausdrücke dabei mit einem Komma.

```sql
SELECT 3 * 3, (1 - 2) * 3 + 5;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

`SELECT` kann wie alle SQL-Schlüsselwörter klein oder groß geschrieben werden.
Üblich ist die Großschreibung von Schlüsselwörtern und Funktionsnamen.

## Division

In *SQL* dividierst du Zahlen mit `/`.
Sind beide Operanden Integer, erhältst du eine ganzzahlige Division.
Sobald ein Operand eine Kommazahl ist, bekommst du das reguläre Ergebnis der Division.

```sql
SELECT 10/4, 10/4.0, 10.0/4;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

## Funktionen

In Ausdrücken kannst du auch Funktionen verwenden.
Ein wichtiges Beispiel ist `ROUND`.
Damit rundest du Kommazahlen auf eine gewünschte Anzahl von Nachkommastellen.

```sql
SELECT ROUND(3.1415927, 2), 5 * ROUND(10.0 / 4, 1);
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>


## Aliase

Mit `AS` vergibst du eigene Spaltenüberschriften.

```sql
SELECT 5 AS side_length, 5 * 5 AS area;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

Wenn ein Spaltentitel Leerzeichen enthält, setzt du ihn in Backticks.

```sql
SELECT 5 AS `side length`, 5 * 5 AS area;
```
<codapi-snippet engine="wasi" sandbox="sqlite" editor="none">
</codapi-snippet>


## Vergleiche, Wahrheitswerte und logische Operatoren

In *SQL* kannst du auch mit Wahrheitswerten arbeiten.

```sql
SELECT true, false;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>


Beim Vergleich zweier Werte erhältst du immer einen Wahrheitswert.
Ein Vergleich mit `=` ist genau dann `true`, wenn beide Seiten gleich sind.

```sql
SELECT 1 = 1, 2 * 2 = 2 + 2, 3 = 4;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>


Die wichtigsten Vergleichsoperatoren sind in der folgenden Tabelle zu
sehen.

| Operator | Name            | Zu erfüllende Bedingung |
|----------|-----------------|--------------------------|
| `=`      | gleich          | Die zu vergleichenden Werte sind identisch |
| `!=` `<>`| ungleich        | Die zu vergleichenden Werte sind verschieden |
| `<`      | kleiner         | Der linke Vergleichswert ist kleiner |
| `>`      | größer          | Der linke Vergleichswert ist größer |
| `<=`     | kleiner gleich  | Der linke Vergleichswert ist kleiner oder beide sind gleich |
| `>=`     | größer gleich   | Der linke Vergleichswert ist größer oder beide sind gleich |


## Verneinung mit NOT

Mit `NOT` verneinst du einen Wahrheitswert.

```sql
SELECT NOT true, NOT false;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

```sql
SELECT NOT 10 > 3;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

## Verknüpfung von Bedingungen

Mit `AND` und `OR` verknüpfst du zwei boolesche Ausdrücke.

Bei `AND` ist der Gesamtausdruck nur dann `true`, wenn beide Teilausdrücke `true` sind.

```sql
SELECT 10 > 3 AND 2 = 2;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>


```sql
SELECT 2 > 1 AND 4 != 4;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

Bei `OR` ist der Gesamtausdruck `true`, sobald mindestens ein Teilausdruck `true` ist.

```sql
SELECT 1 = 1 OR 2 > 3;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>


```sql
SELECT 1 = 3 OR 2 > 3;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

In der Mathematik gilt die Punkt-vor-Strich-Regel: Mal und Geteilt werden vor Plus und Minus ausgewertet.


\\[
1 + 2 \cdot 3 = 1 + 6 = 7
\\]

Wenn die Addition zuerst ausgewertet werden soll, ist eine Klammer notwendig.
\\[
(1 + 2) \cdot 3 = 3 \cdot 3 = 9
\\]


In *SQL* wird `NOT` zuerst ausgewertet, dann `AND`, dann `OR`.



```sql
SELECT true OR false AND false;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>


Auch hier legst du mit Klammern die Auswertungsreihenfolge fest.

```sql
SELECT (true OR false) AND false;
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>


## Strings

Ein weiterer Datentyp in SQL sind Zeichenketten (`VARCHAR`/`String`). 
Zeichenketten stehen immer ziwschen zwei Hochkommatas (`'`).


Mit Zeichenketten kann man nicht rechnen.

```sql
SELECT '1' + '2';
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>



Vergleiche
mit Zeichenketten haben oft ein überraschendes Ergebnis.

```sql
SELECT '10' < '2';
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>


Zeichenketten werden anders verglichen als Zahlen.
Dieser Vergleich heißt lexikalisch.
Dabei werden die Zeichen von links nach rechts verglichen.
Unterscheiden sich die ersten Zeichen, entscheidet deren Reihenfolge im Alphabet.
Sind sie gleich, wird mit dem nächsten Zeichen weiterverglichen.



```sql
SELECT 'abc' > 'abd';
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>


Wenn du am Ende eines Strings angekommen bist und der zweite String noch
weitere Zeichen hat, ist der zweite String größer.

```sql
SELECT 'ab' < 'abd';
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

## Textmustererkennung

Um Strings mit Textmustern zu vergleichen, nutzt du `LIKE`.
`LIKE` kennt zwei Platzhalter:

1.  `%` steht für beliebig viele Zeichen.

    ```sql
    SELECT 'Huber' LIKE 'Hu%';
    ```
    <codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
    </codapi-snippet>

    ```sql
    SELECT 'Huber' LIKE 'Hun%';
    ```
    <codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
    </codapi-snippet>


2.  `_` steht für genau ein Zeichen.

    ```sql
    SELECT 'Huber' LIKE 'Hu_';
    ```
    <codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
    </codapi-snippet>

    ```sql
    SELECT 'Huber' LIKE 'Hu___';
    ```
    <codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
    </codapi-snippet>



## Datumswerte

Datumswerte haben den Typ `DATE`. Du schreibst sie in Anführungszeichen als `yyyy-mm-dd`.
Du kannst sie vergleichen: Das spätere Datum ist größer.

```sql
SELECT '1949-09-23' > '1941-05-24';
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

Mit `YEAR`, `MONTH` und `DAY` holst du Jahr, Monat oder Tag als Zahl.

```sql
SELECT YEAR('1949-09-23'), MONTH('1949-09-23'), DAY('1949-09-23');
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>

Mit `CURDATE()` bekommst du das aktuelle Datum im gleichen Format.

```sql
SELECT CURDATE();
```
<codapi-snippet engine="pglite" sandbox="postgres" editor="none" output-mode="table">
</codapi-snippet>
