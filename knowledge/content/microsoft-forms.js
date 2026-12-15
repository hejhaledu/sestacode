/* Knowledge – 9. ročník – Microsoft Forms */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['microsoft-forms'] = K => ({
  lead: 'Microsoft Forms je nástroj na online dotazníky a kvízy. Odpovědi se sbírají automaticky a dají se stáhnout do Excelu.',
  sections: [
    { title: 'Typy otázek',
      html:
        K.table(['Typ', 'Příklad', 'Kdy použít'], [
          ['<b>Uzavřená – Volba</b>', 'Jak se dopravuješ do školy? ○ pěšky ○ autobusem ○ autem ○ jinak', 'známé možnosti, snadno se vyhodnotí'],
          ['<b>Uzavřená – více odpovědí</b>', 'Co děláš o přestávce? ☐ jím ☐ mobil ☐ venku', 'víc možností naráz'],
          ['<b>Otevřená – Text</b>', 'Co bys na přestávkách změnil?', 'vlastní slova; vyhodnocuje se pracně'],
          ['<b>Škála (Hodnocení)</b>', 'Jak jsi spokojený s jídelnou? 1 – 5', 'míra souhlasu nebo spokojenosti']
        ]) +
        '<p>Uzavřené otázky se dobře počítají a zobrazí v grafu. U nich přidej možnost <b>Jiné</b> nebo <b>Nevím</b>, aby nikdo nemusel volit nepravdivě. Otevřených otázek dej jen málo.</p>' },
    { title: 'Neutrální otázky',
      html:
        K.vs(['Špatně', ['„Souhlasíš, že je jídlo v jídelně hrozné?“ (návodná)', '„Jíš zdravě a sportuješ?“ (dvě otázky v jedné)', 'možnosti 1–2, 2–4, 4–6 h (překrývají se)']], ['Správně', ['„Jak hodnotíš jídlo v jídelně?“ 1–5', 'dvě samostatné otázky', 'možnosti 0–1, 2–3, 4 a víc h']]) +
        '<p>Neutrální otázka nenaznačuje odpověď, ptá se jen na jednu věc a má jasné, nepřekrývající se možnosti.</p>' },
    { title: 'Nastavení: povinné odpovědi a anonymita',
      html:
        K.cards([
          ['*', 'Povinná odpověď', 'přepínač Povinné u otázky – bez odpovědi nejde formulář odeslat. Dávej jen u důležitých otázek.'],
          ['jméno', 'Záznam jména', 'v Nastavení: <b>Zaznamenat jméno</b>. U školního účtu Forms jinak jméno ukládá automaticky.'],
          ['anonym', 'Anonymita', 'pro citlivá témata vypni záznam jména a nastav, že odpovídat může „kdokoli“ – lidé pak odpovídají upřímněji.']
        ]) +
        K.note('Než dotazník rozešleš, <b>ověř v Nastavení</b>, jestli se jména zaznamenávají. Respondentům v úvodu napiš, jestli je dotazník anonymní, a dodrž to.', 'warn') },
    { title: 'Pilotní test a export',
      html:
        K.steps([['Náhled', 'tlačítko Náhled'], ['Pilotní test', '2–3 spolužáci vyplní'], ['Oprava', 'nejasné otázky'], ['Shromáždit odpovědi', 'odkaz / QR kód'], ['Export', 'Otevřít v Excelu']]) +
        '<p><b>Pilotní test</b> = dotazník vyplní pár lidí dřív, než ho rozešleš všem. Odhalí nejasné otázky, chybějící možnosti a ukáže, jak dlouho vyplnění trvá. Zkušební odpovědi pak smaž (Odpovědi → Odstranit všechny odpovědi). Výsledky stáhneš na kartě <b>Odpovědi → Otevřít výsledky v Excelu</b>: každý řádek je jeden respondent, každý sloupec jedna otázka.</p>' }
  ],
  map: { label: 'Microsoft Forms', kids: [
    { label: 'Otázky', kids: [{ label: 'uzavřená' }, { label: 'otevřená' }, { label: 'škála 1–5' }, { label: 'možnost Jiné' }] },
    { label: 'Neutralita', kids: [{ label: 'nenávodná' }, { label: 'jedna věc' }, { label: 'nepřekrývající se možnosti' }] },
    { label: 'Nastavení', kids: [{ label: 'povinná odpověď' }, { label: 'záznam jména' }, { label: 'anonymita' }] },
    { label: 'Před a po', kids: [{ label: 'náhled' }, { label: 'pilotní test' }, { label: 'smazat zkušební odpovědi' }, { label: 'export do Excelu' }] }
  ]},
  quiz: [
    ['K čemu je Microsoft Forms?', '', ['K online dotazníkům a kvízům', 'K psaní dopisů', 'Ke střihu videa', 'K 3D modelům'], 'Sběr odpovědí.'],
    ['Co je uzavřená otázka?', '', ['Otázka s danými možnostmi odpovědí', 'Otázka, kam se píše vlastní text', 'Smazaná otázka', 'Otázka bez odpovědi'], 'Volba z možností.'],
    ['Co je otevřená otázka?', '', ['Respondent odpovídá vlastními slovy', 'Má možnosti a), b), c)', 'Je povinná', 'Je to škála'], 'Text.'],
    ['Proč se uzavřené otázky dobře vyhodnocují?', '', ['Odpovědi se dají spočítat a zobrazit v grafu', 'Jsou delší', 'Jsou zábavnější', 'Nevyhodnocují se'], 'Počty.'],
    ['K čemu je škála 1–5?', '', ['K vyjádření míry souhlasu nebo spokojenosti', 'K psaní textu', 'K nahrání souboru', 'K zadání jména'], 'Hodnocení.'],
    ['Proč přidat možnost Jiné nebo Nevím?', '', ['Aby nikdo nemusel volit nepravdivě', 'Aby byl dotazník delší', 'Kvůli barvám', 'Není důvod'], 'Úplné možnosti.'],
    ['Která otázka je návodná?', '', ['Souhlasíš, že je jídlo v jídelně hrozné?', 'Jak hodnotíš jídlo v jídelně?', 'Kolikrát týdně jíš v jídelně?', 'Jíš v jídelně?'], 'Naznačuje odpověď.'],
    ['Co je špatně na otázce „Jíš zdravě a sportuješ?“', '', ['Ptá se na dvě věci najednou', 'Je moc krátká', 'Je otevřená', 'Nic'], 'Dvě otázky v jedné.'],
    ['Které možnosti se nepřekrývají?', '', ['0–1 h, 2–3 h, 4 a víc', '1–2 h, 2–4 h, 4–6 h', '1–3 h, 2–5 h', '0–5 h, 3–8 h'], 'Hranice se nesmí opakovat.'],
    ['Co udělá přepínač Povinné?', '', ['Bez odpovědi nejde formulář odeslat', 'Skryje otázku', 'Smaže odpovědi', 'Zapne anonymitu'], 'Povinná otázka.'],
    ['Kde nastavíš záznam jmen respondentů?', '', ['V Nastavení formuláře: Zaznamenat jméno', 'V otázce typu Text', 'V Excelu', 'Nikde'], 'Nastavení.'],
    ['Proč vypnout záznam jména u citlivého tématu?', '', ['Lidé pak odpovídají upřímněji', 'Aby byl dotazník kratší', 'Kvůli grafu', 'Není důvod'], 'Anonymita.'],
    ['Co uděláš před rozesláním dotazníku?', '', ['Ověřím v Nastavení, jestli se zaznamenávají jména', 'Nic', 'Smažu otázky', 'Pošlu ho bez kontroly'], 'Kontrola nastavení.'],
    ['Co je pilotní test?', '', ['Vyplnění dotazníku pár lidmi před rozesláním všem', 'Konečné vyhodnocení', 'Export do Excelu', 'Smazání dotazníku'], 'Zkouška.'],
    ['Co pilotní test odhalí?', '', ['Nejasné otázky, chybějící možnosti a délku vyplnění', 'Výsledky výzkumu', 'Jména respondentů', 'Nic'], 'Chyby dotazníku.'],
    ['Co uděláš se zkušebními odpověďmi z pilotu?', '', ['Smažu je', 'Nechám je ve výsledcích', 'Zdvojnásobím je', 'Pošlu je učiteli jako výsledky'], 'Nezkreslovat data.'],
    ['Jak dotazník rozešleš?', '', ['Odkazem nebo QR kódem', 'Vytištěním', 'Ústně', 'Nejde to'], 'Shromáždit odpovědi.'],
    ['Kde stáhneš výsledky do Excelu?', '', ['Odpovědi → Otevřít výsledky v Excelu', 'Náhled', 'Nastavení', 'Motiv'], 'Export.'],
    ['Co je v exportu jeden řádek?', '', ['Jeden respondent', 'Jedna otázka', 'Celý dotazník', 'Jeden graf'], 'Řádek = odpovědi jednoho člověka.'],
    ['Co je v exportu jeden sloupec?', '', ['Jedna otázka', 'Jeden respondent', 'Datum', 'Graf'], 'Sloupec = otázka.']
  ]
});
