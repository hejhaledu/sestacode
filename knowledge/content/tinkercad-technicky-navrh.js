/* Knowledge – 7. ročník – Tinkercad • technický návrh */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['tinkercad-technicky-navrh'] = K => {
  const c = K.c;
  const holder = '<svg class="kn-fig" style="max-width:560px;margin:0 auto" viewBox="0 0 380 190" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<rect x="40" y="40" width="160" height="110" fill="'+c.infoSoft+'" stroke="'+c.info+'" stroke-width="2"/><rect x="60" y="40" width="120" height="90" fill="'+c.bg+'" stroke="'+c.info+'" stroke-width="2"/>' +
    '<rect x="62" y="50" width="116" height="80" fill="'+c.warnSoft+'" stroke="'+c.warn+'" stroke-dasharray="4 3"/>' +
    '<text x="120" y="94" font-size="11" text-anchor="middle" fill="'+c.warn+'" font-weight="700">telefon 75 mm</text>' +
    '<line x1="60" y1="22" x2="180" y2="22" stroke="'+c.text+'"/><text x="120" y="17" font-size="11" text-anchor="middle" fill="'+c.text+'">otvor 77 mm</text>' +
    '<line x1="40" y1="168" x2="200" y2="168" stroke="'+c.text+'"/><text x="120" y="183" font-size="11" text-anchor="middle" fill="'+c.text+'">vnější 97 mm</text>' +
    '<text x="230" y="60" font-size="12" font-weight="700" fill="'+c.text+'">vůle = 77 − 75 = 2 mm</text>' +
    '<text x="230" y="80" font-size="11.5" fill="'+c.text2+'">po 1 mm na každé straně</text>' +
    '<text x="230" y="110" font-size="12" font-weight="700" fill="'+c.text+'">stěna = (97 − 77) / 2</text><text x="230" y="128" font-size="11.5" fill="'+c.text2+'">= 10 mm</text></svg>';
  return {
    lead: 'Technický návrh musí sedět na milimetr. Držák na telefon nebo krabička na tužky se navrhuje podle změřených rozměrů a s malou rezervou, aby se předmět vešel.',
    sections: [
      { title: 'Rozměry a měření',
        html:
          '<p>Nejdřív předmět <b>změř</b> pravítkem nebo posuvným měřítkem: šířku, hloubku a výšku. V Tinkercadu jsou rozměry v <b>milimetrech</b> (mm). Rozměr tělesa zadáš přesně tak, že klikneš na bílý úchyt a přepíšeš číslo.</p>' +
          K.cards([['10 mm', '1 cm', 'Tinkercad počítá v mm, 1 cm = 10 mm.'], ['mřížka', 'Krok mřížky', 'Vpravo dole nastavíš, o kolik se těleso posouvá (např. 1 mm).'], ['pravítko', 'Pravítko', 'Ukáže vzdálenosti od zvoleného bodu.']]) },
      { title: 'Pravítko a zarovnání',
        html:
          '<p><b>Pravítko</b> (vpravo nahoře, klávesa R) položíš na pracovní plochu. U vybraného tělesa pak ukazuje jeho rozměry i vzdálenost od pravítka a čísla jde přepsat. Díky tomu umístíš otvor přesně 10 mm od kraje. <b>Zarovnat</b> (klávesa L) srovná tělesa na střed nebo k hraně, třeba otvor přesně doprostřed krabičky.</p>' },
      { title: 'Vůle',
        html:
          holder +
          '<p><b>Vůle</b> je malá rezerva mezi předmětem a otvorem. 3D tiskárna netiskne úplně přesně a předmět stejně velký jako otvor by nešel zasunout. Otvor proto uděláš o něco větší: běžně <b>0,5 až 1 mm na každé straně</b>. Telefon široký 75 mm potřebuje otvor asi 77 mm.</p>' +
          K.note('Velká vůle = předmět se viklá. Žádná vůle = předmět se nevejde. Vyzkoušej to na malém zkušebním kousku.', 'warn') },
      { title: 'Prototyp a export STL',
        html:
          K.steps([['Změř', 'předmět'], ['Navrhni', 'rozměry + vůle'], ['Prototyp', 'malý zkušební tisk'], ['Uprav', 'podle zkoušky'], ['Export STL', 'pro tiskárnu']]) +
          '<p><b>Prototyp</b> je první zkušební verze. Ukáže chyby dřív, než vytiskneš celý drahý a dlouhý model. Hotový návrh pošleš na tiskárnu přes <b>Exportovat → .STL</b>. Formát <b>STL</b> popisuje povrch tělesa malými trojúhelníky a umí ho načíst program pro 3D tiskárnu.</p>' }
    ],
    map: { label: 'Tinkercad • technický návrh', kids: [
      { label: 'Měření', kids: [{ label: 'šířka, hloubka, výška' }, { label: 'milimetry' }, { label: 'přepsat číslo u úchytu' }] },
      { label: 'Přesnost', kids: [{ label: 'pravítko (R)' }, { label: 'zarovnat (L)' }, { label: 'krok mřížky' }] },
      { label: 'Vůle', kids: [{ label: 'rezerva pro zasunutí' }, { label: '0,5–1 mm na stranu' }, { label: 'ne moc velká' }] },
      { label: 'Výroba', kids: [{ label: 'prototyp' }, { label: 'úprava' }, { label: 'export STL' }] }
    ]},
    quiz: [
      ['V jakých jednotkách pracuje Tinkercad?', '', ['V milimetrech', 'V centimetrech', 'V palcích', 'V pixelech'], 'Rozměry v mm.'],
      ['Kolik milimetrů je 1 cm?', '', ['10', '100', '1', '1000'], '1 cm = 10 mm.'],
      ['Co uděláš jako první při návrhu držáku?', '', ['Změřím předmět', 'Exportuji STL', 'Vytisknu model', 'Vyberu barvu'], 'Bez rozměrů to nepůjde.'],
      ['Jak zadáš přesný rozměr tělesa?', '', ['Kliknu na bílý úchyt a přepíšu číslo', 'Odhadnu ho tažením', 'Napíšu ho do názvu', 'Nejde to'], 'Číslo u úchytu.'],
      ['Která klávesa vloží pravítko?', '', ['R', 'L', 'D', 'G'], 'R = ruler.'],
      ['Co ukazuje pravítko u vybraného tělesa?', '', ['Rozměry a vzdálenost od pravítka', 'Barvu', 'Cenu tisku', 'Nic'], 'Čísla jde i přepsat.'],
      ['Jak umístíš otvor přesně doprostřed krabičky?', '', ['Zarovnat (L) na střed', 'Odhadem', 'Duplikováním', 'Exportem'], 'Zarovnání.'],
      ['Co nastavuje krok mřížky?', '', ['O kolik se těleso posouvá při tažení', 'Barvu plochy', 'Velikost tiskárny', 'Formát souboru'], 'Např. po 1 mm.'],
      ['Co je vůle?', '', ['Malá rezerva mezi předmětem a otvorem', 'Síla materiálu', 'Barva modelu', 'Druh tiskárny'], 'Aby šel předmět zasunout.'],
      ['Proč je vůle potřeba?', '', ['Tiskárna netiskne úplně přesně a předmět by nešel zasunout', 'Aby byl model těžší', 'Kvůli barvě', 'Není potřeba'], 'Rezerva na nepřesnost.'],
      ['Jak velká bývá vůle na každé straně?', '', ['0,5 až 1 mm', '10 mm', '5 cm', '0 mm'], 'Malá rezerva.'],
      ['Telefon má šířku 75 mm. Jak široký bude otvor s vůlí 1 mm na každé straně?', '', ['77 mm', '75 mm', '76 mm', '85 mm'], '75 + 1 + 1.'],
      ['Co se stane při příliš velké vůli?', '', ['Předmět se viklá', 'Nevejde se', 'Model nejde vytisknout', 'Nic'], 'Moc volné.'],
      ['Co se stane bez vůle?', '', ['Předmět se nevejde', 'Viklá se', 'Model je lehčí', 'Nic'], 'Příliš těsné.'],
      ['Otvor má 77 mm, vnější šířka 97 mm. Jak silná je stěna?', '', ['10 mm', '20 mm', '97 mm', '77 mm'], '(97 − 77) / 2.'],
      ['Co je prototyp?', '', ['První zkušební verze', 'Hotový výrobek', 'Druh souboru', 'Tiskárna'], 'Zkouška před finálním tiskem.'],
      ['Proč nejdřív tisknout prototyp?', '', ['Chyby se ukážou dřív než u velkého tisku', 'Je hezčí', 'Je povinný', 'Nemá to smysl'], 'Šetří čas a materiál.'],
      ['V jakém formátu pošleš model na 3D tiskárnu?', '', ['STL', 'PNG', 'DOCX', 'MP3'], 'Exportovat → .STL.'],
      ['Jak STL popisuje povrch tělesa?', '', ['Malými trojúhelníky', 'Pixely', 'Písmeny', 'Zvuky'], 'Síť trojúhelníků.'],
      ['Kde v Tinkercadu najdeš export?', '', ['Exportovat → .STL', 'Zarovnat', 'Pravítko', 'Duplikovat'], 'Tlačítko Exportovat.']
    ]
  };
};
