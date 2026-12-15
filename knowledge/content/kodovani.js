/* Knowledge – 4. ročník – Kódování */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['kodovani'] = K => {
  const leg = [['A', '1'], ['E', '2'], ['K', '3'], ['L', '4'], ['M', '5'], ['O', '6'], ['P', '7'], ['S', '8']];
  const legend = '<table class="kn-tbl" style="width:auto"><tr><th>Znak</th>'+leg.map(x => '<td style="text-align:center"><b>'+x[0]+'</b></td>').join('')+'</tr><tr><th>Kód</th>'+leg.map(x => '<td style="text-align:center">'+x[1]+'</td>').join('')+'</tr></table>';
  return {
    lead: 'Kódovat znamená zapsat zprávu jinými symboly podle dohodnutého pravidla. Kdo pravidlo zná, zprávu přečte.',
    sections: [
      { title: 'Znak, symbol a kód',
        html:
          K.terms([
            ['Znak', 'jedno písmeno, číslice nebo značka: A, 7, ?'],
            ['Symbol', 'obrázek nebo značka, která něco zastupuje: ♥, →, ☀'],
            ['Kód', 'domluvená náhrada znaků jinými znaky nebo symboly'],
            ['Legenda', 'tabulka, která říká, co který symbol znamená (klíč ke kódu)'],
            ['Posloupnost', 'symboly jdou v přesném pořadí jeden za druhým']
          ]) },
      { title: 'Kódování a dekódování',
        html:
          K.chain([['Zpráva', 'MAMKA'], ['Kódování', 'podle legendy'], ['Kód', '5 1 5 3 1'], ['Dekódování', 'podle legendy'], ['Zpráva', 'MAMKA']]) +
          '<p><b>Kódování</b> = převedu zprávu do kódu. <b>Dekódování</b> = převedu kód zpátky na zprávu. Obě strany musí mít <b>stejnou legendu</b>. Záleží i na <b>pořadí</b> symbolů: 1 5 dává jiné slovo než 5 1.</p>' +
          legend +
          '<p>Podle legendy se slovo <b>LES</b> zakóduje jako <b>4 2 8</b> a kód <b>7 6 4 2</b> přečteme jako <b>POLE</b>.</p>' },
      { title: 'Kódy kolem nás',
        html:
          K.cards([
            ['· –', 'Morseovka', 'písmena jako tečky a čárky, dají se vysílat světlem nebo zvukem'],
            ['▮▯▮', 'Čárový kód', 'na zboží, pokladna z něj přečte číslo výrobku'],
            ['QR', 'QR kód', 'čtverečky, telefon z nich přečte odkaz'],
            ['0 1', 'Počítač', 'vše ukládá jako jedničky a nuly (dvojková soustava)']
          ], 4) +
          K.note('I počítač kóduje: každé písmeno, které napíšeš, si uloží jako číslo. Obrázek je kód barev pixelů.') }
    ],
    map: { label: 'Kódování', kids: [
      { label: 'Pojmy', kids: [{ label: 'znak' }, { label: 'symbol' }, { label: 'kód' }, { label: 'legenda = klíč' }] },
      { label: 'Postup', kids: [{ label: 'kódování: zpráva → kód' }, { label: 'dekódování: kód → zpráva' }, { label: 'stejná legenda' }, { label: 'záleží na pořadí' }] },
      { label: 'Kódy kolem nás', kids: [{ label: 'Morseovka' }, { label: 'čárový kód' }, { label: 'QR kód' }] },
      { label: 'Počítač', kids: [{ label: 'jedničky a nuly' }, { label: 'písmeno = číslo' }] }
    ]},
    quiz: [
      ['Co znamená kódovat zprávu?', '', ['Zapsat ji jinými symboly podle pravidla', 'Smazat ji', 'Vytisknout ji', 'Přečíst ji nahlas'], 'Kódování = převod do kódu.'],
      ['Co je dekódování?', '', ['Převedení kódu zpátky na zprávu', 'Zapsání zprávy do kódu', 'Smazání legendy', 'Psaní na klávesnici'], 'Dekódovat = rozluštit.'],
      ['K čemu slouží legenda?', '', ['Říká, co který symbol znamená', 'Zdobí obrázek', 'Maže kód', 'Počítá body'], 'Legenda je klíč ke kódu.'],
      ['Co musí mít ten, kdo zprávu kóduje, a ten, kdo ji čte?', '', ['Stejnou legendu', 'Stejný počítač', 'Stejné jméno', 'Nic'], 'Bez stejné legendy zprávu nepřečte.'],
      ['Co je znak?', '', ['Jedno písmeno, číslice nebo značka', 'Celá kniha', 'Program', 'Monitor'], 'Znak je jeden symbol písma.'],
      ['Co je symbol?', '', ['Značka nebo obrázek, který něco zastupuje', 'Jen písmeno A', 'Tiskárna', 'Soubor'], 'Symbol něco zastupuje.'],
      ['Záleží v kódu na pořadí symbolů?', '', ['Ano, jiné pořadí dá jinou zprávu', 'Ne', 'Jen u čísel', 'Jen v pátek'], 'Kód je posloupnost.'],
      ['Jak se podle legendy zakóduje slovo LES?', K.table(['L', 'E', 'S'], [['4', '2', '8']]), ['4 2 8', '8 2 4', '4 8 2', '2 4 8'], 'L = 4, E = 2, S = 8.'],
      ['Jaké slovo je kód 7 6 4 2? (A=1 E=2 K=3 L=4 M=5 O=6 P=7 S=8)', '', ['POLE', 'LOPE', 'PEKL', 'POSE'], 'P = 7, O = 6, L = 4, E = 2.'],
      ['Jak se zakóduje slovo MAMKA? (A=1 K=3 M=5)', '', ['5 1 5 3 1', '1 5 1 3 5', '5 5 1 1 3', '3 1 5 1 5'], 'M A M K A = 5 1 5 3 1.'],
      ['Co je posloupnost?', '', ['Symboly v přesném pořadí jeden za druhým', 'Náhodná hromada symbolů', 'Druh obrázku', 'Tlačítko myši'], 'Posloupnost má dané pořadí.'],
      ['Jak zapisuje Morseovka písmena?', '', ['Tečkami a čárkami', 'Barvami', 'Obrázky zvířat', 'Jedničkami a nulami'], 'Morseovka = tečky a čárky.'],
      ['Kde najdeš čárový kód?', '', ['Na zboží v obchodě', 'Na monitoru', 'V Malování', 'Na myši'], 'Pokladna čte čárový kód zboží.'],
      ['Co přečte telefon z QR kódu?', '', ['Například odkaz na web', 'Teplotu', 'Heslo k účtu', 'Nic'], 'QR kód často nese odkaz.'],
      ['Jak počítač ukládá všechno, co zná?', '', ['Jako jedničky a nuly', 'Jako tečky a čárky', 'Jako obrázky', 'Jako zvuk'], 'Počítač používá dvojkovou soustavu.'],
      ['Jak si počítač uloží napsané písmeno?', '', ['Jako číslo', 'Jako fotku', 'Nijak', 'Jako zvuk'], 'Každé písmeno má své číslo.'],
      ['Co je kód?', '', ['Domluvená náhrada znaků jinými znaky nebo symboly', 'Druh myši', 'Plocha počítače', 'Velké písmeno'], 'Kód je domluva.'],
      ['Morseovka se dá vysílat…', '', ['světlem nebo zvukem', 'jen na papíře', 'jen v počítači', 'nijak'], 'Tečky a čárky jdou bliknout nebo pípnout.'],
      ['Kamarád ti poslal kód, ale nemáš legendu. Co se stane?', '', ['Zprávu nepřečtu', 'Přečtu ji snadno', 'Zpráva se sama přeloží', 'Smaže se'], 'Bez legendy nevím, co symboly znamenají.'],
      ['Co je obrázek pro počítač?', '', ['Kód barev pixelů', 'Kus papíru', 'Hardware', 'Legenda'], 'Obrázek je také zakódovaný.']
    ]
  };
};
