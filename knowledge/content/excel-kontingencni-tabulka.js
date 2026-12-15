/* Knowledge – 8. ročník – Excel • kontingenční tabulka */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['excel-kontingencni-tabulka'] = K => {
  const SRC = [['Jméno', 'Třída', 'Kroužek'], ['Anna', '8.A', 'Robotika'], ['Petr', '8.B', 'Florbal'], ['Eva', '8.A', 'Florbal'], ['Tom', '8.A', 'Robotika'], ['Lea', '8.B', 'Robotika'], ['Jan', '8.B', 'Florbal'], ['Ema', '8.A', 'Robotika']];
  const piv = K.table(['Popisky řádků', 'Florbal', 'Robotika', 'Celkový součet'], [['<b>8.A</b>', '1', '3', '<b>4</b>'], ['<b>8.B</b>', '2', '1', '<b>3</b>'], ['<b>Celkový součet</b>', '<b>3</b>', '<b>4</b>', '<b>7</b>']]);
  return {
    lead: 'Kontingenční tabulka rychle shrne velkou tabulku: spočítá, sečte nebo zprůměruje údaje podle skupin. Místo ručního počítání stačí přetáhnout pole.',
    sections: [
      { title: 'Zdrojová data',
        html:
          '<div class="kn-two">' + K.xl({ cols: ['A', 'B', 'C'], rows: SRC, hl: 'A1:C1' }) +
          '<p><b>Zdrojová data</b> jsou obyčejná tabulka, ze které kontingenční tabulka počítá. Musí mít <b>jeden řádek záhlaví</b> (každý sloupec pojmenovaný), v každém řádku <b>jeden záznam</b> a <b>žádné prázdné řádky</b> ani sloučené buňky.</p></div>' +
          K.note('Data nejdřív převeď na tabulku (Vložení → Tabulka, nebo Ctrl + T). Nové řádky pak kontingenční tabulka po aktualizaci sama zahrne.') },
      { title: 'Vytvoření a pole',
        html:
          K.steps([['Klikni do dat', ''], ['Vložení', '→ Kontingenční tabulka'], ['Nový list', 'OK'], ['Přetáhni pole', 'do oblastí vpravo']]) +
          K.table(['Oblast v panelu', 'Co do ní dáš', 'Příklad'], [
            ['<b>Řádky</b>', 'podle čeho se dělí řádky', 'Třída'],
            ['<b>Sloupce</b>', 'podle čeho se dělí sloupce', 'Kroužek'],
            ['<b>Hodnoty</b>', 'co se počítá', 'Jméno → <b>Počet</b>'],
            ['<b>Filtry</b>', 'omezení celé tabulky', 'jen určitý ročník']
          ]) },
      { title: 'Výsledek: počet a součet',
        html:
          piv +
          '<p>Každé jméno se započítalo jednou, takže tabulka ukazuje <b>počet</b> žáků: v 8.A chodí 3 žáci na robotiku. Text se v Hodnotách automaticky <b>počítá</b>, čísla se <b>sčítají</b>. Výpočet změníš v Hodnotách → <b>Nastavení polí hodnot</b> (Součet, Počet, Průměr, Maximum).</p>' +
          '<p>Šipkou u Popisků řádků nebo polem ve <b>Filtrech</b> skryješ skupiny, které tě nezajímají.</p>' },
      { title: 'Aktualizace',
        html:
          '<p>Kontingenční tabulka se <b>sama nepřepočítá</b>, když změníš nebo doplníš zdrojová data. Klikni do ní a zvol <b>Aktualizovat</b> (karta Analýza kontingenční tabulky, nebo pravým tlačítkem → Aktualizovat; ' + K.keys(['Alt', 'F5']) + '). Pokud zdroj není převedený na tabulku a nový řádek je mimo původní oblast, musíš ještě <b>změnit zdroj dat</b>.</p>' +
          K.note('Do kontingenční tabulky nepiš ručně. Opravy dělej ve zdrojových datech a pak aktualizuj.', 'warn') }
    ],
    map: { label: 'Excel • kontingenční tabulka', kids: [
      { label: 'Zdroj', kids: [{ label: 'jedno záhlaví' }, { label: 'řádek = záznam' }, { label: 'bez prázdných řádků' }, { label: 'Ctrl + T tabulka' }] },
      { label: 'Pole', kids: [{ label: 'Řádky' }, { label: 'Sloupce' }, { label: 'Hodnoty' }, { label: 'Filtry' }] },
      { label: 'Výpočet', kids: [{ label: 'text = počet' }, { label: 'čísla = součet' }, { label: 'nastavení polí hodnot' }] },
      { label: 'Aktualizace', kids: [{ label: 'nepřepočítá se sama' }, { label: 'Aktualizovat' }, { label: 'opravy ve zdroji' }] }
    ]},
    quiz: [
      ['K čemu je kontingenční tabulka?', '', ['Shrne data podle skupin: počet, součet, průměr', 'Kreslí obrázky', 'Píše texty', 'Maže data'], 'Rychlé shrnutí.'],
      ['Co jsou zdrojová data?', '', ['Tabulka, ze které kontingenční tabulka počítá', 'Výsledek', 'Graf', 'Filtr'], 'Zdroj = podklad.'],
      ['Kolik řádků záhlaví má mít zdroj?', '', ['Jeden', 'Žádný', 'Tři', 'Libovolně'], 'Každý sloupec pojmenovaný.'],
      ['Co nesmí být ve zdrojových datech?', '', ['Prázdné řádky a sloučené buňky', 'Čísla', 'Text', 'Záhlaví'], 'Narušují rozsah.'],
      ['Kde vložíš kontingenční tabulku?', '', ['Vložení → Kontingenční tabulka', 'Domů → Písmo', 'Data → Filtr', 'Soubor → Tisk'], 'Karta Vložení.'],
      ['Do které oblasti dáš Třídu, aby každá třída měla svůj řádek?', '', ['Řádky', 'Hodnoty', 'Filtry', 'Sloupce'], 'Řádky dělí podle pole.'],
      ['Do které oblasti dáš pole, které se má počítat?', '', ['Hodnoty', 'Řádky', 'Sloupce', 'Filtry'], 'Hodnoty = výpočet.'],
      ['Co udělá Excel s textovým polem v Hodnotách?', '', ['Spočítá počet', 'Sečte ho', 'Zprůměruje ho', 'Smaže ho'], 'Text se počítá.'],
      ['Co udělá Excel s číselným polem v Hodnotách?', '', ['Sečte ho', 'Spočítá počet', 'Nic', 'Seřadí ho'], 'Čísla se sčítají.'],
      ['Jak změníš výpočet na průměr?', '', ['Hodnoty → Nastavení polí hodnot → Průměr', 'Přepíšu číslo ručně', 'Smažu tabulku', 'Data → Filtr'], 'Nastavení polí hodnot.'],
      ['Kolik žáků z 8.A chodí na robotiku?', '<div style="max-width:520px">' + piv + '</div>', ['3', '4', '1', '7'], 'Průsečík 8.A a Robotika.'],
      ['Kolik žáků je celkem v 8.B?', '<div style="max-width:520px">' + piv + '</div>', ['3', '4', '2', '7'], 'Celkový součet řádku 8.B.'],
      ['K čemu je oblast Filtry?', '', ['Omezí celou tabulku, např. na jeden ročník', 'Sečte čísla', 'Přidá řádek', 'Vytvoří graf'], 'Filtr celé tabulky.'],
      ['Přepočítá se kontingenční tabulka sama po změně dat?', '', ['Ne, musím ji aktualizovat', 'Ano, vždy', 'Jen v pátek', 'Jen grafy'], 'Ruční aktualizace.'],
      ['Jak ji aktualizuješ?', '', ['Pravým tlačítkem → Aktualizovat', 'Smažu a vytvořím znovu ručně', 'Ctrl + T', 'F7'], 'Aktualizovat (Alt + F5).'],
      ['Proč převést zdroj na tabulku (Ctrl + T)?', '', ['Nové řádky se po aktualizaci samy zahrnou', 'Kvůli barvám', 'Aby se nedala upravit', 'Není důvod'], 'Rozsah roste s daty.'],
      ['Co uděláš, když je nový řádek mimo původní oblast a zdroj není tabulka?', '', ['Změním zdroj dat', 'Nic', 'Přepíšu výsledek ručně', 'Smažu řádek'], 'Rozšířit zdroj.'],
      ['Kde opravíš chybný údaj?', '', ['Ve zdrojových datech a pak aktualizuji', 'Přímo v kontingenční tabulce', 'V grafu', 'Nikde'], 'Do výsledku se nepíše.'],
      ['Co znamená jeden řádek zdrojových dat?', '', ['Jeden záznam, např. jeden žák', 'Jednu třídu', 'Celou tabulku', 'Záhlaví'], 'Řádek = záznam.'],
      ['Kam dáš Kroužek, aby každý kroužek měl svůj sloupec?', '', ['Sloupce', 'Řádky', 'Hodnoty', 'Filtry'], 'Sloupce dělí vodorovně.']
    ]
  };
};
