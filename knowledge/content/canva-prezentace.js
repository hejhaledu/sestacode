/* Knowledge – 6. ročník – Canva • prezentace */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['canva-prezentace'] = K => {
  const slide = (good) => '<div style="aspect-ratio:16/9;border-radius:8px;border:1px solid var(--border);padding:12px;font-family:Inter,sans-serif;display:flex;gap:10px;' + (good ? 'background:#fff;color:#1F2328' : 'background:#fff;color:#999') + '">' +
    (good ? '<div style="flex:1;display:flex;flex-direction:column;justify-content:center"><div style="font-size:18px;font-weight:800;color:#1F7A33">Mars je rudá planeta</div><div style="font-size:11px;margin-top:6px">Barvu mu dává rez v prachu.</div></div><div style="width:42%;border-radius:8px;background:radial-gradient(circle at 35% 35%,#F08A5D,#B83B1E)"></div>'
      : '<div style="font-size:9px;line-height:1.3">MARS<br>Mars je čtvrtá planeta od Slunce a je to druhá nejmenší planeta Sluneční soustavy, má dva měsíce Phobos a Deimos, jeho povrch je pokrytý prachem, který obsahuje oxid železa, a proto má rudou barvu, teplota se pohybuje…</div>') + '</div>';
  return {
    lead: 'Prezentace doprovází tvoje povídání. Snímek nemá být kniha – má posluchači ukázat jednu hlavní myšlenku a pomoct mu ji zapamatovat.',
    sections: [
      { title: 'Snímek a rozvržení',
        html:
          '<div class="kn-two">' + '<div style="text-align:center">' + slide(false) + '<b style="color:var(--danger)">přeplněný snímek</b></div>' + '<div style="text-align:center">' + slide(true) + '<b style="color:var(--ok)">jedna myšlenka</b></div>' + '</div>' +
          '<p><b>Snímek</b> je jedna stránka prezentace. <b>Rozvržení</b> určuje, kde je nadpis, text a obrázek. Na snímek patří <b>jedna hlavní myšlenka</b>, krátký nadpis a pár slov. Celé věty a podrobnosti řekneš nahlas.</p>' },
      { title: 'Vizuální hierarchie',
        html:
          '<p><b>Vizuální hierarchie</b> znamená, že oko posluchače vidí věci ve správném pořadí: nejdřív to nejdůležitější. Dosáhneš toho <b>velikostí</b> (nadpis největší), <b>barvou</b> (důležité slovo zvýrazněné) a <b>umístěním</b> (důležité nahoře nebo uprostřed).</p>' +
          K.steps([['1. nadpis', 'největší'], ['2. obrázek', 'velký, výrazný'], ['3. doplňující text', 'menší, krátký']]) },
      { title: 'Kontrast, zarovnání, jednotný styl',
        html:
          K.cards([
            ['kontrast', 'Kontrast', 'Tmavý text na světlém pozadí nebo naopak. Text na fotce dej na plný pruh barvy.'],
            ['zarovnání', 'Zarovnání', 'Prvky srovnej podle společné linie. Canva ukáže fialové vodicí čáry.'],
            ['styl', 'Jednotný styl', 'Stejná písma, barvy a rozložení na všech snímcích. Prezentace pak působí jako celek.']
          ]) +
          K.note('Pravidlo pro text na snímku: velké písmo (aspoň 24 bodů), nejvýš 2 písma a 3 barvy, žádné odstavce.') },
      { title: 'Postup tvorby',
        html:
          K.steps([['Osnova', '3 snímky = 3 myšlenky'], ['Šablona', 'Canva → Prezentace'], ['Obsah', 'nadpis + obrázek'], ['Kontrola', 'kontrast, zarovnání'], ['Prezentovat', 'tlačítko Prezentovat']]) +
          '<p>Prezentaci spustíš na celou obrazovku tlačítkem <b>Prezentovat</b>, mezi snímky přecházíš šipkami. Do poznámek pod snímkem si můžeš napsat, co chceš říct.</p>' }
    ],
    map: { label: 'Canva • prezentace', kids: [
      { label: 'Snímek', kids: [{ label: 'jedna myšlenka' }, { label: 'rozvržení' }, { label: 'málo textu' }] },
      { label: 'Hierarchie', kids: [{ label: 'velikost' }, { label: 'barva' }, { label: 'umístění' }] },
      { label: 'Vzhled', kids: [{ label: 'kontrast' }, { label: 'zarovnání' }, { label: 'jednotný styl' }, { label: 'písmo aspoň 24' }] },
      { label: 'Prezentování', kids: [{ label: 'tlačítko Prezentovat' }, { label: 'šipky' }, { label: 'poznámky' }] }
    ]},
    quiz: [
      ['Co je snímek?', '', ['Jedna stránka prezentace', 'Celá prezentace', 'Obrázek v pozadí', 'Druh písma'], 'Prezentace se skládá ze snímků.'],
      ['Kolik hlavních myšlenek patří na jeden snímek?', '', ['Jedna', 'Pět', 'Co nejvíc', 'Žádná'], 'Jeden snímek = jedna myšlenka.'],
      ['Co určuje rozvržení snímku?', '', ['Kde je nadpis, text a obrázek', 'Barvu prezentace', 'Počet snímků', 'Délku přednesu'], 'Rozvržení = rozmístění.'],
      ['Kam patří podrobnosti a celé věty?', '', ['Řeknu je nahlas', 'Na snímek drobným písmem', 'Do nadpisu', 'Nikam'], 'Snímek jen doprovází řeč.'],
      ['Co je vizuální hierarchie?', '', ['Oko vidí nejdřív to nejdůležitější', 'Počet snímků', 'Barva pozadí', 'Pořadí souborů'], 'Hierarchie = pořadí důležitosti.'],
      ['Čím vytvoříš vizuální hierarchii?', '', ['Velikostí, barvou a umístěním', 'Jen délkou textu', 'Počtem snímků', 'Hudbou'], 'Tři nástroje hierarchie.'],
      ['Co má být na snímku největší?', '', ['Nadpis', 'Poznámka pod čarou', 'Číslo snímku', 'Logo školy'], 'Nadpis je nejdůležitější.'],
      ['Co je kontrast?', '', ['Výrazný rozdíl světlé a tmavé barvy textu a pozadí', 'Stejná barva textu a pozadí', 'Animace', 'Velikost snímku'], 'Kontrast = čitelnost.'],
      ['Jak napíšeš text přes pestrou fotku?', '', ['Na plný pruh barvy', 'Přímo na fotku tenkým písmem', 'Žlutě na bílou', 'Nejde to'], 'Pruh barvy zajistí kontrast.'],
      ['Co je zarovnání?', '', ['Srovnání prvků podle společné linie', 'Změna barvy', 'Animace textu', 'Smazání prvku'], 'Zarovnané prvky působí úhledně.'],
      ['Co ti v Canvě pomůže zarovnat prvky?', '', ['Fialové vodicí čáry', 'Kapátko', 'Koš', 'Hudba'], 'Vodicí čáry se ukážou při posunu.'],
      ['Co je jednotný styl?', '', ['Stejná písma, barvy a rozložení na všech snímcích', 'Každý snímek jinak', 'Jen černobílá', 'Jen jeden snímek'], 'Prezentace působí jako celek.'],
      ['Jak velké má být písmo na snímku?', '', ['Aspoň 24 bodů', '8 bodů', '10 bodů', 'Na velikosti nezáleží'], 'Musí být čitelné z dálky.'],
      ['Kolik písem použiješ nejvýš?', '', ['2', '6', '10', 'Každé slovo jiné'], 'Nejvýš 2 písma.'],
      ['Který snímek je lepší?', '', ['Nadpis „Mars je rudá planeta“ a velký obrázek', 'Dlouhý odstavec drobným písmem', 'Pět obrázků a tři odstavce', 'Prázdný snímek'], 'Jedna myšlenka, obrázek, krátký text.'],
      ['Jak spustíš prezentaci na celou obrazovku?', '', ['Tlačítkem Prezentovat', 'Exportem do PNG', 'Ctrl + D', 'Zavřením Canvy'], 'Prezentovat = celá obrazovka.'],
      ['Jak přecházíš mezi snímky při prezentování?', '', ['Šipkami', 'Klávesou F2', 'Zavřením okna', 'Pravým tlačítkem na pozadí'], 'Šipky posouvají snímky.'],
      ['Kam si napíšeš, co chceš říct?', '', ['Do poznámek pod snímkem', 'Do nadpisu', 'Na pozadí drobně', 'Nikam'], 'Poznámky vidíš jen ty.'],
      ['Čím začneš tvorbu prezentace?', '', ['Osnovou: kolik snímků a jaké myšlenky', 'Animacemi', 'Výběrem hudby', 'Exportem'], 'Nejdřív obsah, pak vzhled.'],
      ['Kolik barev použiješ pro text a zvýraznění?', '', ['Nejvýš 3', 'Aspoň 7', 'Každý snímek jinou', 'Nezáleží'], 'Méně barev = klidnější vzhled.']
    ]
  };
};
