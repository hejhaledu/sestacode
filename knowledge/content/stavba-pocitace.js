/* Knowledge – 6. ročník – Stavba počítače */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['stavba-pocitace'] = K => {
  const c = K.c;
  const box = (x, y, w, h, fill, t, sub) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+fill+'" stroke="'+c.text2+'" stroke-width="1.2"/>' +
    '<text x="'+(x + w / 2)+'" y="'+(y + h / 2 + (sub ? -2 : 4))+'" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1F2328">'+t+'</text>' + (sub ? '<text x="'+(x + w / 2)+'" y="'+(y + h / 2 + 12)+'" font-size="9.5" text-anchor="middle" fill="#424A53">'+sub+'</text>' : '');
  const mb = '<svg class="kn-fig" style="max-width:520px;margin:0 auto" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<rect x="10" y="10" width="270" height="230" rx="8" fill="#CFE8D5" stroke="#1F7A33" stroke-width="2"/><text x="20" y="28" font-size="11" font-weight="700" fill="#1F7A33">základní deska</text>' +
    box(30, 40, 80, 64, '#E8EAED', 'procesor', 'CPU') + box(36, 112, 68, 22, '#9BB8F0', 'chladič', '') +
    box(130, 40, 18, 110, '#7FB3E6', '', '') + box(154, 40, 18, 110, '#7FB3E6', '', '') + '<text x="151" y="166" font-size="11" font-weight="700" text-anchor="middle" fill="#1F2328">RAM</text>' +
    box(30, 180, 230, 40, '#3A3F47', '', '') + '<text x="145" y="205" font-size="11.5" font-weight="700" text-anchor="middle" fill="#fff">grafická karta (GPU)</text>' +
    box(190, 40, 76, 40, '#FFE08A', 'SSD', 'disk M.2') +
    box(296, 20, 94, 80, '#D0D4DA', 'zdroj', 'napájení') + box(296, 130, 94, 60, '#BFDDF7', 'ventilátor', 'chlazení') + '</svg>';
  return {
    lead: 'Uvnitř počítačové skříně je několik dílů, které spolupracují. Každý má svou úlohu – jeden počítá, jiný si pamatuje, další ukládá.',
    sections: [
      { title: 'Co je uvnitř',
        html: mb +
          K.table(['Součástka', 'Co dělá', 'Přirovnání'], [
            ['<b>Základní deska</b>', 'propojuje všechny díly, jsou na ní zasunuté', 'silnice, po kterých jezdí data'],
            ['<b>Procesor (CPU)</b>', 'provádí výpočty a pokyny programů', 'mozek'],
            ['<b>Operační paměť (RAM)</b>', 'drží to, na čem se právě pracuje; po vypnutí se vymaže', 'pracovní stůl'],
            ['<b>Disk (SSD)</b>', 'trvale ukládá soubory a programy; po vypnutí data zůstanou', 'knihovna / skříň'],
            ['<b>Grafická karta (GPU)</b>', 'počítá obraz pro monitor, hlavně ve hrách a 3D', 'malíř'],
            ['<b>Zdroj</b>', 'převádí elektřinu ze zásuvky pro všechny díly', 'srdce, které dává energii'],
            ['<b>Chlazení</b>', 'ventilátory a chladiče odvádějí teplo z procesoru a grafiky', 'větrák']
          ]) },
      { title: 'RAM a SSD: jaký je rozdíl',
        html:
          K.vs(['RAM – operační paměť', ['velmi rychlá', 'dočasná: po vypnutí se vymaže', 'menší, např. 8–16 GB', 'víc RAM = víc otevřených programů naráz']],
               ['SSD – disk', ['pomalejší než RAM, ale rychlý', 'trvalá: data zůstanou i bez proudu', 'větší, např. 512 GB', 'víc místa = víc souborů']]) +
          '<p>Když otevřeš soubor, procesor ho načte ze <b>SSD</b> do <b>RAM</b> a pracuje s ním tam. Proto je nutné práci <b>uložit</b>: uložení zapíše změny z RAM zpět na disk. Když vypadne proud před uložením, změny v RAM se ztratí.</p>' +
          K.note('Starší počítače mívají místo SSD pevný disk HDD s otáčejícími se kotouči. Je pomalejší a citlivější na otřesy, ale levnější.') },
      { title: 'Jednotky',
        html: K.cards([['GHz', 'Gigahertz', 'rychlost (takt) procesoru, např. 3,5 GHz'], ['GB', 'Gigabajt', 'velikost paměti RAM a disku; 1 GB = 1024 MB'], ['TB', 'Terabajt', '1 TB = 1024 GB, velké disky']]) }
    ],
    map: { label: 'Stavba počítače', kids: [
      { label: 'Počítá', kids: [{ label: 'procesor CPU' }, { label: 'grafická karta GPU' }] },
      { label: 'Pamatuje', kids: [{ label: 'RAM dočasně' }, { label: 'SSD trvale' }, { label: 'uložit = z RAM na disk' }] },
      { label: 'Propojuje a napájí', kids: [{ label: 'základní deska' }, { label: 'zdroj' }] },
      { label: 'Chladí', kids: [{ label: 'ventilátor' }, { label: 'chladič' }] }
    ]},
    quiz: [
      ['Která součástka propojuje všechny díly počítače?', '', ['Základní deska', 'Procesor', 'Zdroj', 'Ventilátor'], 'Na desce jsou díly zasunuté.'],
      ['Co dělá procesor (CPU)?', '', ['Provádí výpočty a pokyny programů', 'Trvale ukládá soubory', 'Dodává elektřinu', 'Chladí'], 'Procesor je mozek počítače.'],
      ['K čemu je operační paměť RAM?', '', ['Drží to, na čem se právě pracuje', 'Trvale ukládá fotky', 'Převádí elektřinu', 'Kreslí obraz'], 'RAM = pracovní stůl.'],
      ['Co se stane s obsahem RAM po vypnutí?', '', ['Vymaže se', 'Zůstane', 'Uloží se do cloudu', 'Vytiskne se'], 'RAM je dočasná.'],
      ['K čemu je SSD?', '', ['Trvale ukládá soubory a programy', 'Počítá obraz', 'Chladí procesor', 'Propojuje díly'], 'SSD je disk.'],
      ['Zůstanou data na SSD po vypnutí?', '', ['Ano', 'Ne', 'Jen polovina', 'Jen obrázky'], 'Disk je trvalé úložiště.'],
      ['Která paměť je rychlejší?', '', ['RAM', 'SSD', 'Obě stejně', 'HDD'], 'RAM je nejrychlejší.'],
      ['Proč musíš práci uložit?', '', ['Uložení zapíše změny z RAM na disk', 'Aby se zrychlil procesor', 'Aby se vypnul počítač', 'Kvůli grafické kartě'], 'Neuložené změny jsou jen v RAM.'],
      ['Co se stane s neuloženou prací při výpadku proudu?', '', ['Ztratí se, byla jen v RAM', 'Zůstane na disku', 'Uloží se sama vždy', 'Vytiskne se'], 'RAM bez proudu nic neudrží.'],
      ['K čemu víc RAM?', '', ['Víc otevřených programů naráz', 'Víc místa na fotky natrvalo', 'Hlasitější zvuk', 'Větší monitor'], 'RAM drží běžící programy.'],
      ['Co počítá grafická karta (GPU)?', '', ['Obraz pro monitor, hlavně ve hrách a 3D', 'Ukládá soubory', 'Napájí počítač', 'Připojuje internet'], 'GPU = obraz.'],
      ['Co dělá zdroj?', '', ['Převádí elektřinu ze zásuvky pro díly počítače', 'Ukládá data', 'Počítá', 'Chladí'], 'Zdroj = napájení.'],
      ['K čemu je chlazení?', '', ['Odvádí teplo z procesoru a grafiky', 'Ukládá data', 'Zrychluje internet', 'Napájí monitor'], 'Díly se zahřívají.'],
      ['Které přirovnání patří k RAM?', '', ['Pracovní stůl', 'Knihovna', 'Mozek', 'Větrák'], 'Na stole máš rozdělanou práci.'],
      ['Které přirovnání patří k disku?', '', ['Knihovna / skříň', 'Pracovní stůl', 'Mozek', 'Malíř'], 'Disk uchovává natrvalo.'],
      ['V jakých jednotkách se udává rychlost procesoru?', '', ['GHz', 'GB', 'TB', 'cm'], 'Takt v gigahertzech.'],
      ['V jakých jednotkách je velikost RAM?', '', ['GB', 'GHz', 'W', 'km'], 'Paměť se měří v gigabajtech.'],
      ['Kolik GB je 1 TB?', '', ['1024 GB', '10 GB', '100 GB', '1 GB'], '1 TB = 1024 GB.'],
      ['Jak se jmenuje starší typ disku s otáčejícími se kotouči?', '', ['HDD', 'SSD', 'RAM', 'GPU'], 'Pevný disk HDD.'],
      ['Proč je SSD lepší než HDD?', '', ['Je rychlejší a odolnější proti otřesům', 'Je levnější', 'Je hlučnější', 'Má kotouče'], 'SSD nemá pohyblivé části.']
    ]
  };
};
