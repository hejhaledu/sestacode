/* Knowledge – 6. ročník – Sdílení a spolupráce */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['sdileni-a-spoluprace'] = K => ({
  lead: 'Soubor v OneDrivu můžeš sdílet se spolužáky a pracovat na něm společně. Ty jako vlastník rozhoduješ, kdo ho uvidí a kdo ho smí měnit.',
  sections: [
    { title: 'Vlastník a oprávnění',
      html:
        '<p><b>Vlastník</b> je ten, kdo soubor vytvořil a má ho ve svém OneDrivu. Jen vlastník (nebo ten, komu to dovolí) určuje <b>oprávnění</b> ostatních:</p>' +
        K.vs(['Může zobrazit (čtení)', ['soubor si přečte', 'nic v něm nezmění', 'vhodné pro ostatní spolužáky, učitele k nahlédnutí']],
             ['Může upravovat (úpravy)', ['může měnit text, mazat, přidávat', 'vidíš, kdo co upravuje', 'jen pro ty, kdo na práci spolupracují']]) },
    { title: 'Sdílení: komu a jak',
      html:
        K.win('Sdílet „Projekt – Planety.docx“', '<div class="row" style="border:1px solid var(--border)">Přidat jméno: <b>&nbsp;Eva Malá</b></div>' +
          '<div class="row"><span style="flex:1">Eva Malá</span><b>Může upravovat ▾</b></div><div class="row"><span style="flex:1">Lidé ve škole s odkazem</span><b>Může zobrazit ▾</b></div><span class="btn">Odeslat</span>') +
        K.table(['Možnost odkazu', 'Kdo soubor otevře'], [
          ['<b>Konkrétní osoby</b>', 'jen lidé, které vybereš jménem – nejbezpečnější'],
          ['<b>Lidé ve škole</b> s odkazem', 'kdokoli se školním účtem, komu se odkaz dostane'],
          ['<b>Kdokoli s odkazem</b>', 'kdokoli na internetu – škola to často nepovoluje']
        ]) +
        K.note('Odkaz se dá přeposlat dál. Pokud nechceš, aby soubor viděl kdokoli, sdílej s <b>konkrétními osobami</b>.', 'warn') },
    { title: 'Komentáře a společná práce',
      html:
        '<p>Na sdíleném dokumentu může pracovat víc lidí <b>současně</b>. Vidíš jejich jména a kde právě píšou. <b>Komentář</b> (Revize → Nový komentář) je poznámka na okraji dokumentu: zeptáš se nebo navrhneš změnu, aniž bys měnil text. Ve komentáři můžeš spolužáka zmínit pomocí <b>@jméno</b> a přijde mu upozornění. Vyřešený komentář označíš jako <b>Vyřešit</b>.</p>' },
    { title: 'Odebrání přístupu',
      html:
        K.steps([['Sdílet', 'u souboru'], ['Spravovat přístup', ''], ['Vyber osobu', 'nebo odkaz'], ['Odebrat / Přestat sdílet', '']]) +
        '<p>Když projekt skončí nebo jsi někomu dal přístup omylem, přístup <b>odeber</b>. Člověk pak soubor už neotevře. Oprávnění můžeš i změnit, třeba z úprav na pouhé zobrazení.</p>' }
  ],
  map: { label: 'Sdílení a spolupráce', kids: [
    { label: 'Role', kids: [{ label: 'vlastník' }, { label: 'může zobrazit' }, { label: 'může upravovat' }] },
    { label: 'Komu', kids: [{ label: 'konkrétní osoby' }, { label: 'lidé ve škole s odkazem' }, { label: 'kdokoli s odkazem' }] },
    { label: 'Spolupráce', kids: [{ label: 'práce současně' }, { label: 'komentář' }, { label: '@zmínka' }, { label: 'vyřešit' }] },
    { label: 'Správa', kids: [{ label: 'spravovat přístup' }, { label: 'změnit oprávnění' }, { label: 'odebrat přístup' }] }
  ]},
  quiz: [
    ['Kdo je vlastník souboru?', '', ['Ten, kdo ho vytvořil a má ho ve svém OneDrivu', 'Každý, kdo ho otevře', 'Učitel vždy', 'Microsoft'], 'Vlastník rozhoduje o sdílení.'],
    ['Co smí člověk s oprávněním „Může zobrazit“?', '', ['Soubor si přečte, ale nezmění ho', 'Měnit a mazat text', 'Sdílet dál jako vlastník', 'Nic'], 'Čtení = jen prohlížení.'],
    ['Co smí člověk s oprávněním „Může upravovat“?', '', ['Měnit, mazat a přidávat', 'Jen číst', 'Jen tisknout', 'Nic'], 'Úpravy = změny obsahu.'],
    ['Komu dáš úpravy?', '', ['Jen těm, kdo na práci spolupracují', 'Všem na internetu', 'Nikomu nikdy', 'Náhodným lidem'], 'Úpravy jen spolupracovníkům.'],
    ['Která možnost sdílení je nejbezpečnější?', '', ['Konkrétní osoby', 'Kdokoli s odkazem', 'Lidé ve škole s odkazem', 'Zveřejnit na webu'], 'Jen vybraní lidé.'],
    ['Kdo otevře soubor sdílený jako „Kdokoli s odkazem“?', '', ['Kdokoli, komu se odkaz dostane', 'Jen já', 'Jen učitel', 'Nikdo'], 'Odkaz funguje pro všechny.'],
    ['Proč je odkaz pro kohokoli riskantní?', '', ['Odkaz se dá přeposlat dál', 'Soubor se smaže', 'Je pomalý', 'Není riskantní'], 'Nevíš, kam se odkaz dostane.'],
    ['Jak spolužákovi povolíš úpravy a ostatním jen čtení?', '', ['Spolužákovi „Může upravovat“, odkaz pro ostatní „Může zobrazit“', 'Všem úpravy', 'Všem čtení', 'Nijak'], 'Každý může mít jiné oprávnění.'],
    ['Může na dokumentu pracovat víc lidí najednou?', '', ['Ano, současně', 'Ne', 'Jen dva', 'Jen učitel'], 'Spolupráce v reálném čase.'],
    ['Co je komentář?', '', ['Poznámka na okraji dokumentu, která nemění text', 'Smazání textu', 'Nový soubor', 'Oprávnění'], 'Komentář = poznámka.'],
    ['Kde vložíš komentář ve Wordu?', '', ['Revize → Nový komentář', 'Vložení → Obrázky', 'Soubor → Tisk', 'Domů → Styly'], 'Komentáře jsou v Revizi.'],
    ['Jak v komentáři upozorníš konkrétního spolužáka?', '', ['Napíšu @ a jeho jméno', 'Napíšu jeho heslo', 'Zavolám mu', 'Smažu komentář'], '@zmínka pošle upozornění.'],
    ['Co uděláš s komentářem, který je vyřešený?', '', ['Označím ho Vyřešit', 'Smažu celý dokument', 'Nechám ho navždy', 'Přeposlat ho'], 'Vyřešit uklidí komentáře.'],
    ['Kde odebereš přístup?', '', ['Sdílet → Spravovat přístup', 'V koši', 'V Historii verzí', 'Ve Stylech'], 'Správa přístupu.'],
    ['Co se stane po odebrání přístupu?', '', ['Člověk soubor už neotevře', 'Soubor se smaže', 'Soubor se mu stáhne', 'Nic'], 'Přístup zmizí.'],
    ['Dal jsi omylem úpravy. Co můžeš udělat?', '', ['Změnit oprávnění na Může zobrazit', 'Nic', 'Smazat svůj účet', 'Přejmenovat soubor'], 'Oprávnění jde změnit.'],
    ['Kdo otevře soubor sdílený jako „Lidé ve škole s odkazem“?', '', ['Kdokoli se školním účtem, kdo má odkaz', 'Kdokoli na světě', 'Jen já', 'Jen ředitel'], 'Jen uvnitř školy.'],
    ['Co vidíš, když spolu pracujete současně?', '', ['Jména spolužáků a kde píšou', 'Jejich hesla', 'Jejich e-maily', 'Nic'], 'Vidíš spolupracovníky.'],
    ['Kdy přístup odebereš?', '', ['Když projekt skončí nebo jsem ho dal omylem', 'Nikdy', 'Každý den', 'Když se soubor uloží'], 'Neponechávej zbytečné přístupy.'],
    ['Jak přidáš konkrétní osobu ke sdílení?', '', ['V okně Sdílet napíšu její jméno', 'Pošlu jí heslo', 'Vytisknu soubor', 'Přejmenuji soubor'], 'Přidat jméno a Odeslat.']
  ]
});
