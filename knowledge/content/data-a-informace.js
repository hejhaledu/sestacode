/* Knowledge – 4. ročník – Data a informace */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['data-a-informace'] = K => {
  const T = [['Hráč', 'Skóre'], ['Ema', 12], ['Ondra', 18], ['Sára', 9], ['Max', 15]];
  return {
    lead: 'Kolem nás je spousta údajů: čísla, slova, obrázky. Když je uspořádáme, dozvíme se z nich něco nového – získáme informaci.',
    sections: [
      { title: 'Údaj a informace',
        html:
          K.vs(['Údaj (data)', ['jednotlivý záznam: <b>12</b>, <b>Ema</b>, fotka', 'sám o sobě nám moc neřekne', 'zapisujeme, měříme, sbíráme']],
               ['Informace', ['údaje, kterým rozumíme', '„Ema získala 12 bodů.“', 'něco nového se dozvíme']]) +
          '<p>Samotné číslo <b>12</b> nic neříká. Teprve když víme, že je to <b>skóre Emy ve hře</b>, je z něj informace.</p>' },
      { title: 'Druhy údajů',
        html:
          K.cards([
            ['123', 'Číslo', 'skóre, věk, teplota – dá se s ním počítat'],
            ['abc', 'Text', 'jméno, město, název hry'],
            ['IMG', 'Obrázek', 'fotka, kresba, mapa'],
            ['♪', 'Zvuk a video', 'nahrávka, film']
          ], 4) },
      { title: 'Tabulka',
        html:
          '<div class="kn-two">' + K.xl({ cols: ['A', 'B'], rows: T, hl: 'B2:B5' }) +
          '<p><b>Tabulka</b> uspořádá údaje do <b>řádků</b> a <b>sloupců</b>. První řádek je <b>záhlaví</b>: říká, co je v kterém sloupci. Každý další řádek patří jednomu hráči. V tabulce se rychle najde, co hledáš.</p></div>' },
      { title: 'Třídění a hledání nejvyššího skóre',
        html:
          '<p><b>Třídit</b> (řadit) znamená seřadit údaje podle nějakého pravidla. Čísla od největšího k nejmenšímu je řazení <b>sestupně</b>, od nejmenšího k největšímu <b>vzestupně</b>. Slova řadíme podle abecedy.</p>' +
          '<div class="kn-two">' + K.xl({ cols: ['A', 'B'], rows: [['Hráč', 'Skóre'], ['Ondra', 18], ['Max', 15], ['Ema', 12], ['Sára', 9]], hl: 'B2', sel: 'B2' }) +
          K.bars({ items: T.slice(1), title: 'Skóre hráčů' }) + '</div>' +
          '<p>Po seřazení sestupně je <b>nejvyšší skóre</b> hned nahoře: vyhrál Ondra s 18 body. V grafu je nejvyšší sloupec. Při třídění se musí přesunout celý řádek, aby jméno zůstalo u svého skóre.</p>' }
    ],
    map: { label: 'Data a informace', kids: [
      { label: 'Údaj', kids: [{ label: 'jednotlivý záznam' }, { label: 'sám nic neřekne' }, { label: 'číslo, text, obrázek' }] },
      { label: 'Informace', kids: [{ label: 'údaj, kterému rozumím' }, { label: 'dozvím se nové' }] },
      { label: 'Tabulka', kids: [{ label: 'řádky' }, { label: 'sloupce' }, { label: 'záhlaví nahoře' }] },
      { label: 'Třídění', kids: [{ label: 'sestupně = od největšího' }, { label: 'vzestupně = od nejmenšího' }, { label: 'abeceda' }, { label: 'celý řádek' }] }
    ]},
    quiz: [
      ['Co je údaj?', '', ['Jednotlivý záznam, např. číslo nebo jméno', 'Celý počítač', 'Program na kreslení', 'Druh tabulky'], 'Údaj je jeden záznam.'],
      ['Kdy se z údaje stane informace?', '', ['Když mu rozumíme a něco se z něj dozvíme', 'Když ho smažeme', 'Když ho vytiskneme', 'Nikdy'], 'Informace má pro nás význam.'],
      ['Co ti řekne samotné číslo 12?', '', ['Skoro nic, nevím, k čemu patří', 'Že Ema vyhrála', 'Teplotu venku', 'Kolik je hodin'], 'Bez souvislosti číslo nic neříká.'],
      ['Která věta je informace?', '', ['Ema získala ve hře 12 bodů.', '12', 'Ema', 'body'], 'Informace má souvislost.'],
      ['Který údaj je číslo?', '', ['Teplota 21', 'Jméno Sára', 'Město Praha', 'Fotka psa'], 'S číslem se dá počítat.'],
      ['Který údaj je text?', '', ['Název hry', 'Skóre 15', 'Věk 10', 'Teplota 5'], 'Jména a názvy jsou text.'],
      ['S jakým údajem se dá počítat?', '', ['S číslem', 'S textem', 'S fotkou', 'Se zvukem'], 'Počítat jde s čísly.'],
      ['Jak tabulka uspořádá údaje?', '', ['Do řádků a sloupců', 'Do kruhu', 'Náhodně', 'Do jedné věty'], 'Tabulka má řádky a sloupce.'],
      ['Co je záhlaví tabulky?', '', ['První řádek, který říká, co je v kterém sloupci', 'Poslední řádek', 'Největší číslo', 'Název souboru'], 'Záhlaví popisuje sloupce.'],
      ['Komu patří jeden řádek v tabulce hráčů?', K.xl({ cols: ['A', 'B'], rows: T, sm: true }), ['Jednomu hráči', 'Všem hráčům', 'Jen záhlaví', 'Nikomu'], 'Každý řádek je jeden hráč.'],
      ['Co znamená třídit údaje?', '', ['Seřadit je podle pravidla', 'Smazat je', 'Vytisknout je', 'Přejmenovat je'], 'Třídění = řazení.'],
      ['Jak se řadí čísla od největšího k nejmenšímu?', '', ['Sestupně', 'Vzestupně', 'Podle abecedy', 'Náhodně'], 'Sestupně = dolů od největšího.'],
      ['Jak se řadí čísla od nejmenšího k největšímu?', '', ['Vzestupně', 'Sestupně', 'Podle barev', 'Pozpátku abecedy'], 'Vzestupně = nahoru od nejmenšího.'],
      ['Jak se řadí jména?', '', ['Podle abecedy', 'Podle velikosti čísla', 'Podle barvy', 'Nedají se řadit'], 'Text řadíme abecedně.'],
      ['Kdo má nejvyšší skóre?', K.xl({ cols: ['A', 'B'], rows: T, sm: true }), ['Ondra', 'Ema', 'Sára', 'Max'], 'Ondra má 18, to je nejvíc.'],
      ['Kde je nejvyšší skóre po seřazení sestupně?', '', ['Hned nahoře', 'Úplně dole', 'Uprostřed', 'Zmizí'], 'Sestupně = největší první.'],
      ['Jak poznáš v grafu nejvyšší skóre?', '', ['Je to nejvyšší sloupec', 'Je to nejnižší sloupec', 'Má jméno na A', 'Nepoznám'], 'Výška sloupce ukazuje hodnotu.'],
      ['Proč se při třídění musí přesunout celý řádek?', '', ['Aby jméno zůstalo u svého skóre', 'Aby se tabulka smazala', 'Aby byla barevná', 'Nemusí'], 'Jinak by se údaje pomíchaly.'],
      ['Kdo má nejnižší skóre?', K.xl({ cols: ['A', 'B'], rows: T, sm: true }), ['Sára', 'Ondra', 'Max', 'Ema'], 'Sára má 9 bodů.'],
      ['Co je obrázek, fotka nebo mapa?', '', ['Také údaj (data)', 'Hardware', 'Záhlaví', 'Program'], 'Obrázky jsou jeden z druhů údajů.']
    ]
  };
};
