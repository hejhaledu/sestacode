/* Knowledge – 9. ročník – Počítač • správa systému */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['pocitac-sprava-systemu'] = K => {
  const disk = [['Aplikace', 120], ['Dokumenty', 40], ['Videa', 180], ['Systém', 60], ['Volné', 112]];
  return {
    lead: 'Počítač potřebuje péči: aktualizace, volné místo na disku a zálohy. Kdo ví, jak systém spravovat, vyřeší i zaseknutý program nebo ztracený soubor.',
    sections: [
      { title: 'Uživatelský účet a oprávnění správce',
        html:
          K.vs(['Standardní uživatel', ['běžná práce: programy, soubory, internet', 'nemůže instalovat programy pro všechny ani měnit systém', 'chráněný proti nechtěným změnám']],
               ['Správce (administrátor)', ['může instalovat, mazat, měnit nastavení systému', 'Windows se ptá: „Chcete této aplikaci povolit změny?“', 'na každodenní práci se nepoužívá']]) +
          '<p>Na školním počítači jsi <b>standardní uživatel</b>, správcem je IT správce školy. I doma je bezpečnější pracovat pod běžným účtem: škodlivý program pak nemůže snadno změnit systém. Na dotaz o oprávnění odpovídej „Ano“, jen když víš, co instaluješ.</p>' },
      { title: 'Aktualizace',
        html:
          '<p><b>Aktualizace</b> (Nastavení → <b>Windows Update</b>) opravují chyby a hlavně <b>bezpečnostní díry</b>, které by mohli zneužít útočníci. Instaluj je pravidelně a nech počítač po aktualizaci <b>restartovat</b>. Aktualizuj i aplikace a prohlížeč. Počítač bez aktualizací je jako dům s rozbitým zámkem.</p>' },
      { title: 'Úložiště: co zabírá místo',
        html:
          '<div class="kn-two">' + K.bars({ items: disk, title: 'Disk 512 GB – obsazení (GB)' }) +
          '<p>V Nastavení → Systém → <b>Úložiště</b> uvidíš, co zabírá místo: aplikace, dokumenty, videa, dočasné soubory. Největší bývají <b>videa</b> a hry. Místo uvolníš: smazáním nepotřebných souborů, vysypáním koše, odinstalací programů, vyčištěním <b>dočasných souborů</b>, přesunem do cloudu nebo na externí disk.</p></div>' +
          K.note('Plný disk zpomaluje počítač a brání aktualizacím. Nech volných aspoň 10–15 % místa.', 'warn') },
      { title: 'Správce úloh',
        html:
          '<p><b>Správce úloh</b> otevřeš ' + K.keys(['Ctrl', 'Shift', 'Esc']) + ' (nebo Ctrl + Alt + Del → Správce úloh). Ukazuje běžící programy a kolik zatěžují <b>procesor</b>, <b>paměť</b> a disk. Zaseknutý program („Neodpovídá“) vyber a klikni na <b>Ukončit úlohu</b>. Neukončuj procesy, kterým nerozumíš – mohou patřit systému.</p>' },
      { title: 'Záloha a obnova',
        html:
          K.steps([['Záloha', 'kopie na OneDrive / externí disk'], ['Problém', 'smazaný nebo poškozený soubor'], ['Obnova', 'historie verzí, koš, záloha'], ['Kontrola', 'soubor se otevře']]) +
          '<p><b>Záloha</b> je kopie dat na jiném místě. <b>Obnova</b> je vrácení dat ze zálohy. Zálohu je potřeba <b>vyzkoušet</b>: zkušební soubor smaž a obnov ho. Záloha, ze které nejde nic obnovit, je k ničemu. Ve Windows pomůže i <b>Historie souborů</b> nebo OneDrive s historií verzí.</p>' }
    ],
    map: { label: 'Počítač • správa systému', kids: [
      { label: 'Účty', kids: [{ label: 'standardní uživatel' }, { label: 'správce' }, { label: 'dotaz na oprávnění' }] },
      { label: 'Aktualizace', kids: [{ label: 'Windows Update' }, { label: 'bezpečnostní opravy' }, { label: 'restart' }] },
      { label: 'Úložiště', kids: [{ label: 'co zabírá místo' }, { label: 'dočasné soubory' }, { label: '10–15 % volno' }] },
      { label: 'Nástroje', kids: [{ label: 'Správce úloh Ctrl+Shift+Esc' }, { label: 'Ukončit úlohu' }, { label: 'záloha a obnova' }, { label: 'vyzkoušet obnovu' }] }
    ]},
    quiz: [
      ['Co smí standardní uživatel?', '', ['Běžnou práci: programy, soubory, internet', 'Měnit systém pro všechny', 'Instalovat ovladače bez dotazu', 'Mazat cizí účty'], 'Omezená práva.'],
      ['Co smí správce (administrátor)?', '', ['Instalovat, mazat a měnit nastavení systému', 'Jen číst e-maily', 'Nic víc než uživatel', 'Jen hrát hry'], 'Plná práva.'],
      ['Proč je bezpečnější pracovat pod standardním účtem?', '', ['Škodlivý program nemůže snadno změnit systém', 'Počítač je rychlejší', 'Nefunguje internet', 'Není to bezpečnější'], 'Ochrana systému.'],
      ['Kdy odpovíš „Ano“ na dotaz o povolení změn?', '', ['Jen když vím, co instaluji', 'Vždy', 'Nikdy', 'Když spěchám'], 'Pozor na neznámé programy.'],
      ['K čemu jsou aktualizace?', '', ['Opravují chyby a bezpečnostní díry', 'Mažou soubory', 'Zpomalují počítač', 'Mění tapetu'], 'Bezpečnost.'],
      ['Kde ve Windows najdeš aktualizace?', '', ['Nastavení → Windows Update', 'Správce úloh', 'Koš', 'Průzkumník'], 'Windows Update.'],
      ['Co uděláš po instalaci aktualizací?', '', ['Nechám počítač restartovat', 'Smažu je', 'Vypnu Wi-Fi navždy', 'Nic'], 'Dokončení instalace.'],
      ['Kde zjistíš, co zabírá místo na disku?', '', ['Nastavení → Systém → Úložiště', 'Správce úloh', 'Windows Update', 'Kalkulačka'], 'Úložiště.'],
      ['Co zabírá podle grafu nejvíc místa?', K.bars({ items: disk, title: 'Disk 512 GB – obsazení (GB)' }), ['Videa', 'Dokumenty', 'Systém', 'Aplikace'], '180 GB.'],
      ['Které soubory bývají největší?', '', ['Videa a hry', 'Textové dokumenty', 'Zástupci', 'Kontakty'], 'Velké soubory.'],
      ['Jak uvolníš místo na disku?', '', ['Smažu nepotřebné, vysypu koš, vyčistím dočasné soubory', 'Přidám víc videí', 'Vypnu aktualizace', 'Nijak'], 'Úklid disku.'],
      ['Kolik místa na disku nechat volné?', '', ['Aspoň 10–15 %', '0 %', '1 MB', 'Na tom nezáleží'], 'Kvůli rychlosti a aktualizacím.'],
      ['Jak otevřeš Správce úloh?', '', ['Ctrl + Shift + Esc', 'Win + L', 'Ctrl + C', 'Alt + Tab'], 'Zkratka.'],
      ['Co ukazuje Správce úloh?', '', ['Běžící programy a zátěž procesoru, paměti a disku', 'Seznam fotek', 'Historii prohlížeče', 'Kalendář'], 'Přehled výkonu.'],
      ['Program „Neodpovídá“. Co uděláš?', '', ['Ve Správci úloh ho vyberu a Ukončit úlohu', 'Smažu disk', 'Vypnu monitor', 'Čekám týden'], 'Ukončit úlohu.'],
      ['Proč neukončovat neznámé procesy?', '', ['Mohou patřit systému', 'Jsou to viry', 'Jsou to hry', 'Nevadí to'], 'Nestabilita systému.'],
      ['Co je záloha?', '', ['Kopie dat na jiném místě', 'Aktualizace', 'Správce úloh', 'Účet správce'], 'Pojistka.'],
      ['Co je obnova?', '', ['Vrácení dat ze zálohy', 'Smazání dat', 'Instalace programu', 'Restart'], 'Restore.'],
      ['Proč zálohu vyzkoušet?', '', ['Záloha, ze které nejde nic obnovit, je k ničemu', 'Aby byla větší', 'Kvůli rychlosti', 'Není potřeba'], 'Ověřit funkčnost.'],
      ['Jak zálohu vyzkoušíš?', '', ['Zkušební soubor smažu a obnovím ho', 'Smažu celou zálohu', 'Restartuji', 'Nijak'], 'Test obnovy.']
    ]
  };
};
