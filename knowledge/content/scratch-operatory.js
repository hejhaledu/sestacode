/* Knowledge – 7. ročník – Scratch • operátory */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['scratch-operatory'] = K => ({
  lead: 'Operátory jsou zelené bloky, které počítají, porovnávají a skládají podmínky. Díky nim hra pozná, kdy hráč vyhrál.',
  sections: [
    { title: 'Aritmetika',
      html:
        K.table(['Blok', 'Význam', 'Příklad', 'Výsledek'], [
          ['( ) + ( )', 'sčítání', '(7) + (5)', '12'], ['( ) − ( )', 'odčítání', '(7) − (5)', '2'], ['( ) * ( )', 'násobení', '(7) * (5)', '35'], ['( ) / ( )', 'dělení', '(10) / (4)', '2,5'],
          ['( ) mod ( )', 'zbytek po dělení', '(10) mod (3)', '1']
        ]) +
        '<p>Aritmetické bloky jsou <b>oválné</b>: vracejí číslo. Vkládají se tam, kde je potřeba hodnota, třeba do „změň skóre o (body * 2)“. Oválné bloky jdou vnořit do sebe, vnitřní se spočítá první.</p>' },
    { title: 'Porovnání',
      html:
        K.cards([['>', 'větší než', '(skóre) > (10)'], ['<', 'menší než', '(čas) < (5)'], ['=', 'rovná se', '(životy) = (0)']]) +
        '<p>Porovnání je <b>šestiúhelník</b>: odpověď je <b>pravda</b> nebo <b>nepravda</b>. Proto patří do podmínek „když“ a „opakuj dokud“. Scratch nemá blok „větší nebo rovno“; když ho potřebuješ, použiješ <b>(skóre) > (9)</b> nebo spojíš dvě porovnání pomocí <b>nebo</b>.</p>' },
    { title: 'A zároveň, nebo, negace',
      html:
        K.table(['Blok', 'Pravda, když…', 'Příklad'], [
          ['<b>&lt; &gt; a &lt; &gt;</b>', 'platí <b>obě</b> podmínky', 'skóre > 10 <b>a</b> čas > 0'],
          ['<b>&lt; &gt; nebo &lt; &gt;</b>', 'platí <b>aspoň jedna</b>', 'šipka vlevo <b>nebo</b> klávesa A'],
          ['<b>ne &lt; &gt;</b>', 'podmínka <b>neplatí</b> (otočí pravdu)', '<b>ne</b> dotýká se okraje']
        ]) +
        K.sb('if <<(skóre) > (10)> and <(čas) > (0)>> then\n  say [Vyhrál jsi!]') +
        '<p>Hráč vyhraje, jen když má dost bodů <b>a zároveň</b> mu ještě zbývá čas. Když by stačila jedna z podmínek, použiješ <b>nebo</b>.</p>' },
    { title: 'Náhodné číslo',
      html:
        '<div class="kn-two">' + K.sb('go to x: (pick random (-200) to (200)) y: (150)') +
        '<p><b>náhodné číslo od 1 do 10</b> vrátí při každém spuštění jiné celé číslo z rozsahu, včetně obou krajních hodnot. Hodí se, aby padající jablko začínalo pokaždé jinde nebo aby kostka „hodila“ číslo od 1 do 6.</p></div>' }
  ],
  remember: ['Ovál = číslo (aritmetika, náhodné číslo), šestiúhelník = pravda/nepravda (porovnání, a, nebo, ne).', 'a = platí obě, nebo = platí aspoň jedna, ne = obrátí.'],
  map: { label: 'Scratch • operátory', kids: [
    { label: 'Aritmetika', kids: [{ label: '+ − * /' }, { label: 'mod = zbytek' }, { label: 'ovál = číslo' }] },
    { label: 'Porovnání', kids: [{ label: '> větší' }, { label: '< menší' }, { label: '= rovná se' }, { label: 'šestiúhelník' }] },
    { label: 'Logika', kids: [{ label: 'a = obě' }, { label: 'nebo = aspoň jedna' }, { label: 'ne = opak' }] },
    { label: 'Náhoda', kids: [{ label: 'náhodné číslo od do' }, { label: 'včetně krajních' }, { label: 'kostka 1–6' }] }
  ]},
  quiz: [
    ['Jakou barvu mají operátory?', '', ['Zelenou', 'Oranžovou', 'Modrou', 'Fialovou'], 'Operátory jsou zelené.'],
    ['Co vrací oválný blok (7) + (5)?', '', ['Číslo 12', 'Pravdu', 'Text 7+5', 'Nepravdu'], 'Ovál vrací číslo.'],
    ['Kolik je (10) mod (3)?', '', ['1', '3', '3,33', '0'], 'Zbytek po dělení 10 : 3.'],
    ['Kolik je (10) / (4)?', '', ['2,5', '2', '40', '6'], 'Dělení.'],
    ['Jaký tvar má porovnání?', '', ['Šestiúhelník', 'Ovál', 'Písmeno C', 'Klobouček'], 'Vrací pravdu/nepravdu.'],
    ['Co vrací (skóre) > (10), když je skóre 12?', '', ['Pravda', 'Nepravda', '12', '2'], '12 je větší.'],
    ['Co vrací (životy) = (0), když jsou životy 1?', '', ['Nepravda', 'Pravda', '0', '1'], '1 se nerovná 0.'],
    ['Kam patří porovnání?', '', ['Do podmínek „když“ a „opakuj dokud“', 'Do bloku pohybu jako počet kroků', 'Do kostýmu', 'Do pozadí'], 'Šestiúhelník do podmínky.'],
    ['Má Scratch blok „větší nebo rovno“?', '', ['Ne, použiji > s menším číslem nebo nebo', 'Ano', 'Jen ve verzi 1', 'Jen u textu'], 'Např. > 9 místo ≥ 10.'],
    ['Kdy je pravda blok „a“?', '', ['Když platí obě podmínky', 'Když platí aspoň jedna', 'Nikdy', 'Vždy'], 'a = obě.'],
    ['Kdy je pravda blok „nebo“?', '', ['Když platí aspoň jedna podmínka', 'Jen když platí obě', 'Nikdy', 'Když neplatí žádná'], 'nebo = aspoň jedna.'],
    ['Co udělá blok „ne“?', '', ['Obrátí pravdu na nepravdu a naopak', 'Sečte čísla', 'Zastaví hru', 'Nic'], 'Negace.'],
    ['Skóre je 15 a čas je 0. Vyhraje hráč?', K.sb('if <<(skóre) > (10)> and <(čas) > (0)>> then\n  say [Vyhrál jsi!]'), ['Ne, čas není větší než 0', 'Ano', 'Ano, stačí skóre', 'Hra spadne'], 'a vyžaduje obě.'],
    ['Skóre je 12 a čas je 5. Vyhraje hráč?', K.sb('if <<(skóre) > (10)> and <(čas) > (0)>> then\n  say [Vyhrál jsi!]'), ['Ano', 'Ne', 'Jen napůl', 'Nedá se říct'], 'Obě podmínky platí.'],
    ['Pohyb doleva má jít šipkou nebo klávesou A. Který blok použiješ?', '', ['nebo', 'a', 'ne', 'mod'], 'Stačí jedna klávesa.'],
    ['Co vrací „náhodné číslo od 1 do 6“?', '', ['Pokaždé jiné celé číslo od 1 do 6', 'Vždy 6', 'Vždy 1', 'Desetinné číslo'], 'Jako kostka.'],
    ['Patří krajní hodnoty do náhodného čísla od 1 do 10?', '', ['Ano, 1 i 10 můžou padnout', 'Ne', 'Jen 1', 'Jen 10'], 'Včetně krajních.'],
    ['K čemu se hodí náhodné číslo u padajícího jablka?', '', ['Aby začínalo pokaždé jinde', 'Aby nepadalo', 'Aby se zastavila hra', 'Aby změnilo barvu'], 'Náhodná poloha x.'],
    ['Který spočítá se první? ((2) + (3)) * (4)', '', ['Vnitřní sčítání', 'Násobení', 'Oba najednou', 'Žádný'], 'Vnořený ovál první.'],
    ['Co vrací blok ne <dotýká se okraje?>, když se postava okraje nedotýká?', '', ['Pravda', 'Nepravda', 'Číslo', 'Chybu'], 'Negace nepravdy = pravda.']
  ]
});
