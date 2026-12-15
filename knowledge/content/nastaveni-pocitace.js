/* Knowledge – 7. ročník – Nastavení počítače */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['nastaveni-pocitace'] = K => ({
  lead: 'Počítač si můžeš přizpůsobit: zvětšit písmo, přepnout klávesnici nebo pustit zvuk do sluchátek. Všechno najdeš v aplikaci Nastavení.',
  sections: [
    { title: 'Kde je Nastavení',
      html:
        '<p>Nastavení otevřeš přes <b>Start → Nastavení</b> (ikona ozubeného kola) nebo zkratkou ' + K.keys(['Win', 'I']) + '. Vlevo jsou oblasti: Systém, Bluetooth a zařízení, Čas a jazyk, Aplikace… Nahoře je vyhledávací pole – napiš třeba „klávesnice“.</p>' +
        K.win('Nastavení', ['Systém › Obrazovka', 'Systém › Zvuk', 'Čas a jazyk › Jazyk a oblast', 'Aplikace › Výchozí aplikace'].map((x, i) => '<div class="row'+(i === 0 ? ' on' : '')+'">'+x+'</div>').join('')) },
    { title: 'Obrazovka: rozlišení a měřítko',
      html:
        K.vs(['Rozlišení', ['počet pixelů obrazovky, např. 1920 × 1080', 'nech <b>doporučené</b> – odpovídá monitoru', 'nižší rozlišení = rozmazaný obraz']],
             ['Měřítko', ['zvětší text, ikony a okna, např. 125 %', 'obraz zůstane ostrý', 'správná volba, když je písmo malé']]) +
        '<p>Najdeš je v Systém → <b>Obrazovka</b>. Když je text malý, zvětši <b>měřítko</b>, ne snižuj rozlišení. Jen v jednom programu nebo prohlížeči zvětšíš obsah zkratkou ' + K.keys(['Ctrl', '+']) + ' (zmenšíš ' + K.keys(['Ctrl', '−']) + ', vrátíš ' + K.keys(['Ctrl', '0']) + ').</p>' },
    { title: 'Zvuk: výstup a mikrofon',
      html:
        '<p><b>Zvukový výstup</b> je zařízení, kterým zvuk hraje: reproduktory, sluchátka, monitor. Když sluchátka mlčí, nejspíš je vybraný jiný výstup. Klikni na ikonu reproduktoru vpravo dole (nebo Systém → <b>Zvuk</b>) a zvol sluchátka. Stejně tak vybereš <b>mikrofon</b> (vstup) a zkontroluješ, že se při mluvení hýbe ukazatel hlasitosti.</p>' +
        K.steps([['Ikona reproduktoru', 'vpravo dole'], ['Šipka u hlasitosti', 'výběr výstupu'], ['Sluchátka', 'zvol je'], ['Test', 'pusť zvuk']]) },
    { title: 'Jazyk klávesnice a výchozí aplikace',
      html:
        '<p>Když místo „ě“ píšeš „2“ nebo místo „z“ „y“, máš zapnutou jinou klávesnici (třeba anglickou). Mezi klávesnicemi přepneš ' + K.keys(['Win', 'mezerník']) + ' nebo ' + K.keys(['Alt', 'Shift']) + ', případně kliknutím na <b>CES / ENG</b> vpravo dole. Přidat novou klávesnici jde v Čas a jazyk → <b>Jazyk a oblast</b>.</p>' +
        '<p><b>Výchozí aplikace</b> je program, ve kterém se soubor otevře po dvojkliku: PDF v prohlížeči, fotka v aplikaci Fotky. Změníš ji v Aplikace → <b>Výchozí aplikace</b> nebo pravým tlačítkem na soubor → <b>Otevřít v programu → Zvolit jinou aplikaci</b>.</p>' +
        K.note('Na školním počítači některá nastavení zamyká správce. Měň jen to, co potřebuješ, a nastav to pak zpět.', 'warn') }
  ],
  map: { label: 'Nastavení počítače', kids: [
    { label: 'Otevření', kids: [{ label: 'Start → Nastavení' }, { label: 'Win + I' }, { label: 'vyhledávání' }] },
    { label: 'Obrazovka', kids: [{ label: 'rozlišení doporučené' }, { label: 'měřítko zvětší text' }, { label: 'Ctrl + plus' }] },
    { label: 'Zvuk', kids: [{ label: 'výstup = sluchátka' }, { label: 'mikrofon = vstup' }, { label: 'ikona reproduktoru' }] },
    { label: 'Jazyk a aplikace', kids: [{ label: 'CES / ENG' }, { label: 'Win + mezerník' }, { label: 'výchozí aplikace' }] }
  ]},
  quiz: [
    ['Která zkratka otevře Nastavení?', '', ['Win + I', 'Win + L', 'Ctrl + S', 'Alt + F4'], 'I jako ikona nastavení.'],
    ['Jak vypadá ikona Nastavení?', '', ['Ozubené kolo', 'Koš', 'Lupa', 'Obálka'], 'Ozubené kolo.'],
    ['Co je rozlišení obrazovky?', '', ['Počet pixelů obrazovky, např. 1920 × 1080', 'Velikost písma', 'Hlasitost', 'Jazyk'], 'Pixely do šířky × výšky.'],
    ['Jaké rozlišení máš nechat?', '', ['Doporučené', 'Co nejnižší', 'Co nejvyšší bez ohledu na monitor', 'Náhodné'], 'Odpovídá monitoru.'],
    ['Co se stane při nižším rozlišení, než je doporučené?', '', ['Obraz bude rozmazaný', 'Obraz bude ostřejší', 'Nic', 'Zvuk bude hlasitější'], 'Pixely nesedí na monitor.'],
    ['Co udělá měřítko 125 %?', '', ['Zvětší text, ikony a okna, obraz zůstane ostrý', 'Zmenší obraz', 'Změní jazyk', 'Ztlumí zvuk'], 'Měřítko zvětšuje.'],
    ['Písmo je moc malé. Co změníš?', '', ['Měřítko', 'Rozlišení na nižší', 'Jazyk klávesnice', 'Výchozí aplikaci'], 'Měřítko je správná volba.'],
    ['Kde najdeš rozlišení a měřítko?', '', ['Systém → Obrazovka', 'Čas a jazyk', 'Aplikace', 'Zvuk'], 'Nastavení obrazovky.'],
    ['Jak zvětšíš obsah jen v prohlížeči?', '', ['Ctrl + plus', 'Win + I', 'Alt + Shift', 'Ctrl + S'], 'Zoom v programu.'],
    ['Jak vrátíš zoom v prohlížeči na 100 %?', '', ['Ctrl + 0', 'Ctrl + Z', 'Ctrl + plus', 'Esc'], 'Ctrl + nula.'],
    ['Co je zvukový výstup?', '', ['Zařízení, kterým zvuk hraje', 'Mikrofon', 'Klávesnice', 'Program'], 'Reproduktory, sluchátka…'],
    ['Sluchátka nehrají. Co nejspíš zkontroluješ?', '', ['Jestli jsou vybraná jako výstup', 'Rozlišení', 'Jazyk klávesnice', 'Výchozí PDF'], 'Vybraný jiný výstup.'],
    ['Kde rychle přepneš výstup zvuku?', '', ['Ikona reproduktoru vpravo dole', 'Nabídka Start → Vypnout', 'Průzkumník', 'Kalkulačka'], 'Rychlé nastavení.'],
    ['Jak poznáš, že mikrofon funguje?', '', ['Při mluvení se hýbe ukazatel hlasitosti', 'Rozsvítí se monitor', 'Změní se jazyk', 'Nepoznám'], 'Test vstupu.'],
    ['Místo ě píšeš 2. Proč?', '', ['Je zapnutá jiná (např. anglická) klávesnice', 'Je rozbitá myš', 'Je malé rozlišení', 'Je vypnutý zvuk'], 'Jiné rozložení klávesnice.'],
    ['Jak přepneš jazyk klávesnice?', '', ['Win + mezerník nebo Alt + Shift', 'Ctrl + C', 'Win + L', 'F7'], 'Přepínání klávesnic.'],
    ['Kde přidáš novou klávesnici?', '', ['Čas a jazyk → Jazyk a oblast', 'Systém → Obrazovka', 'Zvuk', 'Aplikace'], 'Jazyk a oblast.'],
    ['Co je výchozí aplikace?', '', ['Program, ve kterém se soubor otevře po dvojkliku', 'První aplikace v nabídce Start', 'Smazaná aplikace', 'Hra'], 'Např. PDF v prohlížeči.'],
    ['Jak otevřeš soubor jednou v jiném programu?', '', ['Pravým tlačítkem → Otevřít v programu', 'Přejmenuji příponu', 'Smažu ho', 'Win + I'], 'Otevřít v programu.'],
    ['Proč se na školním PC některá nastavení nedají změnit?', '', ['Zamyká je správce', 'Počítač je rozbitý', 'Chybí internet', 'Je malé rozlišení'], 'Správa školní sítě.']
  ]
});
