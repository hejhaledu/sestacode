/* Knowledge – 5. ročník – PDF */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['pdf'] = K => ({
  lead: 'PDF je formát dokumentu, který vypadá všude stejně: na počítači, v telefonu i po vytištění. Proto se v něm posílají hotové práce.',
  sections: [
    { title: 'Zdrojový dokument a PDF',
      html:
        K.chain([['Zdrojový dokument', K.fi('t') + ' referat.docx'], ['Export', 'Soubor → Uložit jako / Exportovat'], ['PDF', K.fi('p') + ' referat.pdf']]) +
        K.vs(['Zdrojový dokument (.docx)', ['ve Wordu ho dál upravuješ', 'na jiném počítači může vypadat jinak (chybí písmo)', 'schovej si ho pro opravy']],
             ['PDF (.pdf)', ['hotová „fotka“ dokumentu', 'nese v sobě písmo i obrázky, proto vypadá všude stejně', 'běžně se už neupravuje', 'otevře ho každý prohlížeč']]) +
        K.note('PDF nemaž ani nepřepisuj zdrojový dokument. Když najdeš chybu, opravíš ji ve .docx a PDF vyexportuješ znovu.') },
    { title: 'Export z Wordu do PDF',
      html:
        K.steps([['Soubor', 'vlevo nahoře'], ['Uložit jako', 'nebo Exportovat'], ['Typ souboru', 'vyber PDF'], ['Název a složka', 'referat-jan-novak'], ['Uložit', 'vznikne .pdf']]) +
        '<p><b>Exportovat</b> znamená uložit dokument do jiného formátu. Původní .docx zůstane, vedle něj vznikne nový soubor .pdf.</p>' },
    { title: 'Kontrola rozložení stránky',
      html:
        '<div class="kn-two">' +
        '<svg class="kn-fig" viewBox="0 0 300 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
          '<rect x="10" y="10" width="120" height="150" rx="4" fill="#fff" stroke="'+K.c.border+'" stroke-width="2"/><rect x="24" y="24" width="70" height="8" fill="#2B579A"/>' +
          [40, 52, 64, 76].map(y => '<rect x="24" y="'+y+'" width="92" height="5" fill="#bbb"/>').join('') + '<rect x="24" y="92" width="60" height="40" fill="#9BD3AE"/>' +
          '<rect x="170" y="10" width="120" height="150" rx="4" fill="#fff" stroke="'+K.c.danger+'" stroke-width="2"/><rect x="184" y="24" width="70" height="8" fill="#2B579A"/>' +
          '<rect x="184" y="40" width="92" height="5" fill="#bbb"/><rect x="236" y="120" width="60" height="40" fill="#9BD3AE" stroke="'+K.c.danger+'" stroke-dasharray="4 3"/>' +
          '<text x="70" y="168" font-size="11" text-anchor="middle" fill="'+K.c.ok+'" font-weight="700">v pořádku</text><text x="230" y="168" font-size="11" text-anchor="middle" fill="'+K.c.danger+'" font-weight="700">obrázek přesahuje</text></svg>' +
          '<p>Po exportu PDF <b>otevři</b> a zkontroluj <b>rozložení stránky</b>: nepřesahuje obrázek přes okraj, nezačíná nadpis na konci stránky, je správný počet stran, nechybí diakritika?</p></div>' +
        '<p>V <b>náhledu</b> vidíš dokument přesně tak, jak bude vypadat. Ve Wordu je náhled v Soubor → <b>Tisk</b> (vpravo). Než něco vytiskneš, vždy se podívej do náhledu – ušetříš papír.</p>' },
    { title: 'Tisk',
      html:
        K.table(['V okně Tisk nastavíš', 'Příklad'], [['tiskárnu', 'tiskárna v učebně'], ['počet kopií', '2'], ['které stránky', 'jen strana 1, nebo 2–3'], ['barevně / černobíle', 'černobíle šetří barvu']]) }
  ],
  map: { label: 'PDF', kids: [
    { label: 'Formát', kids: [{ label: 'vypadá všude stejně' }, { label: 'přípona .pdf' }, { label: 'hotový dokument' }] },
    { label: 'Zdrojový dokument', kids: [{ label: '.docx ve Wordu' }, { label: 'v něm opravuji' }, { label: 'schovat si ho' }] },
    { label: 'Export', kids: [{ label: 'Soubor → Uložit jako' }, { label: 'typ PDF' }, { label: 'vznikne nový soubor' }] },
    { label: 'Kontrola', kids: [{ label: 'otevřít PDF' }, { label: 'rozložení stránky' }, { label: 'náhled před tiskem' }] }
  ]},
  quiz: [
    ['Proč se hotové práce posílají v PDF?', '', ['Vypadají všude stejně', 'Dají se lépe upravovat', 'Jsou barevnější', 'Nejdou otevřít'], 'PDF drží vzhled.'],
    ['Jakou příponu má PDF?', '', ['.pdf', '.docx', '.png', '.mp4'], 'Soubor PDF končí .pdf.'],
    ['Co je zdrojový dokument?', '', ['Původní soubor, ve kterém se dál upravuje (např. .docx)', 'Hotové PDF', 'Tiskárna', 'Obrázek'], 'Ze zdroje se PDF vyrábí.'],
    ['Co znamená exportovat dokument do PDF?', '', ['Uložit ho do formátu PDF', 'Smazat ho', 'Vytisknout ho', 'Poslat e-mailem'], 'Export = uložení do jiného formátu.'],
    ['Co se stane s .docx po exportu do PDF?', '', ['Zůstane, vedle vznikne nový .pdf', 'Smaže se', 'Změní se na PDF', 'Přesune se do koše'], 'Export vytvoří nový soubor.'],
    ['Kde ve Wordu exportuješ do PDF?', '', ['Soubor → Uložit jako / Exportovat', 'Domů → Odstavec', 'Vložení → Obrázky', 'Revize → Pravopis'], 'Export je v nabídce Soubor.'],
    ['V PDF najdeš chybu. Jak ji opravíš?', '', ['Opravím zdrojový .docx a PDF vyexportuji znovu', 'Smažu PDF a nic nedělám', 'Napíšu chybu propiskou na monitor', 'Nejde to'], 'Opravuje se ve zdroji.'],
    ['Proč si máš schovat zdrojový dokument?', '', ['Abych v něm mohl dělat opravy', 'Protože PDF nejde otevřít', 'Kvůli barvám', 'Nemusím'], 'PDF se běžně neupravuje.'],
    ['Proč může .docx na jiném počítači vypadat jinak?', '', ['Může tam chybět použité písmo', 'Protože je to PDF', 'Protože je moc malý', 'Nikdy nevypadá jinak'], 'Chybějící písmo změní vzhled.'],
    ['Co uděláš hned po exportu?', '', ['PDF otevřu a zkontroluji', 'Smažu .docx', 'Vypnu počítač', 'Pošlu ho bez kontroly'], 'Kontrola rozložení.'],
    ['Co kontroluješ na rozložení stránky?', '', ['Že obrázky nepřesahují a nadpis nezačíná na konci stránky', 'Barvu monitoru', 'Rychlost internetu', 'Jméno tiskárny'], 'Rozložení = jak je obsah na stránkách.'],
    ['Co ukáže náhled?', '', ['Dokument přesně tak, jak bude vypadat', 'Jen první písmeno', 'Seznam souborů', 'Kalendář'], 'Náhled před tiskem.'],
    ['Kde je ve Wordu náhled před tiskem?', '', ['Soubor → Tisk', 'Domů → Písmo', 'Vložení → Tabulka', 'V koši'], 'Náhled je v okně Tisk.'],
    ['Proč se podíváš do náhledu před tiskem?', '', ['Ušetřím papír, uvidím chyby předem', 'Aby se tisklo rychleji', 'Aby se smazal dokument', 'Kvůli heslu'], 'Chyby najdeš dřív, než vytiskneš.'],
    ['Co nastavíš v okně Tisk?', '', ['Tiskárnu, počet kopií a stránky', 'Heslo účtu', 'Velikost písma', 'Příponu souboru'], 'Nastavení tisku.'],
    ['Jak vytiskneš jen druhou stranu?', '', ['V okně Tisk nastavím stránky na 2', 'Vytisknu vše a druhou vyhodím', 'Smažu první stranu', 'Nejde to'], 'Vybereš konkrétní stránky.'],
    ['Co šetří barvu v tiskárně?', '', ['Černobílý tisk', 'Barevný tisk', 'Víc kopií', 'Větší písmo'], 'Černobíle = bez barevného inkoustu.'],
    ['Čím se PDF běžně otevírá?', '', ['Prohlížečem PDF nebo webovým prohlížečem', 'Kalkulačkou', 'Malováním', 'Nejde otevřít'], 'PDF otevře každý prohlížeč.'],
    ['Které tvrzení o PDF platí?', '', ['Běžně se už neupravuje, je to hotový dokument', 'Upravuje se snáz než .docx', 'Je to obrázek z Malování', 'Je to zvuk'], 'PDF je hotová „fotka“ dokumentu.'],
    ['Které písmo vidí v PDF příjemce?', '', ['Stejné, jaké jsem použil', 'Vždy jiné', 'Žádné', 'Jen velká písmena'], 'PDF písmo nese v sobě.']
  ]
});
