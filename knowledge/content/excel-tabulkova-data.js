/* Knowledge – 7. ročník – Excel • tabulková data */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['excel-tabulkova-data'] = K => {
  const R = [['Jméno', 'Třída', 'Body'], ['Anna', '7.A', 42], ['Petr', '7.B', 35], ['Eva', '7.A', 50], ['Tomáš', '7.B', 28], ['Klára', '7.A', 45]];
  return {
    lead: 'Excel je tabulkový procesor. Údaje v něm uspořádáš do řádků a sloupců, seřadíš je, vyfiltruješ a později s nimi budeš počítat.',
    sections: [
      { title: 'Sešit, list, řádek, sloupec, buňka',
        html:
          '<div class="kn-two">' + K.xl({ cols: ['A', 'B', 'C'], rows: R, sel: 'C4', formula: '50', hl: 'A2:C2' }) +
          K.terms([
            ['Sešit', 'celý soubor Excelu (.xlsx)'],
            ['List', 'jedna tabulka v sešitu, záložky dole (List1, List2…)'],
            ['Sloupec', 'svislý, označený <b>písmenem</b> A, B, C…'],
            ['Řádek', 'vodorovný, označený <b>číslem</b> 1, 2, 3…'],
            ['Buňka', 'průsečík sloupce a řádku; sem píšeš jeden údaj']
          ]) + '</div>' },
      { title: 'Adresa a oblast',
        html:
          '<p><b>Adresa buňky</b> je písmeno sloupce a číslo řádku: <b>C4</b> je buňka ve sloupci C a řádku 4. Adresu vybrané buňky vidíš vlevo nad tabulkou v <b>poli názvů</b>. <b>Oblast</b> je obdélník buněk zapsaný adresou levého horního a pravého dolního rohu s dvojtečkou: <b>A2:C2</b> je celý druhý řádek tabulky, <b>C2:C6</b> všechny body.</p>' +
          K.note('Nejdřív písmeno, potom číslo: C4, ne 4C.') },
      { title: 'Datové typy',
        html:
          K.table(['Typ', 'Příklad', 'Jak ho Excel pozná'], [
            ['<b>Číslo</b>', '42, 3,5', 'zarovná ho <b>doprava</b>, dá se s ním počítat; desetinná čárka'],
            ['<b>Text</b>', 'Anna, 7.A', 'zarovná ho <b>doleva</b>'],
            ['<b>Datum</b>', '14. 12. 2026', 'je to vlastně číslo, dá se řadit a odčítat'],
            ['<b>Procento</b>', '25 %', 'číslo 0,25 zobrazené jako procento']
          ]) +
          K.note('Když je číslo zarovnané doleva, Excel ho bere jako text (třeba kvůli mezeře nebo tečce místo čárky) a nebude s ním počítat.', 'warn') },
      { title: 'Řazení a filtr',
        html:
          '<p><b>Řazení</b>: klikni do sloupce Body a zvol Data → <b>Seřadit od největšího k nejmenšímu</b>. Excel přesune <b>celé řádky</b>, takže body zůstanou u správného jména. Nikdy neřaď jen jeden označený sloupec – údaje by se pomíchaly.</p>' +
          '<div class="kn-two">' + K.xl({ cols: ['A', 'B', 'C'], rows: [R[0], R[3], R[5], R[1], R[2], R[4]], hl: 'C2' }) +
          '<p><b>Filtr</b> (Data → Filtr) přidá do záhlaví šipky. Šipkou ve sloupci Třída vybereš jen <b>7.A</b> a ostatní řádky se <b>skryjí</b> – nesmažou. Zrušením filtru se zase ukážou.</p></div>' +
          K.note('Tabulka potřebuje jeden řádek záhlaví a žádné prázdné řádky uprostřed, jinak řazení a filtr nevezmou celou tabulku.') }
    ],
    map: { label: 'Excel • tabulková data', kids: [
      { label: 'Stavba', kids: [{ label: 'sešit .xlsx' }, { label: 'list' }, { label: 'řádek = číslo' }, { label: 'sloupec = písmeno' }] },
      { label: 'Adresy', kids: [{ label: 'buňka C4' }, { label: 'oblast A2:C2' }, { label: 'pole názvů' }] },
      { label: 'Datové typy', kids: [{ label: 'číslo vpravo' }, { label: 'text vlevo' }, { label: 'datum' }, { label: 'procento' }] },
      { label: 'Práce s daty', kids: [{ label: 'řazení celých řádků' }, { label: 'filtr skryje řádky' }, { label: 'záhlaví bez mezer' }] }
    ]},
    quiz: [
      ['Co je sešit v Excelu?', '', ['Celý soubor Excelu', 'Jedna buňka', 'Jeden řádek', 'Graf'], 'Sešit = soubor .xlsx.'],
      ['Co je list?', '', ['Jedna tabulka v sešitu', 'Celý soubor', 'Jedna buňka', 'Funkce'], 'Listy jsou záložky dole.'],
      ['Jak jsou označené sloupce?', '', ['Písmeny', 'Čísly', 'Barvami', 'Nejsou označené'], 'A, B, C…'],
      ['Jak jsou označené řádky?', '', ['Čísly', 'Písmeny', 'Jmény', 'Nejsou označené'], '1, 2, 3…'],
      ['Co je buňka?', '', ['Průsečík sloupce a řádku', 'Celý list', 'Záhlaví', 'Graf'], 'Do buňky píšeš jeden údaj.'],
      ['Jakou adresu má buňka ve sloupci C a řádku 4?', '', ['C4', '4C', 'C:4', 'R4C3'], 'Písmeno, potom číslo.'],
      ['Kde vidíš adresu vybrané buňky?', '', ['V poli názvů vlevo nad tabulkou', 'V záhlaví', 'Na listu dole', 'Nikde'], 'Pole názvů.'],
      ['Co je oblast A2:C2?', '', ['Buňky A2, B2 a C2', 'Jen A2 a C2', 'Celý sloupec A', 'Buňka A2C2'], 'Oblast od rohu do rohu.'],
      ['Jak zapíšeš všechny body v tabulce (C2 až C6)?', K.xl({ cols: ['A', 'B', 'C'], rows: R, sm: true }), ['C2:C6', 'C2-C6', 'C2;C6', 'C:2-6'], 'Oblast s dvojtečkou.'],
      ['Jak Excel zarovná číslo?', '', ['Doprava', 'Doleva', 'Na střed', 'Nahoru'], 'Čísla jsou vpravo.'],
      ['Jak Excel zarovná text?', '', ['Doleva', 'Doprava', 'Na střed', 'Dolů'], 'Text je vlevo.'],
      ['Číslo je zarovnané doleva. Co to znamená?', '', ['Excel ho bere jako text a nebude s ním počítat', 'Je to největší číslo', 'Je správně', 'Je to datum'], 'Pozor na text místo čísla.'],
      ['Jaký oddělovač desetinných míst používá český Excel?', '', ['Čárku', 'Tečku', 'Středník', 'Mezeru'], '3,5 s čárkou.'],
      ['Co je ve skutečnosti datum v Excelu?', '', ['Číslo', 'Text', 'Obrázek', 'Funkce'], 'Proto jde řadit a odčítat.'],
      ['Jak se uloží 25 %?', '', ['Jako číslo 0,25 zobrazené v procentech', 'Jako text', 'Jako 25', 'Jako datum'], 'Procento je číslo.'],
      ['Co přesune Excel při řazení podle bodů?', '', ['Celé řádky', 'Jen sloupec bodů', 'Jen jména', 'Nic'], 'Body zůstanou u jména.'],
      ['Proč nesmíš řadit jen jeden označený sloupec?', '', ['Údaje by se pomíchaly', 'Excel to neumí', 'Smaže se list', 'Nevadí to'], 'Jména by nepatřila k bodům.'],
      ['Co udělá filtr s řádky, které nevyhovují?', '', ['Skryje je', 'Smaže je', 'Zabarví je', 'Přesune na jiný list'], 'Filtr skrývá, nemaže.'],
      ['Kde zapneš filtr?', '', ['Data → Filtr', 'Vložení → Obrázek', 'Soubor → Tisk', 'Domů → Písmo'], 'Filtr je na kartě Data.'],
      ['Co tabulka potřebuje, aby řazení a filtr fungovaly?', '', ['Jeden řádek záhlaví a žádné prázdné řádky uprostřed', 'Barevné buňky', 'Graf', 'Heslo'], 'Souvislá tabulka.']
    ]
  };
};
