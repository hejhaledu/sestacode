/* Knowledge – 7. ročník – Scratch • klonování */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['scratch-klonovani'] = K => ({
  lead: 'Klon je kopie postavy, která vznikne až za běhu programu. Díky klonům může z nebe padat sto jablek, i když máš jen jednu postavu Jablko.',
  sections: [
    { title: 'Originál a klon',
      html:
        K.vs(['Originál', ['postava, kterou vidíš v seznamu postav', 'spouští scénáře „po kliknutí na vlajku“', 'často zůstane schovaný a jen vyrábí klony']],
             ['Klon', ['kopie originálu vytvořená za běhu', 'vznikne na <b>stejném místě</b>, se stejným kostýmem a velikostí', 'zdědí i schování: když je originál schovaný, klon se musí <b>ukázat</b> (blok ukaž se)', 'spouští scénáře „když startuji jako klon“', 'po zastavení programu zmizí']]) +
        K.note('Klony nevidíš v seznamu postav a nejde je uložit. Existují jen, dokud program běží.') },
    { title: 'Tři bloky klonování',
      html:
        K.table(['Blok (oranžový, Ovládání)', 'Co udělá'], [
          ['<b>vytvoř klon (sebe)</b>', 'vytvoří kopii postavy'],
          ['<b>když startuji jako klon</b>', 'klobouček – scénář, který spustí každý nový klon'],
          ['<b>zruš tento klon</b>', 'smaže klon, který blok provádí; originál nesmaže']
        ]) },
    { title: 'Padající objekty',
      html:
        '<div class="kn-two">' +
        '<div><b>Originál (výroba)</b>' + K.sb('when flag clicked\nhide\nforever\n  create clone of (myself)\n  wait (1) seconds') + '</div>' +
        '<div><b>Klon (padání)</b>' + K.sb('when I start as a clone\ngo to x: (pick random (-220) to (220)) y: (170)\nshow\nrepeat until <touching (edge)?>\n  change y by (-4)\ndelete this clone') + '</div></div>' +
        K.steps([['Originál se schová', 'a každou sekundu vyrobí klon'], ['Klon', 'skočí nahoru na náhodné x'], ['Ukáže se', 'a padá'], ['Dopad', 'na okraj = zruš klon']]) +
        '<p>Proč klon <b>rušit</b>? Každý klon zabírá paměť a výkon. Scratch dovolí nejvýš <b>300 klonů</b> najednou; když je překročíš, další se už nevytvoří. Klon, který dopadl, už nepotřebuješ, tak ho smaž.</p>' },
    { title: 'Lokální proměnná',
      html:
        '<p>Proměnná vytvořená s volbou <b>jen pro tuto postavu</b> je <b>lokální</b>: každý klon dostane svou vlastní kopii. Klon tak může mít vlastní rychlost nebo počet životů. Proměnná <b>pro všechny postavy</b> (třeba skóre) je jedna společná pro celou hru.</p>' +
        K.sb('when I start as a clone\nset [rychlost] to (pick random (2) to (6))\nforever\n  change y by ((0) - (rychlost))') }
  ],
  map: { label: 'Scratch • klonování', kids: [
    { label: 'Originál', kids: [{ label: 'v seznamu postav' }, { label: 'vyrábí klony' }, { label: 'často schovaný' }] },
    { label: 'Klon', kids: [{ label: 'kopie za běhu' }, { label: 'stejné místo a kostým' }, { label: 'zmizí po zastavení' }] },
    { label: 'Bloky', kids: [{ label: 'vytvoř klon' }, { label: 'když startuji jako klon' }, { label: 'zruš tento klon' }] },
    { label: 'Pozor', kids: [{ label: 'max 300 klonů' }, { label: 'rušit po dopadu' }, { label: 'lokální proměnná' }] }
  ]},
  quiz: [
    ['Co je klon?', '', ['Kopie postavy vytvořená za běhu programu', 'Nová postava v seznamu', 'Pozadí', 'Zvuk'], 'Klon vzniká za běhu.'],
    ['Kde vznikne nový klon?', '', ['Na stejném místě jako originál', 'Vždy uprostřed scény', 'Náhodně', 'Mimo scénu'], 'Kopíruje polohu i kostým.'],
    ['Který blok vytvoří klon?', '', ['vytvoř klon (sebe)', 'když startuji jako klon', 'zruš tento klon', 'další kostým'], 'Create clone.'],
    ['Který scénář spustí každý nový klon?', '', ['když startuji jako klon', 'po kliknutí na vlajku', 'po obdržení zprávy', 'žádný'], 'Klobouček pro klony.'],
    ['Co udělá „zruš tento klon“?', '', ['Smaže klon, který blok provádí', 'Smaže originál', 'Smaže všechny postavy', 'Zastaví hru'], 'Jen ten jeden klon.'],
    ['Smaže „zruš tento klon“ originál?', '', ['Ne', 'Ano', 'Jen v pátek', 'Někdy'], 'Originál zůstane.'],
    ['Jakou barvu mají bloky klonování?', '', ['Oranžovou (Ovládání)', 'Modrou', 'Zelenou', 'Fialovou'], 'Jsou v Ovládání.'],
    ['Vidíš klony v seznamu postav?', '', ['Ne', 'Ano', 'Jen první', 'Jen při uložení'], 'Klony nejsou v seznamu.'],
    ['Co se stane s klony po zastavení programu?', '', ['Zmizí', 'Uloží se', 'Stanou se originály', 'Zůstanou na scéně'], 'Existují jen za běhu.'],
    ['Proč se originál na začátku schová?', '', ['Aby na scéně byly vidět jen padající klony', 'Aby se smazal', 'Aby se zastavila hra', 'Nemusí'], 'Originál jen vyrábí.'],
    ['Kolik klonů vyrobí originál za 5 sekund?', K.sb('forever\n  create clone of (myself)\n  wait (1) seconds'), ['5', '1', '300', 'Žádný'], 'Jeden za sekundu.'],
    ['Proč klon po dopadu rušíš?', '', ['Zabírá paměť a výkon, už není potřeba', 'Aby spadl znovu', 'Aby se uložil', 'Nemusím'], 'Úklid klonů.'],
    ['Kolik klonů najednou Scratch dovolí?', '', ['300', '10', '1000', 'Neomezeně'], 'Limit 300.'],
    ['Co se stane po překročení limitu klonů?', '', ['Další klony se už nevytvoří', 'Program se smaže', 'Originál zmizí', 'Nic se nezmění'], 'Nové nevzniknou.'],
    ['Proč klon skočí na náhodné x?', '', ['Aby každý padal z jiného místa', 'Aby se smazal', 'Aby zrychlil', 'Kvůli kostýmu'], 'Náhodné číslo pro x.'],
    ['Kdy klon v ukázce přestane padat?', K.sb('repeat until <touching (edge)?>\n  change y by (-4)\ndelete this clone'), ['Když se dotkne okraje', 'Po 4 sekundách', 'Nikdy', 'Hned'], 'Opakuj dokud dotyk okraje.'],
    ['Co je lokální proměnná?', '', ['Proměnná „jen pro tuto postavu“, každý klon má vlastní kopii', 'Společná proměnná pro všechny', 'Proměnná na pozadí', 'Klon'], 'Každý klon svou hodnotu.'],
    ['K čemu se hodí lokální proměnná u klonů?', '', ['Každý klon může mít vlastní rychlost', 'Ke smazání originálu', 'K uložení projektu', 'K ničemu'], 'Vlastní vlastnosti klonu.'],
    ['Jaká proměnná je skóre celé hry?', '', ['Pro všechny postavy, jedna společná', 'Lokální pro každý klon', 'Žádná', 'Kostým'], 'Skóre je společné.'],
    ['Který blok klon ukáže, když originál byl schovaný?', '', ['ukaž se', 'schovej se', 'zruš tento klon', 'vytvoř klon'], 'Klon zdědí schování, proto ukaž se.']
  ]
});
