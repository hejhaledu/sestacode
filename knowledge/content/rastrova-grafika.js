/* Knowledge – 4. ročník – Rastrová grafika */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['rastrova-grafika'] = K => {
  const heart = ['..rr.rr..', '.rrrrrrr.', '.rrrrwrr.', '.rrrrrrr.', '..rrrrr..', '...rrr...', '....r....'];
  const map = { r: '#E5484D', w: '#FFB4B4' };
  return {
    lead: 'Fotka nebo obrázek z Malování se skládá z malinkých barevných čtverečků. Takovému obrázku říkáme rastrový.',
    sections: [
      { title: 'Pixel a mřížka',
        html:
          '<div class="kn-two">' + '<div style="display:flex;gap:18px;align-items:center;justify-content:center">' +
            K.pix(heart, map, { size: 6 }) + '<b style="font-size:22px;color:var(--muted)">→</b>' + K.pix(heart, map, { size: 22 }) + '</div>' +
          '<p><b>Pixel</b> je nejmenší bod obrázku, jeden barevný čtvereček. Pixely leží v pravidelné <b>mřížce</b> v řádcích a sloupcích. Když obrázek hodně <b>zvětšíš</b>, uvidíš jednotlivé čtverečky a obrázek bude „kostičkovaný“.</p></div>' +
          K.note('Slovo pixel vzniklo z anglického picture element = část obrázku.') },
      { title: 'Rozlišení',
        html:
          '<p><b>Rozlišení</b> říká, kolik pixelů má obrázek do šířky a do výšky, třeba <b>1920 × 1080</b>. Čím víc pixelů, tím víc detailů obrázek ukáže a tím je soubor větší.</p>' +
          K.vs(['Malé rozlišení', ['málo pixelů', 'při zvětšení kostičkuje', 'malý soubor']], ['Velké rozlišení', ['hodně pixelů', 'ostrý i ve velkém', 'větší soubor']]) },
      { title: 'Barvy: RGB a CMYK',
        html:
          '<div class="kn-two w40">' +
          '<svg class="kn-fig" style="max-width:200px;margin:0 auto" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif"><g style="mix-blend-mode:screen">' +
          '<rect width="200" height="180" fill="#000" rx="12"/><g style="isolation:isolate"><circle cx="78" cy="70" r="48" fill="#ff0000" style="mix-blend-mode:screen"/><circle cx="122" cy="70" r="48" fill="#00ff00" style="mix-blend-mode:screen"/><circle cx="100" cy="110" r="48" fill="#0000ff" style="mix-blend-mode:screen"/></g></g>' +
          '<text x="100" y="174" font-size="11" fill="#fff" text-anchor="middle">R + G + B = bílá</text></svg>' +
          '<p><b>RGB</b> jsou barvy světla na obrazovce: červená (Red), zelená (Green) a modrá (Blue). Světlo se sčítá, a když svítí všechny tři naplno, vznikne <b>bílá</b>.</p></div>' +
          K.vs(['RGB – obrazovka', ['červená, zelená, modrá', 'světlo se sčítá, všechny tři = <b>bílá</b>', 'monitor, telefon, televize']],
               ['CMYK – tisk', ['azurová (C), purpurová (M), žlutá (Y), <b>K = černá</b>', 'barvy inkoustu na papíře', 'barevná tiskárna']]) +
          '<p>Každý pixel na obrazovce svítí směsí červené, zelené a modré. Tiskárna naopak míchá inkousty CMYK. Proto obrázek vytištěný na papír může vypadat trochu jinak než na monitoru.</p>' },
      { title: 'Nástroje v Malování',
        html:
          K.cards([
            ['štětec', 'Štětec', 'Kreslí čáry volnou rukou, jako skutečný štětec.'],
            ['výplň', 'Výplň (plechovka)', 'Vybarví celou uzavřenou plochu jednou barvou.'],
            ['kapátko', 'Kapátko', 'Nasaje barvu z obrázku, abys mohl kreslit stejnou barvou.'],
            ['guma', 'Guma', 'Maže části obrázku.']
          ], 4) +
          K.note('Výplň vyteče do okolí, když tvar není uzavřený. Zkontroluj, že obrys nemá mezeru.', 'warn') +
          '<p>Obrázek z Malování ulož jako <b>PNG</b> (přípona <code>.png</code>). PNG uchová ostré hrany a přesné barvy pixelů, proto se hodí na kresby a ikony.</p>' }
    ],
    map: { label: 'Rastrová grafika', kids: [
      { label: 'Pixel', kids: [{ label: 'barevný čtvereček' }, { label: 'mřížka' }, { label: 'zvětšení = kostičky' }] },
      { label: 'Rozlišení', kids: [{ label: 'šířka × výška' }, { label: 'víc pixelů = víc detailů' }, { label: 'větší soubor' }] },
      { label: 'Barvy', kids: [{ label: 'RGB obrazovka' }, { label: 'R + G + B = bílá' }, { label: 'CMYK tisk' }] },
      { label: 'Nástroje', kids: [{ label: 'štětec' }, { label: 'výplň' }, { label: 'kapátko' }, { label: 'uložit jako PNG' }] }
    ]},
    quiz: [
      ['Co je pixel?', K.pix(heart, map, { size: 12 }), ['Nejmenší barevný bod (čtvereček) obrázku', 'Program na kreslení', 'Druh tiskárny', 'Přípona souboru'], 'Obrázek se skládá z pixelů.'],
      ['Jak jsou pixely v obrázku uspořádané?', '', ['V mřížce do řádků a sloupců', 'Náhodně', 'Do kruhu', 'Jen v jednom řádku'], 'Pixely tvoří mřížku.'],
      ['Co uvidíš, když rastrový obrázek hodně zvětšíš?', '', ['Jednotlivé čtverečky – obrázek kostičkuje', 'Více detailů', 'Nic se nezmění', 'Obrázek zmizí'], 'Zvětšením se ukážou pixely.'],
      ['Co je rozlišení?', '', ['Počet pixelů do šířky a výšky', 'Barva obrázku', 'Název obrázku', 'Velikost monitoru v cm'], 'Rozlišení = šířka × výška v pixelech.'],
      ['Obrázek s větším rozlišením má…', '', ['víc pixelů a víc detailů', 'méně pixelů', 'jen černobílé barvy', 'vždy menší soubor'], 'Víc pixelů = víc detailů a větší soubor.'],
      ['Co znamená zápis 1920 × 1080?', '', ['1920 pixelů do šířky a 1080 do výšky', 'Cenu obrázku', 'Počet barev', 'Rok vytvoření'], 'Rozlišení se píše šířka × výška.'],
      ['Které barvy tvoří RGB?', '', ['Červená, zelená, modrá', 'Azurová, purpurová, žlutá, černá', 'Bílá a černá', 'Oranžová a fialová'], 'RGB = Red, Green, Blue.'],
      ['Kde se používá RGB?', '', ['Na obrazovce monitoru a telefonu', 'Jen v barevné tiskárně', 'Na papíře', 'V gumě'], 'Obrazovka svítí barvami RGB.'],
      ['Co vznikne smícháním červeného, zeleného a modrého světla?', '', ['Bílá', 'Černá', 'Hnědá', 'Žádná barva'], 'Světlo se sčítá, všechny tři dají bílou.'],
      ['Kde se používá CMYK?', '', ['Při barevném tisku', 'Na monitoru', 'V reproduktorech', 'V klávesnici'], 'CMYK jsou barvy inkoustu.'],
      ['Co znamená K v CMYK?', '', ['Černá', 'Červená', 'Kapátko', 'Kostička'], 'K je černá barva inkoustu.'],
      ['Proč může vytištěný obrázek vypadat jinak než na monitoru?', '', ['Monitor míchá světlo RGB, tiskárna inkousty CMYK', 'Tiskárna je vždy rozbitá', 'Monitor nemá barvy', 'Papír má pixely'], 'Jiný způsob míchání barev.'],
      ['Který nástroj kreslí čáry volnou rukou?', '', ['Štětec', 'Výplň', 'Kapátko', 'Guma'], 'Štětec kreslí jako skutečný štětec.'],
      ['Co udělá výplň (plechovka)?', '', ['Vybarví celou uzavřenou plochu', 'Smaže obrázek', 'Nasaje barvu', 'Zvětší obrázek'], 'Výplň zalije plochu barvou.'],
      ['Proč výplň někdy vyteče do okolí?', '', ['Tvar není uzavřený, obrys má mezeru', 'Barva je moc tmavá', 'Obrázek je PNG', 'Myš je pomalá'], 'Výplň projde mezerou ven.'],
      ['K čemu je kapátko?', '', ['Nasaje barvu z obrázku', 'Maže pixely', 'Kreslí kruh', 'Ukládá obrázek'], 'Kapátko vybere barvu z obrázku.'],
      ['Který nástroj maže části obrázku?', '', ['Guma', 'Štětec', 'Kapátko', 'Výplň'], 'Guma maže.'],
      ['Jakou příponu má obrázek uložený jako PNG?', '', ['.png', '.docx', '.mp3', '.txt'], 'PNG obrázek má příponu .png.'],
      ['Proč se PNG hodí na kresby a ikony?', '', ['Uchová ostré hrany a přesné barvy pixelů', 'Je to zvukový soubor', 'Nejde vytisknout', 'Má nejméně barev'], 'PNG nemění barvy pixelů.'],
      ['Odkud pochází slovo pixel?', '', ['Z anglického picture element – část obrázku', 'Ze jména vynálezce', 'Z češtiny', 'Z názvu tiskárny'], 'Pixel = picture element.']
    ]
  };
};
