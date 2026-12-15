/* Knowledge – 9. ročník – Výzkum • návrh */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['vyzkum-navrh'] = K => ({
  lead: 'Výzkum odpovídá na otázku pomocí dat, ne odhadem. Dobrý výzkum začíná jasným cílem a promyšleným výběrem, koho se zeptáš.',
  sections: [
    { title: 'Cíl a výzkumná otázka',
      html:
        '<p><b>Cíl</b> říká, co chceš zjistit a proč: „Zjistit, jak žáci 2. stupně tráví přestávky, a navrhnout zlepšení.“ <b>Výzkumná otázka</b> je konkrétní otázka, na kterou bude výzkum odpovídat. Musí jít <b>zodpovědět daty</b>, která opravdu získáš.</p>' +
        K.vs(['Špatná výzkumná otázka', ['„Jsou přestávky dobré?“ – co je „dobré“?', '„Proč jsou lidé líní?“ – hodnotí, ne zjišťuje', 'příliš široká, nejde změřit']],
             ['Dobrá výzkumná otázka', ['„Kolik minut tráví žáci 2. stupně o velké přestávce na mobilu?“', '„Které aktivity by si žáci na přestávku přáli nejčastěji?“', 'konkrétní, měřitelná, neutrální']]) +
        '<p>Na jeden výzkum stačí <b>2–3 výzkumné otázky</b>. Z nich pak vzniknou otázky do dotazníku.</p>' },
    { title: 'Cílová skupina a respondenti',
      html:
        K.terms([
          ['Cílová skupina (populace)', 'všichni, o kom chceš něco zjistit: např. všichni žáci 6.–9. ročníku školy'],
          ['Respondent', 'člověk, který odpovídá v dotazníku'],
          ['Vzorek', 'část cílové skupiny, kterou se opravdu zeptáš, např. 60 žáků z 240'],
          ['Výběr respondentů', 'způsob, jak vzorek vybereš']
        ]) +
        K.chain([['Cílová skupina', '240 žáků 2. stupně'], ['Výběr', 'náhodně z každé třídy'], ['Vzorek', '60 respondentů']]) },
    { title: 'Zkreslení',
      html:
        '<p><b>Zkreslení</b> nastane, když vzorek nebo otázky způsobí, že výsledek <b>neodpovídá skutečnosti</b> celé cílové skupiny.</p>' +
        K.table(['Chyba', 'Příklad', 'Jak se vyhnout'], [
          ['jednostranný vzorek', 'ptáš se jen své třídy nebo jen kamarádů', 'zahrnout všechny ročníky, vybírat náhodně'],
          ['dobrovolníci', 'odpovídají jen ti, koho téma baví', 'oslovit všechny, ne jen nadšence'],
          ['návodná otázka', '„Nemyslíš, že je přestávek málo?“', 'neutrální formulace bez naznačení odpovědi'],
          ['malý vzorek', '5 odpovědí za celou školu', 'větší vzorek, výsledky jen opatrně zobecňovat']
        ]) +
        K.note('Výsledky platí jen pro skupinu, kterou vzorek dobře zastupuje. Když se ptáš jen 9. tříd, nemůžeš tvrdit, jak to mají šesťáci.', 'warn') }
  ],
  map: { label: 'Výzkum • návrh', kids: [
    { label: 'Otázka', kids: [{ label: 'cíl' }, { label: 'výzkumná otázka' }, { label: 'konkrétní a měřitelná' }, { label: '2–3 otázky' }] },
    { label: 'Koho', kids: [{ label: 'cílová skupina' }, { label: 'respondent' }, { label: 'vzorek' }, { label: 'náhodný výběr' }] },
    { label: 'Zkreslení', kids: [{ label: 'jen kamarádi' }, { label: 'dobrovolníci' }, { label: 'návodná otázka' }, { label: 'malý vzorek' }] }
  ]},
  quiz: [
    ['Co říká cíl výzkumu?', '', ['Co chci zjistit a proč', 'Kolik mám respondentů', 'Jakou barvu má graf', 'Kdo je autor'], 'Cíl = smysl výzkumu.'],
    ['Co je výzkumná otázka?', '', ['Konkrétní otázka, na kterou výzkum odpovídá', 'Otázka na kamaráda', 'Jakákoli otázka v dotazníku', 'Nadpis prezentace'], 'Zodpoví se daty.'],
    ['Která výzkumná otázka je dobrá?', '', ['Kolik minut tráví žáci 2. stupně o velké přestávce na mobilu?', 'Jsou přestávky dobré?', 'Proč jsou lidé líní?', 'Co si myslíš?'], 'Konkrétní a měřitelná.'],
    ['Proč je „Jsou přestávky dobré?“ špatná výzkumná otázka?', '', ['Není jasné, co je „dobré“, nejde to změřit', 'Je moc krátká', 'Je v češtině', 'Je dobrá'], 'Neurčitá.'],
    ['Kolik výzkumných otázek stačí na jeden výzkum?', '', ['2–3', '30', '0', '100'], 'Méně je přehlednější.'],
    ['Co je cílová skupina?', '', ['Všichni, o kom chci něco zjistit', 'Jen ti, kdo odpověděli', 'Moje třída vždy', 'Učitelé'], 'Populace.'],
    ['Kdo je respondent?', '', ['Člověk, který odpovídá v dotazníku', 'Autor výzkumu', 'Učitel', 'Graf'], 'Odpovídající.'],
    ['Co je vzorek?', '', ['Část cílové skupiny, kterou se opravdu zeptám', 'Celá škola vždy', 'Jedna otázka', 'Výsledek'], 'Vybraná část.'],
    ['Cílová skupina je 240 žáků, ptáš se 60. Co je těch 60?', '', ['Vzorek', 'Cílová skupina', 'Výzkumná otázka', 'Zkreslení'], 'Vzorek respondentů.'],
    ['Jak vybrat vzorek ze všech tříd 2. stupně?', '', ['Náhodně z každé třídy', 'Jen kamarády', 'Jen svou třídu', 'Jen ty, kdo se přihlásí'], 'Zastoupení všech.'],
    ['Co je zkreslení?', '', ['Výsledek neodpovídá skutečnosti celé cílové skupiny', 'Chyba v pravopise', 'Barevný graf', 'Velký vzorek'], 'Bias.'],
    ['Proč je špatné ptát se jen kamarádů?', '', ['Vzorek je jednostranný a výsledek zkreslený', 'Kamarádi lžou', 'Je to zakázané', 'Je to v pořádku'], 'Nezastupují všechny.'],
    ['Proč může zkreslit výsledek, když odpovídají jen dobrovolníci?', '', ['Odpovídají hlavně ti, koho téma baví', 'Dobrovolníci neumí psát', 'Je jich moc', 'Nezkreslí'], 'Výběr podle zájmu.'],
    ['Která otázka je návodná?', '', ['Nemyslíš, že je přestávek málo?', 'Kolik přestávek máš za den?', 'Jak trávíš velkou přestávku?', 'Kolik minut trvá přestávka?'], 'Naznačuje odpověď.'],
    ['Jak se vyhnout návodné otázce?', '', ['Neutrální formulací bez naznačení odpovědi', 'Delší otázkou', 'Vykřičníkem', 'Odpovědí v otázce'], 'Neutralita.'],
    ['Co je problém s 5 odpověďmi za celou školu?', '', ['Malý vzorek, výsledky nejde spolehlivě zobecnit', 'Nic', 'Je to moc odpovědí', 'Graf bude moc velký'], 'Malý vzorek.'],
    ['Ptal ses jen 9. tříd. Pro koho výsledek platí?', '', ['Hlavně pro deváťáky', 'Pro celou školu', 'Pro šesťáky', 'Pro všechny školy v ČR'], 'Jen pro zastoupenou skupinu.'],
    ['Z čeho vzniknou otázky do dotazníku?', '', ['Z výzkumných otázek', 'Z grafů', 'Náhodně', 'Z odpovědí'], 'Výzkumná otázka → dotazník.'],
    ['Jaká má být výzkumná otázka?', '', ['Konkrétní, měřitelná a neutrální', 'Co nejobecnější', 'Hodnotící', 'Tajná'], 'Tři vlastnosti.'],
    ['Na co výzkum odpovídá?', '', ['Na otázku pomocí dat, ne odhadem', 'Na otázku pomocí názoru autora', 'Na nic', 'Na pocity'], 'Data, ne dojmy.']
  ]
});
