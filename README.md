# SestaCode 1.3 – procvičování programování

Rozcestník a aplikace pro žáky ZŠ Šestajovice. Vzhled a kostra vychází z CabiNetu, barva značky je zelená. Běží jako statický web na GitHub Pages, bez serveru, bez přihlašování a bez Firebase.

## Struktura

```
index.html                 rozcestník (časová osa hodin, karty všech aplikací)
shared/
  sesta.css                jediný zdroj vzhledu (barvy, písmo, hlavička, karty, lišta, plocha)
  sesta-shell.js           společné chování (hlavička, nabídka aplikací, Nastavení, zkratky, soubory, oznámení)
  apps.js                  seznam aplikací, rozvrh hodin
  fonts/                   Inter (rozhraní) a JetBrains Mono (kód), licence OFL
  logo-skoly.png           logo školy
flowchart/index.html       Flowchart Puzzle – vývojové diagramy
symbol-sprint/index.html   Symbol Sprint – programátorské znaky na klávesnici
type-detective/index.html  Type Detective – datové typy
python/index.html          Python – procvičování Pythonu (dříve SestaCode(Python))
scratch-booster/index.html Scratch Booster – kvíz ze Scratche
scratch-booster/questions.js  banka 120 otázek (6 témat × 20), správná odpověď je vždy první
knowledge/index.html       Knowledge – výklad učiva 4.–9. ročníku, myšlenková mapa, kvíz, PDF
knowledge/topics.js        seznam ročníků a témat (podle tabulky Informatika 4.–9. ročník), seznam hotových témat
knowledge/content/<id>.js  obsah jednoho tématu: článek, mapa a 20 otázek (71 souborů)
shared/vendor/             html2canvas 1.4.1 a jsPDF 4.2.1 (licence MIT) pro stažení PDF
sablona/index.html         šablona pro novou aplikaci (není v seznamu aplikací)
```

## Nahrání na GitHub Pages

1. Obsah této složky nahraj do kořene repozitáře.
2. Settings → Pages → Deploy from a branch → `main` / `(root)`.
3. Při každé změně ve `shared/` zvyš číslo `?v=1.3.0` u odkazů na sdílené soubory ve všech stránkách, aby prohlížeče nenačítaly starou verzi.

Aplikace je potřeba zkoušet přes webový server (GitHub Pages nebo `python3 -m http.server`), ne dvojklikem na soubor.

## Jak přidat novou aplikaci

1. Zkopíruj složku `sablona` a přejmenuj ji (malá písmena, bez diakritiky).
2. Přidej záznam do `shared/apps.js` (id, název, složka, ikona, popisy, verze).
3. V nové stránce nastav `app:` v `SESTA.init` na stejné id a smaž řádek, kterým se šablona registruje sama.

Pro soubory `.json` předej v `SESTA.init` funkce `serialize`, `load` a `actions.new`. V hlavičce se pak objeví tlačítka Nový, Otevřít a Uložit. Pro export předej `actions.export`.

## Ukládání

- Výsledky, rekordy, vybraná lekce a rozpracovaný diagram se drží jen v paměti panelu prohlížeče (`sessionStorage`). Zavřením prohlížeče se smažou, takže na sdíleném počítači nic nezůstane.
- Trvale jde uložit jen diagram, a to do souboru `.json` (obálka `{"sestacode": "flowchart", "verze", "vytvoreno", "nazev", "data"}`). Starší soubory ze SESTA.CODE Junior jdou otevřít také.
- V `localStorage` je jen zvolený režim (`sestacode-rezim`, výchozí tmavý) a šířka levého sloupce. Klíče mají předponu `scode:` / `sestacode-`, aby se nepletly s CabiNetem na stejné doméně github.io.

## Windows a Mac

Kostra pozná systém (`SESTA.isMac`, `SESTA.platform`). Zkratky v bublinách a v přehledu zkratek se na Macu ukazují s ⌘ a Option (`SESTA.keyLabel`), `<kbd>Ctrl</kbd>` v textu stránky se přepíše na ⌘. Symbol Sprint má nápovědu kláves zvlášť pro Windows a pro Mac a v kartě Nápověda kláves jde systém přepnout ručně.

## Scratch Booster
Otázky jsou v `scratch-booster/questions.js`. Každý řádek: téma, otázka, bloky (odsazení 2 mezery, prázdné = bez bloků), čtyři možnosti (správná první, v aplikaci se zamíchají) a vysvětlení.
Jedno téma = 10 otázek, dvě až tři témata = 15 otázek rozdělených rovnoměrně. Najednou jdou zapnout nejvýš 3 témata.
Novou otázku stačí připsat do pole k danému tématu; aby kolo fungovalo, musí mít každé téma aspoň 10 otázek.

## Knowledge
Přehled: ročníky pod sebou, pod každým jeho témata (71 témat 4.–9. ročníku, všechna hotová). Každé téma má článek (1–2 strany A4 s grafy a grafickými náhledy), interaktivní myšlenkovou mapu (klik rozbalí větev) a kvíz. Každá správná odpověď v kvízu je vysvětlená v článku.
Kvíz: 20 otázek na téma, v kole 8 náhodných, chyby se na konci zopakují. Některé otázky mají náhled (list Excelu, schéma).
PDF: tlačítko Stáhnout PDF v liště článku. Hlavička školy na každé stránce, článek a pod ním rozbalená mapa (když se nevejde, jde na další stránku), vždy ve světlých barvách.
Odkaz `knowledge/#excel-funkce` otevře téma rovnou.

Nové téma:
1. Zkopíruj `knowledge/content/excel-funkce.js` jako `knowledge/content/<id>.js`. Id je název tématu bez diakritiky, malými písmeny, mezery a „•“ jako pomlčka (Python • cykly → `python-cykly`).
2. Přepiš `lead`, `sections` (nadpis + HTML), `map` (střed, větve, listy) a `quiz` (20 řádků: otázka, náhled nebo '', 4 možnosti se správnou první, vysvětlení).
3. Přidej id do `KN_READY` v `knowledge/topics.js`.
Pro obrázky jsou k dispozici pomocníci (v `knowledge/index.html`, funkce `makeK`): `K.xl` list Excelu, `K.bars` sloupcový graf, `K.line` čárový graf, `K.flow` rozhodovací schéma, `K.anatomy` rozbor zápisu, `K.win` okno aplikace, `K.steps` kroky, `K.chain` řetěz se šipkami, `K.vs` porovnání, `K.cards` karty pojmů, `K.terms` slovníček, `K.note` poznámka, `K.keys` klávesy, `K.code` / `K.out` kód a výstup, `K.sb` bloky Scratche, `K.pix` mřížka pixelů, `K.fi` ikonka souboru, `K.fns`, `K.pits`, `K.table`. Volitelně `remember: [...]` = rámeček Zapamatuj si.
Nové téma do tabulky: doplň ho do `knowledge/topics.js` a jeho id do `KN_READY`.
