/* Knowledge – 8. ročník – Python • vstup a výstup */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['python-vstup-a-vystup'] = K => ({
  lead: 'První programy v Pythonu se uživatele na něco zeptají, odpověď si uloží a něco vypíšou. K tomu stačí funkce print() a input() a proměnné.',
  sections: [
    { title: 'Výstup: print()',
      html:
        '<div class="kn-two">' + K.code('print("Ahoj, světe!")\nprint("Je mi", 13, "let")\nprint(2 + 3)') + K.out('Ahoj, světe!\nJe mi 13 let\n5') + '</div>' +
        '<p><b>print()</b> vypíše do konzole to, co je v závorce. <b>Text</b> (řetězec) píšeš do <b>uvozovek</b>. Víc věcí oddělíš <b>čárkou</b> – Python mezi ně dá mezeru. Bez uvozovek Python výraz spočítá: <code>print(2 + 3)</code> vypíše 5, ale <code>print("2 + 3")</code> vypíše text 2 + 3.</p>' },
    { title: 'Proměnná a přiřazení',
      html:
        K.code('jmeno = "Eva"\nvek = 13\nvek = vek + 1\nprint(jmeno, vek)') + K.out('Eva 14') +
        '<p><b>Proměnná</b> je pojmenované místo pro hodnotu. <b>Přiřazení</b> <code>=</code> do ní uloží hodnotu zprava: <code>vek = 13</code>. Není to rovnice – <code>vek = vek + 1</code> znamená „vezmi starou hodnotu, přičti 1 a ulož zpět“. Název proměnné piš malými písmeny bez mezer a bez diakritiky (<code>pocet_bodu</code>).</p>' },
    { title: 'Datové typy: str, int, float',
      html:
        K.table(['Typ', 'Co obsahuje', 'Příklad'], [
          ['<b>str</b> (string)', 'text, vždy v uvozovkách', '<code>"Eva"</code>, <code>"13"</code>'],
          ['<b>int</b> (integer)', 'celé číslo', '<code>13</code>, <code>-5</code>'],
          ['<b>float</b>', 'desetinné číslo – s <b>tečkou</b>', '<code>3.5</code>, <code>0.25</code>']
        ]) +
        K.note('<code>"13"</code> je text, ne číslo. <code>"2" + "3"</code> dá <code>"23"</code> (texty se spojí), <code>2 + 3</code> dá <code>5</code>.', 'warn') },
    { title: 'Vstup: input() a přetypování',
      html:
        K.code('a = int(input("První číslo: "))\nb = int(input("Druhé číslo: "))\nprint("Součet je", a + b)') + K.out('První číslo: 4\nDruhé číslo: 7\nSoučet je 11') +
        '<p><b>input()</b> vypíše výzvu, počká, až uživatel něco napíše a stiskne Enter, a vrátí to <b>vždy jako text (str)</b>. Abys mohl počítat, musíš text <b>přetypovat</b> na číslo: <code>int(...)</code> na celé číslo, <code>float(...)</code> na desetinné. Bez přetypování by <code>a + b</code> texty jen spojilo: 4 a 7 by dalo 47.</p>' +
        K.cards([['int("7")', '7', 'text → celé číslo'], ['float("2.5")', '2.5', 'text → desetinné'], ['str(13)', '"13"', 'číslo → text']]) }
  ],
  remember: ['print() vypisuje, input() čte – a input vrací vždy text.', 'Na počítání text přetypuj: int() nebo float(). Desetinná čísla píšeš s tečkou.', '= je přiřazení: hodnotu zprava uloží do proměnné vlevo.'],
  map: { label: 'Python • vstup a výstup', kids: [
    { label: 'Výstup', kids: [{ label: 'print()' }, { label: 'text v uvozovkách' }, { label: 'čárka = mezera' }] },
    { label: 'Proměnná', kids: [{ label: 'název = hodnota' }, { label: 'přiřazení =' }, { label: 'vek = vek + 1' }] },
    { label: 'Typy', kids: [{ label: 'str text' }, { label: 'int celé' }, { label: 'float s tečkou' }] },
    { label: 'Vstup', kids: [{ label: 'input() vrací text' }, { label: 'int() float()' }, { label: '"4"+"7" = "47"' }] }
  ]},
  quiz: [
    ['Která funkce vypisuje do konzole?', '', ['print()', 'input()', 'int()', 'float()'], 'print = vypiš.'],
    ['Co vypíše print(2 + 3)?', K.code('print(2 + 3)'), ['5', '2 + 3', '23', 'chybu'], 'Bez uvozovek se počítá.'],
    ['Co vypíše print("2 + 3")?', K.code('print("2 + 3")'), ['2 + 3', '5', '23', 'nic'], 'V uvozovkách je text.'],
    ['Co vypíše program?', K.code('print("Je mi", 13, "let")'), ['Je mi 13 let', 'Je mi13let', 'Je mi, 13, let', '"Je mi" 13 "let"'], 'Čárka přidá mezeru.'],
    ['Co je proměnná?', '', ['Pojmenované místo pro hodnotu', 'Funkce', 'Chyba', 'Komentář'], 'Ukládá hodnotu.'],
    ['Co dělá znak = v Pythonu?', '', ['Přiřadí hodnotu zprava do proměnné vlevo', 'Porovnává dvě hodnoty', 'Sčítá', 'Vypisuje'], 'Přiřazení.'],
    ['Co bude ve vek?', K.code('vek = 13\nvek = vek + 1'), ['14', '13', '1', 'chyba'], 'Stará hodnota + 1.'],
    ['Který název proměnné je správně?', '', ['pocet_bodu', 'počet bodů', '2body', 'počet-bodů'], 'Bez mezer a diakritiky, nezačíná číslem.'],
    ['Jaký typ má "Eva"?', '', ['str', 'int', 'float', 'bool'], 'Text v uvozovkách.'],
    ['Jaký typ má 13?', '', ['int', 'str', 'float', 'text'], 'Celé číslo.'],
    ['Jaký typ má 3.5?', '', ['float', 'int', 'str', 'list'], 'Desetinné číslo.'],
    ['Jak zapíšeš v Pythonu tři a půl?', '', ['3.5', '3,5', '"3,5"', '3 1/2'], 'Desetinná tečka.'],
    ['Co dá "2" + "3"?', '', ['"23"', '5', '"5"', 'chybu'], 'Texty se spojí.'],
    ['Jaký typ vrací input()?', '', ['Vždy str (text)', 'Vždy int', 'Vždy float', 'Podle toho, co napíšu'], 'input vrací text.'],
    ['Co udělá input("Jméno: ")?', '', ['Vypíše výzvu a počká na odpověď uživatele', 'Vypíše jen Jméno: a skončí', 'Smaže proměnnou', 'Sečte čísla'], 'Čeká na Enter.'],
    ['Co je přetypování?', '', ['Převod hodnoty na jiný typ, např. text na číslo', 'Oprava překlepu', 'Smazání proměnné', 'Výpis'], 'int(), float(), str().'],
    ['Uživatel zadá 4 a 7. Co vypíše program bez int()?', K.code('a = input()\nb = input()\nprint(a + b)'), ['47', '11', '4 7', 'chybu'], 'Spojí dva texty.'],
    ['Uživatel zadá 4 a 7. Co vypíše program s int()?', K.code('a = int(input())\nb = int(input())\nprint(a + b)'), ['11', '47', '4 7', 'a + b'], 'Čísla se sečtou.'],
    ['Kterou funkcí převedeš "2.5" na číslo?', '', ['float()', 'int()', 'str()', 'print()'], 'Desetinné = float.'],
    ['Co vrátí str(13)?', '', ['"13" (text)', '13 (číslo)', '1.3', 'chybu'], 'Číslo → text.']
  ]
});
