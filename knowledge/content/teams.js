/* Knowledge – 5. ročník – Teams */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['teams'] = K => ({
  lead: 'Microsoft Teams je online třída. Najdeš v něm svou třídu, příspěvky učitelů, soubory a úkoly, které odevzdáváš.',
  sections: [
    { title: 'Tým a kanál',
      html:
        K.chain([['Tým', 'třída 5.A – Informatika'], ['Kanál', 'Obecné, Projekty…'], ['Příspěvek', 'zpráva v kanálu']]) +
        K.terms([
          ['Tým', 'skupina lidí, třeba tvoje třída v jednom předmětu; vede ho učitel'],
          ['Kanál', 'část týmu na jedno téma; každý tým má kanál <b>Obecné</b>'],
          ['Příspěvek', 'zpráva v kanálu, kterou vidí celý tým; dá se na ni odpovědět'],
          ['Chat', 'soukromá konverzace s jedním člověkem nebo malou skupinou']
        ]) +
        K.note('Do příspěvků piš slušně a k věci – čte je celá třída i učitel. Na příspěvek odpovídej tlačítkem Odpovědět, ať je konverzace pohromadě.') },
    { title: 'Soubory',
      html:
        '<p>Každý kanál má kartu <b>Soubory</b>. Jsou v ní materiály, které do kanálu nahrál učitel nebo spolužáci, třeba pracovní list. Soubor otevřeš kliknutím, stáhneš ho přes tři tečky → Stáhnout.</p>' +
        K.win('5.A Informatika › Obecné', '', { tabs: ['Příspěvky', 'Soubory', 'Zadání'], on: 1 }) },
    { title: 'Zadání a odevzdání',
      html:
        K.win('Zadání', '<b>Plakát na školní akci</b><div class="muted">Termín: pátek 16:00 · 10 bodů</div>' +
          '<div class="row" style="border:1px solid var(--border);margin:8px 0">' + K.fi('p') + ' plakat-jan-novak.pdf</div>' +
          '<span class="btn out">+ Přidat práci</span> <span class="btn">Odevzdat</span>') +
        K.steps([['Otevři zadání', 'karta Zadání'], ['Přečti', 'pokyny a termín'], ['Přidat práci', 'připoj soubor'], ['Odevzdat', 'modré tlačítko'], ['Ověř', 'stav Odevzdáno']]) +
        '<p>Soubor jen připojit <b>nestačí</b>. Dokud nestiskneš <b>Odevzdat</b>, učitel práci nevidí jako odevzdanou. Po odevzdání se tlačítko změní na <b>Vrátit odevzdání</b> a u zadání svítí stav <b>Odevzdáno</b> – tak poznáš, že je hotovo.</p>' +
        K.note('Hlídej <b>termín</b>. Po termínu se úkol označí jako odevzdaný pozdě, nebo už odevzdat nepůjde.', 'warn') }
  ],
  map: { label: 'Teams', kids: [
    { label: 'Tým', kids: [{ label: 'třída v předmětu' }, { label: 'kanál Obecné' }, { label: 'další kanály' }] },
    { label: 'Komunikace', kids: [{ label: 'příspěvek pro všechny' }, { label: 'Odpovědět' }, { label: 'chat soukromě' }] },
    { label: 'Soubory', kids: [{ label: 'karta Soubory' }, { label: 'otevřít klikem' }, { label: 'stáhnout' }] },
    { label: 'Zadání', kids: [{ label: 'pokyny a termín' }, { label: 'Přidat práci' }, { label: 'Odevzdat' }, { label: 'stav Odevzdáno' }] }
  ]},
  quiz: [
    ['Co je v Teams tým?', '', ['Skupina lidí, např. třída v jednom předmětu', 'Jeden soubor', 'Soukromá zpráva', 'Termín úkolu'], 'Tým vede učitel.'],
    ['Co je kanál?', '', ['Část týmu na jedno téma', 'Soukromý chat', 'Druh souboru', 'Tlačítko Odevzdat'], 'Tým se dělí na kanály.'],
    ['Který kanál má každý tým?', '', ['Obecné', 'Projekty', 'Zadání', 'Chat'], 'Kanál Obecné je vždy.'],
    ['Kdo vidí příspěvek v kanálu?', '', ['Celý tým', 'Jen učitel', 'Jen já', 'Nikdo'], 'Příspěvky jsou pro všechny v týmu.'],
    ['K čemu je chat?', '', ['K soukromé konverzaci s jedním člověkem nebo malou skupinou', 'K odevzdání úkolu', 'Ke stažení souborů', 'K vytvoření týmu'], 'Chat je soukromý.'],
    ['Jak odpovíš na příspěvek?', '', ['Tlačítkem Odpovědět', 'Novým příspěvkem úplně jinde', 'Odevzdáním', 'Nejde to'], 'Odpovědět drží konverzaci pohromadě.'],
    ['Jak máš psát do příspěvků?', '', ['Slušně a k věci', 'Velkými písmeny', 'Jen smajlíky', 'Co nejvíc zpráv za sebou'], 'Čte to celá třída.'],
    ['Kde najdeš materiály nahrané do kanálu?', '', ['Na kartě Soubory', 'V chatu', 'V kalendáři', 'V koši'], 'Každý kanál má Soubory.'],
    ['Jak soubor z Teams stáhneš?', '', ['Tři tečky → Stáhnout', 'Kliknu na Odevzdat', 'Napíšu příspěvek', 'Nejde to'], 'Stáhnout je v nabídce tří teček.'],
    ['Kde najdeš úkoly od učitele?', '', ['Na kartě Zadání', 'V kanálu Soubory', 'V chatu', 'V Outlooku v Konceptech'], 'Úkoly jsou v Zadání.'],
    ['Co si v zadání přečteš jako první?', '', ['Pokyny a termín', 'Jména spolužáků', 'Barvu týmu', 'Nic'], 'Musíš vědět, co a do kdy.'],
    ['Jak připojíš soubor k zadání?', '', ['Tlačítkem Přidat práci', 'Tlačítkem Odpovědět', 'Přes chat', 'Stažením'], 'Přidat práci připojí soubor.'],
    ['Stačí soubor připojit?', '', ['Ne, musím stisknout Odevzdat', 'Ano', 'Ano, učitel ho uvidí hned', 'Jen v pátek'], 'Bez Odevzdat není úkol odevzdaný.'],
    ['Jak poznáš, že je úkol odevzdaný?', '', ['U zadání svítí stav Odevzdáno', 'Soubor zmizí', 'Přijde mi SMS', 'Nepoznám'], 'Stav Odevzdáno to potvrdí.'],
    ['Na co se změní tlačítko po odevzdání?', '', ['Vrátit odevzdání', 'Smazat', 'Přidat práci', 'Odpovědět'], 'Odevzdání jde vrátit a opravit.'],
    ['Co se stane po termínu?', '', ['Úkol se označí jako pozdě, nebo už odevzdat nejde', 'Nic', 'Úkol se odevzdá sám', 'Učitel ho smaže'], 'Hlídej termín.'],
    ['V jakém pořadí odevzdáš úkol?', '', ['Otevřu zadání, přidám práci, odevzdám, ověřím stav', 'Odevzdám, pak přidám práci', 'Napíšu do chatu', 'Stáhnu soubor'], 'Nejdřív práce, pak Odevzdat.'],
    ['Co je příspěvek?', '', ['Zpráva v kanálu, kterou vidí celý tým', 'Soukromá zpráva', 'Úkol', 'Soubor PDF'], 'Příspěvek patří do kanálu.'],
    ['Kdo obvykle vede tým třídy?', '', ['Učitel', 'Rodiče', 'Nikdo', 'Ředitel jiné školy'], 'Tým zakládá a vede učitel.'],
    ['Kde je karta Soubory?', '', ['V každém kanálu', 'Jen v chatu', 'Jen v kalendáři', 'Nikde'], 'Soubory patří ke kanálu.']
  ]
});
