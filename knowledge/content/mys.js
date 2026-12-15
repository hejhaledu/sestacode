/* Knowledge – 4. ročník – Myš */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['mys'] = K => {
  const mouse = '<svg class="kn-fig" style="max-width:260px;margin:0 auto" viewBox="0 0 260 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<g transform="translate(20 0)"><path d="M60 80 Q60 30 110 30 Q160 30 160 80 L160 165 Q160 225 110 225 Q60 225 60 165 Z" fill="'+K.c.subtle+'" stroke="'+K.c.text2+'" stroke-width="3"/>' +
    '<path d="M60 80 Q60 30 110 30 V100 H60 Z" fill="'+K.c.infoSoft+'" stroke="'+K.c.info+'" stroke-width="3"/>' +
    '<path d="M160 80 Q160 30 110 30 V100 H160 Z" fill="'+K.c.purpleSoft+'" stroke="'+K.c.purple+'" stroke-width="3"/>' +
    '<rect x="102" y="46" width="16" height="32" rx="8" fill="'+K.c.warn+'"/></g>' +
    '<text x="10" y="18" font-size="12.5" font-weight="700" fill="'+K.c.info+'">levé tlačítko</text>' +
    '<text x="250" y="18" font-size="12.5" font-weight="700" fill="'+K.c.purple+'" text-anchor="end">pravé tlačítko</text>' +
    '<text x="130" y="130" font-size="12.5" font-weight="700" fill="'+K.c.warn+'" text-anchor="middle">↑ kolečko</text></svg>';
  return {
    lead: 'Myš ovládá šipku na obrazovce. Pomocí tlačítek a kolečka otevíráš programy, vybíráš věci a posouváš stránky.',
    sections: [
      { title: 'Části myši',
        html:
          '<div class="kn-two">' + mouse +
          K.cards([
            ['kurzor', 'Kurzor', 'Šipka na obrazovce. Pohybuje se, když posuneš myší po stole.'],
            ['levé', 'Levé tlačítko', 'Hlavní tlačítko: vybírá, spouští, tahá.'],
            ['pravé', 'Pravé tlačítko', 'Otevře místní nabídku s dalšími možnostmi.'],
            ['kolečko', 'Kolečko', 'Posouvá stránku nahoru a dolů.']
          ], 2) + '</div>' +
          '<p>Kurzor nemá vždy tvar šipky. Nad textem se změní na svislou čárku, nad odkazem na ruku a když počítač pracuje, ukáže kroužek.</p>' },
      { title: 'Kliknutí, dvojklik a tažení',
        html:
          K.table(['Akce', 'Jak ji udělám', 'K čemu je'], [
            ['<b>Kliknutí</b>', 'jednou stisknu levé tlačítko', 'vyberu ikonu, stisknu tlačítko v programu'],
            ['<b>Dvojklik</b>', 'dvakrát rychle za sebou levým tlačítkem', 'otevřu ikonu na ploše nebo soubor'],
            ['<b>Kliknutí pravým</b>', 'jednou stisknu pravé tlačítko', 'otevřu místní nabídku'],
            ['<b>Tažení</b>', 'držím levé tlačítko a posunu myš, pak pustím', 'přesunu ikonu, soubor nebo okno'],
            ['<b>Kolečko</b>', 'otáčím prstem', 'posunu stránku nahoru nebo dolů']
          ]) +
          K.note('Dvojklik musí být rychlý. Když kliknutí uděláš pomalu, počítač je bere jako dvě obyčejná kliknutí.') },
      { title: 'Místní nabídka',
        html:
          '<div class="kn-two">' +
          K.win('Místní nabídka (pravé tlačítko)', ['Otevřít', 'Kopírovat', 'Přejmenovat', 'Odstranit', 'Vlastnosti'].map((x, i) => '<div class="row'+(i === 2 ? ' on' : '')+'">'+x+'</div>').join('')) +
          '<p><b>Místní nabídka</b> se otevře po kliknutí <b>pravým tlačítkem</b>. Ukáže, co se dá dělat právě s tou věcí, na kterou jsi klikl. U souboru najdeš třeba Kopírovat, Přejmenovat nebo Odstranit. Zavřeš ji klávesou Esc nebo kliknutím vedle.</p></div>' },
      { title: 'Tažení myší',
        html:
          K.steps([['Najeď', 'kurzorem na ikonu'], ['Stiskni a drž', 'levé tlačítko'], ['Posuň', 'myš na nové místo'], ['Pusť', 'tlačítko']]) +
          '<p>Tažením přesuneš ikonu, soubor do složky nebo celé okno (chytíš ho za horní lištu). Tažení se anglicky říká drag and drop.</p>' }
    ],
    map: { label: 'Myš', kids: [
      { label: 'Části', kids: [{ label: 'levé tlačítko' }, { label: 'pravé tlačítko' }, { label: 'kolečko' }, { label: 'kurzor' }] },
      { label: 'Kliknutí', kids: [{ label: 'klik = vybrat' }, { label: 'dvojklik = otevřít' }, { label: 'pravým = nabídka' }] },
      { label: 'Tažení', kids: [{ label: 'držet levé' }, { label: 'posunout' }, { label: 'pustit' }] },
      { label: 'Místní nabídka', kids: [{ label: 'Kopírovat' }, { label: 'Přejmenovat' }, { label: 'Odstranit' }, { label: 'zavřít Esc' }] }
    ]},
    quiz: [
      ['Co je kurzor?', '', ['Šipka na obrazovce, kterou ovládám myší', 'Tlačítko na myši', 'Program na kreslení', 'Kabel od myši'], 'Kurzor se hýbe, když posuneš myší.'],
      ['Které tlačítko myši je hlavní?', '', ['Levé', 'Pravé', 'Kolečko', 'Žádné'], 'Levé tlačítko vybírá, spouští a tahá.'],
      ['Co otevře pravé tlačítko?', '', ['Místní nabídku', 'Nabídku Start', 'Koš', 'Nový dokument'], 'Pravé tlačítko ukáže místní nabídku s možnostmi.'],
      ['K čemu je kolečko myši?', '', ['Posouvá stránku nahoru a dolů', 'Vypíná počítač', 'Maže soubory', 'Píše písmena'], 'Kolečkem posouváš obsah.'],
      ['Jak otevřeš ikonu na ploše?', '', ['Dvojklikem levým tlačítkem', 'Jedním kliknutím pravým', 'Kolečkem', 'Tažením'], 'Ikona na ploše se otevírá dvojklikem.'],
      ['Co je dvojklik?', '', ['Dvě rychlá kliknutí levým tlačítkem za sebou', 'Kliknutí oběma tlačítky najednou', 'Dlouhé držení tlačítka', 'Otočení kolečka'], 'Dvojklik musí být rychlý.'],
      ['Co se stane, když klikneš dvakrát pomalu?', '', ['Počítač to bere jako dvě obyčejná kliknutí', 'Otevře se nabídka Start', 'Smaže se soubor', 'Vypne se počítač'], 'Pomalé kliknutí není dvojklik.'],
      ['Jak se jmenuje přesouvání věcí se stisknutým tlačítkem?', '', ['Tažení', 'Dvojklik', 'Rolování', 'Zamykání'], 'Tažení: držíš levé tlačítko, posuneš a pustíš.'],
      ['Které tlačítko držíš při tažení?', '', ['Levé', 'Pravé', 'Kolečko', 'Žádné'], 'Tahá se s drženým levým tlačítkem.'],
      ['Co uděláš na konci tažení?', '', ['Pustím tlačítko', 'Kliknu pravým', 'Stisknu Delete', 'Otočím kolečkem'], 'Puštěním tlačítka věc položíš na nové místo.'],
      ['Za co chytíš okno, když ho chceš přesunout?', '', ['Za horní lištu', 'Za ikonu v koši', 'Za kolečko myši', 'Za hodiny'], 'Okno se přesouvá tažením za horní lištu.'],
      ['Co najdeš v místní nabídce souboru?', '', ['Kopírovat, Přejmenovat, Odstranit', 'Jen hodiny', 'Heslo k účtu', 'Nastavení myši pro ostatní'], 'Místní nabídka nabízí, co jde s věcí dělat.'],
      ['Jak zavřeš místní nabídku bez volby?', '', ['Klávesou Esc nebo kliknutím vedle', 'Vypnutím počítače', 'Dvojklikem na ni', 'Klávesou Enter'], 'Esc nebo klik vedle nabídku zavře.'],
      ['Jak vypadá kurzor nad textem?', '', ['Jako svislá čárka', 'Jako ruka', 'Jako kroužek', 'Jako křížek'], 'Nad textem se kurzor změní na svislou čárku.'],
      ['Jak vypadá kurzor nad odkazem?', '', ['Jako ruka', 'Jako svislá čárka', 'Jako hodiny', 'Jako šipka dolů'], 'Ruka ukazuje, že na odkaz jde kliknout.'],
      ['Co znamená kurzor ve tvaru kroužku?', '', ['Počítač právě pracuje', 'Myš je rozbitá', 'Můžu psát', 'Soubor je smazaný'], 'Kroužek ukazuje, že počítač něco zpracovává.'],
      ['K čemu stačí jedno kliknutí levým tlačítkem?', '', ['Vybrat ikonu nebo stisknout tlačítko v programu', 'Otevřít místní nabídku', 'Posunout stránku', 'Vypnout počítač'], 'Kliknutím vybíráš a mačkáš tlačítka.'],
      ['Jak přesuneš soubor do složky myší?', '', ['Přetáhnu ho na složku', 'Kliknu na něj pravým a zavřu nabídku', 'Otočím kolečkem', 'Dvakrát kliknu na koš'], 'Soubor do složky přetáhneš.'],
      ['Jak se anglicky říká tažení myší?', '', ['Drag and drop', 'Double click', 'Scroll', 'Log out'], 'Tažení a puštění = drag and drop.'],
      ['Co se děje s kurzorem, když posuneš myší po stole?', '', ['Pohybuje se po obrazovce', 'Zmizí', 'Zvětší se okno', 'Otevře se Start'], 'Pohyb myši = pohyb kurzoru.']
    ]
  };
};
