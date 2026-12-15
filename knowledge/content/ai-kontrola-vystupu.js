/* Knowledge – 8. ročník – AI • kontrola výstupů */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['ai-kontrola-vystupu'] = K => ({
  lead: 'Odpověď AI je jen návrh. Kvalitu výsledku ovlivníš dobrým zadáním a správnost musíš ověřit – AI umí vymyslet i věci, které neexistují.',
  sections: [
    { title: 'Stavba dobrého zadání',
      html:
        K.table(['Část zadání', 'Co obsahuje', 'Příklad'], [
          ['<b>Úkol</b>', 'co má AI udělat', 'Vysvětli fotosyntézu.'],
          ['<b>Kontext</b>', 'pro koho, k čemu, co už víš', 'Je to do referátu v 8. třídě.'],
          ['<b>Omezení</b>', 'délka, styl, co nepoužít', 'Nejvýš 120 slov, bez odborných cizích slov.'],
          ['<b>Příklad</b>', 'ukázka požadovaného výstupu', 'Formát jako: Pojem – vysvětlení.'],
          ['<b>Formát</b>', 'jak má odpověď vypadat', 'Odrážky, tabulka, 3 věty.']
        ]) },
    { title: 'Iterace',
      html:
        K.steps([['Zadání', 'první verze'], ['Odpověď', 'přečti kriticky'], ['Upřesni', '„kratší“, „přidej příklad“'], ['Nová odpověď', 'lepší'], ['Opakuj', 'dokud nesedí']]) +
        '<p><b>Iterace</b> = postupné vylepšování zadání v několika krocích. Neřeš to novým chatem s úplně jiným zadáním – navaž a řekni, co změnit. Užitečné je i požádat AI, ať <b>uvede zdroje</b> nebo řekne, čím si není jistá.</p>' },
    { title: 'Halucinace',
      html:
        '<p><b>Halucinace</b> je odpověď, která zní přesvědčivě, ale je <b>vymyšlená</b>: neexistující kniha, špatné datum, smyšlený citát, odkaz na web, který neexistuje. Vzniká proto, že jazykový model skládá pravděpodobná slova, ne ověřená fakta.</p>' +
        K.cards([['!', 'Přesná čísla a data', 'roky, statistiky, rozměry'], ['!', 'Zdroje a citace', 'názvy knih, autoři, odkazy'], ['!', 'Málo známá témata', 'místní věci, nové události']]) +
        K.note('Čím konkrétnější údaj (číslo, jméno, citace), tím víc ho ověřuj.', 'warn') },
    { title: 'Ověření zdroje',
      html:
        K.steps([['Najdi sporné tvrzení', 'číslo, jméno, datum'], ['Hledej jinde', 'učebnice, encyklopedie, oficiální web'], ['Porovnej', 'aspoň 2 nezávislé zdroje'], ['Rozhodni', 'použít, opravit, vynechat']]) +
        '<p>Když porovnáváš <b>dvě odpovědi AI</b> (např. ze dvou chatbotů nebo dvou pokusů), místa, kde se liší, jsou <b>sporná</b> – ta ověř přednostně. Shoda dvou AI ale není důkaz: obě se mohou mýlit stejně. Rozhoduje <b>důvěryhodný zdroj</b>: odborná instituce, učebnice, encyklopedie, ověřená média. Zdroj, který použiješ, uveď v práci.</p>' }
  ],
  map: { label: 'AI • kontrola výstupů', kids: [
    { label: 'Zadání', kids: [{ label: 'úkol' }, { label: 'kontext' }, { label: 'omezení' }, { label: 'příklad a formát' }] },
    { label: 'Iterace', kids: [{ label: 'upřesňovat' }, { label: 'navázat v chatu' }, { label: 'žádat zdroje' }] },
    { label: 'Halucinace', kids: [{ label: 'vymyšlené údaje' }, { label: 'čísla a citace' }, { label: 'zní přesvědčivě' }] },
    { label: 'Ověření', kids: [{ label: 'sporná místa' }, { label: '2 nezávislé zdroje' }, { label: 'shoda AI není důkaz' }, { label: 'uvést zdroj' }] }
  ]},
  quiz: [
    ['Co je kontext v zadání?', '', ['Pro koho a k čemu odpověď je, co už vím', 'Délka odpovědi', 'Název chatbota', 'Seznam zdrojů'], 'Situace úkolu.'],
    ['Co je omezení v zadání?', '', ['Délka, styl nebo co nepoužít', 'Úkol', 'Ukázka výstupu', 'Jméno autora'], 'Např. max. 120 slov.'],
    ['K čemu je v zadání příklad?', '', ['Ukáže, jak má výstup vypadat', 'Zkrátí odpověď', 'Ověří fakta', 'Nemá význam'], 'Vzor výstupu.'],
    ['Které zadání je nejlepší?', '', ['Vysvětli fotosyntézu pro referát v 8. třídě, max. 120 slov, v odrážkách', 'fotosyntéza', 'napiš něco o rostlinách', 'vysvětli'], 'Úkol, kontext, omezení, formát.'],
    ['Co je iterace při práci s AI?', '', ['Postupné vylepšování zadání v několika krocích', 'Smazání chatu', 'Kopírování odpovědi', 'Halucinace'], 'Upřesňování.'],
    ['Odpověď je moc dlouhá. Co uděláš?', '', ['Navážu: „zkrať to na 5 vět“', 'Založím nový chat s jiným tématem', 'Použiji ji tak', 'Vzdám to'], 'Iterace.'],
    ['Co je halucinace AI?', '', ['Přesvědčivě znějící, ale vymyšlená odpověď', 'Pomalá odpověď', 'Krátká odpověď', 'Odpověď s obrázkem'], 'Smyšlené údaje.'],
    ['Proč AI halucinuje?', '', ['Skládá pravděpodobná slova, ne ověřená fakta', 'Chce lhát', 'Je rozbitá', 'Nemá internet'], 'Princip jazykového modelu.'],
    ['Který údaj z AI je nejrizikovější?', '', ['Přesné číslo, datum nebo citace', 'Obecná definice', 'Pozdrav', 'Rada, ať si to ověřím'], 'Konkrétní údaje ověřuj.'],
    ['AI ti doporučila knihu. Co uděláš?', '', ['Ověřím, že kniha a autor opravdu existují', 'Rovnou ji citují v práci', 'Napíšu autorovi', 'Nic'], 'Zdroje bývají vymyšlené.'],
    ['Co je ověření zdroje?', '', ['Kontrola tvrzení v jiném důvěryhodném zdroji', 'Zeptat se AI znovu stejně', 'Uložit odpověď', 'Přepsat odpověď vlastními slovy'], 'Nezávislá kontrola.'],
    ['Kolik nezávislých zdrojů je dobré porovnat?', '', ['Aspoň 2', 'Žádný', 'Jen jeden chatbot', '100'], 'Aspoň dva.'],
    ['Které místo ověříš přednostně, když porovnáváš dvě odpovědi AI?', '', ['Kde se odpovědi liší', 'Kde jsou stejné', 'Úvodní větu', 'Nic'], 'Sporná místa.'],
    ['Dvě AI se shodnou. Je to důkaz pravdy?', '', ['Ne, obě se mohou mýlit stejně', 'Ano', 'Ano, pokud odpověděly rychle', 'Jen u čísel'], 'Rozhoduje důvěryhodný zdroj.'],
    ['Který zdroj je důvěryhodný?', '', ['Učebnice nebo odborná instituce', 'Anonymní komentář', 'Odpověď AI', 'Náhodný příspěvek na sítích'], 'Ověřený zdroj.'],
    ['Co uděláš s tvrzením, které nejde ověřit?', '', ['Vynechám ho nebo ho označím jako neověřené', 'Použiji ho', 'Zvýrazním ho', 'Dám ho do nadpisu'], 'Neověřené nepoužívat jako fakt.'],
    ['Můžeš AI požádat o zdroje?', '', ['Ano, ale i ty musím ověřit', 'Ne', 'Ano a pak už nic neověřuji', 'Jen v angličtině'], 'Zdroje také ověřit.'],
    ['Co uvedeš v práci, když jsi tvrzení ověřil?', '', ['Zdroj, ze kterého jsem ho ověřil', 'Nic', 'Jen „AI“', 'Svůj e-mail'], 'Citace zdroje.'],
    ['Co je formát odpovědi?', '', ['Jak má odpověď vypadat: odrážky, tabulka, věty', 'Velikost písma', 'Rychlost', 'Jazyk chatbota'], 'Tvar výstupu.'],
    ['Co je úkol v zadání?', '', ['Co má AI udělat', 'Pro koho to je', 'Jak dlouhé to má být', 'Kde to ověřit'], 'Sloveso: vysvětli, porovnej…']
  ]
});
