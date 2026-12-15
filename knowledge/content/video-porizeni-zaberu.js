/* Knowledge – 8. ročník – Video • pořízení záběrů */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['video-porizeni-zaberu'] = K => {
  const c = K.c;
  const fr = (label, scale, sub) => '<div style="text-align:center"><svg width="110" height="62" viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" style="border-radius:6px;border:1px solid '+c.border+';background:#DDEBF7">' +
    '<g transform="translate(80 '+Math.max(86, 40 + 70 * scale)+') scale('+scale+')"><circle cx="0" cy="-70" r="12" fill="#E8B48F"/><rect x="-14" y="-56" width="28" height="40" rx="6" fill="#1F7A33"/><rect x="-12" y="-16" width="9" height="16" fill="#3A3F47"/><rect x="3" y="-16" width="9" height="16" fill="#3A3F47"/></g>' +
    (scale < 0.6 ? '<rect x="0" y="70" width="160" height="20" fill="#9BD3AE"/>' : '') + '</svg><div style="font-size:12.5px;font-weight:700">'+label+'</div><div style="font-size:11.5px;color:var(--muted)">'+sub+'</div></div>';
  const sizes = '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:10px 0">' + fr('Celek', 0.45, 'postava i prostředí') + fr('Polocelek', 0.9, 'celá postava') + fr('Polodetail', 1.7, 'od pasu nahoru') + fr('Detail', 3.4, 'obličej, předmět') + '</div>';
  const thirds = '<svg class="kn-fig" style="max-width:240px;margin:0 auto" viewBox="0 0 240 135" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="135" rx="6" fill="#DDEBF7"/>' +
    '<line x1="80" y1="0" x2="80" y2="135" stroke="'+c.danger+'" stroke-dasharray="4 3"/><line x1="160" y1="0" x2="160" y2="135" stroke="'+c.danger+'" stroke-dasharray="4 3"/><line x1="0" y1="45" x2="240" y2="45" stroke="'+c.danger+'" stroke-dasharray="4 3"/><line x1="0" y1="90" x2="240" y2="90" stroke="'+c.danger+'" stroke-dasharray="4 3"/>' +
    '<circle cx="160" cy="45" r="12" fill="#E8B48F"/><rect x="146" y="58" width="28" height="60" rx="6" fill="#1F7A33"/></svg>';
  return {
    lead: 'Dobré video vzniká už před natáčením. Se scénářem a storyboardem víš, co natočit, a s promyšleným záběrem bude výsledek vypadat profesionálně.',
    sections: [
      { title: 'Scénář a storyboard',
        html:
          K.vs(['Scénář', ['text: co se děje a co se říká', 'scény v pořadí', 'kdo mluví, kde, kdy']], ['Storyboard', ['kreslený plán záběrů jako komiks', 'u každého obrázku: velikost záběru, pohyb, délka', 'natáčí se podle něj']]) +
          '<p>Podle storyboardu natáčíš <b>záběr po záběru</b> a nic nezapomeneš. Záběry nemusíš točit v pořadí příběhu – natoč nejdřív vše na jednom místě.</p>' },
      { title: 'Velikost záběru',
        html: sizes +
          '<p><b>Celek</b> ukáže, kde se děj odehrává. <b>Detail</b> ukáže emoci nebo důležitou věc. Střídání celku a detailu dělá video zajímavé. Na začátek scény se hodí celek, pak blíž.</p>' },
      { title: 'Kompozice',
        html:
          '<div class="kn-two w40">' + thirds +
          '<p><b>Kompozice</b> je rozmístění v obraze. Podle <b>pravidla třetin</b> dej postavu nebo oči na čáru třetin, ne doprostřed. Nech prostor ve směru pohledu. Drž telefon <b>rovně</b> a <b>stabilně</b> (stativ, opora o stůl), zezadu měj světlo, ne okno za postavou (protisvětlo).</p></div>' },
      { title: 'Formát: poměr stran, rozlišení, snímková frekvence',
        html:
          K.table(['Pojem', 'Co znamená', 'Běžné hodnoty'], [
            ['<b>Poměr stran</b>', 'tvar obrazu: šířka ku výšce', '<b>16 : 9</b> na šířku (YouTube, projektor), <b>9 : 16</b> na výšku (reels, stories)'],
            ['<b>Rozlišení</b>', 'počet pixelů obrazu', 'Full HD 1920 × 1080, 4K 3840 × 2160'],
            ['<b>Snímková frekvence</b>', 'kolik obrázků za sekundu (fps)', '25 nebo 30 fps běžné, 60 fps plynulý pohyb']
          ]) +
          K.note('Všechny záběry jednoho videa natoč ve <b>stejném formátu</b>: stejná orientace telefonu, rozlišení i fps. Jinak budou ve střihu černé pruhy nebo trhaný pohyb.', 'warn') }
    ],
    map: { label: 'Video • pořízení záběrů', kids: [
      { label: 'Příprava', kids: [{ label: 'scénář = text' }, { label: 'storyboard = obrázky' }, { label: 'záběr po záběru' }] },
      { label: 'Velikost záběru', kids: [{ label: 'celek' }, { label: 'polocelek' }, { label: 'polodetail' }, { label: 'detail' }] },
      { label: 'Kompozice', kids: [{ label: 'pravidlo třetin' }, { label: 'stabilně, rovně' }, { label: 'ne protisvětlo' }] },
      { label: 'Formát', kids: [{ label: '16 : 9 / 9 : 16' }, { label: 'Full HD, 4K' }, { label: '25/30/60 fps' }, { label: 'vše stejně' }] }
    ]},
    quiz: [
      ['Co je scénář?', '', ['Text: co se děje a co se říká', 'Kreslený plán záběrů', 'Střihový program', 'Formát videa'], 'Scénář je text.'],
      ['Co je storyboard?', '', ['Kreslený plán záběrů jako komiks', 'Text dialogů', 'Hudba k videu', 'Druh kamery'], 'Obrázky záběrů.'],
      ['Co je u obrázku ve storyboardu?', '', ['Velikost záběru, pohyb a délka', 'Jen jména herců', 'Cena', 'Nic'], 'Plán záběru.'],
      ['Musíš točit záběry v pořadí příběhu?', '', ['Ne, natočím nejdřív vše na jednom místě', 'Ano, vždy', 'Jen detaily', 'Jen celky'], 'Pořadí se srovná ve střihu.'],
      ['Co ukazuje celek?', '', ['Postavu i prostředí, kde se děj odehrává', 'Jen oči', 'Jen ruku', 'Nic'], 'Celek = místo děje.'],
      ['Co ukazuje detail?', '', ['Obličej nebo důležitý předmět zblízka', 'Celou krajinu', 'Celou třídu', 'Oblohu'], 'Detail = emoce, věc.'],
      ['Co je polodetail?', '', ['Postava od pasu nahoru', 'Celá postava', 'Jen oči', 'Celá ulice'], 'Polodetail.'],
      ['Co je polocelek?', '', ['Celá postava', 'Od pasu nahoru', 'Jen obličej', 'Celé město'], 'Celá postava v záběru.'],
      ['Proč střídat celek a detail?', '', ['Video je zajímavější', 'Aby bylo kratší', 'Kvůli zvuku', 'Nemá to význam'], 'Střídání drží pozornost.'],
      ['Co říká pravidlo třetin?', '', ['Postavu dej na čáru třetin, ne doprostřed', 'Natoč 3 záběry', 'Video na 3 minuty', 'Tři herci'], 'Kompozice.'],
      ['Jak zajistíš stabilní záběr?', '', ['Stativ nebo opora o stůl', 'Běhám s telefonem', 'Držím jednou rukou nad hlavou', 'Nic'], 'Klidný obraz.'],
      ['Proč nestavět postavu před okno?', '', ['Vznikne protisvětlo a obličej je tmavý', 'Okno je moc malé', 'Kvůli zvuku', 'Nevadí to'], 'Světlo zezadu.'],
      ['Co je poměr stran?', '', ['Tvar obrazu: šířka ku výšce', 'Počet pixelů', 'Počet snímků za sekundu', 'Délka videa'], 'Např. 16 : 9.'],
      ['Jaký poměr stran má video na šířku pro YouTube?', '', ['16 : 9', '9 : 16', '1 : 1', '4 : 1'], 'Široký obraz.'],
      ['Jaký poměr stran mají reels a stories?', '', ['9 : 16 na výšku', '16 : 9', '1 : 2 na šířku', '21 : 9'], 'Na výšku.'],
      ['Co je rozlišení videa?', '', ['Počet pixelů obrazu', 'Počet snímků za sekundu', 'Hlasitost', 'Délka'], 'Např. 1920 × 1080.'],
      ['Jaké rozlišení je Full HD?', '', ['1920 × 1080', '3840 × 2160', '640 × 480', '1080 × 1080'], 'Full HD.'],
      ['Co je snímková frekvence?', '', ['Kolik obrázků za sekundu video má (fps)', 'Počet pixelů', 'Poměr stran', 'Počet záběrů'], 'Frames per second.'],
      ['Kolik fps je vhodné pro plynulý pohyb?', '', ['60 fps', '1 fps', '5 fps', '10 fps'], 'Víc snímků = plynulejší.'],
      ['Proč natočit všechny záběry ve stejném formátu?', '', ['Jinak budou ve střihu černé pruhy nebo trhaný pohyb', 'Kvůli barvám', 'Aby byl soubor menší', 'Není důvod'], 'Jednotný formát.']
    ]
  };
};
