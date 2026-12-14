/* =====================================================================
   SestaCode – seznam aplikací
   Jediné místo, kde se aplikace registrují. Odtud se plní rozcestník,
   nabídka aplikací u loga a patička.
   Novou aplikaci stačí přidat sem (a její složku do repozitáře).
   Položky:
     id      – název složky a identifikátor (malá písmena, bez diakritiky)
     name    – název v hlavičce a na rozcestníku
     path    – složka aplikace, s lomítkem na konci
     icon    – název ikony ze shared/sesta-shell.js (flow, keys, types, python, code…)
     desc    – krátký popis (nabídka aplikací, podtitulek v hlavičce)
     long    – delší popis na kartě rozcestníku
     version, year – verze a rok vydání (hlavička a patička)
     hidden  – true = aplikace se nikde nezobrazí (rozpracovaná)
   ===================================================================== */
window.SESTA = window.SESTA || {};
SESTA.brand = {
  name: 'SestaCode',
  version: '1.3',
  year: 2026,
  tagline: 'Procvičování programování',
  school: 'Základní škola Šestajovice, okres Praha-východ',
  author: 'Martin Hejhal'
};
/* Rozvrh vyučovacích hodin pro časovou osu na rozcestníku */
SESTA.bells = [
  ['8:00','8:45'], ['8:55','9:40'], ['10:00','10:45'], ['10:55','11:40'], ['11:50','12:35'],
  ['12:45','13:30'], ['13:40','14:25'], ['14:35','15:20'], ['15:30','16:15']
];
SESTA.apps = [
  {
    id: 'flowchart', name: 'Flowchart Puzzle', path: 'flowchart/', icon: 'flow',
    desc: 'Vývojové diagramy',
    long: 'Sestav strukturu algoritmu z prázdných bloků: sekvence, podmínka a cyklus. Hlavně vnořování struktur do sebe.',
    version: '1.1', year: 2026
  },
  {
    id: 'symbol-sprint', name: 'Symbol Sprint', path: 'symbol-sprint/', icon: 'keys',
    desc: 'Programátorské znaky na klávesnici',
    long: 'Napiš 15 programátorských znaků co nejrychleji. Naučíš se, kde na české klávesnici najdeš závorky, uvozovky nebo rovnítko.',
    version: '1.1', year: 2026
  },
  {
    id: 'type-detective', name: 'Type Detective', path: 'type-detective/', icon: 'types',
    desc: 'Datové typy',
    long: 'Urči datový typ hodnoty podle zápisu: Integer, String, Boolean, List. Poznáš rozdíl mezi 15 a "15".',
    version: '1.1', year: 2026
  },
  {
    id: 'python', name: 'Python', path: 'python/', icon: 'python',
    desc: 'Procvičování Pythonu',
    long: 'Čtyři lekce: výstup, vstup, podmínka IF a cyklus FOR. Kolo 10 úloh, chyby si na konci zopakuješ.',
    version: '1.1', year: 2026
  },
  {
    id: 'scratch-booster', name: 'Scratch Booster', path: 'scratch-booster/', icon: 'puzzle',
    desc: 'Kvíz ze Scratche',
    long: 'Kvízové otázky ze Scratche: pohyb, vzhled, řízení, klony, proměnné a vlastní bloky. Namíchej až 3 témata, chyby si na konci zopakuješ.',
    version: '1.2', year: 2026
  },
  {
    id: 'knowledge', name: 'Knowledge', path: 'knowledge/', icon: 'book',
    desc: 'Výklad učiva a kvízy',
    long: 'Učivo informatiky 4.–9. ročníku: vysvětlení s obrázky, myšlenková mapa a kvíz ke každému tématu. Článek si stáhneš do PDF.',
    version: '1.3', year: 2026
  }
];
