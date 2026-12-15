/* Knowledge – 6. ročník – AI • první použití */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['ai-prvni-pouziti'] = K => ({
  lead: 'Umělá inteligence umí odpovídat na otázky, vysvětlovat a psát texty. Je to užitečný pomocník, ale dělá chyby a nesmíš jí svěřovat osobní údaje.',
  sections: [
    { title: 'Co je AI a model',
      html:
        K.terms([
          ['Umělá inteligence (AI)', 'program, který dělá úkoly, na které je jinak potřeba lidské myšlení: rozumí textu, odpovídá, poznává obrázky'],
          ['Jazykový model', 'AI, která se učila na obrovském množství textů. Odpověď skládá tak, že odhaduje, jaká slova se k otázce nejlépe hodí'],
          ['Chatbot', 'aplikace, kde si s modelem píšeš (např. Copilot, ChatGPT, Gemini)']
        ]) +
        K.note('Model nic „neví“ jako člověk. Jen předpovídá pravděpodobná slova. Proto umí znít velmi jistě, i když se mýlí.', 'warn') },
    { title: 'Prompt: jak se dobře zeptat',
      html:
        '<p><b>Prompt</b> je zadání, které AI napíšeš. Čím přesnější prompt, tím lepší odpověď. Dobrý prompt obsahuje:</p>' +
        K.cards([
          ['úkol', 'Co chceš', 'Vysvětli, porovnej, navrhni…'],
          ['kontext', 'Pro koho a proč', '„jsem v 6. třídě, učíme se o planetách“'],
          ['formát', 'Jak má odpověď vypadat', '„v 5 bodech“, „tabulkou“, „krátce“']
        ]) +
        K.vs(['Slabý prompt', ['„planety“']], ['Lepší prompt', ['„Jsem v 6. třídě. Vysvětli jednoduše, proč je Mars červený. Odpověz ve 3 větách.“']]) +
        '<p>Když odpověď nesedí, <b>upřesni</b> zadání v další zprávě: „kratší“, „jednodušeji“, „přidej příklad“.</p>' },
    { title: 'Chybná odpověď a ověřování',
      html:
        '<p>AI se může splést: vymyslet číslo, datum nebo zdroj, který neexistuje. Proto <b>důležitý údaj vždy ověř</b> v jiném zdroji – v učebnici, encyklopedii nebo na důvěryhodném webu.</p>' +
        K.steps([['Zeptej se', 'jasný prompt'], ['Přečti', 'odpověď kriticky'], ['Vyber údaj', 'např. teplotu na Marsu'], ['Ověř', 'v učebnici'], ['Použij', 'jen ověřené']]) },
    { title: 'Soukromí',
      html:
        K.vs(['Do AI nepiš', ['své celé jméno, adresu, telefon', 'hesla', 'údaje o spolužácích', 'fotky obličeje svých i cizích']], ['Bezpečně můžeš', ['ptát se na učivo', 'nechat si vysvětlit pojem', 'požádat o nápady nebo procvičení']]) +
        '<p>Co do chatbotu napíšeš, může se uložit a zpracovat na serverech firmy. Piš jen to, co bys klidně řekl před celou třídou. Ve škole používej AI, kterou škola povolila, a když ji použiješ na úkol, řekni to učiteli.</p>' }
  ],
  map: { label: 'AI • první použití', kids: [
    { label: 'AI', kids: [{ label: 'umělá inteligence' }, { label: 'jazykový model' }, { label: 'chatbot' }] },
    { label: 'Prompt', kids: [{ label: 'úkol' }, { label: 'kontext' }, { label: 'formát odpovědi' }, { label: 'upřesnit' }] },
    { label: 'Chyby', kids: [{ label: 'zní jistě, i když se mýlí' }, { label: 'vymyšlené údaje' }, { label: 'ověřit v učebnici' }] },
    { label: 'Soukromí', kids: [{ label: 'žádné osobní údaje' }, { label: 'žádná hesla' }, { label: 'říct učiteli' }] }
  ]},
  quiz: [
    ['Co je umělá inteligence?', '', ['Program, který dělá úkoly, na které je jinak potřeba lidské myšlení', 'Člověk v počítači', 'Druh myši', 'Internetový kabel'], 'AI napodobuje myšlení.'],
    ['Jak jazykový model skládá odpověď?', '', ['Odhaduje, jaká slova se k otázce nejlépe hodí', 'Zavolá učiteli', 'Opisuje jednu knihu', 'Náhodně bez textů'], 'Předpovídá pravděpodobná slova.'],
    ['Co je chatbot?', '', ['Aplikace, kde si s AI píšeš', 'Druh e-mailu', 'Hra', 'Webová kamera'], 'Např. Copilot nebo ChatGPT.'],
    ['Co je prompt?', '', ['Zadání, které AI napíšu', 'Odpověď AI', 'Heslo', 'Chyba'], 'Prompt = zadání.'],
    ['Co patří do dobrého promptu?', '', ['Úkol, kontext a formát odpovědi', 'Jen jedno slovo', 'Moje adresa', 'Heslo'], 'Tři části dobrého zadání.'],
    ['Co je kontext v promptu?', '', ['Pro koho a proč odpověď potřebuji', 'Délka odpovědi', 'Název chatbota', 'Barva písma'], 'Např. „jsem v 6. třídě“.'],
    ['Co je formát odpovědi?', '', ['Jak má odpověď vypadat, např. ve 3 větách', 'O čem má být', 'Kdo se ptá', 'Kdy se ptá'], 'Body, tabulka, krátce…'],
    ['Který prompt je lepší?', '', ['„Jsem v 6. třídě. Vysvětli jednoduše, proč je Mars červený. Ve 3 větách.“', '„planety“', '„mars“', '„napiš něco“'], 'Úkol + kontext + formát.'],
    ['Co uděláš, když odpověď nesedí?', '', ['Upřesním zadání v další zprávě', 'Vypnu počítač', 'Opíšu ji', 'Nic'], 'Iterace zlepší výsledek.'],
    ['Může se AI splést?', '', ['Ano, i když zní jistě', 'Ne, nikdy', 'Jen v noci', 'Jen v angličtině'], 'Model nic „neví“ jako člověk.'],
    ['Proč AI zní jistě, i když se mýlí?', '', ['Jen předpovídá pravděpodobná slova', 'Protože je naštvaná', 'Protože ví vše', 'Nezní jistě'], 'Jistý tón není důkaz.'],
    ['Co AI někdy vymyslí?', '', ['Číslo, datum nebo zdroj, který neexistuje', 'Nic, vše je pravda', 'Jen obrázky', 'Jen hesla'], 'Vymyšlené údaje.'],
    ['Co uděláš s důležitým údajem z AI?', '', ['Ověřím ho v jiném zdroji, např. v učebnici', 'Hned ho použiji', 'Smažu ho', 'Pošlu ho všem'], 'Ověřování je nutné.'],
    ['Co do AI nepíšeš?', '', ['Svou adresu a telefon', 'Otázku na učivo', 'Prosbu o vysvětlení', 'Žádost o procvičení'], 'Osobní údaje ne.'],
    ['Můžeš do AI napsat údaje o spolužácích?', '', ['Ne', 'Ano', 'Jen jména a adresy', 'Jen hesla'], 'Chraň i soukromí ostatních.'],
    ['Co se může stát s tím, co napíšeš do chatbotu?', '', ['Může se uložit a zpracovat na serverech firmy', 'Zmizí navždy', 'Vytiskne se', 'Nic'], 'Data odcházejí firmě.'],
    ['Jaké pravidlo pomůže, co do AI psát?', '', ['Jen to, co bych řekl před celou třídou', 'Vše, co chci', 'Jen tajemství', 'Jen hesla'], 'Jednoduchý test.'],
    ['Co uděláš, když použiješ AI na úkol?', '', ['Řeknu to učiteli', 'Zatajím to', 'Smažu úkol', 'Nic'], 'Poctivost.'],
    ['Na co se AI ve škole hodí?', '', ['Na vysvětlení pojmu nebo procvičení', 'Na vyplnění osobních údajů', 'Na sdílení hesel', 'Na nic'], 'Bezpečné použití.'],
    ['Kterou AI ve škole používáš?', '', ['Tu, kterou škola povolila', 'Jakoukoli', 'Žádnou nikdy', 'Tu s nejvíc reklamami'], 'Školní pravidla.']
  ]
});
