/* Knowledge – 7. ročník – Canva • grafický projekt */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['canva-graficky-projekt'] = K => {
  const pal = ['#0B3D2E', '#1F7A33', '#F9CA24', '#FFFFFF'];
  const sw = '<div style="display:flex;gap:8px;margin:8px 0">' + pal.map(c => '<div style="text-align:center;font:600 11px var(--mono)"><div style="width:56px;height:40px;border-radius:8px;background:'+c+';border:1px solid var(--border)"></div>'+c+'</div>').join('') + '</div>';
  const grid = '<svg class="kn-fig" style="max-width:200px;margin:0 auto" viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<rect x="5" y="5" width="190" height="270" fill="#0B3D2E" rx="4"/>' +
    [1, 2].map(i => '<line x1="'+(5 + i * 190 / 3)+'" y1="5" x2="'+(5 + i * 190 / 3)+'" y2="275" stroke="#F9CA24" stroke-dasharray="3 4" opacity=".6"/><line x1="5" y1="'+(5 + i * 270 / 3)+'" x2="195" y2="'+(5 + i * 270 / 3)+'" stroke="#F9CA24" stroke-dasharray="3 4" opacity=".6"/>').join('') +
    '<text x="20" y="50" font-size="22" font-weight="800" fill="#fff">JARMARK</text><rect x="20" y="62" width="110" height="20" rx="4" fill="#F9CA24"/><text x="26" y="77" font-size="11" font-weight="700" fill="#0B3D2E">pá 12. 5. · 15:00</text>' +
    '<circle cx="132" cy="200" r="34" fill="#1F7A33"/><text x="20" y="262" font-size="10" fill="#fff">tělocvična ZŠ Šestajovice</text></svg>';
  return {
    lead: 'Grafický projekt je víc než jeden obrázek: plakát, příspěvek na sociální sítě i pozvánka pro stejnou akci musí vypadat jako jedna rodina. Zajistí to promyšlená kompozice a vizuální identita.',
    sections: [
      { title: 'Cílová skupina',
        html:
          '<p><b>Cílová skupina</b> jsou lidé, pro které návrh děláš. Podle nich volíš styl, slova i barvy. Plakát pro prvňáčky bude hravý a barevný, pozvánka pro rodiče střídmější a s praktickými údaji. Než začneš, odpověz si: <b>Kdo</b> to uvidí? <b>Kde</b> (chodba, Instagram, web)? <b>Co</b> si má zapamatovat?</p>' },
      { title: 'Kompozice a mřížka',
        html:
          '<div class="kn-two w40">' + grid +
          '<p><b>Kompozice</b> je rozmístění prvků na ploše. <b>Mřížka</b> rozdělí plochu pomocnými čarami, podle kterých prvky zarovnáš. Oblíbené je <b>pravidlo třetin</b>: plochu rozdělíš na 3 × 3 díly a důležité prvky dáš na čáry nebo jejich průsečíky. Nech kolem textu <b>volné místo</b> – prázdná plocha není chyba, dává prvkům prostor.</p></div>' },
      { title: 'Typografie a paleta',
        html:
          K.terms([
            ['Typografie', 'práce s písmem: výběr písma, velikost, řez (tučné), řádkování. Na nadpis výrazné písmo, na text dobře čitelné. Nejvýš 2 písma.'],
            ['Paleta', 'domluvená sada barev projektu, obvykle 2–4 barvy. Barvy zadáš přesně <b>kódem</b> (HEX, např. #1F7A33), aby byly všude stejné.']
          ]) + sw },
      { title: 'Vizuální identita a výstupní formát',
        html:
          '<p><b>Vizuální identita</b> je jednotný vzhled všech materiálů: stejné logo, písma, paleta a styl obrázků. Díky ní lidé poznají akci na první pohled. V Canvě si písma a barvy ulož do <b>Sady značky</b> (Brand Kit) nebo použij stejnou šablonu a změň jen <b>formát</b>.</p>' +
          K.table(['Výstup', 'Formát v Canvě', 'Soubor'], [
            ['plakát do chodby', 'A4 / A3 na výšku', '<b>PDF pro tisk</b>'],
            ['příspěvek na Instagram', 'čtverec 1080 × 1080 px nebo 1080 × 1350', '<b>PNG</b> nebo JPG'],
            ['příběh (story)', 'na výšku 1080 × 1920 px', 'PNG / MP4']
          ]) +
          K.note('Když jen „roztáhneš“ plakát do čtverce, text se zdeformuje nebo usekne. Prvky v novém formátu znovu rozmísti.', 'warn') }
    ],
    map: { label: 'Canva • grafický projekt', kids: [
      { label: 'Zadání', kids: [{ label: 'cílová skupina' }, { label: 'kde to uvidí' }, { label: 'co si zapamatují' }] },
      { label: 'Kompozice', kids: [{ label: 'mřížka' }, { label: 'pravidlo třetin' }, { label: 'volné místo' }] },
      { label: 'Identita', kids: [{ label: 'typografie, max 2 písma' }, { label: 'paleta 2–4 barvy' }, { label: 'HEX kód' }, { label: 'Sada značky' }] },
      { label: 'Výstup', kids: [{ label: 'plakát PDF pro tisk' }, { label: 'příspěvek PNG' }, { label: 'nový formát = nové rozmístění' }] }
    ]},
    quiz: [
      ['Co je cílová skupina?', '', ['Lidé, pro které návrh dělám', 'Barvy projektu', 'Formát souboru', 'Mřížka'], 'Podle nich volím styl.'],
      ['Jak se bude lišit plakát pro prvňáčky od pozvánky pro rodiče?', '', ['Bude hravější a barevnější', 'Bude úplně stejný', 'Bude bez obrázků', 'Bude v angličtině'], 'Styl podle cílové skupiny.'],
      ['Co je kompozice?', '', ['Rozmístění prvků na ploše', 'Výběr barev', 'Druh písma', 'Formát souboru'], 'Kompozice = rozložení.'],
      ['K čemu je mřížka?', '', ['Pomocné čáry, podle kterých prvky zarovnám', 'Dekorace pozadí', 'Druh písma', 'Export'], 'Mřížka pomáhá zarovnat.'],
      ['Co říká pravidlo třetin?', '', ['Plochu rozdělím 3 × 3 a důležité dám na čáry nebo průsečíky', 'Použiji 3 barvy', 'Napíšu 3 věty', 'Udělám 3 plakáty'], 'Kompoziční pravidlo.'],
      ['Je volné (prázdné) místo na plakátu chyba?', '', ['Ne, dává prvkům prostor', 'Ano, musí se zaplnit', 'Jen na Instagramu', 'Vždy'], 'Volné místo pomáhá čitelnosti.'],
      ['Co je typografie?', '', ['Práce s písmem: výběr, velikost, řez, řádkování', 'Výběr fotek', 'Kreslení mřížky', 'Tisk'], 'Typografie = písmo.'],
      ['Kolik písem použiješ v projektu nejvýš?', '', ['2', '5', '8', 'Nezáleží'], 'Jednotný vzhled.'],
      ['Co je paleta?', '', ['Domluvená sada barev projektu', 'Nástroj na kreslení', 'Typ souboru', 'Písmo'], 'Obvykle 2–4 barvy.'],
      ['Proč zadávat barvy kódem HEX?', '', ['Aby byly všude přesně stejné', 'Aby byly světlejší', 'Kvůli tisku na černobílé tiskárně', 'Není důvod'], 'Např. #1F7A33.'],
      ['Jak vypadá HEX kód barvy?', '', ['#1F7A33', 'RGB', '1080 × 1080', 'A4'], 'Mřížka a šest znaků.'],
      ['Co je vizuální identita?', '', ['Jednotný vzhled všech materiálů: logo, písma, paleta, styl', 'Jeden obrázek', 'Heslo účtu', 'Velikost plakátu'], 'Akce se pozná na první pohled.'],
      ['Kam v Canvě uložíš písma a barvy projektu?', '', ['Do Sady značky (Brand Kit)', 'Do koše', 'Do exportu', 'Do mřížky'], 'Sada značky.'],
      ['Jaký formát má příspěvek na Instagram?', '', ['Čtverec 1080 × 1080 px nebo 1080 × 1350', 'A3 na výšku', '1080 × 1920 na šířku', 'A4 na šířku'], 'Čtverec nebo mírně na výšku.'],
      ['V jakém souboru stáhneš plakát na tisk?', '', ['PDF pro tisk', 'PNG malé', 'MP4', 'GIF'], 'Tisk = PDF.'],
      ['V jakém souboru stáhneš příspěvek na sítě?', '', ['PNG nebo JPG', 'PDF pro tisk', 'DOCX', 'MP3'], 'Obrázek pro obrazovku.'],
      ['Jaký formát má story (příběh)?', '', ['Na výšku 1080 × 1920 px', 'Čtverec', 'A4', 'Na šířku 1920 × 1080'], 'Celá obrazovka telefonu.'],
      ['Co se stane, když plakát jen roztáhneš do čtverce?', '', ['Text se zdeformuje nebo usekne', 'Bude vypadat lépe', 'Nic', 'Změní se barvy'], 'Prvky je potřeba rozmístit znovu.'],
      ['Jak docílíš, že plakát i příspěvek patří k sobě?', '', ['Stejná písma, paleta a styl', 'Každý v jiném stylu', 'Jiné logo', 'Náhodné barvy'], 'Jednotná identita.'],
      ['Na jaké otázky si odpovíš před začátkem?', '', ['Kdo to uvidí, kde a co si má zapamatovat', 'Jakou mám myš', 'Kolik je hodin', 'Žádné'], 'Zadání projektu.']
    ]
  };
};
