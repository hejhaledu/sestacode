/* =====================================================================
   Knowledge – 7. ročník – Excel • funkce
   Článek (1 strana A4), myšlenková mapa a 20 kvízových otázek.
   Kvíz: [otázka, náhled (HTML nebo ''), [správná, špatná, špatná, špatná], vysvětlení]
   Správná odpověď je vždy první, v aplikaci se možnosti zamíchají.
   Pomocníci K.* (tabulka Excelu, graf, schéma) jsou v knowledge/index.html.
   Excel je česká verze: SUMA, PRŮMĚR, KDYŽ, argumenty se oddělují středníkem.
   ===================================================================== */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['excel-funkce'] = K => {
  // Ukázková data: body žáků v testu
  const DATA = [['Anna', 42], ['Petr', 35], ['Eva', 50], ['Tomáš', 28], ['Klára', 45]];
  const head = ['Jméno', 'Body'];
  const rows = (extra = []) => [head.concat(extra.length ? [extra[0]] : []), ...DATA.map((r, i) => r.concat(extra.length ? [extra[i + 1]] : []))];
  const kdyz = ['Výsledek', ...DATA.map(r => r[1] >= 40 ? 'splněno' : 'nesplněno')];

  return {
    lead: 'Funkce je hotový nástroj Excelu. Sečte čísla, spočítá průměr nebo rozhodne podle podmínky.',
    sections: [
      { title: 'Jak se funkce zapisuje',
        html:
          '<div class="kn-two w46">' + K.anatomy([
            { t: '=', l: 'rovnítko', d: 'začátek vzorce' },
            { t: 'SUMA', l: 'název funkce', d: 'co se má spočítat' },
            { t: '(', l: '', d: '' },
            { t: 'B2:B6', l: 'argument', d: 'oblast buněk B2 až B6' },
            { t: ')', l: '', d: '' }
          ]) +
          '<p>Vzorec vždy začíná <b>rovnítkem</b>. Za ním je <b>název funkce</b> a v závorce <b>argumenty</b>, tedy čísla nebo buňky, se kterými funkce počítá. ' +
          'Dvojtečka označuje <b>oblast</b>: <code>B2:B6</code> jsou všechny buňky od B2 do B6. Víc argumentů oddělíš <b>středníkem</b>.</p></div>' },
      { title: 'Pět základních funkcí',
        html:
          '<div class="kn-two">' +
            K.bars({ items: DATA, avg: 40, title: 'Body žáků v testu (B2:B6)' }) +
            K.fns([
              ['=SUMA(B2:B6)', '200', 'sečte všechna čísla'],
              ['=PRŮMĚR(B2:B6)', '40', 'průměr: součet ÷ počet'],
              ['=MAX(B2:B6)', '50', 'největší číslo'],
              ['=MIN(B2:B6)', '28', 'nejmenší číslo'],
              ['=POČET(B2:B6)', '5', 'počet buněk s číslem']
            ]) +
          '</div>' },
      { title: 'Funkce KDYŽ rozhoduje',
        html:
          '<p>Funkce <b>KDYŽ</b> má tři argumenty: <b>podmínku</b>, co napsat, když podmínka <b>platí</b>, a co napsat, když <b>neplatí</b>. ' +
          'Text v argumentech patří do <b>uvozovek</b>. Žák splnil test, pokud má aspoň 40 bodů. Vzorec napíšeš do C2 a stáhneš dolů. Při kopírování se odkazy posouvají: o řádek dolů z B2 na B3, o sloupec doprava z B na C.</p>' +
          '<div class="kn-two w40">' +
            K.flow({ cond: 'B2 >= 40 ?', yes: '"splněno"', no: '"nesplněno"' }) +
            K.xl({ cols: ['A', 'B', 'C'], rows: rows(kdyz), sel: 'C2', formula: '=KDYŽ(B2>=40;"splněno";"nesplněno")', hl: 'B2', color: { C: kdyz.slice(1) } }) +
          '</div>' },
      { title: 'Na co si dát pozor',
        html: K.pits([
          ['Chybí rovnítko', 'V buňce zůstane jen text SUMA(B2:B6).', 'začni znakem <code>=</code>'],
          ['Čárka místo středníku', 'Excel vzorec nepřijme.', '<code>=KDYŽ(B2>=40;"ano";"ne")</code>'],
          ['Překlep nebo text bez uvozovek', 'Objeví se chyba <code>#NÁZEV?</code>', 'oprav název, text dej do <code>" "</code>'],
          ['Chybí závorka', 'Excel nabídne opravu vzorce.', 'každá <code>(</code> má svou <code>)</code>']
        ]) }
    ],
    map: { label: 'Excel • funkce', kids: [
      { label: 'Zápis funkce', kids: [
        { label: 'rovnítko =' }, { label: 'název funkce' }, { label: 'argumenty v závorce' }, { label: 'oblast B2:B6' }, { label: 'středník ; mezi argumenty' } ] },
      { label: 'Souhrnné funkce', kids: [
        { label: 'SUMA – součet' }, { label: 'PRŮMĚR – průměr' }, { label: 'MAX – největší' }, { label: 'MIN – nejmenší' }, { label: 'POČET – buňky s číslem' } ] },
      { label: 'Funkce KDYŽ', kids: [
        { label: 'podmínka B2>=40' }, { label: 'hodnota, když platí' }, { label: 'hodnota, když neplatí' }, { label: 'text v uvozovkách' }, { label: 'porovnání > < >= <= = <>' } ] },
      { label: 'Časté chyby', kids: [
        { label: 'chybí rovnítko' }, { label: 'čárka místo středníku' }, { label: '#NÁZEV? – neznámý název' }, { label: 'chybí závorka' } ] }
    ]},
    quiz: [
      ['Čím musí začínat každý vzorec v Excelu?', '',
        ['Rovnítkem =', 'Názvem funkce', 'Závorkou (', 'Uvozovkami "'],
        'Rovnítko řekne Excelu, že jde o vzorec. Bez něj zůstane v buňce obyčejný text.'],
      ['Co vypočítá vzorec =SUMA(B2:B6)?', '',
        ['Součet čísel v buňkách B2 až B6', 'Součet buněk B2 a B6', 'Průměr čísel v buňkách B2 až B6', 'Počet buněk od B2 do B6'],
        'SUMA sčítá a dvojtečka znamená oblast, tedy všechny buňky od B2 do B6 včetně.'],
      ['Která funkce spočítá průměr?', '',
        ['PRŮMĚR', 'SUMA', 'POČET', 'MAX'],
        'PRŮMĚR sečte čísla a vydělí je jejich počtem.'],
      ['Jaký výsledek dá vzorec =MAX(B2:B6)?', K.xl({ cols: ['A', 'B'], rows: rows(), hl: 'B2:B6', sel: 'B7', formula: '=MAX(B2:B6)', sm: true }),
        ['50', '28', '200', '5'],
        'MAX najde největší číslo v oblasti. Nejvíc bodů má Eva, 50.'],
      ['Jaký výsledek dá vzorec =MIN(B2:B6)?', K.xl({ cols: ['A', 'B'], rows: rows(), hl: 'B2:B6', sel: 'B7', formula: '=MIN(B2:B6)', sm: true }),
        ['28', '50', '35', '40'],
        'MIN najde nejmenší číslo v oblasti. Nejméně bodů má Tomáš, 28.'],
      ['Jaký výsledek dá vzorec =SUMA(B2:B6)?', K.xl({ cols: ['A', 'B'], rows: rows(), hl: 'B2:B6', sel: 'B7', formula: '=SUMA(B2:B6)', sm: true }),
        ['200', '40', '50', '5'],
        '42 + 35 + 50 + 28 + 45 = 200.'],
      ['Jaký výsledek dá vzorec =PRŮMĚR(B2:B6)?', K.xl({ cols: ['A', 'B'], rows: rows(), hl: 'B2:B6', sel: 'B7', formula: '=PRŮMĚR(B2:B6)', sm: true }),
        ['40', '200', '42', '45'],
        'Součet je 200 a čísel je 5. 200 ÷ 5 = 40.'],
      ['Co znamená zápis B2:B6?', '',
        ['Všechny buňky od B2 do B6', 'Jen buňky B2 a B6', 'Buňku B2 vydělenou B6', 'Sloupec B od řádku 6 dolů'],
        'Dvojtečka označuje oblast: B2, B3, B4, B5 a B6.'],
      ['Čím se v české verzi Excelu oddělují argumenty funkce?', '',
        ['Středníkem ;', 'Čárkou ,', 'Dvojtečkou :', 'Mezerou'],
        'V české verzi se argumenty oddělují středníkem, protože čárka slouží jako desetinná čárka.'],
      ['Co spočítá funkce POČET?', '',
        ['Kolik buněk v oblasti obsahuje číslo', 'Součet všech čísel', 'Kolik buněk je prázdných', 'Kolik buněk obsahuje text'],
        'POČET počítá jen buňky s číslem. Text a prázdné buňky přeskočí.'],
      ['Jaký výsledek dá vzorec =POČET(B2:B6)?', K.xl({ cols: ['A', 'B'], rows: [head, ['Anna', 42], ['Petr', 'chyběl'], ['Eva', 50], ['Tomáš', 28], ['Klára', 45]], hl: 'B2:B6', sel: 'B7', formula: '=POČET(B2:B6)', sm: true }),
        ['4', '5', '6', '165'],
        'Petr má místo čísla text „chyběl“, ten POČET nezapočítá. Čísla jsou ve 4 buňkách.'],
      ['Co je argument funkce?', '',
        ['Údaj v závorce, se kterým funkce počítá', 'Název funkce', 'Výsledek, který funkce vrátí', 'Chybové hlášení Excelu'],
        'Argumenty jsou v závorce za názvem funkce: čísla, buňky nebo oblasti.'],
      ['Kolik argumentů má funkce KDYŽ?', '',
        ['3 – podmínku, hodnotu pro pravdu a hodnotu pro nepravdu', '1 – jen podmínku', '2 – podmínku a výsledek', 'Libovolně mnoho'],
        'KDYŽ(podmínka; když platí; když neplatí).'],
      ['Co se zobrazí v buňce C2?', K.xl({ cols: ['A', 'B', 'C'], rows: [['Jméno', 'Body', 'Výsledek'], ['Petr', 35, '']], hl: 'B2', sel: 'C2', formula: '=KDYŽ(B2>=40;"splněno";"nesplněno")', sm: true }),
        ['nesplněno', 'splněno', 'NEPRAVDA', '35'],
        '35 není větší ani rovno 40, podmínka neplatí, a proto se zobrazí třetí argument: nesplněno.'],
      ['Proč je ve vzorci =KDYŽ(B2>=40;"ano";"ne") slovo ano v uvozovkách?', '',
        ['Aby Excel poznal, že jde o text', 'Aby se slovo zobrazilo tučně', 'Uvozovky tam být nemusí', 'Aby se slovo sečetlo'],
        'Text bez uvozovek by Excel bral jako název a ukázal by chybu #NÁZEV?.'],
      ['Který vzorec správně sečte buňky B2 až B6?', '',
        ['=SUMA(B2:B6)', 'SUMA(B2:B6)', '=SUMA B2:B6', '=SUMA(B2-B6)'],
        'Potřebuješ rovnítko, název funkce a oblast v závorce. B2-B6 by od sebe dvě buňky odečetlo.'],
      ['V buňce B7 je =SUMA(B2:B6). Co bude v C7, když vzorec zkopíruješ o buňku doprava?', K.xl({ cols: ['A', 'B', 'C'], rows: [['Jméno', 'Test 1', 'Test 2'], ['Anna', 42, 38], ['Petr', 35, 41], ['Eva', 50, 47], ['Tomáš', 28, 33], ['Klára', 45, 40]], hl: 'B2:B6', sel: 'B7', formula: '=SUMA(B2:B6)', sm: true }),
        ['=SUMA(C2:C6)', '=SUMA(B2:B6)', '=SUMA(C2:B6)', '=SUMA(B3:B7)'],
        'Odkazy se při kopírování posunou stejně jako vzorec: o jeden sloupec doprava, z B na C.'],
      ['Co znamená chyba #NÁZEV?', '',
        ['Excel nezná název ve vzorci, nejčastěji je v něm překlep', 'Ve vzorci se dělí nulou', 'Buňka je příliš úzká', 'Vzorec je správně'],
        'Například =SUMMA(B2:B6) nebo text bez uvozovek vrátí #NÁZEV?.'],
      ['Který zápis znamená „větší nebo rovno“?', '',
        ['>=', '=>', '<>', '>'],
        'V Excelu se píše nejdřív znaménko > a pak =. Zápis <> znamená „není rovno“.'],
      ['Co se zobrazí v buňce C2?', K.xl({ cols: ['A', 'B', 'C'], rows: rows(), hl: 'B2:B6', sel: 'C2', formula: '=KDYŽ(PRŮMĚR(B2:B6)>40;"ano";"ne")', sm: true }),
        ['ne', 'ano', '40', '#NÁZEV?'],
        'Průměr je přesně 40. Podmínka „větší než 40“ tedy neplatí, a proto se zobrazí ne.']
    ]
  };
};
