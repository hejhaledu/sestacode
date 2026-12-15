/* Knowledge – 5. ročník – Tinkercad • skládání těles */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['tinkercad-skladani-teles'] = K => {
  const c = K.c;
  const pendant = '<svg class="kn-fig" style="max-width:560px;margin:0 auto" viewBox="0 0 380 150" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<rect x="10" y="40" width="90" height="70" rx="12" fill="#E5484D"/><text x="55" y="130" font-size="12" text-anchor="middle" fill="'+c.text+'" font-weight="700">plné těleso</text>' +
    '<text x="118" y="80" font-size="22" fill="'+c.muted+'">+</text>' +
    '<circle cx="165" cy="75" r="16" fill="none" stroke="'+c.muted+'" stroke-width="2" stroke-dasharray="5 4"/><circle cx="165" cy="75" r="16" fill="'+c.muted+'" opacity=".25"/><text x="165" y="130" font-size="12" text-anchor="middle" fill="'+c.text+'" font-weight="700">otvor</text>' +
    '<text x="200" y="80" font-size="18" fill="'+c.muted+'">→ seskupit →</text>' +
    '<rect x="290" y="40" width="90" height="70" rx="12" fill="#E5484D"/><circle cx="310" cy="60" r="9" fill="'+c.bg+'"/><text x="335" y="130" font-size="12" text-anchor="middle" fill="'+c.text+'" font-weight="700">přívěsek s dírkou</text></svg>';
  return {
    lead: 'V Tinkercadu skládáš složitější modely z jednoduchých těles. Tělesa umíš spojit, vyříznout do nich díru a přesně je srovnat.',
    sections: [
      { title: 'Plné těleso a otvor',
        html:
          K.vs(['Plné těleso', ['má barvu', 'z něj je model', 'v nabídce Tvary je barevné']], ['Otvor', ['šedé průhledné (šrafované)', 'vyřízne díru do plného tělesa', 'každé těleso můžeš přepnout na Otvor v panelu Tvar']]) +
          '<p>Otvor sám nic nevyřízne. Díra vznikne až po <b>seskupení</b> otvoru s plným tělesem.</p>' + pendant },
      { title: 'Seskupení',
        html:
          '<p><b>Seskupit</b> = spojit vybraná tělesa do jednoho. Vyber tělesa (tažením rámečku nebo se Shiftem klikáním) a stiskni tlačítko <b>Seskupit</b> nebo ' + K.keys(['Ctrl', 'G']) + '. Plná tělesa se spojí a otvory z nich vyříznou díry. <b>Oddělit</b> skupinu jde zase zpět (' + K.keys(['Ctrl', 'Shift', 'G']) + ').</p>' +
          K.steps([['Plné těleso', 'kvádr přívěsku'], ['Otvor', 'válec jako díra'], ['Umísti', 'otvor do rohu, skrz celou výšku'], ['Seskupit', 'Ctrl + G']]) +
          K.note('Průchozí otvor musí být <b>vyšší</b> než těleso a projít celou jeho výškou. Jinak vznikne jen důlek a kroužek neprovlékneš.', 'warn') },
      { title: 'Zarovnání a duplikování',
        html:
          K.table(['Nástroj', 'K čemu', 'Jak'], [
            ['<b>Zarovnat</b>', 'srovná tělesa na střed nebo k okraji, třeba díru přesně doprostřed', 'vyber tělesa → Zarovnat (klávesa L) → klikni na černý bod'],
            ['<b>Duplikovat</b>', 'vytvoří přesnou kopii tělesa na stejném místě', K.keys(['Ctrl', 'D']) + ', kopii pak posuň'],
            ['<b>Výška</b>', 'jak vysoko těleso leží nad pracovní plochou', 'černá šipka nad tělesem nebo číslo při tažení'],
            ['<b>Rozměry</b>', 'přesná šířka, délka, výška v milimetrech', 'klikni na bílý úchyt a přepiš číslo']
          ]) +
          '<p>Když duplikuješ, posuneš kopii a znovu stiskneš Ctrl + D, Tinkercad zopakuje i posun. Tak rychle vyrobíš řadu stejných kroužků nebo zubů.</p>' }
    ],
    map: { label: 'Tinkercad • skládání těles', kids: [
      { label: 'Tělesa', kids: [{ label: 'plné = barevné' }, { label: 'otvor = šedé' }, { label: 'přepnout v panelu Tvar' }] },
      { label: 'Seskupení', kids: [{ label: 'Ctrl + G' }, { label: 'otvor vyřízne díru' }, { label: 'oddělit Ctrl + Shift + G' }] },
      { label: 'Přesnost', kids: [{ label: 'Zarovnat (L)' }, { label: 'rozměry v mm' }, { label: 'výška nad plochou' }] },
      { label: 'Duplikovat', kids: [{ label: 'Ctrl + D' }, { label: 'opakuje i posun' }, { label: 'řada stejných dílů' }] }
    ]},
    quiz: [
      ['Jakou barvu má v Tinkercadu otvor?', '', ['Šedou průhlednou', 'Červenou', 'Zelenou', 'Žádnou, je neviditelný'], 'Otvory jsou šedé.'],
      ['K čemu slouží otvor?', '', ['Vyřízne díru do plného tělesa', 'Obarví model', 'Smaže pracovní plochu', 'Zvětší model'], 'Otvor = díra.'],
      ['Kdy otvor opravdu vyřízne díru?', '', ['Až po seskupení s plným tělesem', 'Hned po vložení', 'Po uložení', 'Nikdy'], 'Bez seskupení se nic nevyřízne.'],
      ['Co znamená seskupit?', '', ['Spojit vybraná tělesa do jednoho', 'Smazat tělesa', 'Zkopírovat těleso', 'Otočit pohled'], 'Seskupení spojuje.'],
      ['Která zkratka seskupí tělesa?', '', ['Ctrl + G', 'Ctrl + D', 'Ctrl + S', 'Ctrl + Z'], 'G = group.'],
      ['Jak skupinu zase rozdělíš?', '', ['Oddělit, Ctrl + Shift + G', 'Ctrl + D', 'Smažu ji', 'Nejde to'], 'Oddělit vrátí tělesa.'],
      ['Jak vybereš víc těles najednou?', '', ['Tažením rámečku nebo klikáním se Shiftem', 'Dvojklikem na plochu', 'Klávesou L', 'Kolečkem'], 'Výběr více těles.'],
      ['Proč musí být průchozí otvor vyšší než těleso?', '', ['Aby prošel celou výškou, jinak vznikne jen důlek', 'Aby byl barevný', 'Aby se model uložil', 'Nemusí'], 'Otvor musí projít skrz.'],
      ['Jak udělat z tělesa otvor?', '', ['V panelu Tvar ho přepnu na Otvor', 'Smažu ho', 'Zmenším ho', 'Otočím ho'], 'Každé těleso jde přepnout na otvor.'],
      ['K čemu je nástroj Zarovnat?', '', ['Srovná tělesa na střed nebo k okraji', 'Spojí tělesa', 'Vytvoří kopii', 'Změní barvu'], 'Zarovnání = přesné srovnání.'],
      ['Která klávesa spustí Zarovnat?', '', ['L', 'G', 'D', 'S'], 'L = align.'],
      ['Jak umístíš díru přesně doprostřed přívěsku?', '', ['Vyberu obě tělesa a zarovnám je na střed', 'Odhadem okem', 'Zvětším díru', 'Otočím pohled'], 'Zarovnat to udělá přesně.'],
      ['Co udělá Duplikovat?', '', ['Vytvoří přesnou kopii tělesa', 'Smaže těleso', 'Seskupí tělesa', 'Vytvoří otvor'], 'Duplikát = kopie.'],
      ['Která zkratka duplikuje?', '', ['Ctrl + D', 'Ctrl + G', 'Ctrl + L', 'Ctrl + P'], 'D = duplicate.'],
      ['Kde se objeví kopie po Ctrl + D?', '', ['Na stejném místě jako originál', 'Na druhém konci plochy', 'V koši', 'V jiném projektu'], 'Kopii pak posuneš.'],
      ['Co se stane, když po duplikování a posunu znovu stiskneš Ctrl + D?', '', ['Tinkercad zopakuje i posun', 'Smaže se kopie', 'Seskupí se vše', 'Nic'], 'Tak vznikne řada stejných dílů.'],
      ['V jakých jednotkách jsou rozměry v Tinkercadu?', '', ['V milimetrech', 'V pixelech', 'V metrech', 'V bodech'], 'Rozměry jsou v mm.'],
      ['Jak zadáš přesný rozměr?', '', ['Kliknu na bílý úchyt a přepíšu číslo', 'Odhadnu ho', 'Napíšu do chatu', 'Zarovnám těleso'], 'Číslo u úchytu jde přepsat.'],
      ['Co určuje černá šipka nad tělesem?', '', ['Výšku nad pracovní plochou', 'Barvu', 'Šířku', 'Otvor'], 'Černá šipka zvedá těleso.'],
      ['Jak vyrobíš přívěsek s dírkou pro kroužek?', '', ['Plné těleso + průchozí otvor + seskupit', 'Jen plné těleso', 'Jen otvor', 'Duplikuji těleso'], 'Postup: těleso, otvor, seskupení.']
    ]
  };
};
