/* Knowledge – 6. ročník – Word • formátování */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['word-formatovani'] = K => {
  const pg = '<svg class="kn-fig" style="max-width:230px;margin:0 auto" viewBox="0 0 230 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<rect x="15" y="10" width="200" height="280" fill="#fff" stroke="'+K.c.border+'" stroke-width="2"/>' +
    '<rect x="40" y="35" width="150" height="230" fill="none" stroke="'+K.c.info+'" stroke-dasharray="4 3"/>' +
    '<text x="115" y="27" font-size="9.5" text-anchor="middle" fill="'+K.c.muted+'">záhlaví: Referát – Jan Novák</text>' +
    '<rect x="48" y="44" width="100" height="9" fill="#2B579A"/><text x="152" y="52" font-size="9" fill="'+K.c.info+'">Nadpis 1</text>' +
    [64, 74, 84, 94].map(y => '<rect x="48" y="'+y+'" width="134" height="5" fill="#bbb"/>').join('') +
    '<rect x="48" y="112" width="80" height="7" fill="#2B579A" opacity=".75"/><text x="132" y="119" font-size="9" fill="'+K.c.info+'">Nadpis 2</text>' +
    [128, 138, 148].map(y => '<rect x="48" y="'+y+'" width="134" height="5" fill="#bbb"/>').join('') +
    '<text x="115" y="282" font-size="10" text-anchor="middle" fill="'+K.c.muted+'">– 1 –  (zápatí, číslo stránky)</text>' +
    '<text x="27" y="150" font-size="9" fill="'+K.c.info+'" transform="rotate(-90 27 150)">okraj</text></svg>';
  return {
    lead: 'Delší dokument, třeba referát, potřebuje jednotný vzhled. Místo ručního nastavování každého nadpisu použiješ styly a Word se postará o zbytek.',
    sections: [
      { title: 'Styly nadpisů',
        html:
          '<div class="kn-two w40">' + pg +
          '<div><p><b>Styl</b> je pojmenovaná sada vzhledu: písmo, velikost, barva, mezery. Na kartě <b>Domů</b> jsou styly <b>Normální</b> (běžný text), <b>Nadpis 1</b> (hlavní kapitoly) a <b>Nadpis 2</b> (podkapitoly).</p>' +
          '<p>Výhody stylů: všechny nadpisy vypadají <b>stejně</b>; když změníš styl, změní se <b>všechny</b> nadpisy naráz; z nadpisů se dá vytvořit <b>automatický obsah</b> (Reference → Obsah); v <b>navigačním podokně</b> skáčeš po kapitolách.</p></div></div>' },
      { title: 'Řádkování, mezery a odsazení',
        html:
          K.table(['Nastavení', 'Co dělá', 'Běžná hodnota'], [
            ['<b>Řádkování</b>', 'vzdálenost mezi řádky uvnitř odstavce', '1,15 nebo 1,5'],
            ['<b>Mezera za odstavcem</b>', 'místo pod odstavcem, odstavce se oddělí bez prázdných řádků', '6–10 bodů'],
            ['<b>Odsazení</b>', 'posun odstavce nebo prvního řádku od okraje', 'první řádek 1,25 cm']
          ]) +
          '<p>Najdeš je v Domů → <b>Odstavec</b> (malá šipka v rohu skupiny). Mezery mezi odstavci <b>nedělej prázdnými Entery</b> – nastav mezeru za odstavcem. Text pak zůstane úhledný i po úpravách.</p>' },
      { title: 'Okraje, záhlaví a číslování stran',
        html:
          K.cards([
            ['okraje', 'Okraje', 'Prázdný pruh kolem textu. Rozložení → Okraje (Normální = 2,5 cm).'],
            ['záhlaví', 'Záhlaví', 'Text nahoře na každé stránce, např. název referátu a jméno. Dvojklik do horního okraje.'],
            ['zápatí', 'Zápatí', 'Text dole na každé stránce.'],
            ['- 1 -', 'Číslo stránky', 'Vložení → Číslo stránky. Čísla se při přidání stránky přepočítají sama.']
          ], 4) +
          K.note('Čísla stránek nikdy nepiš ručně. Po přidání jednoho odstavce by všechna byla špatně.', 'warn') },
      { title: 'Postup úpravy referátu',
        html:
          K.steps([['Nadpisy', 'styl Nadpis 1 a 2'], ['Text', 'styl Normální, řádkování 1,15'], ['Mezery', 'za odstavcem, ne Entery'], ['Záhlaví', 'název a jméno'], ['Čísla stran', 'Vložení → Číslo stránky']]) }
    ],
    map: { label: 'Word • formátování', kids: [
      { label: 'Styly', kids: [{ label: 'Normální' }, { label: 'Nadpis 1, Nadpis 2' }, { label: 'změna naráz' }, { label: 'automatický obsah' }] },
      { label: 'Odstavec', kids: [{ label: 'řádkování' }, { label: 'mezera za odstavcem' }, { label: 'odsazení' }, { label: 'ne prázdné Entery' }] },
      { label: 'Stránka', kids: [{ label: 'okraje' }, { label: 'záhlaví' }, { label: 'zápatí' }] },
      { label: 'Číslování', kids: [{ label: 'Vložení → Číslo stránky' }, { label: 'přepočítá se samo' }, { label: 'nepsat ručně' }] }
    ]},
    quiz: [
      ['Co je styl ve Wordu?', '', ['Pojmenovaná sada vzhledu: písmo, velikost, barva, mezery', 'Obrázek', 'Okraj stránky', 'Číslo stránky'], 'Styl nese celý vzhled.'],
      ['Který styl použiješ pro hlavní kapitoly?', '', ['Nadpis 1', 'Normální', 'Nadpis 2', 'Zápatí'], 'Nadpis 1 = kapitola.'],
      ['Který styl použiješ pro podkapitoly?', '', ['Nadpis 2', 'Nadpis 1', 'Normální', 'Záhlaví'], 'Nadpis 2 = podkapitola.'],
      ['Jaký styl má běžný text?', '', ['Normální', 'Nadpis 1', 'Titul', 'Záhlaví'], 'Normální = obyčejný text.'],
      ['Co se stane, když změníš styl Nadpis 1?', '', ['Změní se všechny nadpisy s tímto stylem', 'Změní se jen jeden', 'Smaže se text', 'Nic'], 'Změna naráz.'],
      ['Co se dá vytvořit z nadpisů se styly?', '', ['Automatický obsah', 'Tabulka', 'Obrázek', 'PDF'], 'Reference → Obsah.'],
      ['Co je řádkování?', '', ['Vzdálenost mezi řádky v odstavci', 'Místo pod odstavcem', 'Okraj stránky', 'Číslo řádku'], 'Řádkování = mezi řádky.'],
      ['Jak oddělíš odstavce správně?', '', ['Nastavím mezeru za odstavcem', 'Prázdnými Entery', 'Mezerníkem', 'Tabulátorem'], 'Ne prázdné řádky.'],
      ['Proč nedělat mezery prázdnými Entery?', '', ['Text se po úpravách rozhází', 'Word to zakazuje', 'Zmizí nadpisy', 'Je to pomalé'], 'Mezera za odstavcem je spolehlivá.'],
      ['Co je odsazení?', '', ['Posun odstavce nebo prvního řádku od okraje', 'Mezera mezi řádky', 'Číslo stránky', 'Barva textu'], 'Odsazení posouvá text.'],
      ['Kde najdeš řádkování a mezery?', '', ['Domů → Odstavec', 'Vložení → Obrázky', 'Soubor → Tisk', 'Revize → Pravopis'], 'Skupina Odstavec.'],
      ['Co jsou okraje stránky?', '', ['Prázdný pruh kolem textu', 'Čáry pod nadpisem', 'Záhlaví', 'Rámeček obrázku'], 'Okraj = prázdné místo kolem.'],
      ['Kde nastavíš okraje?', '', ['Rozložení → Okraje', 'Domů → Styly', 'Vložení → Číslo stránky', 'Revize'], 'Okraje jsou v Rozložení.'],
      ['Co je záhlaví?', '', ['Text nahoře na každé stránce', 'Text dole na stránce', 'První odstavec', 'Nadpis 1'], 'Záhlaví = nahoře.'],
      ['Co je zápatí?', '', ['Text dole na každé stránce', 'Text nahoře', 'Poslední slovo', 'Styl'], 'Zápatí = dole.'],
      ['Jak otevřeš záhlaví?', '', ['Dvojklikem do horního okraje', 'Klávesou F7', 'Ctrl + S', 'Pravým tlačítkem na obrázek'], 'Dvojklik nahoru.'],
      ['Jak vložíš čísla stránek?', '', ['Vložení → Číslo stránky', 'Napíšu je ručně', 'Rozložení → Okraje', 'Domů → Nadpis 1'], 'Číslo stránky je ve Vložení.'],
      ['Proč nepíšeš čísla stránek ručně?', '', ['Po úpravách by byla špatně, automatická se přepočítají', 'Ruční čísla nejdou napsat', 'Zmizí okraje', 'Je to zakázané'], 'Automatika se přepočítá.'],
      ['Co dát do záhlaví referátu?', '', ['Název referátu a jméno', 'Celý první odstavec', 'Obrázek přes celou stránku', 'Nic'], 'Záhlaví nese informace o dokumentu.'],
      ['K čemu je navigační podokno?', '', ['Ke skákání po kapitolách podle nadpisů', 'K tisku', 'K vložení obrázku', 'K nastavení okrajů'], 'Funguje díky stylům nadpisů.']
    ]
  };
};
