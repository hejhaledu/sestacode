/* Knowledge – 9. ročník – Výzkum • zpracování dat */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['vyzkum-zpracovani-dat'] = K => {
  const R = [['ID', 'Ročník', 'Doprava'], [1, '7', 'pěšky'], [2, '8', 'autobus'], [3, '7', ''], [4, '9', 'autobus'], [2, '8', 'autobus'], [5, '6', 'Autobus ']];
  return {
    lead: 'Surová data z dotazníku obsahují chyby: prázdné odpovědi, dvojí odeslání, překlepy. Než začneš počítat, data vyčisti – jinak budou závěry špatně.',
    sections: [
      { title: 'Export a kontrola dat',
        html:
          '<div class="kn-two">' + K.xl({ cols: ['A', 'B', 'C'], rows: R, hl: 'A6:C6' }) +
          '<div><p>Data z Forms otevřeš v Excelu (<b>export do Excelu</b>). Nejdřív je projdi a hledej:</p>' +
          K.terms([
            ['Chybějící hodnota', 'prázdná odpověď (řádek 4) – respondent otázku přeskočil'],
            ['Duplicita', 'stejná odpověď odeslaná dvakrát (řádek 6 = řádek 3)'],
            ['Nejednotný zápis', '„Autobus “ s velkým písmenem a mezerou – Excel ho bere jako jinou kategorii']
          ]) + '</div></div>' +
          K.note('Původní export si nech beze změn a čisti v kopii listu. Když se spleteš, máš se k čemu vrátit.') },
      { title: 'Čištění',
        html:
          K.table(['Problém', 'Co s ním'], [
            ['duplicita', 'smaž druhý výskyt (Data → <b>Odebrat duplicity</b>, podle ID nebo času odeslání)'],
            ['chybějící hodnota', 'nevymýšlej ji; řádek pro tuto otázku nezapočítávej mezi <b>platné odpovědi</b>'],
            ['nejednotný zápis', 'sjednoť na jednu kategorii (Najít a nahradit, filtr)'],
            ['nesmyslná odpověď', 'např. věk 150 – vyřaď jako neplatnou']
          ]) +
          '<p><b>Platné odpovědi</b> jsou ty, které zbudou po vyčištění. Ze 6 řádků výše zbudou 4 platné odpovědi na dopravu (bez prázdné a bez duplicity).</p>' },
      { title: 'Kategorie, četnost, podíl, procenta',
        html:
          K.terms([
            ['Kategorie', 'skupina stejných odpovědí: pěšky, autobus, auto…'],
            ['Četnost', 'kolikrát se kategorie vyskytla (počet) – funkce <code>=COUNTIF(C:C;"autobus")</code> (název je stejný i v české verzi)'],
            ['Podíl', 'četnost ÷ počet platných odpovědí'],
            ['Procenta', 'podíl × 100 % (v Excelu formát Procenta)']
          ]) +
          K.table(['Kategorie', 'Četnost', 'Podíl', 'Procenta'], [['autobus', '24', '24 / 40 = 0,6', '<b>60 %</b>'], ['pěšky', '10', '10 / 40 = 0,25', '<b>25 %</b>'], ['auto', '6', '6 / 40 = 0,15', '<b>15 %</b>'], ['<b>celkem</b>', '<b>40</b>', '<b>1</b>', '<b>100 %</b>']]) +
          '<p>Procenta se počítají <b>z platných odpovědí</b>, ne ze všech odeslaných. Kontrola: součet procent u otázky s jednou odpovědí musí dát <b>100 %</b>. Pokud odpovídalo 40 lidí z 50, napiš to – výsledek pak čtenář správně posoudí.</p>' +
          K.note('U malého počtu odpovědí (např. 20) může jedna odpověď změnit výsledek o 5 %. Procenta zaokrouhluj na celá čísla a uváděj i počty.', 'warn') }
    ],
    map: { label: 'Výzkum • zpracování dat', kids: [
      { label: 'Kontrola', kids: [{ label: 'export do Excelu' }, { label: 'chybějící hodnota' }, { label: 'duplicita' }, { label: 'čistit v kopii' }] },
      { label: 'Čištění', kids: [{ label: 'Odebrat duplicity' }, { label: 'sjednotit zápis' }, { label: 'vyřadit nesmysly' }, { label: 'platné odpovědi' }] },
      { label: 'Výpočty', kids: [{ label: 'kategorie' }, { label: 'četnost COUNTIF' }, { label: 'podíl' }, { label: 'procenta' }] },
      { label: 'Kontrola výsledku', kids: [{ label: 'součet 100 %' }, { label: 'z platných odpovědí' }, { label: 'uvádět i počty' }] }
    ]},
    quiz: [
      ['Proč data z dotazníku čistit?', '', ['Obsahují chyby a závěry by byly špatně', 'Aby byla barevná', 'Není to potřeba', 'Kvůli velikosti souboru'], 'Čistá data = správné závěry.'],
      ['Kde začneš zpracovávat odpovědi z Forms?', '', ['V Excelu po exportu', 'Ve Wordu', 'V Malování', 'V Teams chatu'], 'Export do Excelu.'],
      ['Co je chybějící hodnota?', '', ['Prázdná odpověď – respondent otázku přeskočil', 'Nejvyšší číslo', 'Duplicita', 'Graf'], 'Prázdná buňka.'],
      ['Co je duplicita?', '', ['Stejná odpověď odeslaná dvakrát', 'Prázdná odpověď', 'Překlep', 'Procento'], 'Dvojí odeslání.'],
      ['Proč je „Autobus “ problém?', '', ['Excel ho bere jako jinou kategorii než „autobus“', 'Je moc dlouhý', 'Je to číslo', 'Není problém'], 'Nejednotný zápis.'],
      ['Kde budeš data čistit?', '', ['V kopii listu, originál nechám', 'Přímo v originálu bez zálohy', 'Ve Forms', 'Na papíře'], 'Bezpečnost dat.'],
      ['Jak odstraníš duplicity?', '', ['Data → Odebrat duplicity', 'Smažu celý list', 'Přidám řádky', 'Nic'], 'Nástroj Excelu.'],
      ['Co uděláš s chybějící hodnotou?', '', ['Nevymýšlím ji, nezapočítám ji mezi platné', 'Doplním odhad', 'Napíšu nulu', 'Napíšu „autobus“'], 'Nevymýšlet data.'],
      ['Co uděláš s odpovědí „věk 150“?', '', ['Vyřadím ji jako neplatnou', 'Nechám ji', 'Změním na 15', 'Zdvojím ji'], 'Nesmyslná hodnota.'],
      ['Co jsou platné odpovědi?', '', ['Odpovědi, které zbudou po vyčištění', 'Všechny odeslané', 'Jen první odpověď', 'Jen prázdné'], 'Základ výpočtů.'],
      ['Co je kategorie?', '', ['Skupina stejných odpovědí', 'Počet odpovědí', 'Procento', 'Graf'], 'Např. autobus.'],
      ['Co je četnost?', '', ['Kolikrát se kategorie vyskytla', 'Podíl v procentech', 'Prázdná odpověď', 'Název sloupce'], 'Počet.'],
      ['Kterou funkcí spočítáš, kolikrát je v sloupci „autobus“?', '', ['COUNTIF', 'SUMA', 'MAX', 'KDYŽ'], 'Počet podle podmínky.'],
      ['Jak spočítáš podíl?', '', ['Četnost ÷ počet platných odpovědí', 'Četnost × 100', 'Počet platných ÷ četnost', 'Sečtu všechny odpovědi'], 'Podíl.'],
      ['24 ze 40 platných odpovědí je autobus. Kolik je to procent?', '', ['60 %', '24 %', '40 %', '16 %'], '24 / 40 = 0,6.'],
      ['Z čeho se počítají procenta?', '', ['Z platných odpovědí', 'Ze všech odeslaných včetně prázdných', 'Z počtu otázek', 'Z počtu žáků ve škole'], 'Jen platné.'],
      ['Kolik musí dát součet procent u otázky s jednou odpovědí?', '', ['100 %', '50 %', '200 %', 'Libovolně'], 'Kontrola výpočtu.'],
      ['Proč uvádět i počty, nejen procenta?', '', ['U malého vzorku jedna odpověď hodně změní procento', 'Kvůli barvám', 'Procenta jsou zakázaná', 'Není důvod'], 'Čtenář posoudí váhu.'],
      ['O kolik procent změní výsledek jedna odpověď z 20?', '', ['5 %', '1 %', '20 %', '50 %'], '1 / 20 = 5 %.'],
      ['Ze 6 řádků je 1 prázdný a 1 duplicitní. Kolik je platných?', K.xl({ cols: ['A', 'B', 'C'], rows: R, sm: true }), ['4', '6', '5', '3'], '6 − 1 − 1.']
    ]
  };
};
