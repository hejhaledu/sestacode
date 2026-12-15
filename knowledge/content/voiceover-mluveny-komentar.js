/* Knowledge – 8. ročník – Voiceover • mluvený komentář */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['voiceover-mluveny-komentar'] = K => {
  const c = K.c;
  const wave = (amp, clip, color, label) => {
    let d = 'M0 40'; for(let x = 0; x <= 300; x += 3){ const v = Math.sin(x / 7) * Math.sin(x / 31) * amp; d += ' L' + x + ' ' + (40 - Math.max(-clip, Math.min(clip, v))); }
    return '<div><svg class="kn-fig" viewBox="0 0 300 80" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif"><rect width="300" height="80" rx="6" fill="'+c.subtle+'"/>' +
      '<line x1="0" y1="6" x2="300" y2="6" stroke="'+c.danger+'" stroke-dasharray="3 3"/><line x1="0" y1="74" x2="300" y2="74" stroke="'+c.danger+'" stroke-dasharray="3 3"/>' +
      '<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="2"/></svg><div style="font-size:12.5px;font-weight:700;text-align:center">'+label+'</div></div>';
  };
  return {
    lead: 'Voiceover je mluvený komentář přes video. Aby mu bylo dobře rozumět, potřebuješ správně nastavený mikrofon, tiché místo a pečlivé sladění s obrazem.',
    sections: [
      { title: 'Mikrofon a úroveň záznamu',
        html:
          '<div class="kn-two">' + wave(14, 40, c.warn, 'moc potichu') + wave(30, 40, c.ok, 'správně') + '</div>' + '<div style="max-width:50%;margin:0 auto">' + wave(70, 34, c.danger, 'přebuzení – vlna naráží na okraj') + '</div>' +
          '<p><b>Úroveň záznamu</b> je, jak silný signál z mikrofonu jde do počítače. Sleduj ukazatel: při běžné řeči má být zhruba ve <b>dvou třetinách</b> (zelená, žlutá), nikdy v červené. Mikrofon drž ve stálé vzdálenosti asi <b>15–20 cm</b> od úst, trochu bokem, aby do něj nefoukal dech („p“, „b“).</p>' },
      { title: 'Šum a přebuzení',
        html:
          K.vs(['Šum', ['tiché pozadí: větrák počítače, ulice, ozvěna místnosti', 'prozradí se v pauzách', 'řešení: tichá místnost, zavřít okno, látky tlumí ozvěnu']],
               ['Přebuzení (clipping)', ['příliš hlasitý signál, vrchol vlny je „useknutý“', 'zvuk chrčí a praská', '<b>nejde opravit</b> – nahraj znovu s nižší úrovní']]) +
          K.note('Nahraj 5 sekund ticha a pak zkušební větu. Poslechni si ji ve sluchátkách – uslyšíš šum i přebuzení dřív, než nahraješ celý komentář.') },
      { title: 'Hlasitost, synchronizace, prolínání',
        html:
          K.terms([
            ['Hlasitost', 'úroveň stopy ve střihu. Řeč má být nejhlasitější a stejně hlasitá v celém videu.'],
            ['Synchronizace', 'sladění řeči s obrazem: o čem mluvíš, to je právě vidět. Klip komentáře posuneš po časové ose, dlouhé pauzy vystřihneš.'],
            ['Prolínání (fade)', 'pozvolné zesílení na začátku (fade in) a zeslabení na konci (fade out), aby zvuk nezačínal a nekončil škubnutím.'],
            ['Ztlumení hudby (ducking)', 'hudba pod řečí se ztiší, aby slova byla srozumitelná; v pauzách může být hlasitější.']
          ]) +
          K.steps([['Nahraj', 'po kratších částech'], ['Vlož na osu', 'pod video'], ['Synchronizuj', 'posuň k obrazu'], ['Ztiš hudbu', 'pod řečí'], ['Prolínání', 'začátek a konec']]) }
    ],
    map: { label: 'Voiceover • mluvený komentář', kids: [
      { label: 'Nahrávání', kids: [{ label: 'úroveň záznamu' }, { label: 'ne do červené' }, { label: '15–20 cm od úst' }, { label: 'zkušební nahrávka' }] },
      { label: 'Chyby', kids: [{ label: 'šum v pozadí' }, { label: 'přebuzení chrčí' }, { label: 'přebuzení nejde opravit' }] },
      { label: 'Střih zvuku', kids: [{ label: 'synchronizace s obrazem' }, { label: 'stejná hlasitost řeči' }, { label: 'prolínání fade' }] },
      { label: 'Hudba', kids: [{ label: 'ztlumit pod řečí' }, { label: 'ducking' }] }
    ]},
    quiz: [
      ['Co je voiceover?', '', ['Mluvený komentář přes video', 'Hudba v pozadí', 'Titulek', 'Druh kamery'], 'Hlas mimo obraz.'],
      ['Co je úroveň záznamu?', '', ['Jak silný signál z mikrofonu jde do počítače', 'Délka nahrávky', 'Počet stop', 'Rozlišení'], 'Sílá signálu.'],
      ['Kde má být ukazatel úrovně při běžné řeči?', '', ['Zhruba ve dvou třetinách, nikdy v červené', 'Úplně dole', 'Stále v červené', 'Nezáleží'], 'Zelená–žlutá.'],
      ['Jak daleko držet mikrofon od úst?', '', ['Asi 15–20 cm', '1 metr', 'Přímo na rtech', '5 metrů'], 'Stálá vzdálenost.'],
      ['Proč mikrofon trochu bokem?', '', ['Aby do něj nefoukal dech u „p“ a „b“', 'Aby byl hlasitější', 'Kvůli barvě', 'Není důvod'], 'Výdechy dělají rány.'],
      ['Co je šum?', '', ['Tiché nechtěné pozadí: větrák, ulice, ozvěna', 'Hlasitá řeč', 'Hudba', 'Přechod'], 'Rušivý zvuk.'],
      ['Kdy se šum prozradí nejvíc?', '', ['V pauzách', 'Při hlasité hudbě', 'Nikdy', 'Na začátku videa'], 'V tichu je slyšet.'],
      ['Jak omezíš šum?', '', ['Tichá místnost, zavřené okno, látky tlumí ozvěnu', 'Zesílím mikrofon naplno', 'Nahraji venku u silnice', 'Nejde to'], 'Prostředí nahrávání.'],
      ['Co je přebuzení?', '', ['Příliš hlasitý signál, vrchol vlny je useknutý', 'Moc tichá nahrávka', 'Hudba pod řečí', 'Prolínání'], 'Clipping.'],
      ['Jak zní přebuzená nahrávka?', '', ['Chrčí a praská', 'Je čistá', 'Je tichá', 'Je zrychlená'], 'Zkreslení.'],
      ['Jde přebuzení dodatečně opravit?', '', ['Ne, nahraji znovu s nižší úrovní', 'Ano, snadno', 'Ano, ztlumením', 'Ano, prolínáním'], 'Useknuté vrcholy chybí.'],
      ['Proč nahrát zkušební větu?', '', ['Uslyším šum a přebuzení dřív, než nahraji vše', 'Aby byl soubor větší', 'Kvůli titulkům', 'Nemá smysl'], 'Kontrola předem.'],
      ['Co je synchronizace komentáře?', '', ['Sladění řeči s obrazem', 'Zesílení hudby', 'Export', 'Rozlišení'], 'Mluvím o tom, co je vidět.'],
      ['Jak komentář sladíš s obrazem?', '', ['Posunu klip komentáře po časové ose', 'Změním rozlišení', 'Zrychlím video', 'Nejde to'], 'Posun na ose.'],
      ['Co je fade in?', '', ['Pozvolné zesílení na začátku', 'Zeslabení na konci', 'Useknutí', 'Šum'], 'Prolínání dovnitř.'],
      ['Co je fade out?', '', ['Pozvolné zeslabení na konci', 'Zesílení na začátku', 'Přebuzení', 'Synchronizace'], 'Prolínání ven.'],
      ['Proč použít prolínání?', '', ['Zvuk nezačíná a nekončí škubnutím', 'Je hlasitější', 'Je kratší', 'Kvůli obrazu'], 'Plynulý začátek a konec.'],
      ['Co uděláš s hudbou pod řečí?', '', ['Ztiším ji, aby slova byla srozumitelná', 'Zesílím ji', 'Nechám ji stejně', 'Smažu řeč'], 'Ducking.'],
      ['Jak má být hlasitá řeč v celém videu?', '', ['Stejně a nejhlasitější ze stop', 'Pokaždé jinak', 'Tišší než hudba', 'Nezáleží'], 'Konzistentní hlasitost.'],
      ['Jak nahrávat delší komentář?', '', ['Po kratších částech', 'Celý najednou bez přestávky', 'Pozpátku', 'Bez mikrofonu'], 'Snáz se opraví.']
    ]
  };
};
