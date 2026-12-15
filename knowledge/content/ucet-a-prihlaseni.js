/* Knowledge – 4. ročník – Účet a přihlášení */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['ucet-a-prihlaseni'] = K => ({
  lead: 'Ve škole má každý žák svůj účet. Díky němu počítač ví, kdo u něj sedí, a ukáže ti jen tvoje soubory.',
  sections: [
    { title: 'Co je účet',
      html:
        '<p><b>Účet</b> je tvoje místo v počítači. Patří k němu <b>uživatelské jméno</b> a <b>heslo</b>. Uživatelské jméno říká, <b>kdo jsi</b>. Heslo dokazuje, že jsi to opravdu ty.</p>' +
        K.win('Přihlášení do Windows', '<div style="text-align:center;padding:6px 0"><div style="width:54px;height:54px;border-radius:50%;background:var(--bg-subtle);margin:0 auto 8px"></div>' +
          '<div class="row" style="justify-content:center;border:1px solid var(--border);margin:6px auto;max-width:240px">jan.novak@zs6.cz</div>' +
          '<div class="row" style="justify-content:center;border:1px solid var(--border);margin:6px auto;max-width:240px">••••••••</div>' +
          '<span class="btn">Přihlásit se</span></div>') +
        K.cards([
          ['jméno', 'Uživatelské jméno', 'Můžeš ho ukázat. Je podle něj vidět, komu účet patří.'],
          ['heslo', 'Heslo', 'Je tajné. Nikomu ho neříkej, ani kamarádovi.'],
          ['tvůj', 'Tvoje soubory', 'Po přihlášení vidíš svoje dokumenty a nastavení.']
        ]) },
    { title: 'Přihlášení krok za krokem',
      html:
        K.steps([
          ['Napiš jméno', 'do prvního políčka'],
          ['Napiš heslo', 'tečky skrývají znaky'],
          ['Stiskni Enter', 'nebo klikni na Přihlásit'],
          ['Počkej', 'načte se tvoje plocha']
        ]) +
        '<p>Při psaní hesla vidíš jen <b>tečky</b>, aby ho nikdo za tebou nepřečetl. Když se přihlášení nepovede, zkontroluj, jestli nemáš zapnutý <b>Caps Lock</b> (velká písmena) a správnou klávesnici.</p>' +
        K.note('Silné heslo je dlouhé a nedá se uhodnout. Nepoužívej svoje jméno ani datum narození.') },
    { title: 'Zamknout, odhlásit, vypnout',
      html:
        '<p>Když od počítače odcházíš, nesmíš ho nechat otevřený. Kdokoli by si mohl přečíst nebo smazat tvoje soubory. Máš tři možnosti:</p>' +
        K.table(['Co udělám', 'Jak', 'Co se stane'], [
          ['<b>Zamknout</b>', K.keys(['Win', 'L']), 'Obrazovka se zamkne, programy zůstanou otevřené. Odemkneš heslem.'],
          ['<b>Odhlásit</b>', 'Start → ikona účtu → Odhlásit se', 'Tvoje programy se zavřou a k počítači se může přihlásit další žák.'],
          ['<b>Vypnout</b>', 'Start → Napájení → Vypnout', 'Počítač se úplně vypne. Používá se na konci hodiny nebo dne.']
        ]) +
        K.note('Než se odhlásíš nebo vypneš počítač, <b>ulož</b> svou práci. Jinak o ni můžeš přijít.', 'warn') }
  ],
  remember: [
    'Účet = uživatelské jméno (kdo jsem) + heslo (tajné, jen pro mě).',
    'Odcházím na chvíli: zamknu (Win + L). Končím: uložím práci, odhlásím se nebo vypnu.'
  ],
  map: { label: 'Účet a přihlášení', kids: [
    { label: 'Účet', kids: [{ label: 'uživatelské jméno' }, { label: 'heslo' }, { label: 'moje soubory' }] },
    { label: 'Přihlášení', kids: [{ label: 'napsat jméno' }, { label: 'napsat heslo' }, { label: 'Enter' }, { label: 'pozor na Caps Lock' }] },
    { label: 'Odchod', kids: [{ label: 'zamknout Win + L' }, { label: 'odhlásit se' }, { label: 'vypnout' }] },
    { label: 'Bezpečí', kids: [{ label: 'heslo nikomu' }, { label: 'silné heslo' }, { label: 'nenechat otevřené' }] }
  ]},
  quiz: [
    ['Co patří k účtu žáka?', '', ['Uživatelské jméno a heslo', 'Jen jméno spolužáka', 'Číslo počítače', 'Barva plochy'], 'Účet tvoří uživatelské jméno a heslo.'],
    ['Co říká uživatelské jméno?', '', ['Kdo jsem', 'Kolik je hodin', 'Jaký mám počítač', 'Jak rychlý je internet'], 'Uživatelské jméno říká, komu účet patří.'],
    ['K čemu slouží heslo?', '', ['Dokazuje, že jsem to opravdu já', 'Zrychlí počítač', 'Zapne tiskárnu', 'Změní barvu písma'], 'Heslo zná jen majitel účtu, proto dokazuje, kdo se přihlašuje.'],
    ['Komu můžeš říct svoje heslo?', '', ['Nikomu, je tajné', 'Kamarádovi ve třídě', 'Komukoli, kdo se zeptá', 'Všem v chatu'], 'Heslo je tajné. Kdo ho zná, může pracovat pod tvým jménem.'],
    ['Proč při psaní hesla vidíš jen tečky?', '', ['Aby heslo nikdo nepřečetl za mými zády', 'Protože klávesnice nefunguje', 'Protože heslo je prázdné', 'Aby se heslo smazalo'], 'Tečky skrývají znaky hesla před ostatními.'],
    ['Co máš zkontrolovat, když přihlášení nejde?', '', ['Jestli nemám zapnutý Caps Lock', 'Jestli je zapnutá tiskárna', 'Jestli svítí monitor spolužáka', 'Jestli je otevřené okno'], 'Zapnutý Caps Lock píše velká písmena a heslo pak nesedí.'],
    ['Které klávesy zamknou počítač?', '', ['Win + L', 'Ctrl + C', 'Alt + F4', 'Shift + Enter'], 'Win + L okamžitě zamkne obrazovku.'],
    ['Co se stane, když počítač zamkneš?', '', ['Obrazovka se zamkne, ale programy zůstanou otevřené', 'Počítač se vypne', 'Smažou se moje soubory', 'Přihlásí se jiný žák'], 'Zamčení jen schová obrazovku, práce zůstane rozdělaná.'],
    ['Jak odemkneš zamčený počítač?', '', ['Napíšu svoje heslo', 'Vytáhnu myš', 'Restartuji ho', 'Zavřu všechny okna'], 'Zamčený počítač odemkneš svým heslem.'],
    ['Co se stane při odhlášení?', '', ['Moje programy se zavřou a může se přihlásit další žák', 'Počítač se zamkne a programy zůstanou', 'Smaže se můj účet', 'Nic'], 'Odhlášením ukončíš práci pod svým účtem.'],
    ['Kde najdeš vypnutí počítače?', '', ['Start → Napájení → Vypnout', 'V koši', 'V kalkulačce', 'Na klávesnici Shift'], 'Vypnutí je v nabídce Start pod tlačítkem Napájení.'],
    ['Co musíš udělat, než se odhlásíš?', '', ['Uložit svou práci', 'Vypnout monitor', 'Smazat plochu', 'Odpojit myš'], 'Neuloženou práci bys mohl ztratit.'],
    ['Proč nesmíš nechat počítač otevřený, když odcházíš?', '', ['Někdo by mohl číst nebo mazat moje soubory', 'Počítač by se přehřál', 'Vybila by se myš', 'Zmizel by internet'], 'Otevřený účet může zneužít kdokoli, kdo si k počítači sedne.'],
    ['Které heslo je nejsilnější?', '', ['Dlouhé heslo, které se nedá uhodnout', 'Moje jméno', 'Moje datum narození', '1234'], 'Silné heslo je dlouhé a nedá se uhodnout.'],
    ['Odcházíš od počítače jen na chvilku. Co uděláš?', '', ['Zamknu ho', 'Vypnu ho ze zásuvky', 'Nechám ho otevřený', 'Smažu soubory'], 'Na chvíli stačí zamknout, programy zůstanou připravené.'],
    ['Končí hodina a odcházíš. Co uděláš?', '', ['Uložím práci a odhlásím se nebo počítač vypnu', 'Jen zhasnu monitor', 'Nechám vše otevřené', 'Napíšu heslo na lístek'], 'Na konci práce ulož a odhlas se nebo vypni počítač.'],
    ['Co uvidíš po přihlášení?', '', ['Svoji plochu, dokumenty a nastavení', 'Soubory všech žáků', 'Jen černou obrazovku', 'Heslo spolužáka'], 'Účet ti ukáže jen tvoje soubory a nastavení.'],
    ['Které z toho můžeš ukázat ostatním?', '', ['Uživatelské jméno', 'Heslo', 'Heslo i jméno na lístku', 'Nic z toho nemá smysl'], 'Jméno není tajné, heslo ano.'],
    ['Co uděláš po napsání hesla?', '', ['Stisknu Enter nebo kliknu na Přihlásit', 'Stisknu Delete', 'Vypnu počítač', 'Napíšu heslo znovu do jména'], 'Enter nebo tlačítko Přihlásit odešle jméno a heslo.'],
    ['Jaký je rozdíl mezi zamknutím a vypnutím?', '', ['Zamknutí nechá programy otevřené, vypnutí počítač úplně ukončí', 'Žádný', 'Vypnutí nechá programy otevřené', 'Zamknutí smaže soubory'], 'Zamknutí je na chvíli, vypnutí na konec práce.']
  ]
});
