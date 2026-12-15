/* Knowledge – 4. ročník – Soubory a složky */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['soubory-a-slozky'] = K => ({
  lead: 'Všechno, co v počítači vytvoříš, se ukládá jako soubor. Aby se soubory neztrácely, třídíme je do složek jako papíry do šanonů.',
  sections: [
    { title: 'Soubor a složka',
      html:
        K.vs(['Soubor', ['obrázek, text, písnička, video', 'má <b>název</b> a <b>příponu</b>', 'otevře se v programu, např. obrázek v Malování']],
             ['Složka', ['„šuplík“, do kterého dáváš soubory', 'může obsahovat i další složky', 'má jen název, žádnou příponu']]) +
        K.win('Průzkumník souborů – Dokumenty', [['d', 'Výtvarka'], ['d', 'Informatika'], ['i', 'kocka.png'], ['t', 'pozvanka.docx']].map(([k, x], i) => '<div class="row'+(i === 2 ? ' on' : '')+'">'+K.fi(k)+x+'</div>').join('')) +
        '<p>Soubory a složky prohlížíš v programu <b>Průzkumník souborů</b> (ikona žluté složky v hlavním panelu).</p>' },
    { title: 'Název a přípona',
      html:
        '<p>Celý název souboru má dvě části oddělené tečkou: <code>kocka.png</code>. Před tečkou je <b>název</b>, za tečkou <b>přípona</b>. Přípona říká, <b>jaký druh souboru</b> to je a v jakém programu se otevře.</p>' +
        K.table(['Přípona', 'Druh souboru'], [['<code>.png</code>, <code>.jpg</code>', 'obrázek'], ['<code>.docx</code>', 'dokument z Wordu'], ['<code>.mp3</code>', 'zvuk, hudba'], ['<code>.mp4</code>', 'video'], ['<code>.pdf</code>', 'dokument k prohlížení a tisku']]) +
        K.note('Soubor pojmenuj tak, abys ho poznal: <b>kocka-4A.png</b> je lepší než <b>obrazek1.png</b>. Příponu při přejmenování neměň.') },
    { title: 'Uložit a Uložit jako',
      html:
        K.vs(['Uložit', ['uloží změny do souboru, který už existuje', 'zkratka ' + K.keys(['Ctrl', 'S'])]],
             ['Uložit jako', ['první uložení nebo uložení pod jiným názvem či jinam', 'vybereš <b>složku</b> a napíšeš <b>název</b>']]) +
        K.steps([['Uložit jako', 'v nabídce Soubor'], ['Vyber složku', 'např. Dokumenty → Informatika'], ['Napiš název', 'kocka-4A'], ['Uložit', 'tlačítko vpravo dole']]) },
    { title: 'Nová složka, přejmenování, přesun, koš',
      html:
        K.table(['Chci', 'Jak'], [
          ['vytvořit <b>novou složku</b>', 'pravým tlačítkem do prázdného místa → Nový → Složka, napíšu název a Enter'],
          ['<b>přejmenovat</b>', 'pravým tlačítkem na soubor → Přejmenovat, nebo klávesa F2'],
          ['<b>přesunout</b>', 'přetáhnu soubor myší na složku, nebo Ctrl + X a Ctrl + V'],
          ['<b>smazat</b>', 'vyberu a stisknu Delete – soubor jde do <b>koše</b>']
        ]) +
        '<p><b>Koš</b> je místo, kam jdou smazané soubory. Dokud koš nevysypeš, můžeš soubor <b>obnovit</b> (pravým tlačítkem → Obnovit). Po vysypání koše je soubor pryč.</p>' }
  ],
  map: { label: 'Soubory a složky', kids: [
    { label: 'Soubor', kids: [{ label: 'název.přípona' }, { label: '.png obrázek' }, { label: '.docx dokument' }, { label: '.mp3 zvuk' }] },
    { label: 'Složka', kids: [{ label: 'třídí soubory' }, { label: 'může mít podsložky' }, { label: 'Nový → Složka' }] },
    { label: 'Ukládání', kids: [{ label: 'Uložit Ctrl + S' }, { label: 'Uložit jako' }, { label: 'vybrat složku' }, { label: 'napsat název' }] },
    { label: 'Úpravy', kids: [{ label: 'přejmenovat F2' }, { label: 'přesun tažením' }, { label: 'Delete → koš' }, { label: 'obnovit z koše' }] }
  ]},
  quiz: [
    ['Co je soubor?', '', ['Uložená věc, např. obrázek, text nebo písnička', 'Krabička na soubory', 'Tlačítko v hlavním panelu', 'Kabel k počítači'], 'Soubor je to, co v počítači vytvoříš a uložíš.'],
    ['Co je složka?', '', ['Místo, do kterého třídíme soubory', 'Druh obrázku', 'Přípona souboru', 'Program na psaní'], 'Složka je jako šuplík nebo šanon.'],
    ['Může složka obsahovat další složky?', '', ['Ano', 'Ne', 'Jen v koši', 'Jen obrázky'], 'Složky můžou mít podsložky.'],
    ['Jaký je název souboru kocka.png?', '', ['kocka', 'png', 'kocka.png je celá přípona', '.'], 'Název je před tečkou.'],
    ['Jaká je přípona souboru kocka.png?', '', ['png', 'kocka', 'kocka.png', 'obrázek'], 'Přípona je za tečkou.'],
    ['Co říká přípona?', '', ['Jaký druh souboru to je', 'Kdo soubor vytvořil', 'Kolik je hodin', 'Jak velká je složka'], 'Podle přípony počítač pozná druh souboru.'],
    ['Který soubor je obrázek?', '', ['foto.jpg', 'pozvanka.docx', 'pisnicka.mp3', 'film.mp4'], '.jpg a .png jsou obrázky.'],
    ['Který soubor je dokument z Wordu?', '', ['ukol.docx', 'kocka.png', 'hudba.mp3', 'video.mp4'], '.docx je dokument Wordu.'],
    ['Který soubor je zvuk?', '', ['pisnicka.mp3', 'pisnicka.png', 'pisnicka.docx', 'pisnicka.pdf'], '.mp3 je hudba nebo zvuk.'],
    ['Ve kterém programu prohlížíš soubory a složky?', '', ['V Průzkumníku souborů', 'V Kalkulačce', 'V Malování', 'V Hodinách'], 'Průzkumník souborů ukazuje složky a soubory.'],
    ['Kdy použiješ Uložit jako?', '', ['Při prvním uložení nebo uložení pod jiným názvem', 'Když chci soubor smazat', 'Když chci vypnout počítač', 'Nikdy'], 'Uložit jako se ptá na složku a název.'],
    ['Která zkratka uloží změny?', '', ['Ctrl + S', 'Ctrl + C', 'Ctrl + V', 'Alt + Tab'], 'Ctrl + S = uložit.'],
    ['Co vybereš v okně Uložit jako?', '', ['Složku a název souboru', 'Barvu plochy', 'Heslo', 'Velikost písma'], 'Určíš, kam a pod jakým jménem se soubor uloží.'],
    ['Jak vytvoříš novou složku?', '', ['Pravým tlačítkem → Nový → Složka', 'Dvojklikem na koš', 'Klávesou Delete', 'Ctrl + Z'], 'Novou složku vytvoříš v místní nabídce.'],
    ['Která klávesa přejmenuje vybraný soubor?', '', ['F2', 'F5', 'Esc', 'Tab'], 'F2 = přejmenovat.'],
    ['Jak přesuneš soubor do složky?', '', ['Přetáhnu ho na složku', 'Stisknu Delete', 'Dvakrát kliknu na hodiny', 'Změním příponu'], 'Soubor přetáhneš myší, nebo použiješ Ctrl + X a Ctrl + V.'],
    ['Kam jde soubor po stisku Delete?', '', ['Do koše', 'Na plochu', 'Do Dokumentů', 'Na tiskárnu'], 'Smazaný soubor jde do koše.'],
    ['Jak vrátíš soubor z koše?', '', ['Pravým tlačítkem → Obnovit', 'Vysypu koš', 'Restartuji počítač', 'Nejde to'], 'Z koše jde soubor obnovit, dokud ho nevysypeš.'],
    ['Co se stane se souborem po vysypání koše?', '', ['Je pryč', 'Vrátí se na plochu', 'Přesune se do Dokumentů', 'Nic'], 'Vysypání koše soubor smaže nadobro.'],
    ['Který název souboru je nejlepší?', '', ['kocka-4A.png', 'obrazek1.png', 'aaa.png', 'novy.png'], 'Dobrý název říká, co v souboru je.']
  ]
});
