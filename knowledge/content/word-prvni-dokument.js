/* Knowledge – 4. ročník – Word • první dokument */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['word-prvni-dokument'] = K => ({
  lead: 'Microsoft Word je program na psaní textu. Napíšeš v něm pozvánku, dopis nebo referát a upravíš, jak bude vypadat.',
  sections: [
    { title: 'Okno Wordu',
      html:
        K.win('pozvanka.docx – Word', '<div style="display:flex;gap:6px;align-items:center;margin-bottom:10px;font-size:12px">' +
          '<span class="row" style="border:1px solid var(--border);padding:2px 8px">Calibri</span><span class="row" style="border:1px solid var(--border);padding:2px 8px">11</span>' +
          '<b style="border:1px solid var(--border);border-radius:5px;padding:1px 7px">B</b><i style="border:1px solid var(--border);border-radius:5px;padding:1px 7px">I</i><u style="border:1px solid var(--border);border-radius:5px;padding:1px 7px">U</u></div>' +
          '<div style="background:#fff;color:#111;border:1px solid var(--border);border-radius:6px;padding:14px 18px;font-family:Calibri,Arial,sans-serif">' +
          '<div style="font-size:20px;font-weight:700;color:#2B579A">Pozvánka na besídku</div><div style="margin-top:6px">Kdy: v pátek v 16:00<span style="border-left:2px solid #111;margin-left:1px">&nbsp;</span></div></div>',
          { tabs: ['Soubor', 'Domů', 'Vložení', 'Rozložení'], on: 1 }) +
        K.cards([
          ['pás karet', 'Pás karet', 'Nahoře jsou karty Soubor, Domů, Vložení… Na kartě <b>Domů</b> je písmo.'],
          ['stránka', 'Stránka', 'Bílá plocha, na kterou píšeš.'],
          ['|', 'Kurzor', 'Blikající čárka. Ukazuje, kam se napíše další písmeno.']
        ]) },
    { title: 'Psaní a výběr textu',
      html:
        '<p>Piš normálně, na konci řádku <b>nemačkej Enter</b>, Word text zalomí sám. Enter stiskni, až chceš začít nový <b>odstavec</b>. Odstavec je kus textu ukončený Enterem.</p>' +
        '<p>Než text upravíš, musíš ho <b>vybrat</b> (označit). Vybraný text má barevné pozadí.</p>' +
        K.table(['Chci vybrat', 'Jak'], [['slovo', 'dvojklik na slovo'], ['část textu', 'táhnu myší se stisknutým levým tlačítkem'], ['celý dokument', K.keys(['Ctrl', 'A'])]]) },
    { title: 'Písmo, velikost a tučné písmo',
      html:
        K.table(['Úprava', 'Kde ji najdu', 'Příklad'], [
          ['<b>Písmo</b> (font)', 'Domů → rámeček s názvem písma', '<span style="font-family:Georgia,serif">Georgia</span>, <span style="font-family:Arial,sans-serif">Arial</span>'],
          ['<b>Velikost</b>', 'Domů → číslo vedle písma', '<span style="font-size:11px">11</span> → <span style="font-size:20px">20</span>'],
          ['<b>Tučné</b>', 'tlačítko B nebo ' + K.keys(['Ctrl', 'B']), '<b>důležité</b>'],
          ['<b>Kurzíva</b>', 'tlačítko I nebo ' + K.keys(['Ctrl', 'I']), '<i>nakloněné</i>'],
          ['<b>Podtržení</b>', 'tlačítko U nebo ' + K.keys(['Ctrl', 'U']), '<u>podtržené</u>']
        ]) +
        '<p><b>Nadpis</b> má být větší a výraznější než ostatní text, aby si ho čtenář všiml jako první. Vyber ho a zvětši písmo, dej tučné nebo použij styl <b>Nadpis 1</b> na kartě Domů.</p>' },
    { title: 'Uložení dokumentu',
      html:
        K.steps([['Soubor', 'nahoře vlevo'], ['Uložit jako', 'vyber složku'], ['Název', 'pozvanka-besidka'], ['Uložit', 'vznikne soubor .docx']]) +
        '<p>Dokument z Wordu má příponu <b>.docx</b>. Další změny rychle uložíš zkratkou ' + K.keys(['Ctrl', 'S']) + '.</p>' }
  ],
  map: { label: 'Word • první dokument', kids: [
    { label: 'Okno', kids: [{ label: 'pás karet' }, { label: 'karta Domů' }, { label: 'stránka' }, { label: 'kurzor' }] },
    { label: 'Psaní', kids: [{ label: 'Enter = nový odstavec' }, { label: 'řádky se zalomí samy' }, { label: 'výběr textu' }] },
    { label: 'Písmo', kids: [{ label: 'druh písma' }, { label: 'velikost' }, { label: 'B tučné' }, { label: 'I kurzíva, U podtržení' }] },
    { label: 'Uložení', kids: [{ label: 'Uložit jako' }, { label: 'přípona .docx' }, { label: 'Ctrl + S' }] }
  ]},
  quiz: [
    ['K čemu je Microsoft Word?', '', ['K psaní a úpravě textu', 'Ke kreslení obrázků', 'K počítání tabulek', 'K hraní her'], 'Word je textový editor.'],
    ['Na které kartě najdeš úpravy písma?', '', ['Domů', 'Soubor', 'Rozložení', 'Vložení'], 'Písmo je na kartě Domů.'],
    ['Co ukazuje blikající kurzor?', '', ['Kam se napíše další písmeno', 'Kde je koš', 'Kolik je stránek', 'Jak velké je písmo'], 'Kurzor je místo psaní.'],
    ['Máš na konci řádku mačkat Enter?', '', ['Ne, Word text zalomí sám', 'Ano, vždy', 'Jen u nadpisu', 'Jen v pátek'], 'Enter jen na konci odstavce.'],
    ['Co je odstavec?', '', ['Kus textu ukončený Enterem', 'Jeden znak', 'Celý počítač', 'Obrázek'], 'Odstavec končí stiskem Enteru.'],
    ['Co musíš udělat, než text upravíš?', '', ['Vybrat ho', 'Uložit ho', 'Smazat ho', 'Vytisknout ho'], 'Úprava se týká vybraného textu.'],
    ['Jak vybereš jedno slovo?', '', ['Dvojklikem na slovo', 'Klávesou Enter', 'Klávesou Delete', 'Kolečkem myši'], 'Dvojklik vybere slovo.'],
    ['Která zkratka vybere celý dokument?', '', ['Ctrl + A', 'Ctrl + B', 'Ctrl + S', 'Ctrl + Z'], 'Ctrl + A = vybrat vše.'],
    ['Co udělá tlačítko B?', '', ['Tučné písmo', 'Kurzívu', 'Podtržení', 'Uložení'], 'B = bold, tučné.'],
    ['Která zkratka udělá tučné písmo?', '', ['Ctrl + B', 'Ctrl + I', 'Ctrl + U', 'Ctrl + V'], 'Ctrl + B = tučné.'],
    ['Co udělá tlačítko I?', '', ['Kurzívu (nakloněné písmo)', 'Tučné písmo', 'Podtržení', 'Nový řádek'], 'I = italic, kurzíva.'],
    ['Co udělá tlačítko U?', '', ['Podtržení', 'Tučné písmo', 'Kurzívu', 'Vložení obrázku'], 'U = underline, podtržení.'],
    ['Kde změníš velikost písma?', '', ['Na kartě Domů, číslo vedle názvu písma', 'V koši', 'V hlavním panelu', 'V nabídce Start'], 'Velikost je číslo vedle písma.'],
    ['Jak má vypadat nadpis?', '', ['Větší a výraznější než ostatní text', 'Menší než text', 'Stejný jako text', 'Úplně schovaný'], 'Nadpis má upoutat pozornost.'],
    ['Který styl můžeš použít na nadpis?', '', ['Nadpis 1', 'Normální', 'Koš', 'PNG'], 'Na kartě Domů je styl Nadpis 1.'],
    ['Jakou příponu má dokument z Wordu?', '', ['.docx', '.png', '.mp3', '.exe'], 'Dokument Wordu je .docx.'],
    ['Která zkratka uloží změny?', '', ['Ctrl + S', 'Ctrl + A', 'Ctrl + B', 'Ctrl + U'], 'Ctrl + S = uložit.'],
    ['Kde najdeš Uložit jako?', '', ['V nabídce Soubor', 'Na kartě Vložení', 'Ve stylu Nadpis', 'V hlavním panelu'], 'Ukládání je pod Soubor.'],
    ['Jak poznáš vybraný text?', '', ['Má barevné pozadí', 'Je smazaný', 'Je v koši', 'Bliká'], 'Vybraný text je zvýrazněný.'],
    ['Co je písmo (font)?', '', ['Vzhled písmen, např. Arial nebo Georgia', 'Velikost papíru', 'Barva plochy', 'Přípona souboru'], 'Font určuje tvar písmen.']
  ]
});
