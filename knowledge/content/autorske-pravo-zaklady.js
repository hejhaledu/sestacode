/* Knowledge – 8. ročník – Autorské právo • základy */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['autorske-pravo-zaklady'] = K => ({
  lead: 'Fotka, písnička nebo text z internetu má svého autora. To, že je něco na internetu, neznamená, že to smíš volně použít. Rozhoduje licence.',
  sections: [
    { title: 'Autor a dílo',
      html:
        K.terms([
          ['Autor', 'člověk, který dílo vytvořil – fotograf, malíř, spisovatel, hudebník, programátor'],
          ['Dílo', 'výsledek tvůrčí práce: fotografie, obrázek, text, hudba, video, program'],
          ['Autorské právo', 'vzniká <b>automaticky</b> ve chvíli, kdy dílo vznikne; není potřeba nic registrovat ani psát ©'],
          ['Souhlas', 'kdo chce cizí dílo použít, potřebuje souhlas autora – nejčastěji ve formě licence']
        ]) +
        '<p>Tvoje vlastní fotka nebo kresba je také dílo a ty jsi jeho autor. Autorská práva trvají celý život autora a ještě <b>70 let po jeho smrti</b>. Pak se dílo stane <b>volným</b> a smí ho použít kdokoli.</p>' },
    { title: 'Licence a Creative Commons',
      html:
        '<p><b>Licence</b> je povolení autora, které říká, <b>jak</b> smíš dílo použít. Mnoho autorů dává díla pod licencemi <b>Creative Commons (CC)</b>: dílo smíš zdarma použít, když dodržíš podmínky licence.</p>' +
        K.table(['Zkratka', 'Podmínka'], [
          ['<b>BY</b>', 'uveď autora (vždy)'], ['<b>SA</b>', 'úpravy sdílej pod stejnou licencí'], ['<b>NC</b>', 'jen nekomerčně (ne za peníze)'], ['<b>ND</b>', 'bez úprav'], ['<b>CC0</b>', 'volné dílo, bez podmínek']
        ]) +
        '<p>Obrázky s licencí najdeš ve <b>Wikimedia Commons</b>, na <b>Pixabay</b> nebo <b>Unsplash</b> (mají vlastní volné licence), nebo ve vyhledávání obrázků s filtrem <b>Licence: Creative Commons</b>.</p>' },
    { title: 'Uvedení autora',
      html:
        '<p>Když dílo použiješ, uveď <b>autora</b>, <b>zdroj</b> (kde jsi ho našel) a <b>licenci</b>. Píše se pod obrázek, do titulků videa nebo na konec prezentace.</p>' +
        K.code('Foto: Jan Novák, Wikimedia Commons, licence CC BY-SA 4.0', 'txt') +
        K.note('„Zdroj: Google“ není uvedení zdroje. Google jen vyhledává – zdroj je stránka, kde obrázek skutečně je, a autor je ten, kdo ho vytvořil.', 'warn') },
    { title: 'Plagiát',
      html:
        '<p><b>Plagiát</b> je vydávání cizího díla nebo jeho části za vlastní – zkopírovaný text v referátu bez uvedení zdroje, cizí fotka podepsaná tvým jménem. Je to nepoctivé a ve škole se hodnotí jako podvod. Cizí myšlenky smíš použít, když je <b>označíš</b>: krátkou citaci dáš do uvozovek a uvedeš zdroj.</p>' +
        K.vs(['Plagiát', ['zkopírovaný odstavec bez uvozovek a zdroje', 'cizí obrázek bez autora', 'práce kamaráda pod mým jménem']], ['Správně', ['vlastní slova + zdroj', 'krátká citace v uvozovkách + zdroj', 'obrázek s autorem a licencí']]) }
  ],
  map: { label: 'Autorské právo • základy', kids: [
    { label: 'Dílo', kids: [{ label: 'autor' }, { label: 'vzniká automaticky' }, { label: '70 let po smrti' }] },
    { label: 'Licence', kids: [{ label: 'souhlas autora' }, { label: 'Creative Commons' }, { label: 'BY SA NC ND' }, { label: 'CC0 volné' }] },
    { label: 'Uvedení', kids: [{ label: 'autor' }, { label: 'zdroj' }, { label: 'licence' }, { label: 'ne „Google“' }] },
    { label: 'Plagiát', kids: [{ label: 'cizí za vlastní' }, { label: 'citace v uvozovkách' }, { label: 'vždy zdroj' }] }
  ]},
  quiz: [
    ['Kdo je autor?', '', ['Člověk, který dílo vytvořil', 'Ten, kdo dílo našel na internetu', 'Google', 'Každý, kdo dílo sdílí'], 'Tvůrce díla.'],
    ['Co je dílo?', '', ['Výsledek tvůrčí práce: fotka, text, hudba, program', 'Jen obraz v galerii', 'Jen kniha', 'Webová adresa'], 'Mnoho druhů děl.'],
    ['Kdy vzniká autorské právo?', '', ['Automaticky, když dílo vznikne', 'Až po registraci', 'Až po napsání ©', 'Až po prodeji'], 'Bez registrace.'],
    ['Smíš použít obrázek jen proto, že je na internetu?', '', ['Ne, rozhoduje licence', 'Ano', 'Ano, když je hezký', 'Ano, ve škole vždy'], 'Internet ≠ volné.'],
    ['Jak dlouho trvají autorská práva?', '', ['Po celý život autora a 70 let po jeho smrti', '1 rok', 'Navždy', '10 let od vytvoření'], 'Pak je dílo volné.'],
    ['Co je licence?', '', ['Povolení autora, jak smíš dílo použít', 'Cena díla', 'Druh souboru', 'Plagiát'], 'Pravidla použití.'],
    ['Co je Creative Commons?', '', ['Soubor volných licencí, kde autor předem povolí použití za podmínek', 'Vyhledávač', 'Sociální síť', 'Antivir'], 'CC licence.'],
    ['Co znamená BY v licenci CC?', '', ['Uveď autora', 'Jen nekomerčně', 'Bez úprav', 'Sdílej stejně'], 'Attribution.'],
    ['Co znamená NC?', '', ['Jen nekomerčně, ne za peníze', 'Uveď autora', 'Bez úprav', 'Volné dílo'], 'Non-commercial.'],
    ['Co znamená ND?', '', ['Bez úprav', 'Jen nekomerčně', 'Uveď autora', 'Sdílej stejně'], 'No derivatives.'],
    ['Co znamená SA?', '', ['Úpravy sdílej pod stejnou licencí', 'Bez úprav', 'Volné dílo', 'Jen nekomerčně'], 'Share alike.'],
    ['Co je CC0?', '', ['Volné dílo bez podmínek', 'Nejpřísnější licence', 'Zákaz použití', 'Placená licence'], 'Public domain.'],
    ['Kde najdeš obrázky s volnou licencí?', '', ['Wikimedia Commons, Pixabay, Unsplash', 'Na cizím Instagramu', 'V televizi', 'Na plakátech v ulici'], 'Databáze s licencemi.'],
    ['Co uvedeš u použitého obrázku?', '', ['Autora, zdroj a licenci', 'Jen „Google“', 'Nic', 'Své jméno'], 'Tři údaje.'],
    ['Proč „Zdroj: Google“ nestačí?', '', ['Google jen vyhledává, zdroj je stránka s obrázkem', 'Google je autor', 'Stačí to', 'Je to moc dlouhé'], 'Uveď skutečný zdroj.'],
    ['Co je plagiát?', '', ['Vydávání cizího díla za vlastní', 'Citace se zdrojem', 'Vlastní fotka', 'Licence CC'], 'Nepoctivé převzetí.'],
    ['Jak smíš použít cizí větu v referátu?', '', ['V uvozovkách a se zdrojem', 'Bez uvozovek jako svou', 'Nesmím nikdy', 'Jen když ji změním o jedno slovo'], 'Citace.'],
    ['Je tvoje vlastní kresba dílo?', '', ['Ano, jsi jejím autorem', 'Ne', 'Jen když je slavná', 'Jen po registraci'], 'Každý může být autor.'],
    ['Co je potřeba k použití cizího díla?', '', ['Souhlas autora, nejčastěji licence', 'Nic', 'Jen stáhnout', 'Uložit si ho'], 'Souhlas.'],
    ['Kde uvedeš autora u videa?', '', ['V titulcích', 'Nikde', 'V názvu souboru', 'Jen ústně'], 'Pod obrázek, do titulků, na konec.']
  ]
});
