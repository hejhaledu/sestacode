/* Knowledge – 6. ročník – Scratch • vnímání */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['scratch-vnimani'] = K => ({
  lead: 'Bloky Vnímání (Sensing) jsou smysly postavy. Zjistí, čeho se postava dotýká, kterou klávesu držíš, kde je myš nebo kolik uběhlo času.',
  sections: [
    { title: 'Bloky vnímání',
      html:
        K.table(['Blok (světle modrý)', 'Zjistí', 'Odpověď'], [
          ['<b>dotýká se (Postava / okraj / ukazatel myši)?</b>', 'jestli se postava dotýká jiné postavy, okraje scény nebo myši', 'pravda / nepravda'],
          ['<b>dotýká se barvy ■?</b>', 'jestli se postava dotýká zvolené barvy (např. zdi bludiště)', 'pravda / nepravda'],
          ['<b>klávesa (šipka nahoru) stisknuta?</b>', 'jestli hráč právě drží klávesu', 'pravda / nepravda'],
          ['<b>myš x</b>, <b>myš y</b>', 'kde je ukazatel myši na scéně: x vodorovná poloha, y svislá', 'číslo'],
          ['<b>vzdálenost od (ukazatel myši)</b>', 'jak daleko je postava od myši nebo jiné postavy', 'číslo'],
          ['<b>stopky</b>', 'kolik sekund uběhlo od spuštění nebo vynulování', 'číslo']
        ]) +
        '<p>Šestiúhelníkové bloky (pravda/nepravda) se vkládají do podmínek <b>když</b>. Oválné bloky vracejí <b>číslo</b> a vkládají se tam, kde je potřeba hodnota.</p>' },
    { title: 'Bludiště: ovládání šipkami',
      html:
        '<div class="kn-two">' + K.sb('when flag clicked\ngo to x: (-200) y: (-150)\nforever\n  if <key (šipka nahoru) pressed?> then\n    change y by (3)\n  if <key (šipka dolů) pressed?> then\n    change y by (-3)\n  if <touching color [modrá]?> then\n    go to x: (-200) y: (-150)') +
        '<div>' + K.steps([['Start', 'postava na začátek'], ['Klávesy', 'šipky mění x a y'], ['Zeď', 'dotyk modré = zpět na start'], ['Pořád', 'vše v opakuj stále']]) +
        '<p>Doleva a doprava doplníš stejně: <b>změň x o −3</b> a <b>změň x o 3</b>.</p></div></div>' +
        K.note('Proč je dotyk barvy lepší než dotyk postavy? Bludiště nakreslíš jako jedno pozadí jednou barvou zdí a jeden blok hlídá všechny zdi najednou.') },
    { title: 'Stisk klávesy: dvě možnosti',
      html:
        K.vs(['událost „po stisku klávesy“', ['žlutý klobouček', 'spustí se jednou při stisku', 'pohyb trhaný, s prodlevou při držení']],
             ['„klávesa stisknuta?“ v cyklu', ['světle modrý šestiúhelník', 'program se ptá pořád', 'plynulý pohyb, víc kláves najednou']]) +
        '<p>Na hry se lépe hodí druhý způsob: <b>podmínka v opakuj stále</b>.</p>' },
    { title: 'Myš a stopky',
      html:
        '<div class="kn-two">' + K.sb('forever\n  point towards (ukazatel myši)\n  if <(distance to (ukazatel myši)) < (100)> then\n    move (2) steps') +
        '<p>Blok <b>natoč se k ukazateli myši</b> (point towards) otočí postavu směrem k myši. <b>Vzdálenost</b> vrací číslo, takže ji porovnáš operátorem <b>&lt;</b>: postava jde k myši, jen když je blíž než 100. <b>Stopky</b> měří čas: na startu je blokem <b>vynuluj stopky</b> nastav na 0 a v cíli řekni, kolik ukazují – tak změříš, jak rychle hráč bludiště prošel.</p></div>' }
  ],
  map: { label: 'Scratch • vnímání', kids: [
    { label: 'Dotyk', kids: [{ label: 'dotyk postavy' }, { label: 'dotyk barvy' }, { label: 'dotyk okraje' }] },
    { label: 'Klávesy', kids: [{ label: 'klávesa stisknuta?' }, { label: 'v opakuj stále' }, { label: 'plynulý pohyb' }] },
    { label: 'Myš', kids: [{ label: 'myš x, myš y' }, { label: 'vzdálenost' }, { label: 'natoč se k myši' }] },
    { label: 'Čas', kids: [{ label: 'stopky' }, { label: 'vynuluj stopky' }, { label: 'měření rychlosti' }] }
  ]},
  quiz: [
    ['K čemu slouží bloky Vnímání?', '', ['Zjišťují dotyk, klávesy, polohu myši nebo čas', 'Hýbou postavou', 'Mění kostýmy', 'Posílají zprávy'], 'Vnímání = smysly postavy.'],
    ['Jakou odpověď vrací „dotýká se barvy?“', '', ['Pravda nebo nepravda', 'Číslo', 'Barvu', 'Text'], 'Je to šestiúhelník.'],
    ['Jakou odpověď vrací „vzdálenost od ukazatele myši“?', '', ['Číslo', 'Pravda/nepravda', 'Text', 'Kostým'], 'Ovál = číslo.'],
    ['Kam vložíš blok „klávesa stisknuta?“', '', ['Do podmínky když', 'Do pohybu', 'Na místo čísla kroků', 'Do kostýmu'], 'Šestiúhelník patří do podmínky.'],
    ['Co zjistí „myš x“?', '', ['Vodorovnou polohu ukazatele myši', 'Jestli je stisknuté tlačítko', 'Barvu pod myší', 'Čas'], 'myš x = poloha.'],
    ['Co měří stopky?', '', ['Kolik sekund uběhlo od spuštění nebo vynulování', 'Vzdálenost', 'Polohu', 'Barvu'], 'Stopky = čas.'],
    ['Jak změříš čas průchodu bludištěm?', '', ['Na startu vynuluji stopky, v cíli řeknu jejich hodnotu', 'Spočítám kroky', 'Změřím vzdálenost', 'Nejde to'], 'Vynuluj a odečti v cíli.'],
    ['Co udělá postava, když se dotkne modré zdi?', K.sb('if <touching color [modrá]?> then\n  go to x: (-200) y: (-150)'), ['Vrátí se na start', 'Projde zdí', 'Zmizí', 'Nic'], 'Dotyk zdi = zpět.'],
    ['Proč je dotyk barvy výhodný v bludišti?', '', ['Jeden blok hlídá všechny zdi stejné barvy', 'Je rychlejší než pohyb', 'Mění pozadí', 'Nemá výhodu'], 'Zdi = jedna barva.'],
    ['Co udělá šipka nahoru v tomto scénáři?', K.sb('if <key (šipka nahoru) pressed?> then\n  change y by (3)'), ['Posune postavu nahoru o 3', 'Doprava o 3', 'Dolů o 3', 'Nic'], 'Kladná změna y = nahoru.'],
    ['Jak doplníš pohyb doleva?', '', ['změň x o −3', 'změň y o 3', 'změň x o 3', 'změň y o −3'], 'Záporná změna x = doleva.'],
    ['Proč jsou kontroly kláves v „opakuj stále“?', '', ['Program se musí ptát pořád', 'Aby se ptal jen jednou', 'Kvůli barvě', 'Nemusí být'], 'Hra hlídá klávesy průběžně.'],
    ['Jaký pohyb dává událost „po stisku klávesy“ při držení?', '', ['Trhaný, s prodlevou', 'Plynulý', 'Žádný', 'Šikmý'], 'Událost se opakuje se zpožděním.'],
    ['Který způsob ovládání se lépe hodí na hry?', '', ['Podmínka „klávesa stisknuta?“ v opakuj stále', 'Událost po stisku klávesy', 'Zprávy', 'Kostýmy'], 'Plynulé a víc kláves najednou.'],
    ['Jakou barvu mají bloky Vnímání?', '', ['Světle modrou', 'Žlutou', 'Fialovou', 'Oranžovou'], 'Sensing je světle modrý.'],
    ['Čeho se může postava „dotýkat“ podle bloku dotýká se?', '', ['Jiné postavy, okraje scény nebo myši', 'Jen pozadí', 'Jen klávesnice', 'Jen zvuku'], 'Možnosti bloku dotýká se.'],
    ['Co dělá „natoč se k ukazateli myši“?', '', ['Otočí postavu směrem k myši', 'Posune myš', 'Změří čas', 'Smaže postavu'], 'Postava se natočí.'],
    ['Kdy se postava pohne k myši?', K.sb('if <(distance to (ukazatel myši)) < (100)> then\n  move (2) steps'), ['Když je myš blíž než 100', 'Vždy', 'Když je dál než 100', 'Nikdy'], 'Podmínka vzdálenost < 100.'],
    ['Čím porovnáš vzdálenost s číslem?', '', ['Operátorem < nebo >', 'Blokem pohybu', 'Kostýmem', 'Zprávou'], 'Porovnání je operátor.'],
    ['Co dělá blok „vynuluj stopky“?', '', ['Nastaví stopky na 0', 'Zastaví program', 'Změří vzdálenost', 'Přepne kostým'], 'Začne se měřit od nuly.']
  ]
});
