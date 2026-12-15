/* Knowledge – 7. ročník – Scratch • vlastní program */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['scratch-vlastni-program'] = K => ({
  lead: 'Vlastní hra nevzniká naráz. Nejdřív ji navrhneš, pak postupně programuješ, testuješ a opravuješ chyby. Tak pracují i skuteční vývojáři.',
  sections: [
    { title: 'Návrh hry',
      html:
        K.steps([['Nápad', 'o čem hra je'], ['Pravidla', 'jak se vyhrává a prohrává'], ['Ovládání', 'které klávesy'], ['Postavy', 'kdo co dělá'], ['Proměnné', 'skóre, životy, čas']]) +
        K.table(['Část návrhu', 'Příklad: Chytač jablek'], [
          ['<b>Cíl</b>', 'chytit 20 jablek dřív, než vyprší čas'],
          ['<b>Pravidla</b>', 'chycené jablko +1 bod, spadlé na zem −1 život; 0 životů = prohra'],
          ['<b>Ovládání</b>', 'koš se pohybuje šipkami vlevo a vpravo'],
          ['<b>Stav hry</b>', 'proměnné skóre, životy, čas; hra běží / výhra / prohra']
        ]) +
        '<p>Návrh si napiš nebo nakresli na papír <b>dřív</b>, než začneš skládat bloky. Ušetříš si přestavování hotové hry.</p>' },
    { title: 'Stav hry a restart',
      html:
        '<p><b>Stav hry</b> je to, v jaké situaci hra právě je: hraje se, vyhrál jsi, prohrál jsi. Ukládá se v proměnných a podle něj se hra rozhoduje. <b>Restart</b> = po kliknutí na vlajku musí hra začít úplně od začátku: všechny proměnné nastavit na výchozí hodnoty, postavy na výchozí místa, ukázat a schovat, co je potřeba. Bez toho by nová hra začala s body a životy z minulé hry.</p>' +
        K.sb('when flag clicked\nset [skóre] to (0)\nset [životy] to (3)\nset [čas] to (60)\ngo to x: (0) y: (-150)\nshow') +
        K.note('Test restartu: zahraj hru, prohraj, klikni znovu na vlajku. Začíná hra opravdu znovu se 3 životy a nulou bodů?') },
    { title: 'Testování a ladění',
      html:
        K.terms([
          ['Testování', 'záměrné zkoušení programu, jestli dělá, co má – i v neobvyklých situacích (držím dvě šipky naráz, koš u okraje); právě tam se chyby schovávají nejčastěji'],
          ['Chyba (bug)', 'místo, kde program dělá něco jiného, než má'],
          ['Ladění (debugging)', 'hledání příčiny chyby a její oprava']
        ]) +
        K.steps([['Zopakuj chybu', 'kdy přesně nastane?'], ['Zjisti příčinu', 'který scénář, který blok'], ['Oprav', 'jednu věc'], ['Otestuj znovu', 'je pryč? nevznikla nová?']]) +
        '<p>Při ladění pomáhá zobrazit ukazatele proměnných na scéně, krátce vložit blok <b>říkej</b> s hodnotou proměnné nebo kliknout na jeden blok a sledovat, co udělá.</p>' },
    { title: 'Test spolužákem',
      html:
        '<p>Ty víš, jak hra funguje, proto chyby často nevidíš. Dej hru vyzkoušet <b>spolužákovi</b> bez vysvětlování. Sleduj, kde neví, co dělat, a co se pokazí. Jeho poznatky si zapiš a opravuj od nejdůležitějších. Hra je hotová, když ji cizí hráč dohraje bez tvé pomoci.</p>' }
  ],
  map: { label: 'Scratch • vlastní program', kids: [
    { label: 'Návrh', kids: [{ label: 'cíl' }, { label: 'pravidla' }, { label: 'ovládání' }, { label: 'na papír předem' }] },
    { label: 'Stav hry', kids: [{ label: 'proměnné' }, { label: 'hraje / výhra / prohra' }, { label: 'restart po vlajce' }] },
    { label: 'Testování', kids: [{ label: 'neobvyklé situace' }, { label: 'bug = chyba' }, { label: 'ladění' }] },
    { label: 'Zpětná vazba', kids: [{ label: 'test spolužákem' }, { label: 'bez vysvětlování' }, { label: 'opravit nejdůležitější' }] }
  ]},
  quiz: [
    ['Co uděláš před skládáním bloků?', '', ['Návrh hry: cíl, pravidla, ovládání', 'Nic, rovnou programuji', 'Vyberu barvu pozadí', 'Uložím prázdný projekt'], 'Návrh šetří práci.'],
    ['Co popisují pravidla hry?', '', ['Jak se vyhrává a prohrává', 'Barvu postav', 'Název souboru', 'Rychlost počítače'], 'Pravidla = podmínky hry.'],
    ['Co je stav hry?', '', ['V jaké situaci hra právě je: hraje se, výhra, prohra', 'Rychlost postavy', 'Barva pozadí', 'Název hry'], 'Stav se drží v proměnných.'],
    ['Kde se stav hry ukládá?', '', ['V proměnných', 'V kostýmech', 'Ve zvucích', 'Nikde'], 'Skóre, životy, čas.'],
    ['Co musí udělat restart po kliknutí na vlajku?', '', ['Nastavit proměnné a postavy na výchozí hodnoty', 'Jen spustit hudbu', 'Smazat postavy', 'Nic'], 'Hra od začátku.'],
    ['Jak otestuješ restart?', '', ['Prohraji a znovu kliknu na vlajku', 'Zavřu Scratch', 'Změním pozadí', 'Netestuji'], 'Začne hra znovu správně?'],
    ['Co je testování?', '', ['Záměrné zkoušení, jestli program dělá, co má', 'Psaní nových bloků', 'Mazání projektu', 'Kreslení postav'], 'Testem hledáš chyby.'],
    ['Proč testovat i neobvyklé situace?', '', ['Tam se chyby schovávají nejčastěji', 'Je to zábavné', 'Není to potřeba', 'Aby hra byla delší'], 'Např. dvě šipky naráz.'],
    ['Co je bug?', '', ['Chyba v programu', 'Postava brouka', 'Druh cyklu', 'Proměnná'], 'Bug = chyba.'],
    ['Co je ladění?', '', ['Hledání příčiny chyby a její oprava', 'Ladění hudby', 'Kreslení', 'Ukládání'], 'Debugging.'],
    ['Co je první krok ladění?', '', ['Zopakovat chybu a zjistit, kdy nastane', 'Smazat celý scénář', 'Změnit pozadí', 'Napsat novou hru'], 'Nejdřív chybu vyvolat.'],
    ['Kolik věcí opravíš najednou?', '', ['Jednu, pak otestuji', 'Všechno najednou', 'Žádnou', 'Náhodné'], 'Jedna oprava, jeden test.'],
    ['Co ověříš po opravě?', '', ['Že chyba zmizela a nevznikla nová', 'Nic', 'Barvu', 'Název'], 'Opravy můžou rozbít jiné věci.'],
    ['Co pomáhá při ladění?', '', ['Ukazatele proměnných a blok říkej s hodnotou', 'Vypnutí monitoru', 'Smazání proměnných', 'Nic'], 'Vidíš, co se děje uvnitř.'],
    ['Proč dát hru otestovat spolužákovi?', '', ['Sám chyby často nevidím, protože vím, jak hra funguje', 'Aby ji za mě dodělal', 'Aby ji smazal', 'Nemá to smysl'], 'Cizí oči najdou víc.'],
    ['Jak má spolužák hru testovat?', '', ['Bez mého vysvětlování', 'S mým návodem krok za krokem', 'Jen se dívat', 'Vůbec'], 'Jako skutečný hráč.'],
    ['Co uděláš s poznatky spolužáka?', '', ['Zapíšu si je a opravím od nejdůležitějších', 'Ignoruji je', 'Smažu hru', 'Pošlu je dál'], 'Zpětná vazba = podklad k opravám.'],
    ['Kdy je hra hotová?', '', ['Když ji cizí hráč dohraje bez mé pomoci', 'Když má hodně postav', 'Když je barevná', 'Hned po prvním spuštění'], 'Funguje i pro ostatní.'],
    ['Co patří do ovládání v návrhu?', '', ['Které klávesy hráč používá', 'Počet bodů', 'Barva koše', 'Název hry'], 'Ovládání = vstup hráče.'],
    ['Co se stane, když proměnné po vlajce nenastavíš?', '', ['Hra začne s hodnotami z minulé hry', 'Hra začne správně', 'Scratch spadne', 'Nic'], 'Chybí inicializace.']
  ]
});
