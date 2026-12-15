/* Knowledge – 4. ročník – První 3D model */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['prvni-3d-model'] = K => {
  const c = K.c;
  const house = '<svg class="kn-fig" style="max-width:300px;margin:0 auto" viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<path d="M20 170 L150 215 L280 170 L150 125 Z" fill="'+c.infoSoft+'" stroke="'+c.info+'" stroke-width="1.5"/>' +
    '<path d="M90 160 L150 180 L150 120 L90 100 Z" fill="#E5484D"/><path d="M150 180 L210 160 L210 100 L150 120 Z" fill="#C4363B"/><path d="M90 100 L150 120 L210 100 L150 80 Z" fill="#F07175"/>' +
    '<path d="M86 102 L150 124 L150 62 Z" fill="#3E9B52"/><path d="M150 124 L214 102 L150 62 Z" fill="#2E7D40"/>' +
    '<ellipse cx="230" cy="150" rx="16" ry="6" fill="#B9770E"/><rect x="214" y="110" width="32" height="40" fill="#E3A008"/><ellipse cx="230" cy="110" rx="16" ry="6" fill="#F5C342"/>' +
    '<text x="40" y="40" font-size="12" font-weight="700" fill="'+c.text+'">střecha = jehlan</text><text x="20" y="200" font-size="12" font-weight="700" fill="'+c.text+'">pracovní plocha</text>' +
    '<text x="190" y="40" font-size="12" font-weight="700" fill="'+c.text+'">komín = válec</text><text x="60" y="150" font-size="12" font-weight="700" fill="#fff">krychle</text></svg>';
  return {
    lead: '3D model je těleso, které má šířku, hloubku i výšku a dá se otáčet ze všech stran. V programu Tinkercad ho poskládáš z jednoduchých těles.',
    sections: [
      { title: 'Co je 3D',
        html:
          K.vs(['2D – plochý obrázek', ['šířka a výška', 'kresba na papíře, fotka', 'nedá se obejít dokola']], ['3D – těleso', ['šířka, hloubka a výška', 'kostka, míč, domek', 'prohlédneš ho ze všech stran']]) +
          '<p>Zkratka <b>3D</b> znamená tři rozměry. 3D model můžeš vytisknout na <b>3D tiskárně</b> nebo použít ve hře.</p>' },
      { title: 'Tělesa a pracovní plocha',
        html:
          '<div class="kn-two">' + house +
          K.cards([
            ['krychle', 'Krychle', 'Všechny strany stejně dlouhé. Základ zdí.'],
            ['válec', 'Válec', 'Kulatá podstava, rovné boky. Komín, sloup.'],
            ['jehlan', 'Jehlan / střecha', 'Špičatý tvar. Střecha domu.'],
            ['koule', 'Koule', 'Kulatá ze všech stran.']
          ], 2) + '</div>' +
          '<p><b>Pracovní plocha</b> je modrá mřížka, na kterou tělesa pokládáš. Těleso z nabídky vpravo na ni přetáhneš myší.</p>' },
      { title: 'Posun, otočení, změna velikosti',
        html:
          K.table(['Úprava', 'Jak na to'], [
            ['<b>Posun</b>', 'těleso chytíš myší a táhneš po ploše; nahoru ho zvedneš černou šipkou nad ním'],
            ['<b>Otočení</b>', 'táhneš za zahnutou šipku vedle tělesa'],
            ['<b>Změna velikosti</b>', 'táhneš za malé bílé čtverečky v rozích (úchyty); se Shiftem se zachová tvar']
          ]) +
          K.steps([['Krychle', 'položím na plochu'], ['Střecha', 'zmenším, zvednu na krychli'], ['Komín', 'válec na střechu'], ['Kontrola', 'otočím pohled']]) },
      { title: 'Prohlížení ze všech stran',
        html:
          '<p>Pohled na scénu otočíš tak, že táhneš <b>pravým tlačítkem</b> myši. <b>Kolečkem</b> přiblížíš a oddálíš. Vlevo nahoře je <b>kostka pohledů</b>: kliknutím na její stranu (Horní, Přední…) uvidíš model přesně zepředu nebo shora.</p>' +
          K.note('Z jednoho pohledu se tělesa můžou zdát spojená, i když jedno visí ve vzduchu. Vždy model otoč a zkontroluj ho zboku.', 'warn') }
    ],
    map: { label: 'První 3D model', kids: [
      { label: '3D', kids: [{ label: 'šířka, hloubka, výška' }, { label: 'ze všech stran' }, { label: '3D tisk' }] },
      { label: 'Tělesa', kids: [{ label: 'krychle' }, { label: 'válec' }, { label: 'jehlan / střecha' }, { label: 'koule' }] },
      { label: 'Úpravy', kids: [{ label: 'posun tažením' }, { label: 'černá šipka = výška' }, { label: 'otočení zahnutou šipkou' }, { label: 'velikost úchyty' }] },
      { label: 'Pohled', kids: [{ label: 'pravé tlačítko otáčí' }, { label: 'kolečko přibližuje' }, { label: 'kostka pohledů' }] }
    ]},
    quiz: [
      ['Kolik rozměrů má 3D model?', '', ['Tři: šířku, hloubku a výšku', 'Dva: šířku a výšku', 'Jeden', 'Čtyři'], '3D = tři rozměry.'],
      ['Co z toho je 2D?', '', ['Kresba na papíře', 'Kostka', 'Míč', 'Domek z Tinkercadu'], 'Kresba je plochá.'],
      ['Co můžeš s 3D modelem udělat?', '', ['Prohlédnout ho ze všech stran', 'Jen ho vytisknout na papír', 'Jen ho poslouchat', 'Nic'], '3D model jde otáčet.'],
      ['Na čem můžeš 3D model vytisknout?', '', ['Na 3D tiskárně', 'Na obyčejné tiskárně na papír', 'Na monitoru', 'Na reproduktorech'], '3D tiskárna tiskne tělesa.'],
      ['Které těleso má všechny strany stejně dlouhé?', '', ['Krychle', 'Válec', 'Koule', 'Jehlan'], 'Krychle má stejné hrany.'],
      ['Které těleso použiješ jako komín?', '', ['Válec', 'Koule', 'Jehlan', 'Žádné'], 'Válec má kulatou podstavu.'],
      ['Které těleso se hodí na střechu?', '', ['Jehlan / střecha', 'Koule', 'Válec', 'Krychle'], 'Střecha je špičatá.'],
      ['Co je pracovní plocha?', '', ['Modrá mřížka, na kterou pokládáš tělesa', 'Plocha Windows', 'Koš', 'Pás karet'], 'Na pracovní plochu skládáš model.'],
      ['Jak dostaneš těleso na pracovní plochu?', '', ['Přetáhnu ho myší z nabídky', 'Napíšu jeho název', 'Stisknu Delete', 'Vytisknu ho'], 'Tělesa se přetahují.'],
      ['Jak těleso posuneš po ploše?', '', ['Chytím ho myší a táhnu', 'Kliknu pravým a zavřu', 'Otočím kolečkem', 'Stisknu Esc'], 'Posun = tažení tělesa.'],
      ['Čím těleso zvedneš nahoru?', '', ['Černou šipkou nad tělesem', 'Zahnutou šipkou', 'Klávesou Delete', 'Kolečkem'], 'Černá šipka mění výšku nad plochou.'],
      ['Čím těleso otočíš?', '', ['Zahnutou šipkou vedle tělesa', 'Bílými čtverečky', 'Kolečkem myši', 'Klávesou Enter'], 'Otočení je za zahnutou šipku.'],
      ['Jak změníš velikost tělesa?', '', ['Táhnu za bílé čtverečky (úchyty)', 'Táhnu za zahnutou šipku', 'Stisknu Ctrl + S', 'Otočím pohled'], 'Úchyty mění velikost.'],
      ['Co udělá Shift při změně velikosti?', '', ['Zachová tvar tělesa', 'Smaže těleso', 'Otočí těleso', 'Uloží model'], 'Se Shiftem se mění velikost rovnoměrně.'],
      ['Jak otočíš pohled na celou scénu?', '', ['Táhnu pravým tlačítkem myši', 'Táhnu levým za těleso', 'Stisknu Delete', 'Kliknu na koš'], 'Pravé tlačítko otáčí pohled.'],
      ['Co udělá kolečko myši v Tinkercadu?', '', ['Přiblíží nebo oddálí pohled', 'Smaže těleso', 'Změní barvu', 'Otočí těleso'], 'Kolečko = přiblížení.'],
      ['K čemu je kostka pohledů?', '', ['Kliknutím na stranu vidím model přesně zepředu nebo shora', 'K vytvoření krychle', 'K mazání', 'K uložení'], 'Kostka pohledů nastaví směr pohledu.'],
      ['Proč máš model otočit a prohlédnout zboku?', '', ['Těleso se může zdát spojené, i když visí ve vzduchu', 'Protože se jinak smaže', 'Aby se uložil', 'Nemusíš'], 'Z jednoho pohledu chybu nepoznáš.'],
      ['Ve kterém programu skládáš 3D model ve škole?', '', ['Tinkercad', 'Word', 'Malování', 'Outlook'], 'Tinkercad je program na 3D modely.'],
      ['Co znamená zkratka 3D?', '', ['Tři rozměry', 'Tři dokumenty', 'Tři disky', 'Třetí den'], '3D = trojrozměrný.']
    ]
  };
};
