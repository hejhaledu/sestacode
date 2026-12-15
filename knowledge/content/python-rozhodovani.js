/* Knowledge – 8. ročník – Python • rozhodování */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['python-rozhodovani'] = K => ({
  lead: 'Příkaz if dovolí programu rozhodnout se: když podmínka platí, provede jedny příkazy, jinak jiné. Tak program zařadí výsledek do pásma nebo zkontroluje odpověď.',
  sections: [
    { title: 'if, elif, else',
      html:
        '<div class="kn-two">' + K.code('body = int(input("Body: "))\nif body >= 80:\n    print("Výborně")\nelif body >= 50:\n    print("Prošel jsi")\nelse:\n    print("Zkus to znovu")') +
        K.flow({ cond: 'body >= 80 ?', yes: 'Výborně', no: 'další test' }) + '</div>' +
        K.table(['Klíčové slovo', 'Význam'], [
          ['<b>if</b> podmínka:', 'když podmínka platí, proveď odsazené příkazy'],
          ['<b>elif</b> podmínka:', '„jinak když“ – zkouší se, jen když žádná předchozí podmínka neplatila'],
          ['<b>else:</b>', '„jinak“ – když neplatila žádná podmínka; nemá vlastní podmínku']
        ]) +
        '<p>Podmínky se zkoušejí <b>shora dolů</b> a provede se <b>jen první</b> větev, jejíž podmínka platí. Ostatní se přeskočí. Proto při 90 bodech program vypíše jen „Výborně“, i když platí i <code>body >= 50</code>.</p>' },
    { title: 'Odsazení a dvojtečka',
      html:
        '<p>Řádek s if, elif a else končí <b>dvojtečkou</b>. Příkazy, které k větvi patří, jsou <b>odsazené o 4 mezery</b> (klávesa Tab). Odsazení v Pythonu není ozdoba – určuje, co do větve patří. Chybějící dvojtečka nebo odsazení skončí chybou <code>SyntaxError</code> / <code>IndentationError</code>.</p>' +
        K.vs(['Špatně', ['<code>if body >= 50</code> (chybí :)', 'příkaz pod if bez odsazení']], ['Správně', ['<code>if body >= 50:</code>', '<code>&nbsp;&nbsp;&nbsp;&nbsp;print("Prošel jsi")</code>']]) },
    { title: 'Porovnání a bool',
      html:
        K.table(['Operátor', 'Význam', 'Příklad', 'Výsledek'], [
          ['<code>==</code>', 'rovná se', '<code>5 == 5</code>', 'True'], ['<code>!=</code>', 'nerovná se', '<code>5 != 3</code>', 'True'],
          ['<code>&gt;</code> / <code>&lt;</code>', 'větší / menší', '<code>3 &gt; 5</code>', 'False'], ['<code>&gt;=</code> / <code>&lt;=</code>', 'větší nebo rovno / menší nebo rovno', '<code>50 &gt;= 50</code>', 'True']
        ]) +
        '<p>Výsledkem porovnání je typ <b>bool</b> s hodnotou <b>True</b> (pravda) nebo <b>False</b> (nepravda). Pozor: jedno <code>=</code> přiřazuje, dvě <code>==</code> porovnávají.</p>' },
    { title: 'and, or a testování hranic',
      html:
        K.code('if vek >= 10 and vek <= 15:\n    print("Můžeš na tábor")\nif den == "sobota" or den == "neděle":\n    print("Víkend!")') +
        '<p><b>and</b> = obě podmínky musí platit. <b>or</b> = stačí jedna. </p>' +
        '<p><b>Testování hranic</b>: program vyzkoušej právě na hraničních hodnotách. U pásem 80 a 50 zadej 80, 79, 50, 49 (a třeba 0 a 100). Chyby se nejčastěji schovávají tam, kde se splete <code>&gt;</code> a <code>&gt;=</code>.</p>' +
        K.table(['Vstup', 'Očekávaný výstup'], [['80', 'Výborně'], ['79', 'Prošel jsi'], ['50', 'Prošel jsi'], ['49', 'Zkus to znovu']]) }
  ],
  map: { label: 'Python • rozhodování', kids: [
    { label: 'Větve', kids: [{ label: 'if' }, { label: 'elif = jinak když' }, { label: 'else = jinak' }, { label: 'jen první pravdivá' }] },
    { label: 'Zápis', kids: [{ label: 'dvojtečka' }, { label: 'odsazení 4 mezery' }, { label: 'IndentationError' }] },
    { label: 'Porovnání', kids: [{ label: '== != > < >= <=' }, { label: 'bool True / False' }, { label: '= přiřazuje' }] },
    { label: 'Logika a test', kids: [{ label: 'and = obě' }, { label: 'or = aspoň jedna' }, { label: 'testovat hranice' }] }
  ]},
  quiz: [
    ['Co udělá if?', '', ['Provede odsazené příkazy, jen když podmínka platí', 'Opakuje příkazy', 'Načte vstup', 'Vypíše text'], 'if = když.'],
    ['Co znamená elif?', '', ['Jinak když – zkouší se, jen když předchozí podmínky neplatily', 'Konec programu', 'Vždy se provede', 'Cyklus'], 'else if.'],
    ['Kdy se provede else?', '', ['Když neplatila žádná podmínka', 'Vždy', 'Když platí if', 'Nikdy'], 'Poslední možnost.'],
    ['Má else vlastní podmínku?', '', ['Ne', 'Ano', 'Jen číselnou', 'Jen s and'], 'else: bez podmínky.'],
    ['Kolik větví if/elif/else se provede?', '', ['Jen první, jejíž podmínka platí', 'Všechny pravdivé', 'Vždy všechny', 'Žádná'], 'Shora dolů, první pravdivá.'],
    ['Co vypíše program pro 90 bodů?', K.code('if body >= 80:\n    print("Výborně")\nelif body >= 50:\n    print("Prošel jsi")\nelse:\n    print("Zkus to znovu")'), ['Výborně', 'Prošel jsi', 'Výborně i Prošel jsi', 'Zkus to znovu'], 'Platí první větev.'],
    ['Co vypíše program pro 79 bodů?', K.code('if body >= 80:\n    print("Výborně")\nelif body >= 50:\n    print("Prošel jsi")\nelse:\n    print("Zkus to znovu")'), ['Prošel jsi', 'Výborně', 'Zkus to znovu', 'Nic'], '79 < 80, ale ≥ 50.'],
    ['Co vypíše program pro 49 bodů?', K.code('if body >= 80:\n    print("Výborně")\nelif body >= 50:\n    print("Prošel jsi")\nelse:\n    print("Zkus to znovu")'), ['Zkus to znovu', 'Prošel jsi', 'Výborně', 'Chybu'], 'Neplatí nic → else.'],
    ['Čím končí řádek s if?', '', ['Dvojtečkou', 'Středníkem', 'Tečkou', 'Ničím'], 'if body >= 50:'],
    ['O kolik mezer se odsazují příkazy ve větvi?', '', ['4', '1', '2 tabulátory', '0'], 'Standard je 4 mezery.'],
    ['Proč je odsazení v Pythonu důležité?', '', ['Určuje, které příkazy patří do větve', 'Je jen ozdoba', 'Zrychluje program', 'Není důležité'], 'Bloky podle odsazení.'],
    ['Jaká chyba vznikne při chybném odsazení?', '', ['IndentationError', 'ZeroDivisionError', 'NameError', 'Žádná'], 'Chyba odsazení.'],
    ['Který operátor znamená „rovná se“ v podmínce?', '', ['==', '=', '!=', '=>'], 'Dvě rovnítka.'],
    ['Který operátor znamená „nerovná se“?', '', ['!=', '<>', '=/=', '=!'], 'Vykřičník a rovnítko.'],
    ['Co je výsledkem 50 >= 50?', '', ['True', 'False', '50', 'Chyba'], '50 je rovno 50.'],
    ['Jak se jmenuje typ s hodnotami True a False?', '', ['bool', 'int', 'str', 'float'], 'Logická hodnota.'],
    ['Kdy platí podmínka s and?', '', ['Když platí obě části', 'Když platí aspoň jedna', 'Nikdy', 'Vždy'], 'a zároveň.'],
    ['Kdy platí podmínka s or?', '', ['Když platí aspoň jedna část', 'Jen když platí obě', 'Nikdy', 'Když neplatí žádná'], 'nebo.'],
    ['Které hodnoty otestuješ u hranic 80 a 50?', '', ['80, 79, 50, 49', 'Jen 100', 'Jen 0', '1, 2, 3'], 'Testování hranic.'],
    ['Kde se chyby u podmínek schovávají nejčastěji?', '', ['Na hranicích, kde se splete > a >=', 'V print()', 'V komentářích', 'Nikde'], 'Proto testuj hranice.']
  ]
});
