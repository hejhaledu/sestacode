/* Knowledge – 8. ročník – Python • cykly */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['python-cykly'] = K => ({
  lead: 'Cyklus opakuje příkazy. Cyklus for se hodí, když víš, kolikrát opakovat, cyklus while, když opakuješ, dokud platí podmínka.',
  sections: [
    { title: 'Cyklus for a range()',
      html:
        '<div class="kn-two">' + K.code('for i in range(5):\n    print(i)') + K.out('0\n1\n2\n3\n4') + '</div>' +
        '<p><b>for</b> projde postupně všechny hodnoty a pro každou provede odsazené příkazy. Jedno provedení se nazývá <b>iterace</b>. <b>range(5)</b> vytvoří čísla <b>0, 1, 2, 3, 4</b> – začíná nulou a <b>poslední číslo (5) už neobsahuje</b>.</p>' +
        K.table(['Zápis', 'Čísla', 'Poznámka'], [
          ['<code>range(5)</code>', '0, 1, 2, 3, 4', '5 čísel od nuly'],
          ['<code>range(1, 6)</code>', '1, 2, 3, 4, 5', 'od 1 do 6 bez 6'],
          ['<code>range(2, 11, 2)</code>', '2, 4, 6, 8, 10', 'třetí číslo je krok']
        ]) },
    { title: 'Násobky čísla a počítadlo',
      html:
        '<div class="kn-two">' + K.code('n = int(input("Číslo: "))\nfor i in range(1, 11):\n    print(i * n)') + K.code('soucet = 0\nfor i in range(1, 5):\n    soucet = soucet + i\nprint(soucet)') + '</div>' +
        '<p>Vlevo program vypíše prvních deset násobků zadaného čísla. Vpravo je <b>počítadlo</b> (akumulátor): proměnná, kterou <b>před cyklem vynuluješ</b> a v každé iteraci k ní přičteš. Výsledek 1 + 2 + 3 + 4 = <b>10</b>. Kdybys nulování dal dovnitř cyklu, každá iterace by součet smazala.</p>' },
    { title: 'Cyklus while a ukončovací podmínka',
      html:
        '<div class="kn-two">' + K.code('heslo = input("Heslo: ")\nwhile heslo != "kocka":\n    print("Špatně, zkus znovu.")\n    heslo = input("Heslo: ")\nprint("Vítej!")') +
        '<p><b>while</b> opakuje tělo, <b>dokud podmínka platí</b>. Před každou iterací ji znovu zkontroluje. Když přestane platit (uživatel napsal správné heslo), cyklus skončí a program pokračuje dál. Tak se opakuje dotaz, dokud uživatel nezadá platnou odpověď.</p></div>' +
        '<p><b>Ukončovací podmínka</b> je podmínka, díky které cyklus jednou skončí. Uvnitř while se proto musí měnit něco, na čem podmínka závisí – tady nové načtení hesla.</p>' },
    { title: 'Nekonečný cyklus',
      html:
        K.code('i = 1\nwhile i <= 5:\n    print(i)\n# chybí i = i + 1  → i je pořád 1') +
        '<p>Když se proměnná v podmínce nikdy nezmění, podmínka platí navždy a vznikne <b>nekonečný cyklus</b>: program se „zasekne“ a vypisuje pořád dokola. Zastavíš ho ' + K.keys(['Ctrl', 'C']) + ' v konzoli nebo tlačítkem Stop. Oprava: v těle cyklu proměnnou změň (<code>i = i + 1</code>).</p>' +
        K.vs(['for', ['víš, kolikrát opakovat', 'range(), procházení hodnot', 'skončí sám']], ['while', ['opakuj, dokud platí podmínka', 'počet předem neznáš', 'pozor na nekonečný cyklus']]) }
  ],
  map: { label: 'Python • cykly', kids: [
    { label: 'for', kids: [{ label: 'známý počet' }, { label: 'iterace' }, { label: 'range(5) = 0–4' }, { label: 'range(od, do, krok)' }] },
    { label: 'Počítadlo', kids: [{ label: 'vynulovat před cyklem' }, { label: 'přičítat v těle' }] },
    { label: 'while', kids: [{ label: 'dokud platí podmínka' }, { label: 'opakovaný dotaz' }, { label: 'ukončovací podmínka' }] },
    { label: 'Nekonečný cyklus', kids: [{ label: 'podmínka se nemění' }, { label: 'Ctrl + C' }, { label: 'i = i + 1' }] }
  ]},
  quiz: [
    ['Kdy použiješ cyklus for?', '', ['Když vím, kolikrát opakovat', 'Když nevím, kdy skončit', 'Nikdy', 'Jen na vstup'], 'for = známý počet.'],
    ['Kdy použiješ cyklus while?', '', ['Když opakuji, dokud platí podmínka', 'Když vím přesný počet opakování', 'Na výpis textu', 'Na přetypování'], 'while = dokud.'],
    ['Co je iterace?', '', ['Jedno provedení těla cyklu', 'Chyba', 'Proměnná', 'Celý program'], 'Jeden průchod.'],
    ['Která čísla vytvoří range(5)?', '', ['0, 1, 2, 3, 4', '1, 2, 3, 4, 5', '0, 1, 2, 3, 4, 5', '5'], 'Od 0, bez 5.'],
    ['Která čísla vytvoří range(1, 6)?', '', ['1, 2, 3, 4, 5', '1, 2, 3, 4, 5, 6', '0–6', '6'], 'Bez horní meze.'],
    ['Která čísla vytvoří range(2, 11, 2)?', '', ['2, 4, 6, 8, 10', '2, 4, 6, 8', '2–11', '1, 3, 5, 7, 9'], 'Krok 2.'],
    ['Kolikrát proběhne cyklus?', K.code('for i in range(3):\n    print("Ahoj")'), ['3×', '2×', '4×', '0×'], 'range(3) má 3 čísla.'],
    ['Co vypíše program pro n = 3 jako první dva řádky?', K.code('for i in range(1, 11):\n    print(i * n)'), ['3 a 6', '0 a 3', '1 a 2', '3 a 4'], '1×3, 2×3.'],
    ['Kolik vypíše program?', K.code('soucet = 0\nfor i in range(1, 5):\n    soucet = soucet + i\nprint(soucet)'), ['10', '15', '4', '0'], '1+2+3+4.'],
    ['Kam patří soucet = 0?', '', ['Před cyklus', 'Do těla cyklu', 'Za print', 'Nikam'], 'Jinak se součet pokaždé smaže.'],
    ['Co je počítadlo (akumulátor)?', '', ['Proměnná, ke které v každé iteraci přičítám', 'Funkce range', 'Podmínka', 'Chyba'], 'Sbírá výsledek.'],
    ['Kdy cyklus while skončí?', '', ['Když podmínka přestane platit', 'Po 10 opakováních', 'Hned', 'Nikdy'], 'Dokud platí.'],
    ['Kdy while kontroluje podmínku?', '', ['Před každou iterací', 'Jen na začátku programu', 'Jen na konci', 'Nikdy'], 'Pokaždé znovu.'],
    ['Kdy skončí cyklus s heslem?', K.code('while heslo != "kocka":\n    heslo = input("Heslo: ")'), ['Když uživatel zadá kocka', 'Po 3 pokusech', 'Nikdy', 'Hned'], '!= přestane platit.'],
    ['Co je ukončovací podmínka?', '', ['Podmínka, díky které cyklus jednou skončí', 'Příkaz print', 'Začátek programu', 'Proměnná i'], 'Konec cyklu.'],
    ['Co se musí dít uvnitř while?', '', ['Měnit se něco, na čem podmínka závisí', 'Nic', 'Jen print', 'Vypnutí počítače'], 'Jinak nekonečný cyklus.'],
    ['Proč tento program nikdy neskončí?', K.code('i = 1\nwhile i <= 5:\n    print(i)'), ['i se nemění, podmínka platí pořád', 'Chybí print', 'range je špatně', 'Skončí'], 'Chybí i = i + 1.'],
    ['Jak se jmenuje cyklus, který nikdy neskončí?', '', ['Nekonečný cyklus', 'Vnořený cyklus', 'Krátký cyklus', 'Iterace'], 'Infinite loop.'],
    ['Jak zastavíš nekonečný cyklus v konzoli?', '', ['Ctrl + C', 'Ctrl + V', 'Ctrl + S', 'Enter'], 'Přerušení programu.'],
    ['Jak opravíš nekonečný cyklus s i?', '', ['V těle přidám i = i + 1', 'Smažu print', 'Změním while na if', 'Nic'], 'Proměnná se musí měnit.']
  ]
});
