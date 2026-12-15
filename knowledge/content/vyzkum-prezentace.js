/* Knowledge – 9. ročník – Výzkum • prezentace */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['vyzkum-prezentace'] = K => ({
  lead: 'Výsledky výzkumu ukážeš grafem. Dobrý graf odpoví na výzkumnou otázku na první pohled a poctivě řekne, pro koho výsledek platí.',
  sections: [
    { title: 'Sloupcový graf a jeho části',
      html:
        '<div class="kn-two">' + K.bars({ items: [['autobus', 24], ['pěšky', 10], ['auto', 6]], title: 'Jak se dopravuješ do školy? (n = 40)' }) +
        K.terms([
          ['Nadpis', 'co graf ukazuje – nejlépe přímo výzkumná otázka'],
          ['Osa x', 'vodorovná: kategorie (autobus, pěšky…)'],
          ['Osa y', 'svislá: hodnota (počet nebo %), začíná na <b>0</b>'],
          ['Popisek', 'číslo přímo u sloupce, nemusíš ho odhadovat z osy'],
          ['Legenda', 'vysvětlí barvy, když je v grafu víc řad dat']
        ]) + '</div>' +
        '<p><b>Sloupcový graf</b> se hodí na porovnání kategorií. Sloupce seřaď od největšího, ať je pořadí vidět hned. V Excelu: vyber tabulku četností → <b>Vložení → Graf → Sloupcový</b>, pak přes tlačítko <b>+</b> zapni popisky dat a název grafu.</p>' },
    { title: 'Zavádějící grafy',
      html:
        K.vs(['Zkresluje', ['osa y nezačíná nulou – malý rozdíl vypadá obrovsky', '3D efekty a stíny', 'chybí počet respondentů', 'koláč s 12 dílky']], ['Poctivě', ['osa y od 0', 'jednoduchý 2D graf', 'n = 40 v nadpisu nebo poznámce', 'málo kategorií, ostatní sloučit do „jiné“']]) },
    { title: 'Velikost vzorku a interpretace',
      html:
        '<p><b>Velikost vzorku</b> (n) je počet respondentů, ze kterých graf vznikl. Vždy ji uveď: 60 % z 5 lidí znamená něco jiného než 60 % ze 400.</p>' +
        '<p><b>Interpretace</b> = vysvětlení, co výsledek znamená a jak odpovídá na výzkumnou otázku. Popiš, co je vidět, a nevymýšlej, co v datech není:</p>' +
        K.vs(['Popis dat (správně)', ['„Autobusem jezdí 60 % dotázaných, tedy 24 ze 40.“']], ['Přehnaný závěr (špatně)', ['„Všichni žáci v Česku jezdí autobusem.“', '„Autobus je nejlepší doprava.“']]) },
    { title: 'Omezení výzkumu',
      html:
        '<p><b>Omezení</b> říkají, pro koho a za jakých podmínek výsledky platí. Patří na konec každé prezentace výzkumu – je to známka poctivosti, ne slabosti.</p>' +
        K.cards([['n', 'Malý vzorek', 'odpovědělo jen 40 žáků'], ['kdo', 'Jedna škola', 'výsledky platí pro naši školu, ne pro celou ČR'], ['kdy', 'Období', 'dotazník proběhl v zimě, v létě může být doprava jiná'], ['jak', 'Způsob sběru', 'odpovídali dobrovolníci online']], 4) +
        K.steps([['Otázka', 'výzkumná otázka'], ['Graf', 's n'], ['Interpretace', 'co to znamená'], ['Omezení', 'pro koho platí'], ['Závěr', 'odpověď na otázku']]) }
  ],
  map: { label: 'Výzkum • prezentace', kids: [
    { label: 'Graf', kids: [{ label: 'nadpis = otázka' }, { label: 'osa x kategorie' }, { label: 'osa y od 0' }, { label: 'popisky, legenda' }] },
    { label: 'Poctivost', kids: [{ label: 'bez 3D efektů' }, { label: 'málo kategorií' }, { label: 'uvést n' }] },
    { label: 'Interpretace', kids: [{ label: 'popsat, co je vidět' }, { label: 'nepřehánět závěry' }, { label: 'odpověď na otázku' }] },
    { label: 'Omezení', kids: [{ label: 'velikost vzorku' }, { label: 'jedna škola' }, { label: 'období a způsob sběru' }] }
  ]},
  quiz: [
    ['Na co se hodí sloupcový graf?', '', ['Na porovnání kategorií', 'Na text', 'Na fotku', 'Na vývoj ceny v čase u akcií vždy'], 'Porovnání.'],
    ['Co je na ose x u sloupcového grafu?', '', ['Kategorie', 'Hodnoty', 'Legenda', 'Nadpis'], 'Vodorovná osa.'],
    ['Co je na ose y?', '', ['Hodnota: počet nebo procenta', 'Kategorie', 'Jména respondentů', 'Nic'], 'Svislá osa.'],
    ['Odkud má začínat osa y?', '', ['Od nuly', 'Od nejmenší hodnoty', 'Od 50', 'Na tom nezáleží'], 'Jinak zkreslí rozdíly.'],
    ['K čemu je popisek dat?', '', ['Číslo přímo u sloupce', 'Nadpis grafu', 'Barva', 'Název souboru'], 'Hodnotu nemusíš odhadovat.'],
    ['K čemu je legenda?', '', ['Vysvětlí barvy, když je víc řad dat', 'Je to nadpis', 'Je to osa x', 'Je to zdroj'], 'Klíč k barvám.'],
    ['Co je nejlepší nadpis grafu?', '', ['Výzkumná otázka', 'Graf 1', 'Data', 'Bez nadpisu'], 'Co graf ukazuje.'],
    ['Jak seřadíš sloupce?', '', ['Od největšího', 'Náhodně', 'Podle barev', 'Od nejmenšího vždy'], 'Pořadí je hned vidět.'],
    ['Jak vložíš sloupcový graf v Excelu?', '', ['Vložení → Graf → Sloupcový', 'Data → Filtr', 'Domů → Písmo', 'Soubor → Tisk'], 'Karta Vložení.'],
    ['Proč osa y nezačínající nulou zkresluje?', '', ['Malý rozdíl vypadá obrovsky', 'Graf je menší', 'Zmizí popisky', 'Nezkresluje'], 'Zavádějící.'],
    ['Proč se vyhnout 3D efektům?', '', ['Zkreslují velikosti a čte se hůř', 'Jsou zakázané', 'Jsou pomalé', 'Nevadí'], 'Jednoduchý 2D graf.'],
    ['Co uděláš s koláčem o 12 dílcích?', '', ['Méně kategorií, ostatní sloučím do „jiné“', 'Přidám další dílky', 'Nechám ho', 'Udělám ho 3D'], 'Přehlednost.'],
    ['Co je velikost vzorku n?', '', ['Počet respondentů, ze kterých graf vznikl', 'Počet sloupců', 'Výška grafu', 'Počet otázek'], 'n = respondenti.'],
    ['Proč uvádět n?', '', ['60 % z 5 lidí znamená něco jiného než 60 % ze 400', 'Kvůli barvám', 'Je to povinná ozdoba', 'Není důvod'], 'Váha výsledku.'],
    ['Co je interpretace?', '', ['Vysvětlení, co výsledek znamená a jak odpovídá na otázku', 'Překlad do angličtiny', 'Barva grafu', 'Seznam respondentů'], 'Výklad dat.'],
    ['Která interpretace je správná?', '', ['Autobusem jezdí 60 % dotázaných, tedy 24 ze 40.', 'Všichni žáci v Česku jezdí autobusem.', 'Autobus je nejlepší doprava.', 'Nikdo nechodí pěšky.'], 'Popis dat bez přehánění.'],
    ['Proč je „Všichni žáci v Česku jezdí autobusem“ špatný závěr?', '', ['Výzkum byl jen na jedné škole s malým vzorkem', 'Je moc krátký', 'Chybí graf', 'Je správný'], 'Přehnané zobecnění.'],
    ['Co jsou omezení výzkumu?', '', ['Pro koho a za jakých podmínek výsledky platí', 'Chyby v pravopise', 'Počet grafů', 'Délka prezentace'], 'Poctivé hranice.'],
    ['Kam patří omezení výzkumu?', '', ['Na konec prezentace', 'Nikam', 'Do nadpisu grafu', 'Do legendy'], 'Před závěr.'],
    ['Které je omezení výzkumu?', '', ['Odpovídali jen žáci jedné školy', 'Graf má popisky', 'Osa y začíná nulou', 'Nadpis je otázka'], 'Platí jen pro naši školu.']
  ]
});
