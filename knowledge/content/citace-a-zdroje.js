/* Knowledge – 9. ročník – Citace a zdroje */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['citace-a-zdroje'] = K => ({
  lead: 'Když v práci použiješ cizí informace, musíš ukázat, odkud jsou. Čtenář si je pak může ověřit a je jasné, co je tvoje a co převzaté.',
  sections: [
    { title: 'Přímá citace a parafráze',
      html:
        K.vs(['Přímá citace', ['doslovné převzetí textu', 'vždy v <b>uvozovkách</b>', 'jen krátké úseky, kde záleží na přesných slovech', 'hned za ní odkaz na zdroj']],
             ['Parafráze', ['myšlenka převyprávěná <b>vlastními slovy</b>', 'bez uvozovek', 'i tak <b>musí mít zdroj</b> – myšlenka není tvoje', 'nestačí přehodit pár slov']]) +
        '<p><b>Vlastní shrnutí</b> (parafráze) je vhodnější než dlouhé citace: ukazuje, že textu rozumíš. Přímou citaci použij, když je výrok důležitý přesně v těch slovech (definice, výrok známé osoby).</p>' +
        K.table(['Zápis v textu', 'Typ'], [
          ['Novák píše, že „třídění odpadu zabere doma jen pár minut denně“ (Novák, 2025).', '<b>přímá citace</b> – uvozovky + zdroj'],
          ['Třídění odpadu podle Nováka nezabere mnoho času (Novák, 2025).', '<b>parafráze</b> – vlastní slova + zdroj']
        ]) },
    { title: 'Údaje o zdroji',
      html:
        K.terms([
          ['Autor', 'příjmení a jméno, nebo instituce (ČSÚ, Wikipedie, redakce)'],
          ['Název', 'článku, knihy, stránky; název knihy nebo webu kurzívou'],
          ['Datum vydání', 'kdy byl text zveřejněn (u webu, pokud je uvedené)'],
          ['URL', 'přesná adresa stránky, ne jen hlavní web'],
          ['Datum přístupu', 'kdy jsi stránku otevřel – web se může změnit nebo zmizet']
        ]) +
        '<p>Zdroj musí být <b>dohledatelný</b>: podle údajů ho najde kdokoli jiný. Zápis „internet“ nebo „Google“ není zdroj.</p>' },
    { title: 'Jak zapsat zdroj',
      html:
        '<p>Ve škole se používá norma <b>ČSN ISO 690</b>. Zjednodušený vzor pro web (příklad je smyšlený):</p>' +
        K.code('AUTOR (příjmení, jméno). Název článku. Název webu [online]. Datum vydání [cit. datum přístupu]. Dostupné z: URL', 'txt') +
        K.code('NOVÁK, Petr. Jak třídit odpad. Ekoporadna [online]. 3. 2. 2025 [cit. 14. 12. 2026]. Dostupné z: https://www.ekoporadna.cz/trideni', 'txt') +
        '<p>Seznam zdrojů dej na <b>konec práce</b> (Použité zdroje), v textu u převzaté informace odkaz v závorce, např. (Novák, 2025). Generátor citací (např. citace.com) pomůže se zápisem, údaje ale zkontroluj.</p>' +
        K.note('Obrázky, grafy a tabulky mají zdroj také – pod obrázkem: Zdroj: autor, web, licence.', 'warn') }
  ],
  map: { label: 'Citace a zdroje', kids: [
    { label: 'Převzetí', kids: [{ label: 'přímá citace v uvozovkách' }, { label: 'parafráze vlastními slovy' }, { label: 'obojí se zdrojem' }] },
    { label: 'Údaje', kids: [{ label: 'autor' }, { label: 'název' }, { label: 'datum vydání' }, { label: 'URL a datum přístupu' }] },
    { label: 'Zápis', kids: [{ label: 'ČSN ISO 690' }, { label: 'seznam na konci' }, { label: 'odkaz v textu' }, { label: 'dohledatelný' }] }
  ]},
  quiz: [
    ['Co je přímá citace?', '', ['Doslovné převzetí textu v uvozovkách', 'Myšlenka vlastními slovy', 'Seznam zdrojů', 'Obrázek'], 'Doslovně + uvozovky.'],
    ['Co je parafráze?', '', ['Cizí myšlenka převyprávěná vlastními slovy', 'Doslovná citace', 'Vymyšlený údaj', 'Název článku'], 'Vlastní slova.'],
    ['Potřebuje parafráze zdroj?', '', ['Ano, myšlenka není moje', 'Ne', 'Jen u knih', 'Jen u obrázků'], 'Vždy zdroj.'],
    ['Čím označíš přímou citaci?', '', ['Uvozovkami', 'Tučným písmem', 'Podtržením', 'Nijak'], 'Uvozovky.'],
    ['Kdy použiješ přímou citaci?', '', ['Když záleží na přesných slovech, např. definice', 'Vždy celé odstavce', 'Nikdy', 'Na celou práci'], 'Krátce a cíleně.'],
    ['Stačí u parafráze přehodit pár slov?', '', ['Ne, musí to být opravdu vlastní slova', 'Ano', 'Ano, a bez zdroje', 'Jen u webu'], 'Skutečné převyprávění.'],
    ['Proč je vlastní shrnutí lepší než dlouhá citace?', '', ['Ukazuje, že textu rozumím', 'Je delší', 'Nepotřebuje zdroj', 'Je to jedno'], 'Porozumění.'],
    ['Která věta je parafráze?', '', ['Třídění odpadu podle Nováka nezabere mnoho času (Novák, 2025).', '„Třídění odpadu zabere doma jen pár minut denně“ (Novák, 2025).', 'Zdroj: Google', 'Internet'], 'Vlastní slova + zdroj.'],
    ['Co patří k údajům o webovém zdroji?', '', ['Autor, název, datum vydání, URL, datum přístupu', 'Jen URL hlavní stránky', 'Jen „internet“', 'Velikost písma'], 'Úplné údaje.'],
    ['Proč uvádět datum přístupu?', '', ['Web se může změnit nebo zmizet', 'Je to ozdoba', 'Kvůli délce', 'Neuvádí se'], 'Kdy jsem to viděl.'],
    ['Jakou URL uvedeš?', '', ['Přesnou adresu stránky', 'Jen hlavní web', 'google.com', 'Žádnou'], 'Konkrétní stránka.'],
    ['Je „Zdroj: Google“ správně?', '', ['Ne, Google jen vyhledává', 'Ano', 'Ano, u obrázků', 'Ano, u citací'], 'Není dohledatelné.'],
    ['Co znamená, že zdroj je dohledatelný?', '', ['Podle údajů ho najde kdokoli jiný', 'Je na Googlu', 'Je zdarma', 'Je tištěný'], 'Ověřitelnost.'],
    ['Podle jaké normy se ve škole zapisují zdroje?', '', ['ČSN ISO 690', 'ISO 9001', 'HTML5', 'CC BY'], 'Citační norma.'],
    ['Kam dáš seznam zdrojů?', '', ['Na konec práce', 'Na úvod', 'Do nadpisu', 'Nikam'], 'Použité zdroje.'],
    ['Jak odkážeš na zdroj přímo v textu?', '', ['V závorce, např. (Novák, 2025)', 'Nijak', 'Tučně celé URL v každé větě', 'Smajlíkem'], 'Krátký odkaz.'],
    ['Co je v zápisu „[cit. 14. 12. 2026]“?', '', ['Datum přístupu', 'Datum vydání', 'Autor', 'URL'], 'Kdy jsem citoval.'],
    ['K čemu je generátor citací?', '', ['Pomůže se zápisem, údaje ale zkontroluji', 'Vymyslí zdroje', 'Napíše práci', 'K ničemu'], 'Pomocník.'],
    ['Potřebují zdroj i obrázky a grafy?', '', ['Ano', 'Ne', 'Jen fotky', 'Jen grafy'], 'Pod obrázek.'],
    ['Kdo může být autor zdroje?', '', ['Člověk nebo instituce, např. ČSÚ', 'Jen spisovatel', 'Jen Google', 'Nikdo'], 'I instituce.']
  ]
});
