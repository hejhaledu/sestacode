/* Knowledge – 9. ročník – Telefon • nastavení */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['telefon-nastaveni'] = K => ({
  lead: 'Telefon nosí tvoje fotky, zprávy i přístupy k účtům. Pár správných nastavení ochrání soukromí, ušetří data a zachrání obsah, když telefon ztratíš.',
  sections: [
    { title: 'Zámek displeje a biometrie',
      html:
        K.table(['Zámek', 'Bezpečnost', 'Poznámka'], [
          ['žádný / přejetí', '<b style="color:var(--danger)">žádná</b>', 'kdokoli otevře vše'],
          ['gesto (vzor)', 'slabá', 'na displeji zůstávají otisky prstů'],
          ['PIN 4 čísla', 'střední', 'lepší 6 číslic, ne 1234 ani datum narození'],
          ['heslo', 'vysoká', 'nejbezpečnější, ale pomalé'],
          ['<b>biometrie</b>', 'vysoká + pohodlí', 'otisk prstu nebo obličej; vždy s PINem jako zálohou']
        ]) +
        '<p><b>Biometrie</b> = ověření podle těla (otisk prstu, obličej). Je rychlá a dobře chrání. Nastav i <b>automatické zamykání</b> po krátké době (např. 30 s).</p>' },
    { title: 'Oprávnění aplikací',
      html:
        '<p>Aplikace žádají o přístup k <b>poloze</b>, <b>mikrofonu</b>, <b>fotoaparátu</b>, kontaktům nebo fotkám. Povol jen to, co aplikace opravdu potřebuje ke své funkci. Svítilna nepotřebuje polohu, kalkulačka nepotřebuje mikrofon.</p>' +
        K.table(['Volba', 'Význam'], [['<b>Povolit vždy</b>', 'i když aplikaci nepoužíváš – jen u navigace při jízdě a podobně'], ['<b>Jen při používání</b>', 'nejlepší volba pro většinu aplikací'], ['<b>Pokaždé se zeptat</b> / Jen tentokrát', 'u aplikací, které přístup potřebují zřídka'], ['<b>Nepovolit</b>', 'aplikace přístup nedostane']]) +
        '<p>Oprávnění kontroluj v Nastavení → <b>Soukromí</b> (iPhone) nebo Nastavení → <b>Aplikace → Oprávnění</b> (Android). Tam vidíš, které aplikace mají přístup k poloze nebo mikrofonu, a můžeš ho odebrat.</p>' },
    { title: 'Poloha, oznámení, mobilní data',
      html:
        K.cards([
          ['GPS', 'Poloha', 'Přesná poloha prozradí, kde bydlíš a chodíš do školy. U fotek vypni ukládání polohy, pokud je sdílíš.'],
          ['!', 'Oznámení', 'Vypni oznámení u her a sítí, které tě ruší. Zapnutá nech u důležitých aplikací (zprávy, škola). Na zamčené obrazovce skryj obsah zpráv.'],
          ['MB', 'Mobilní data', 'Jsou omezená tarifem. V nastavení vidíš spotřebu aplikací; videa stahuj na Wi-Fi, zakaž datům velké aktualizace.']
        ]) },
    { title: 'Zálohování a ztráta telefonu',
      html:
        '<p>Zapni <b>zálohování</b> do cloudu (iCloud, Google účet): fotky, kontakty, zprávy. Když telefon ztratíš nebo rozbiješ, obsah obnovíš do nového. Zapni také <b>Najít iPhone</b> / <b>Najít zařízení</b> (Android): telefon pak najdeš na mapě, zamkneš nebo na dálku smažeš.</p>' +
        K.steps([['Zámek + biometrie', ''], ['Oprávnění', 'jen co je nutné'], ['Poloha a oznámení', 'pod kontrolou'], ['Záloha', 'do cloudu'], ['Najít zařízení', 'zapnuté']]) }
  ],
  map: { label: 'Telefon • nastavení', kids: [
    { label: 'Zámek', kids: [{ label: 'PIN 6 číslic' }, { label: 'biometrie' }, { label: 'automatické zamykání' }] },
    { label: 'Oprávnění', kids: [{ label: 'jen při používání' }, { label: 'poloha, mikrofon, foto' }, { label: 'jen co potřebuje' }] },
    { label: 'Soukromí a data', kids: [{ label: 'poloha u fotek' }, { label: 'oznámení' }, { label: 'mobilní data' }] },
    { label: 'Ztráta', kids: [{ label: 'zálohování do cloudu' }, { label: 'Najít zařízení' }, { label: 'smazat na dálku' }] }
  ]},
  quiz: [
    ['Který zámek je nejméně bezpečný?', '', ['Žádný / přejetí prstem', 'PIN 6 číslic', 'Biometrie', 'Heslo'], 'Kdokoli telefon otevře.'],
    ['Proč je gesto slabý zámek?', '', ['Na displeji zůstávají otisky prstů', 'Je moc dlouhé', 'Nefunguje', 'Je to heslo'], 'Stopy na displeji.'],
    ['Který PIN je nejlepší?', '', ['6 náhodných číslic', '1234', 'Datum narození', '0000'], 'Těžko uhodnutelný.'],
    ['Co je biometrie?', '', ['Ověření podle těla: otisk prstu, obličej', 'Druh tarifu', 'Záloha', 'Oprávnění aplikace'], 'Biometrické ověření.'],
    ['Co musíš mít i při biometrii?', '', ['PIN jako zálohu', 'Nic', 'Gesto bez PINu', 'Druhý telefon'], 'Záložní PIN.'],
    ['K čemu je automatické zamykání?', '', ['Telefon se sám zamkne po krátké době', 'Smaže data', 'Zrychlí internet', 'Ukládá polohu'], 'Ochrana při odložení.'],
    ['Kterou volbu oprávnění použiješ pro většinu aplikací?', '', ['Jen při používání', 'Povolit vždy', 'Nikdy nic nekontrolovat', 'Povolit vše'], 'Nejlepší výchozí volba.'],
    ['Potřebuje aplikace svítilna přístup k poloze?', '', ['Ne', 'Ano', 'Jen v noci', 'Jen vždy'], 'Povol jen nutné.'],
    ['Kdy dává smysl „Povolit vždy“ u polohy?', '', ['U navigace při jízdě', 'U kalkulačky', 'U hry', 'Nikdy u ničeho'], 'Navigace běží na pozadí.'],
    ['Kde zkontroluješ oprávnění na Androidu?', '', ['Nastavení → Aplikace → Oprávnění', 'V galerii', 'V kalkulačce', 'Nikde'], 'Správce oprávnění.'],
    ['Kde zkontroluješ oprávnění na iPhonu?', '', ['Nastavení → Soukromí', 'V App Store', 'Ve Fotkách', 'V hodinách'], 'Soukromí a zabezpečení.'],
    ['Proč je přesná poloha citlivá?', '', ['Prozradí, kde bydlím a chodím do školy', 'Zpomaluje telefon', 'Je drahá', 'Není citlivá'], 'Soukromí.'],
    ['Co uděláš s polohou u fotek, které sdílíš?', '', ['Vypnu ukládání polohy', 'Zapnu ji vždy', 'Pošlu polohu zvlášť', 'Nic'], 'Fotka nese místo pořízení.'],
    ['Co uděláš s oznámeními, která ruší?', '', ['Vypnu je u her a sítí', 'Zapnu všechna', 'Smažu telefon', 'Nic'], 'Klid na práci.'],
    ['Proč skrýt obsah zpráv na zamčené obrazovce?', '', ['Aby je nečetl kdokoli, kdo telefon vidí', 'Aby šetřily baterii', 'Kvůli datům', 'Není důvod'], 'Soukromí.'],
    ['Co jsou mobilní data?', '', ['Internet přes operátora, omezený tarifem', 'Wi-Fi doma', 'Fotky v telefonu', 'Kontakty'], 'Datový tarif.'],
    ['Kde stahovat velká videa a aktualizace?', '', ['Na Wi-Fi', 'Na mobilních datech vždy', 'Nikde', 'Přes Bluetooth'], 'Šetři data.'],
    ['K čemu je zálohování do cloudu?', '', ['Po ztrátě telefonu obnovím fotky a kontakty', 'Zrychlí telefon', 'Zamkne telefon', 'Smaže aplikace'], 'Obnova obsahu.'],
    ['Co umí Najít zařízení?', '', ['Ukázat telefon na mapě, zamknout ho nebo smazat na dálku', 'Nabít telefon', 'Zálohovat Wi-Fi', 'Nic'], 'Ochrana při ztrátě.'],
    ['Telefon jsi ztratil a máš zálohu i Najít zařízení. Co uděláš?', '', ['Najdu ho na mapě, případně ho na dálku zamknu nebo smažu', 'Nic', 'Koupím nový a zálohu ignoruji', 'Napíšu PIN na sociální síť'], 'Využiji připravené funkce.']
  ]
});
