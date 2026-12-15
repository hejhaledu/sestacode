/* Knowledge – 7. ročník – Excel • vzorce */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['excel-vzorce'] = K => {
  const R = [['Zboží', 'Cena/ks', 'Kusů', 'Celkem'], ['Sešit', 25, 4, ''], ['Tužka', 8, 10, ''], ['Pravítko', 30, 2, '']];
  const R2 = [['Zboží', 'Cena/ks', 'Kusů', 'Celkem'], ['Sešit', 25, 4, 100], ['Tužka', 8, 10, 80], ['Pravítko', 30, 2, 60]];
  return {
    lead: 'Vzorec nechá Excel počítat za tebe. Když změníš číslo v tabulce, výsledek se přepočítá sám.',
    sections: [
      { title: 'Vzorec začíná rovnítkem',
        html:
          '<div class="kn-two">' + K.xl({ cols: ['A', 'B', 'C', 'D'], rows: R2, hl: 'B2:C2', sel: 'D2', formula: '=B2*C2' }) +
          '<p><b>Vzorec</b> vždy začíná <b>rovnítkem</b> <code>=</code>. Bez něj Excel napíše text. V buňce pak vidíš <b>výsledek</b> (100), samotný vzorec (<code>=B2*C2</code>) se ukáže nahoře v <b>řádku vzorců</b>, když buňku vybereš.</p></div>' },
      { title: 'Odkaz na buňku a operátory',
        html:
          '<p>Místo čísel do vzorce piš <b>odkazy na buňky</b>: <code>=B2*C2</code>, ne <code>=25*4</code>. Když pak změníš cenu v B2, výsledek se přepočítá sám. Odkaz vložíš i kliknutím na buňku, když píšeš vzorec.</p>' +
          K.table(['Operátor', 'Význam', 'Příklad', 'Výsledek (B2 = 25, C2 = 4)'], [
            ['<code>+</code>', 'sčítání', '<code>=B2+C2</code>', '29'],
            ['<code>-</code>', 'odčítání', '<code>=B2-C2</code>', '21'],
            ['<code>*</code>', 'násobení', '<code>=B2*C2</code>', '100'],
            ['<code>/</code>', 'dělení', '<code>=B2/C2</code>', '6,25'],
            ['<code>^</code>', 'mocnina', '<code>=C2^2</code>', '16']
          ]) },
      { title: 'Závorky a pořadí',
        html:
          '<p>Excel počítá jako v matematice: <b>nejdřív násobení a dělení, potom sčítání a odčítání</b>. Co má proběhnout dřív, dej do <b>závorek</b>.</p>' +
          K.cards([['=2+3*4', '= 14', 'nejdřív 3*4 = 12, pak + 2'], ['=(2+3)*4', '= 20', 'závorka první: 5, pak * 4']], 2) +
          '<p>Příklad: cena se slevou 10 Kč za kus: <code>=(B2-10)*C2</code>. Bez závorek by se sleva odečetla jen jednou.</p>' },
      { title: 'Automatické vyplnění a relativní odkaz',
        html:
          '<div class="kn-two">' + K.xl({ cols: ['A', 'B', 'C', 'D'], rows: R2, sel: 'D3', formula: '=B3*C3', hl: 'B3:C3' }) +
          '<p>Vzorec nemusíš psát do každého řádku. Vyber D2 a táhni za <b>úchyt</b> (malý čtvereček v pravém dolním rohu buňky) dolů – <b>automatické vyplnění</b>. Excel vzorec zkopíruje a sám upraví odkazy: v D3 bude <code>=B3*C3</code>, v D4 <code>=B4*C4</code>.</p></div>' +
          '<p>Takovému odkazu říkáme <b>relativní</b>: Excel si ho pamatuje jako „buňka o 2 sloupce vlevo ve stejném řádku“, ne jako přesnou adresu. Při kopírování dolů se mění číslo řádku, při kopírování doprava písmeno sloupce.</p>' +
          K.note('Dvojklik na úchyt vyplní vzorec dolů až na konec tabulky.') }
    ],
    map: { label: 'Excel • vzorce', kids: [
      { label: 'Vzorec', kids: [{ label: 'začíná =' }, { label: 'v buňce výsledek' }, { label: 'nahoře řádek vzorců' }] },
      { label: 'Odkazy', kids: [{ label: '=B2*C2' }, { label: 'přepočet sám' }, { label: 'relativní odkaz' }] },
      { label: 'Operátory', kids: [{ label: '+ −' }, { label: '* násobení' }, { label: '/ dělení' }, { label: 'závorky první' }] },
      { label: 'Vyplnění', kids: [{ label: 'úchyt v rohu' }, { label: 'táhnout dolů' }, { label: 'odkazy se posunou' }] }
    ]},
    quiz: [
      ['Čím začíná každý vzorec?', '', ['Rovnítkem =', 'Hvězdičkou *', 'Závorkou (', 'Písmenem'], 'Bez = je to text.'],
      ['Co se zobrazí v buňce se vzorcem?', '', ['Výsledek', 'Vzorec', 'Nic', 'Chyba'], 'Vzorec je v řádku vzorců.'],
      ['Kde uvidíš samotný vzorec?', '', ['V řádku vzorců nahoře', 'V záhlaví sloupce', 'Na listu dole', 'Nikde'], 'Po výběru buňky.'],
      ['Proč psát =B2*C2 a ne =25*4?', '', ['Po změně čísla se výsledek přepočítá sám', 'Je to kratší', 'Je to hezčí', 'Nemá to důvod'], 'Odkaz sleduje buňku.'],
      ['Jaký operátor znamená násobení?', '', ['*', 'x', '·', ':'], 'V Excelu hvězdička.'],
      ['Jaký operátor znamená dělení?', '', ['/', ':', '\\', '÷'], 'Lomítko.'],
      ['Kolik je =B2+C2, když B2 = 25 a C2 = 4?', '', ['29', '100', '21', '6,25'], '25 + 4.'],
      ['Kolik je =B2/C2, když B2 = 25 a C2 = 4?', '', ['6,25', '100', '21', '29'], '25 / 4.'],
      ['Kolik je =2+3*4?', '', ['14', '20', '24', '9'], 'Násobení má přednost.'],
      ['Kolik je =(2+3)*4?', '', ['20', '14', '24', '9'], 'Závorka první.'],
      ['Co se v Excelu počítá dřív?', '', ['Násobení a dělení před sčítáním a odčítáním', 'Vždy zleva doprava', 'Sčítání před násobením', 'Náhodně'], 'Jako v matematice.'],
      ['Jak zapíšeš cenu se slevou 10 Kč za kus krát počet kusů?', '', ['=(B2-10)*C2', '=B2-10*C2', '=B2*C2-10', 'B2-10*C2'], 'Sleva do závorky.'],
      ['Co je automatické vyplnění?', '', ['Tažení vzorce za úchyt do dalších buněk', 'Smazání vzorce', 'Řazení tabulky', 'Filtr'], 'Kopírování tažením.'],
      ['Kde je úchyt pro automatické vyplnění?', '', ['V pravém dolním rohu buňky', 'V záhlaví', 'V poli názvů', 'Na kartě Data'], 'Malý čtvereček.'],
      ['V D2 je =B2*C2. Co bude v D3 po vyplnění dolů?', K.xl({ cols: ['A', 'B', 'C', 'D'], rows: R, sel: 'D2', formula: '=B2*C2', sm: true }), ['=B3*C3', '=B2*C2', '=B3*C2', '=C3*D3'], 'Řádek se posune o 1.'],
      ['Jak se jmenuje odkaz, který se při kopírování posouvá?', '', ['Relativní', 'Pevný', 'Textový', 'Chybový'], 'Relativní odkaz.'],
      ['Co se změní v odkazu při kopírování doprava?', '', ['Písmeno sloupce', 'Číslo řádku', 'Nic', 'Rovnítko'], 'Doprava = další sloupec.'],
      ['Co udělá dvojklik na úchyt?', '', ['Vyplní vzorec dolů až na konec tabulky', 'Smaže vzorec', 'Seřadí tabulku', 'Nic'], 'Rychlé vyplnění.'],
      ['Kolik bude v D3 (Tužka: 8 Kč, 10 ks)?', K.xl({ cols: ['A', 'B', 'C', 'D'], rows: R, sel: 'D3', formula: '=B3*C3', sm: true }), ['80', '18', '8', '10'], '8 * 10 = 80.'],
      ['Co se stane, když napíšeš B2*C2 bez rovnítka?', '', ['V buňce zůstane text B2*C2', 'Spočítá se výsledek', 'Ukáže se chyba #NÁZEV?', 'Buňka se smaže'], 'Bez = Excel nepočítá.']
    ]
  };
};
