/* Knowledge – 4. ročník – Scratch • první scénář */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['scratch-prvni-scenar'] = K => ({
  lead: 'Ve Scratchi programuješ skládáním barevných bloků. Bloky řeknou postavě, co má udělat, a ty hned vidíš výsledek na scéně.',
  sections: [
    { title: 'Okno Scratche',
      html:
        K.cards([
          ['scéna', 'Scéna', 'Bílá plocha vpravo nahoře. Tady se postavy hýbou a mluví.'],
          ['postava', 'Postava', 'Kocour nebo jiná figurka. Každá postava má své vlastní scénáře.'],
          ['blok', 'Blok', 'Jeden příkaz, barevný dílek. Barva říká, do které skupiny patří.'],
          ['scénář', 'Scénář', 'Bloky spojené pod sebou. Provádějí se shora dolů.'],
          ['⚑', 'Zelená vlajka', 'Spustí program. Červený osmiúhelník ho zastaví.'],
          ['Ahoj!', 'Bublina', 'Text, který postava „řekne“ nebo „myslí“.']
        ]) },
    { title: 'Bloky a jejich barvy',
      html:
        K.table(['Barva', 'Skupina (česky / anglicky)', 'Příklad'], [
          ['<span style="color:#FFBF00">■</span> žlutá', 'Události / Events', 'po kliknutí na vlajku'],
          ['<span style="color:#4C97FF">■</span> modrá', 'Pohyb / Motion', 'posuň se o 10 kroků'],
          ['<span style="color:#9966FF">■</span> fialová', 'Vzhled / Looks', 'říkej Ahoj! 2 sekundy'],
          ['<span style="color:#FFAB19">■</span> oranžová', 'Ovládání / Control', 'čekej 1 sekundu']
        ]) +
        '<p>Bloky přetahuješ myší z nabídky vlevo do prostoru pro scénáře uprostřed. Když blok přiložíš pod jiný, <b>zacvakne se</b> a patří do stejného scénáře.</p>' },
    { title: 'První scénář: popojdi a pozdrav',
      html:
        '<div class="kn-two">' + K.sb('when flag clicked\nmove (50) steps\nsay [Ahoj!] for (2) seconds') +
        '<div><p><b>Co se stane:</b></p>' + K.steps([['Vlajka', 'spustí scénář'], ['Pohyb', 'postava popojde o 50 kroků'], ['Bublina', 'řekne Ahoj! na 2 sekundy']]) + '</div></div>' +
        '<p>Scénář vždy začíná <b>blokem události</b> nahoře (má zaoblený vršek, „klobouček“). Bez něj by se bloky pod ním nespustily. Bloky se provedou <b>shora dolů</b>, jeden po druhém.</p>' +
        K.note('Číslo v bílém políčku můžeš přepsat. Větší číslo u pohybu = delší krok. Text v bublině přepíšeš stejně.') },
    { title: 'Ladění scénáře',
      html:
        '<p>Když postava neudělá, co čekáš, zkontroluj: Jsou bloky <b>spojené</b> (zacvaknuté)? Je nahoře <b>blok vlajky</b>? Je scénář u <b>správné postavy</b>? Postavu vrátíš na místo tažením po scéně.</p>' }
  ],
  map: { label: 'Scratch • první scénář', kids: [
    { label: 'Okno', kids: [{ label: 'scéna' }, { label: 'postava' }, { label: 'nabídka bloků' }, { label: 'prostor pro scénáře' }] },
    { label: 'Bloky', kids: [{ label: 'žluté události' }, { label: 'modrý pohyb' }, { label: 'fialový vzhled' }, { label: 'zacvaknutí' }] },
    { label: 'Scénář', kids: [{ label: 'začíná vlajkou' }, { label: 'shora dolů' }, { label: 'patří postavě' }] },
    { label: 'Spuštění', kids: [{ label: 'zelená vlajka' }, { label: 'červené STOP' }, { label: 'bublina Ahoj!' }] }
  ]},
  quiz: [
    ['Co je scéna?', '', ['Plocha, kde se postavy hýbou a mluví', 'Jeden blok', 'Nabídka bloků', 'Tlačítko stop'], 'Scéna je vpravo nahoře.'],
    ['Co je scénář?', '', ['Bloky spojené pod sebou', 'Jedna postava', 'Pozadí', 'Zelená vlajka'], 'Scénář = poskládané bloky.'],
    ['V jakém pořadí se bloky scénáře provedou?', '', ['Shora dolů', 'Zdola nahoru', 'Náhodně', 'Všechny najednou'], 'Bloky jdou jeden po druhém shora.'],
    ['Co spustí program?', '', ['Zelená vlajka', 'Červený osmiúhelník', 'Bublina', 'Pozadí'], 'Zelená vlajka = start.'],
    ['Co zastaví program?', '', ['Červený osmiúhelník (STOP)', 'Zelená vlajka', 'Blok pohybu', 'Postava'], 'Červené tlačítko zastaví.'],
    ['Jakou barvu mají bloky pohybu?', '', ['Modrou', 'Žlutou', 'Fialovou', 'Oranžovou'], 'Pohyb je modrý.'],
    ['Jakou barvu mají bloky událostí (vlajka)?', '', ['Žlutou', 'Modrou', 'Zelenou', 'Fialovou'], 'Události jsou žluté.'],
    ['Do které skupiny patří blok „říkej Ahoj!“?', '', ['Vzhled (fialová)', 'Pohyb (modrá)', 'Události (žlutá)', 'Ovládání (oranžová)'], 'Bubliny jsou ve Vzhledu.'],
    ['Co udělá blok „posuň se o 50 kroků“?', '', ['Postava popojde', 'Postava řekne 50', 'Program se zastaví', 'Změní se pozadí'], 'Je to blok pohybu.'],
    ['Co udělá blok „říkej Ahoj! 2 sekundy“?', '', ['Ukáže bublinu s textem Ahoj! na 2 sekundy', 'Posune postavu o 2 kroky', 'Počká 2 minuty', 'Smaže postavu'], 'Bublina zmizí po 2 sekundách.'],
    ['Čím musí scénář začínat, aby se spustil vlajkou?', '', ['Blokem „po kliknutí na vlajku“', 'Blokem pohybu', 'Blokem bubliny', 'Ničím'], 'Bez bloku události se nespustí.'],
    ['Jak poznáš blok události?', '', ['Má zaoblený vršek (klobouček)', 'Je kulatý', 'Je šedý', 'Nemá text'], 'Události mají klobouček.'],
    ['Jak dostaneš blok do scénáře?', '', ['Přetáhnu ho myší z nabídky', 'Napíšu ho na klávesnici', 'Kliknu na scénu', 'Stisknu vlajku'], 'Bloky se přetahují.'],
    ['Co znamená, že se blok zacvakne?', '', ['Spojí se s blokem nad ním do jednoho scénáře', 'Smaže se', 'Zmizí postava', 'Spustí se program'], 'Zacvaknuté bloky patří k sobě.'],
    ['Jak změníš délku kroku?', '', ['Přepíšu číslo v bílém políčku', 'Změním barvu bloku', 'Přesunu postavu', 'Nejde to'], 'Čísla v blocích se dají přepsat.'],
    ['Postava nereaguje na vlajku. Co zkontroluješ?', '', ['Jestli jsou bloky spojené a nahoře je blok vlajky', 'Barvu pozadí', 'Velikost scény', 'Jméno postavy'], 'Nespojené bloky se neprovedou.'],
    ['Komu patří scénář?', '', ['Jedné postavě', 'Všem postavám najednou', 'Jen scéně', 'Nikomu'], 'Každá postava má své scénáře.'],
    ['Jak vrátíš postavu na původní místo ručně?', '', ['Přetáhnu ji po scéně', 'Stisknu vlajku', 'Smažu scénář', 'Změním bublinu'], 'Postava jde přetáhnout myší.'],
    ['Co je postava?', '', ['Figurka, která na scéně provádí scénáře', 'Bílá plocha', 'Blok pohybu', 'Tlačítko start'], 'Postava (sprite) je např. kocour.'],
    ['Co je blok?', '', ['Jeden příkaz, barevný dílek', 'Celý program', 'Scéna', 'Postava'], 'Blok je jeden příkaz.']
  ]
});
