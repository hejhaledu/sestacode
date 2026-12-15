/* Knowledge – 9. ročník – AI • odpovědné použití */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['ai-odpovedne-pouziti'] = K => ({
  lead: 'AI je silný nástroj, ale odpovědnost za výsledek nese ten, kdo ho použije. Odpovědné použití znamená vědět, kde AI zkresluje, ověřovat a otevřeně říct, co je tvoje práce.',
  sections: [
    { title: 'Zkreslení',
      html:
        '<p><b>Zkreslení</b> (bias) vzniká, protože AI se učila z textů a obrázků od lidí – a přebírá jejich předsudky a nerovnováhu. Když v datech převažují určité skupiny nebo názory, AI je bude opakovat. Například generátor obrázků na zadání „lékař“ kreslí častěji muže, „zdravotní sestra“ ženu.</p>' +
        K.note('Výstup AI není neutrální pravda. Ptej se: Koho to vynechává? Platí to i jinde než v USA? Je to fakt, nebo názor?') },
    { title: 'Syntetický obsah a deepfake',
      html:
        K.terms([
          ['Syntetický obsah', 'text, obrázek, zvuk nebo video vytvořené umělou inteligencí, ne natočené nebo napsané člověkem'],
          ['Deepfake', 'syntetické video nebo zvuk, který napodobuje skutečného člověka – jeho obličej nebo hlas – a „říká“ věci, které nikdy neřekl']
        ]) +
        K.cards([['?', 'Kdo to zveřejnil', 'oficiální účet, nebo neznámý?'], ['?', 'Vypadá to divně', 'ruce, zuby, stíny, rozmazané okraje, hlas bez dechu'], ['?', 'Píšou o tom jinde', 'ověřená média, oficiální zdroj']]) +
        '<p>Vytvořit deepfake skutečného člověka, který by ho zesměšňoval nebo mu škodil, je neetické a může být i <b>trestné</b>. Totéž platí pro upravené fotky spolužáků.</p>' },
    { title: 'Ověřování faktů a citlivá data',
      html:
        K.steps([['Výstup AI', ''], ['Najdi fakta', 'čísla, data, jména'], ['Ověř', 'v nezávislém zdroji'], ['Oprav nebo vyřaď', ''], ['Zaznamenej', 'zdroj ověření']]) +
        K.vs(['Do AI nevkládej', ['osobní údaje své i cizí', 'hesla, čísla dokladů', 'fotky spolužáků bez souhlasu', 'důvěrné školní dokumenty']], ['Bezpečné', ['obecné dotazy na učivo', 'vlastní text bez osobních údajů ke kontrole', 'nápady a osnovy']]) },
    { title: 'Transparentnost a vlastní přínos',
      html:
        '<p><b>Transparentnost</b> = otevřeně přiznat, že a jak jsi AI použil. U projektu napiš, k čemu ti pomohla (nápady na osnovu, kontrola pravopisu, překlad) a co jsi udělal sám. Vydávat text od AI za vlastní je stejné jako opsat ho od spolužáka.</p>' +
        K.code('Použití AI: Copilot mi navrhl osnovu (3 body) a zkontroloval pravopis.\nVlastní práce: výzkum, dotazník, výpočty, grafy a celý text.\nOvěření: údaje o počtu obyvatel ověřeny na webu ČSÚ (cit. 14. 12. 2026).', 'txt') +
        '<p><b>Vlastní přínos</b> je to, co do práce dáš ty: vlastní data, nápady, výběr, vysvětlení a závěry. Ten se hodnotí. AI ti může pomoci rychleji začít, ale myšlení za tebe neudělá.</p>' }
  ],
  map: { label: 'AI • odpovědné použití', kids: [
    { label: 'Zkreslení', kids: [{ label: 'předsudky z dat' }, { label: 'nerovnováha' }, { label: 'není neutrální' }] },
    { label: 'Syntetický obsah', kids: [{ label: 'vytvořený AI' }, { label: 'deepfake' }, { label: 'ověřit původ' }, { label: 'neetické zneužití' }] },
    { label: 'Ověřování', kids: [{ label: 'fakta v nezávislém zdroji' }, { label: 'citlivá data ne' }] },
    { label: 'Poctivost', kids: [{ label: 'transparentnost' }, { label: 'popsat použití AI' }, { label: 'vlastní přínos' }] }
  ]},
  quiz: [
    ['Co je zkreslení (bias) AI?', '', ['Převzaté předsudky a nerovnováha z dat, ze kterých se učila', 'Pomalá odpověď', 'Chyba v internetu', 'Překlep'], 'Data od lidí.'],
    ['Proč AI zkresluje?', '', ['Učila se z textů a obrázků od lidí a přebírá jejich předsudky', 'Chce škodit', 'Je rozbitá', 'Nezkresluje'], 'Zdroj dat.'],
    ['Generátor kreslí na „lékař“ hlavně muže. O co jde?', '', ['O zkreslení', 'O deepfake', 'O halucinaci čísla', 'O šifrování'], 'Stereotyp z dat.'],
    ['Je výstup AI neutrální pravda?', '', ['Ne', 'Ano, vždy', 'Ano, když je dlouhý', 'Jen v češtině'], 'Kriticky číst.'],
    ['Co je syntetický obsah?', '', ['Obsah vytvořený umělou inteligencí', 'Obsah z knihovny', 'Natočené video', 'Ručně psaný dopis'], 'Generovaný obsah.'],
    ['Co je deepfake?', '', ['Syntetické video nebo zvuk napodobující skutečného člověka', 'Hluboký bazén', 'Silné heslo', 'Druh grafu'], 'Falešná napodobenina.'],
    ['Jak poznáš možný deepfake?', '', ['Divné detaily, neznámý zdroj, nikdo jiný o tom nepíše', 'Je v HD', 'Má titulky', 'Je krátký'], 'Varovné znaky.'],
    ['Kde ověříš podezřelé video známé osoby?', '', ['V ověřených médiích nebo na oficiálním účtu', 'V komentářích', 'U kamaráda', 'Nikde'], 'Původ obsahu.'],
    ['Je v pořádku vytvořit deepfake spolužáka pro legraci?', '', ['Ne, je to neetické a může být trestné', 'Ano', 'Ano, když je vtipný', 'Ano, když ho nesdílím dál'], 'Škoda pro druhého.'],
    ['Co uděláš s fakty z výstupu AI?', '', ['Ověřím je v nezávislém zdroji', 'Použiji je bez kontroly', 'Smažu je všechny', 'Zesílím je'], 'Ověřování faktů.'],
    ['Co do AI nevkládáš?', '', ['Osobní údaje a hesla', 'Obecné dotazy na učivo', 'Osnovu', 'Žádost o nápady'], 'Citlivá data.'],
    ['Smíš do AI nahrát fotky spolužáků bez souhlasu?', '', ['Ne', 'Ano', 'Ano, když jsou vtipné', 'Jen jednu'], 'Soukromí druhých.'],
    ['Co je transparentnost při použití AI?', '', ['Otevřeně přiznat, že a jak jsem AI použil', 'Skrýt použití AI', 'Průhledný obrázek', 'Šifrování'], 'Poctivost.'],
    ['Co napíšeš do popisu použití AI v projektu?', '', ['K čemu mi AI pomohla a co jsem udělal sám', 'Nic', 'Jen název chatbota', 'Své heslo'], 'Rozdělení práce.'],
    ['Čemu se rovná vydávat text od AI za vlastní?', '', ['Opsání od spolužáka', 'Vlastní práci', 'Citaci', 'Parafrázi'], 'Nepoctivost.'],
    ['Co je vlastní přínos?', '', ['Co do práce dám já: data, nápady, výběr, závěry', 'Text od AI', 'Počet stran', 'Délka práce'], 'Hodnotí se.'],
    ['Co AI za tebe neudělá?', '', ['Myšlení a vlastní závěry', 'Návrh osnovy', 'Kontrolu pravopisu', 'Překlad'], 'Odpovědnost je tvoje.'],
    ['Kdo nese odpovědnost za práci vytvořenou s pomocí AI?', '', ['Ten, kdo AI použil', 'Firma, která AI vyrobila', 'Nikdo', 'Učitel'], 'Ty.'],
    ['Kterou otázku si položíš u výstupu AI?', '', ['Je to fakt, nebo názor?', 'Je hezky naformátovaný?', 'Je dlouhý?', 'Je v angličtině?'], 'Kritické čtení.'],
    ['Co zaznamenáš po ověření údaje?', '', ['Zdroj, kde jsem ho ověřil', 'Nic', 'Jen datum', 'Název chatbota'], 'Dohledatelnost.']
  ]
});
