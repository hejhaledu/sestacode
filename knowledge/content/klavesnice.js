/* Knowledge – 4. ročník – Klávesnice */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['klavesnice'] = K => ({
  lead: 'Klávesnicí píšeš text, opravuješ chyby a ovládáš počítač rychleji než myší. Stačí znát pár důležitých kláves.',
  sections: [
    { title: 'Důležité klávesy',
      html:
        K.cards([
          ['Shift', 'Shift', 'Držíš ho a napíšeš velké písmeno nebo horní znak na klávese.'],
          ['Caps Lock', 'Caps Lock', 'Zapne psaní velkými písmeny. Druhým stiskem se vypne.'],
          ['Enter', 'Enter', 'Začne nový řádek nebo potvrdí volbu.'],
          ['mezerník', 'Mezerník', 'Nejdelší klávesa. Udělá mezeru mezi slovy.'],
          ['Backspace', 'Backspace ⟵', 'Smaže znak <b>vlevo</b> od kurzoru.'],
          ['Delete', 'Delete', 'Smaže znak <b>vpravo</b> od kurzoru nebo vybraný soubor.'],
          ['← ↑ → ↓', 'Šipky', 'Posouvají kurzor v textu bez mazání.'],
          ['Esc', 'Esc', 'Zruší nebo zavře nabídku či okno.'],
          ['Tab', 'Tab', 'Skočí na další políčko nebo odsadí text.']
        ]) +
        K.note('Backspace maže dozadu (vlevo), Delete dopředu (vpravo). Kurzor je svislá čárka v textu.') },
    { title: 'Diakritika: háčky a čárky',
      html:
        '<p>Na české klávesnici jsou písmena s háčkem a čárkou v horní řadě: ě, š, č, ř, ž, ý, á, í, é. Ostatní napíšeš ve dvou krocích:</p>' +
        K.table(['Chci napsat', 'Jak'], [
          ['<b>ú</b>', 'klávesa vedle P (u čárky)'],
          ['<b>ů</b>', 'klávesa vedle L (kroužek)'],
          ['<b>ó, ď, ť, ň</b>', 'nejdřív klávesa vedle Backspace (čárka, se Shiftem háček), pak písmeno'],
          ['<b>Č, Š, Ř</b> (velké)', 'držím ' + K.keys(['Shift']) + ' a pak klávesu s háčkem a písmeno, nebo zapnu Caps Lock']
        ]) +
        '<p>Když držíš Shift a stiskneš klávesu v horní řadě, napíšeš <b>číslici</b> místo písmena s háčkem: Shift + ě = 2.</p>' },
    { title: 'Oprava chyb',
      html:
        K.steps([['Najdi chybu', 'šipkami nebo kliknutím'], ['Postav kurzor', 'za chybné písmeno'], ['Smaž', 'Backspace'], ['Napiš', 'správné písmeno']]) +
        '<p>Šipky posunou kurzor, aniž by něco smazaly. Kurzor můžeš také postavit kliknutím myši přímo do textu.</p>' },
    { title: 'Kopírovat a vložit',
      html:
        K.table(['Zkratka', 'Co udělá'], [
          [K.keys(['Ctrl', 'C']), '<b>Kopírovat</b> – vybraný text si počítač zapamatuje (do schránky). Původní text zůstane.'],
          [K.keys(['Ctrl', 'V']), '<b>Vložit</b> – zkopírovaný text se vloží tam, kde je kurzor.'],
          [K.keys(['Ctrl', 'X']), '<b>Vyjmout</b> – text zmizí a dá se vložit jinam (přesun).'],
          [K.keys(['Ctrl', 'Z']), '<b>Zpět</b> – vrátí poslední krok, když se něco pokazí.']
        ]) +
        '<p>Nejdřív text <b>vyber</b>: táhni přes něj myší nebo dvakrát klikni na slovo. Pak zkopíruj a vlož.</p>' }
  ],
  remember: ['Shift = velké písmeno, Enter = nový řádek, Backspace maže vlevo, Delete vpravo.', 'Ctrl + C kopíruje, Ctrl + V vkládá, Ctrl + Z vrací zpět.'],
  map: { label: 'Klávesnice', kids: [
    { label: 'Psaní', kids: [{ label: 'Shift = velké písmeno' }, { label: 'Caps Lock' }, { label: 'mezerník' }, { label: 'Enter = nový řádek' }] },
    { label: 'Mazání', kids: [{ label: 'Backspace ← vlevo' }, { label: 'Delete → vpravo' }, { label: 'šipky jen posouvají' }] },
    { label: 'Diakritika', kids: [{ label: 'ě š č ř ž ý á í é nahoře' }, { label: 'ú a ů vpravo' }, { label: 'čárka/háček + písmeno' }] },
    { label: 'Zkratky', kids: [{ label: 'Ctrl + C kopírovat' }, { label: 'Ctrl + V vložit' }, { label: 'Ctrl + X vyjmout' }, { label: 'Ctrl + Z zpět' }] }
  ]},
  quiz: [
    ['Jak napíšeš jedno velké písmeno?', '', ['Držím Shift a stisknu písmeno', 'Stisknu Enter', 'Stisknu Delete', 'Stisknu mezerník dvakrát'], 'Shift se drží při psaní velkého písmene.'],
    ['Co udělá Caps Lock?', '', ['Zapne psaní velkými písmeny', 'Smaže řádek', 'Uloží dokument', 'Vypne počítač'], 'Caps Lock zapíná a vypíná velká písmena.'],
    ['Co udělá Enter v textu?', '', ['Začne nový řádek', 'Smaže slovo', 'Udělá mezeru', 'Zkopíruje text'], 'Enter zalomí řádek nebo potvrdí volbu.'],
    ['Která klávesa udělá mezeru mezi slovy?', '', ['Mezerník', 'Tab', 'Shift', 'Esc'], 'Mezerník je nejdelší klávesa.'],
    ['Kterým směrem maže Backspace?', '', ['Vlevo od kurzoru', 'Vpravo od kurzoru', 'Celý řádek', 'Nemaže'], 'Backspace maže dozadu, tedy vlevo.'],
    ['Kterým směrem maže Delete?', '', ['Vpravo od kurzoru', 'Vlevo od kurzoru', 'Jen čísla', 'Nemaže'], 'Delete maže dopředu, vpravo.'],
    ['Co dělají šipky v textu?', '', ['Posouvají kurzor bez mazání', 'Mažou písmena', 'Píšou velká písmena', 'Kopírují text'], 'Šipky jen posouvají kurzor.'],
    ['Co udělá Esc?', '', ['Zruší nebo zavře nabídku', 'Uloží soubor', 'Napíše tečku', 'Zapne Caps Lock'], 'Esc ruší a zavírá.'],
    ['Kde najdeš písmena ě, š, č, ř, ž?', '', ['V horní řadě klávesnice', 'Na šipkách', 'Na mezerníku', 'Na numerické části'], 'Písmena s háčky a čárkami jsou v horní řadě.'],
    ['Jak napíšeš ů?', '', ['Klávesou vedle L', 'Klávesou vedle P', 'Shift + U', 'Nejde napsat'], 'Kroužkované ů je na klávese vedle L.'],
    ['Jak napíšeš ď nebo ť?', '', ['Nejdřív klávesu s háčkem, potom písmeno', 'Jen písmeno d nebo t', 'Ctrl + D', 'Napíšu je dvakrát'], 'Háček se napíše před písmenem.'],
    ['Co napíšeš kombinací Shift + ě?', '', ['Číslici 2', 'Velké Ě', 'Mezeru', 'Nic'], 'S Shiftem dávají klávesy horní řady číslice.'],
    ['Co uděláš nejdřív, když chceš zkopírovat text?', '', ['Text vyberu', 'Stisknu Ctrl + V', 'Stisknu Delete', 'Zavřu program'], 'Kopírovat jde jen vybraný text.'],
    ['Která zkratka kopíruje?', '', ['Ctrl + C', 'Ctrl + V', 'Ctrl + Z', 'Alt + F4'], 'Ctrl + C = kopírovat.'],
    ['Která zkratka vkládá?', '', ['Ctrl + V', 'Ctrl + C', 'Ctrl + X', 'Win + L'], 'Ctrl + V = vložit.'],
    ['Co se stane s textem po Ctrl + C?', '', ['Zůstane na místě a počítač si ho zapamatuje', 'Zmizí', 'Zvětší se', 'Smaže se celý dokument'], 'Kopírování text nepřesouvá.'],
    ['Která zkratka text vyjme (přesune)?', '', ['Ctrl + X', 'Ctrl + C', 'Ctrl + Z', 'Shift + Enter'], 'Ctrl + X text vyjme, pak ho vložíš jinam.'],
    ['Co udělá Ctrl + Z?', '', ['Vrátí poslední krok', 'Zavře program', 'Zkopíruje text', 'Zamkne počítač'], 'Ctrl + Z = zpět.'],
    ['Jak rychle vybereš jedno slovo?', '', ['Dvakrát na něj kliknu', 'Stisknu Enter', 'Stisknu Esc', 'Otočím kolečkem'], 'Dvojklik na slovo ho vybere.'],
    ['Co udělá Tab ve formuláři?', '', ['Skočí na další políčko', 'Smaže políčko', 'Zavře okno', 'Napíše velké písmeno'], 'Tab přeskakuje na další políčko.']
  ]
});
