/* Knowledge – 5. ročník – Scratch • více postav */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['scratch-vice-postav'] = K => ({
  lead: 'Když má program víc postav, každá má své scénáře. Aby spolu postavy mluvily ve správném pořadí, posílají si zprávy.',
  sections: [
    { title: 'Událost a souběh scénářů',
      html:
        '<p><b>Událost</b> je něco, co se stane a spustí scénář: kliknutí na vlajku, stisk klávesy, kliknutí na postavu nebo přijetí zprávy. Bloky událostí jsou <b>žluté</b> a mají tvar kloboučku.</p>' +
        '<div class="kn-two">' + K.sb('when flag clicked\nsay [Ahoj!] for (2) seconds') + K.sb('when flag clicked\nsay [Nazdar!] for (2) seconds') + '</div>' +
        '<p>Když mají dvě postavy scénář „po kliknutí na vlajku“, spustí se oba <b>současně</b> (souběžně) a postavy mluví přes sebe. Tomu se říká <b>souběh scénářů</b>.</p>' },
    { title: 'Zprávy: vysílání a příjem',
      html:
        K.chain([['Kocour', 'vysílej zprávu „tvoje řada“'], ['Zpráva', 'letí všem postavám'], ['Pes', 'po obdržení zprávy „tvoje řada“ začne mluvit']]) +
        '<div class="kn-two">' +
        '<div><b>Kocour</b>' + K.sb('when flag clicked\nsay [Ahoj, jak se máš?] for (2) seconds\nbroadcast [tvoje řada]') + '</div>' +
        '<div><b>Pes</b>' + K.sb('when I receive [tvoje řada]\nsay [Mám se skvěle!] for (2) seconds') + '</div></div>' +
        '<p><b>Zpráva</b> je signál s názvem. Blok <b>vysílej zprávu</b> ji pošle <b>všem postavám i scéně</b>. Scénář, který začíná blokem <b>po obdržení zprávy</b> se stejným názvem, se v tu chvíli spustí. Tak pes promluví, až kocour domluví.</p>' +
        K.note('Zprávy pojmenuj srozumitelně: „pes mluví“, „konec hry“. Názvy „zpráva1“, „zpráva2“ se snadno spletou.') },
    { title: 'Vysílej, nebo vysílej a čekej',
      html:
        K.table(['Blok', 'Co udělá'], [
          ['<b>vysílej zprávu</b>', 'pošle zprávu a scénář <b>hned pokračuje</b> dalším blokem'],
          ['<b>vysílej zprávu a čekej</b>', 'pošle zprávu a <b>počká</b>, až všechny scénáře spuštěné touto zprávou skončí']
        ]) },
    { title: 'Pozadí a zprávy',
      html:
        '<p><b>Pozadí</b> patří scéně, ne postavě. Scéna může mít víc pozadí (les, hrad, noc). I scéna umí přijímat zprávy, takže při zprávě „noc“ přepne pozadí blokem <b>změň pozadí na</b>. Pozadí můžeš přepnout i přímo ze scénáře postavy.</p>' +
        K.sb('when I receive [noc]\nswitch backdrop to [hvězdy]') }
  ],
  map: { label: 'Scratch • více postav', kids: [
    { label: 'Události', kids: [{ label: 'vlajka' }, { label: 'klávesa' }, { label: 'kliknutí na postavu' }, { label: 'obdržení zprávy' }] },
    { label: 'Souběh', kids: [{ label: 'scénáře běží současně' }, { label: 'mluví přes sebe' }] },
    { label: 'Zprávy', kids: [{ label: 'vysílej zprávu' }, { label: 'po obdržení zprávy' }, { label: 'pro všechny postavy' }, { label: 'vysílej a čekej' }] },
    { label: 'Pozadí', kids: [{ label: 'patří scéně' }, { label: 'změň pozadí' }, { label: 'scéna přijímá zprávy' }] }
  ]},
  quiz: [
    ['Co je událost ve Scratchi?', '', ['Něco, co se stane a spustí scénář', 'Druh postavy', 'Barva pozadí', 'Kostým'], 'Událost spouští scénář.'],
    ['Jakou barvu mají bloky událostí?', '', ['Žlutou', 'Modrou', 'Fialovou', 'Zelenou'], 'Události jsou žluté.'],
    ['Která z těchto věcí je událost?', '', ['Stisk klávesy', 'Posun o 10 kroků', 'Změna kostýmu', 'Čekání'], 'Stisk klávesy spustí scénář.'],
    ['Dvě postavy mají „po kliknutí na vlajku“. Kdy se spustí?', '', ['Obě současně', 'Nejdřív jedna, pak druhá', 'Jen první', 'Žádná'], 'Scénáře běží souběžně.'],
    ['Jak se jmenuje, když běží víc scénářů současně?', '', ['Souběh scénářů', 'Cyklus', 'Kostým', 'Zpráva'], 'Souběh = současně.'],
    ['Proč postavy mluví přes sebe?', '', ['Jejich scénáře se spustily současně', 'Mají stejný kostým', 'Mají stejnou barvu', 'Je zapnuté pozadí'], 'Potřebují se domluvit zprávou.'],
    ['Co je zpráva?', '', ['Signál s názvem, který jedna postava pošle ostatním', 'Text v bublině', 'Druh pozadí', 'Proměnná'], 'Zprávy synchronizují postavy.'],
    ['Komu přijde vyslaná zpráva?', '', ['Všem postavám i scéně', 'Jen jedné postavě', 'Jen scéně', 'Nikomu'], 'Vysílá se všem.'],
    ['Který blok spustí scénář po přijetí zprávy?', '', ['po obdržení zprávy', 'vysílej zprávu', 'opakuj stále', 'čekej'], 'Klobouček „po obdržení zprávy“.'],
    ['Co musí sedět, aby postava na zprávu zareagovala?', '', ['Stejný název zprávy', 'Stejná barva postav', 'Stejný kostým', 'Stejné pozadí'], 'Název zprávy musí být stejný.'],
    ['Jak zařídíš, aby pes promluvil, až kocour domluví?', '', ['Kocour po své větě vyšle zprávu, pes ji přijme', 'Oba dám na vlajku', 'Smažu kocoura', 'Pes čeká 100 sekund'], 'Kocour pošle zprávu na konci.'],
    ['Co udělá „vysílej zprávu“ po odeslání?', '', ['Scénář hned pokračuje dál', 'Počká na ostatní', 'Zastaví program', 'Smaže zprávu'], 'Nečeká.'],
    ['Co udělá „vysílej zprávu a čekej“?', '', ['Počká, až scénáře spuštěné zprávou skončí', 'Hned pokračuje', 'Zastaví všechno', 'Pošle zprávu jen scéně'], 'Čeká na dokončení.'],
    ['Jak zprávy pojmenuješ?', '', ['Srozumitelně, např. „pes mluví“', 'zpráva1, zpráva2', 'Bez názvu', 'Jen čísly'], 'Dobrý název se nesplete.'],
    ['Komu patří pozadí?', '', ['Scéně', 'Kocourovi', 'Každé postavě', 'Nikomu'], 'Pozadí je scény.'],
    ['Může scéna přijímat zprávy?', '', ['Ano', 'Ne', 'Jen vlajku', 'Jen klávesy'], 'I scéna má scénáře.'],
    ['Který blok přepne pozadí?', '', ['změň pozadí na', 'další kostým', 'vysílej zprávu', 'posuň se o 10 kroků'], 'Pozadí se přepíná blokem pozadí.'],
    ['Mají dvě postavy společné scénáře?', '', ['Ne, každá má své', 'Ano, vždy', 'Jen u pozadí', 'Jen v cyklu'], 'Každá postava má své scénáře.'],
    ['Která událost spustí scénář po kliknutí myší na postavu?', '', ['po kliknutí na mě (postavu)', 'po kliknutí na vlajku', 'po obdržení zprávy', 'po stisku klávesy'], 'Klik na postavu je událost.'],
    ['Jaký tvar mají bloky událostí?', '', ['Klobouček', 'Písmeno C', 'Šestiúhelník', 'Ovál'], 'Události mají klobouček nahoře.']
  ]
});
