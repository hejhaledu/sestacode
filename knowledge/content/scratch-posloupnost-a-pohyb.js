/* Knowledge – 5. ročník – Scratch • posloupnost a pohyb */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['scratch-posloupnost-a-pohyb'] = K => {
  const c = K.c;
  const stage = '<svg class="kn-fig" style="max-width:340px;margin:0 auto" viewBox="0 0 340 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<rect x="10" y="10" width="320" height="240" fill="'+c.bg+'" stroke="'+c.border+'" stroke-width="2"/>' +
    '<line x1="10" y1="130" x2="330" y2="130" stroke="'+c.muted+'" stroke-dasharray="4 4"/><line x1="170" y1="10" x2="170" y2="250" stroke="'+c.muted+'" stroke-dasharray="4 4"/>' +
    '<text x="322" y="124" font-size="11" text-anchor="end" fill="'+c.text2+'">x = 240</text><text x="16" y="124" font-size="11" fill="'+c.text2+'">x = −240</text>' +
    '<text x="176" y="24" font-size="11" fill="'+c.text2+'">y = 180</text><text x="176" y="246" font-size="11" fill="'+c.text2+'">y = −180</text>' +
    '<circle cx="170" cy="130" r="5" fill="'+c.accent+'"/><text x="176" y="146" font-size="11" font-weight="700" fill="'+c.accent+'">0, 0</text>' +
    '<circle cx="250" cy="85" r="6" fill="'+c.info+'"/><text x="258" y="81" font-size="11" font-weight="700" fill="'+c.info+'">x 120, y 70</text></svg>';
  const dirs = '<svg class="kn-fig" style="max-width:190px;margin:0 auto" viewBox="0 0 190 190" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<circle cx="95" cy="95" r="60" fill="none" stroke="'+c.border+'" stroke-width="2"/>' +
    [[0, 95, 22, '0 ↑'], [90, 168, 99, '90 →'], [180, 95, 182, '180 ↓'], [-90, 22, 99, '−90 ←']].map(([d, x, y, t]) => '<text x="'+x+'" y="'+y+'" font-size="13" font-weight="700" text-anchor="middle" fill="'+c.text+'">'+t+'</text>').join('') +
    '<line x1="95" y1="95" x2="150" y2="95" stroke="'+c.info+'" stroke-width="4" stroke-linecap="round"/><circle cx="95" cy="95" r="5" fill="'+c.text+'"/></svg>';
  return {
    lead: 'Program je posloupnost příkazů. Ve Scratchi řekneš postavě přesně, kam se má postavit, kterým směrem se otočit a kolik kroků ujít.',
    sections: [
      { title: 'Posloupnost: na pořadí záleží',
        html:
          '<div class="kn-two">' + K.sb('when flag clicked\nturn right (90) degrees\nmove (100) steps') + K.sb('when flag clicked\nmove (100) steps\nturn right (90) degrees') + '</div>' +
          '<p>Oba scénáře mají stejné bloky, ale v jiném <b>pořadí</b>, a postava skončí jinde. Bloky se provádějí <b>shora dolů</b>, jeden po druhém. Takovému sledu říkáme <b>posloupnost</b>.</p>' },
      { title: 'Souřadnice x a y',
        html:
          '<div class="kn-two">' + stage +
          '<p>Scéna je jako mapa s mřížkou. <b>x</b> je poloha <b>vodorovně</b> (doleva −, doprava +), <b>y</b> je poloha <b>svisle</b> (dolů −, nahoru +). Střed scény je <b>x: 0, y: 0</b>. Scéna sahá od x −240 do 240 a od y −180 do 180.</p></div>' +
          K.sb('go to x: (0) y: (0)\nchange x by (10)\nset y to (100)') +
          '<p><b>jdi na x: y:</b> postaví postavu přesně na místo. <b>změň x o 10</b> ji posune o 10 doprava (záporné číslo doleva). <b>nastav y na 100</b> ji dá do výšky 100.</p>' },
      { title: 'Směr, kroky a otočení',
        html:
          '<div class="kn-two w40">' + dirs +
          '<p><b>Směr</b> se zadává ve stupních: <b>90 doprava</b> (výchozí), <b>0 nahoru</b>, <b>180 dolů</b>, <b>−90 doleva</b>. Blok <b>posuň se o 10 kroků</b> pohne postavou tím směrem, kterým se právě dívá. <b>Otoč se o 90 stupňů</b> ji pootočí; čtyři otočení o 90° = celé otočení dokola.</p></div>' },
      { title: 'Výchozí poloha a čekání',
        html:
          '<p>Na začátku programu postavu vždy vrať na <b>výchozí polohu</b> a směr. Jinak se při druhém spuštění rozjede z místa, kde minule skončila.</p>' +
          K.sb('when flag clicked\ngo to x: (-200) y: (-120)\npoint in direction (90)\nmove (150) steps\nwait (1) seconds\nturn left (90) degrees\nmove (100) steps') +
          '<p>Počítač provádí bloky tak rychle, že pohyb ani neuvidíš. Blok <b>čekej 1 sekundu</b> vloží pauzu, abys každý krok stihl sledovat. Na plynulý pohyb je blok <b>plachti 1 s na x: y:</b>.</p>' }
    ],
    map: { label: 'Scratch • posloupnost a pohyb', kids: [
      { label: 'Posloupnost', kids: [{ label: 'shora dolů' }, { label: 'záleží na pořadí' }] },
      { label: 'Souřadnice', kids: [{ label: 'x vodorovně' }, { label: 'y svisle' }, { label: 'střed 0, 0' }, { label: 'jdi na x: y:' }] },
      { label: 'Směr', kids: [{ label: '90 doprava' }, { label: '0 nahoru' }, { label: '180 dolů' }, { label: '−90 doleva' }] },
      { label: 'Pohyb', kids: [{ label: 'posuň o kroky' }, { label: 'otoč o stupně' }, { label: 'čekej' }, { label: 'výchozí poloha' }] }
    ]},
    quiz: [
      ['Co je posloupnost?', '', ['Příkazy provedené jeden po druhém v daném pořadí', 'Opakování příkazu', 'Náhodné pořadí', 'Jeden blok'], 'Posloupnost = sled kroků.'],
      ['Záleží na pořadí bloků?', '', ['Ano, postava pak skončí jinde', 'Ne', 'Jen u barev', 'Jen při čekání'], 'Jiné pořadí = jiný výsledek.'],
      ['Co udává souřadnice x?', '', ['Polohu vodorovně (doleva/doprava)', 'Polohu svisle', 'Směr', 'Velikost'], 'x = vodorovně.'],
      ['Co udává souřadnice y?', '', ['Polohu svisle (nahoru/dolů)', 'Polohu vodorovně', 'Rychlost', 'Barvu'], 'y = svisle.'],
      ['Jaké souřadnice má střed scény?', '', ['x: 0, y: 0', 'x: 240, y: 180', 'x: 100, y: 100', 'x: −240, y: 0'], 'Střed je 0, 0.'],
      ['Kde je postava na x: 200?', '', ['Vpravo', 'Vlevo', 'Nahoře', 'Dole'], 'Kladné x je vpravo.'],
      ['Kde je postava na y: −150?', '', ['Dole', 'Nahoře', 'Vlevo', 'Vpravo'], 'Záporné y je dole.'],
      ['Jak široká je scéna v souřadnicích x?', '', ['Od −240 do 240', 'Od 0 do 100', 'Od −180 do 180', 'Od 1 do 10'], 'x jde od −240 do 240.'],
      ['Co udělá blok „jdi na x: 0 y: 0“?', K.sb('go to x: (0) y: (0)'), ['Postaví postavu do středu scény', 'Otočí postavu', 'Posune o 0 kroků', 'Smaže postavu'], 'Postava skočí na přesné místo.'],
      ['Co udělá „změň x o −10“?', K.sb('change x by (-10)'), ['Posune postavu o 10 doleva', 'O 10 doprava', 'O 10 nahoru', 'Nic'], 'Záporná změna x = doleva.'],
      ['Jakým směrem se dívá postava se směrem 90?', '', ['Doprava', 'Nahoru', 'Dolů', 'Doleva'], '90 = doprava.'],
      ['Jaký směr znamená nahoru?', '', ['0', '90', '180', '−90'], '0 = nahoru.'],
      ['Jaký směr znamená dolů?', '', ['180', '0', '90', '45'], '180 = dolů.'],
      ['Kterým směrem pohne blok „posuň se o 10 kroků“?', '', ['Tam, kam se postava právě dívá', 'Vždy doprava', 'Vždy nahoru', 'Náhodně'], 'Pohyb ve směru postavy.'],
      ['Kolik otočení o 90 stupňů je jedno celé otočení?', '', ['4', '2', '3', '90'], '4 × 90° = 360°.'],
      ['Proč postavu na začátku vracíš na výchozí polohu?', '', ['Aby se při dalším spuštění nerozjela odjinud', 'Aby se zrychlila', 'Aby změnila barvu', 'Nemusím'], 'Jinak začne tam, kde skončila.'],
      ['Proč vložíš blok „čekej 1 sekundu“?', '', ['Aby šel pohyb sledovat, počítač je moc rychlý', 'Aby se program zastavil navždy', 'Aby se postava otočila', 'Aby se smazala'], 'Pauza zpomalí program.'],
      ['Který blok udělá plynulý pohyb na místo?', '', ['plachti 1 s na x: y:', 'jdi na x: y:', 'otoč se o 15 stupňů', 'čekej 1 s'], 'Plachtění je plynulé.'],
      ['Co udělá blok „nastav y na 100“?', '', ['Dá postavu do výšky 100', 'Posune ji o 100 doprava', 'Otočí ji o 100', 'Zvětší ji'], 'Nastav = přesná hodnota.'],
      ['V jakém pořadí se provádějí bloky scénáře?', '', ['Shora dolů', 'Zdola nahoru', 'Všechny najednou', 'Náhodně'], 'Shora dolů.']
    ]
  };
};
