/* Knowledge – 5. ročník – Rastr a vektor */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['rastr-a-vektor'] = K => {
  const c = K.c;
  const circlePix = ['...####...', '.########.', '.########.', '##########', '##########', '##########', '.########.', '.########.', '...####...'];
  const vec = '<svg class="kn-fig" style="max-width:170px" viewBox="0 0 170 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<path d="M30 120 C 40 30, 130 30, 140 120" fill="none" stroke="'+c.info+'" stroke-width="4"/>' +
    '<line x1="30" y1="120" x2="40" y2="30" stroke="'+c.muted+'" stroke-dasharray="3 3"/><line x1="140" y1="120" x2="130" y2="30" stroke="'+c.muted+'" stroke-dasharray="3 3"/>' +
    '<rect x="25" y="115" width="10" height="10" fill="'+c.bg+'" stroke="'+c.text+'" stroke-width="2"/><rect x="135" y="115" width="10" height="10" fill="'+c.bg+'" stroke="'+c.text+'" stroke-width="2"/>' +
    '<circle cx="40" cy="30" r="4" fill="'+c.purple+'"/><circle cx="130" cy="30" r="4" fill="'+c.purple+'"/>' +
    '<text x="85" y="150" font-size="12" text-anchor="middle" fill="'+c.text2+'">uzel ■  křivka  ● táhlo</text></svg>';
  return {
    lead: 'Obrázky v počítači jsou dvojího druhu. Rastrový obrázek se skládá z pixelů, vektorový z tvarů popsaných matematicky. Liší se hlavně tím, co se stane při zvětšení.',
    sections: [
      { title: 'Rastr: mřížka pixelů',
        html:
          '<div class="kn-two w40">' + K.pix(circlePix, { '#': c.accent }, { size: 14 }) +
          '<p><b>Rastrový</b> obrázek je mřížka barevných bodů – <b>pixelů</b>. Hodí se na <b>fotografie</b>, kde je spousta barev a přechodů. Při velkém zvětšení se ukážou čtverečky a obrázek se rozmaže nebo „kostičkuje“.</p></div>' },
      { title: 'Vektor: tvary a křivky',
        html:
          '<div class="kn-two w40">' + vec +
          '<p><b>Vektorový</b> obrázek si pamatuje tvary: čáry, kruhy, <b>křivky</b>. Každá křivka má <b>uzly</b> (body, kterými prochází) a táhla, kterými se ohýbá. Při zvětšení počítač tvar znovu přepočítá, takže zůstane <b>ostrý v jakékoli velikosti</b>. Hodí se na <b>loga</b>, ikony, nápisy a plakáty.</p></div>' +
          '<p>Říkáme, že se vektor dá <b>škálovat</b> bez ztráty kvality. Škálování = změna velikosti.</p>' },
      { title: 'Porovnání',
        html:
          K.table(['', 'Rastr', 'Vektor'], [
            ['skládá se z', 'pixelů', 'tvarů, křivek a uzlů'],
            ['při zvětšení', 'rozmaže se, kostičkuje', 'zůstane ostrý'],
            ['hodí se na', 'fotky, malby', 'loga, ikony, nápisy'],
            ['formáty', '<b>JPEG</b> (.jpg), <b>PNG</b> (.png)', '<b>SVG</b> (.svg)'],
            ['programy', 'Malování, foťák v telefonu', 'Canva prvky, Inkscape, Vector']
          ]) +
          K.cards([
            ['JPEG', 'JPEG (.jpg)', 'Fotky. Soubor zmenší, ale trochu ubere kvalitu.'],
            ['PNG', 'PNG (.png)', 'Kresby, ikony, snímky obrazovky. Umí průhledné pozadí.'],
            ['SVG', 'SVG (.svg)', 'Vektorový formát. Ostrý v každé velikosti.']
          ]) +
          K.note('Fotografii nepřevedeš na ostrý vektor jedním kliknutím a logo uložené jako malé JPEG se při zvětšení rozmaže. Logo si proto schovávej jako SVG.') }
    ],
    map: { label: 'Rastr a vektor', kids: [
      { label: 'Rastr', kids: [{ label: 'pixely v mřížce' }, { label: 'fotky' }, { label: 'zvětšení = kostičky' }] },
      { label: 'Vektor', kids: [{ label: 'křivky a uzly' }, { label: 'loga, ikony' }, { label: 'vždy ostrý' }] },
      { label: 'Formáty', kids: [{ label: 'JPEG – fotky' }, { label: 'PNG – průhlednost' }, { label: 'SVG – vektor' }] },
      { label: 'Škálování', kids: [{ label: 'změna velikosti' }, { label: 'vektor beze ztráty' }, { label: 'rastr se rozmaže' }] }
    ]},
    quiz: [
      ['Z čeho se skládá rastrový obrázek?', '', ['Z pixelů', 'Z křivek a uzlů', 'Z písmen', 'Ze zvuků'], 'Rastr = mřížka pixelů.'],
      ['Z čeho se skládá vektorový obrázek?', '', ['Z tvarů, křivek a uzlů', 'Z pixelů', 'Z fotek', 'Z tabulek'], 'Vektor si pamatuje tvary.'],
      ['Co se stane s rastrem při velkém zvětšení?', '', ['Rozmaže se nebo kostičkuje', 'Zůstane ostrý', 'Zmizí', 'Změní barvu'], 'Ukážou se pixely.'],
      ['Co se stane s vektorem při zvětšení?', '', ['Zůstane ostrý', 'Kostičkuje', 'Rozmaže se', 'Zčerná'], 'Počítač tvar přepočítá.'],
      ['Co je škálování?', '', ['Změna velikosti', 'Změna barvy', 'Mazání', 'Tisk'], 'Škálovat = zvětšit nebo zmenšit.'],
      ['Na co se hodí rastr?', '', ['Na fotografie', 'Na logo firmy', 'Na nápis na plakát', 'Na ikonu ve všech velikostech'], 'Fotky mají spoustu barev a přechodů.'],
      ['Na co se hodí vektor?', '', ['Na loga a ikony', 'Na fotku z výletu', 'Na snímek z kamery', 'Na nic'], 'Loga musí být ostrá v každé velikosti.'],
      ['Co je uzel?', '', ['Bod, kterým křivka prochází', 'Jeden pixel', 'Přípona souboru', 'Druh fotky'], 'Uzly drží tvar křivky.'],
      ['Čím se ohýbá křivka mezi uzly?', '', ['Táhly', 'Gumou', 'Kapátkem', 'Pixely'], 'Táhla určují ohyb.'],
      ['Který formát je vektorový?', '', ['SVG', 'JPEG', 'PNG', 'MP3'], 'SVG = vektor.'],
      ['Který formát se používá hlavně na fotky?', '', ['JPEG', 'SVG', 'DOCX', 'MP4'], 'JPEG je pro fotografie.'],
      ['Který rastrový formát umí průhledné pozadí?', '', ['PNG', 'JPEG', 'DOCX', 'TXT'], 'PNG zvládne průhlednost.'],
      ['Co udělá JPEG se souborem?', '', ['Zmenší ho, ale trochu ubere kvalitu', 'Zvětší ho', 'Změní ho na vektor', 'Nic'], 'JPEG komprimuje se ztrátou.'],
      ['Jakou příponu má JPEG?', '', ['.jpg', '.svg', '.png', '.pdf'], 'JPEG se ukládá jako .jpg.'],
      ['V jakém formátu si schováš logo?', '', ['SVG', 'Malé JPEG', 'MP3', 'Žádném'], 'Logo zůstane ostré.'],
      ['Ve kterém programu kreslíš rastrově?', '', ['V Malování', 'V Inkscape', 'Ve Vectoru', 'V Outlooku'], 'Malování pracuje s pixely.'],
      ['Ve kterém programu pracuješ s vektory?', '', ['Inkscape nebo Vector', 'Malování', 'Kalkulačka', 'Teams'], 'Vektorové editory pracují s křivkami.'],
      ['Je fotka z telefonu rastr, nebo vektor?', '', ['Rastr', 'Vektor', 'Obojí', 'Ani jedno'], 'Foťák ukládá pixely.'],
      ['Proč se zvětšené malé logo v JPEG rozmaže?', '', ['Je to rastr z málo pixelů', 'Je to vektor', 'Je moc barevné', 'Protože je SVG'], 'Málo pixelů = rozmazání.'],
      ['Které tvrzení je pravda?', '', ['Vektor se dá škálovat bez ztráty kvality', 'Rastr je vždy ostrý', 'SVG je fotka', 'PNG je vektor'], 'To je hlavní výhoda vektoru.']
    ]
  };
};
