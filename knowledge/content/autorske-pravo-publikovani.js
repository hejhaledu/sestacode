/* Knowledge – 9. ročník – Autorské právo • publikování */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['autorske-pravo-publikovani'] = K => ({
  lead: 'Když dílo zveřejníš – video na YouTube, prezentaci na webu, plakát – musíš mít právo na všechno, co v něm použiješ: hudbu, fotky i cizí záběry. Rozhodují licenční podmínky.',
  sections: [
    { title: 'Licenční podmínky',
      html:
        '<p><b>Licenční podmínky</b> říkají, co s dílem smíš: použít, <b>upravit</b> (zkrátit, oříznout, přebarvit), <b>šířit</b> (zveřejnit, sdílet) a za jakých podmínek. Najdeš je u díla na webu (Licence, License, Podmínky použití). Když licence chybí, platí, že dílo použít <b>nesmíš</b> bez souhlasu autora.</p>' },
    { title: 'Licence Creative Commons v praxi',
      html:
        K.table(['Licence', 'Smím upravit?', 'Smím použít komerčně?', 'Podmínka'], [
          ['<b>CC BY</b>', 'ano', 'ano', 'uvést autora'],
          ['<b>CC BY-SA</b>', 'ano', 'ano', 'uvést autora + úpravu sdílet pod stejnou licencí'],
          ['<b>CC BY-NC</b>', 'ano', '<b>ne</b>', 'uvést autora, jen nekomerčně'],
          ['<b>CC BY-ND</b>', '<b>ne</b>', 'ano', 'uvést autora, dílo beze změn'],
          ['<b>CC0</b>', 'ano', 'ano', 'žádná (volné dílo)']
        ]) +
        K.note('Oříznutí fotky, zkrácení písničky nebo přidání textu do obrázku je <b>úprava</b>. U licence ND ji dělat nesmíš.', 'warn') +
        '<p><b>Komerční</b> použití = s cílem vydělat (reklama, prodej, monetizované video). Školní projekt zveřejněný zdarma je obvykle nekomerční; video s reklamami na YouTube už komerční být může.</p>' },
    { title: 'Úprava díla a autorství',
      html:
        '<p>Když dílo upravíš (remix, střih, koláž), vznikne nové dílo, ale <b>původní autor zůstává autorem</b> původního díla a musíš ho uvést. U licence <b>SA</b> musíš své upravené dílo zveřejnit pod <b>stejnou licencí</b>. Tvoje vlastní práce (záběry, texty, kresby) je tvoje dílo – ty rozhoduješ, pod jakou licencí ho zveřejníš.</p>' +
        K.chain([['Fotka', 'autor A, CC BY-SA'], ['Tvoje úprava', 'ořez + text'], ['Zveřejnění', 'CC BY-SA, uvedeno: foto A, úprava ty']]) },
    { title: 'Hudba a fotky ve videu',
      html:
        K.vs(['Nesmíš', ['písničku z rádia nebo Spotify', 'cizí video z YouTube nebo TikToku', 'fotku z cizího Instagramu', '„nechtěl jsem porušit autorská práva“ nepomůže']],
             ['Smíš', ['hudbu z knihovny volné hudby (YouTube Audio Library, Free Music Archive) dle licence', 'fotky CC / Pixabay / Unsplash dle podmínek', 'vlastní záběry a vlastní hudbu']]) +
        '<p>Platformy (YouTube) automaticky hledají chráněnou hudbu. Video s ní může být <b>ztlumené, zablokované</b> nebo dostaneš upozornění na porušení autorských práv.</p>' +
        '<p>Na konec videa připrav <b>závěrečné titulky</b> se všemi použitými díly:</p>' +
        K.code('Hudba: „Sunny Day“ – J. Smith, Free Music Archive, CC BY 4.0\nFoto: Jan Novák, Wikimedia Commons, CC BY-SA 4.0 (oříznuto)\nNatočili a sestříhali: žáci 9.A, ZŠ Šestajovice', 'txt') }
  ],
  map: { label: 'Autorské právo • publikování', kids: [
    { label: 'Licence', kids: [{ label: 'licenční podmínky' }, { label: 'bez licence = nesmím' }, { label: 'komerční / nekomerční' }] },
    { label: 'CC', kids: [{ label: 'BY uvést autora' }, { label: 'SA stejná licence' }, { label: 'NC nekomerčně' }, { label: 'ND bez úprav' }] },
    { label: 'Úprava', kids: [{ label: 'ořez, zkrácení = úprava' }, { label: 'autor zůstává' }, { label: 'remix pod SA' }] },
    { label: 'Video', kids: [{ label: 'volná hudba' }, { label: 'CC fotky' }, { label: 'závěrečné titulky' }, { label: 'blokace na YouTube' }] }
  ]},
  quiz: [
    ['Co říkají licenční podmínky?', '', ['Co s dílem smím: použít, upravit, šířit a za jakých podmínek', 'Cenu internetu', 'Velikost souboru', 'Nic'], 'Pravidla použití.'],
    ['U díla chybí licence. Smíš ho použít?', '', ['Ne, bez souhlasu autora ne', 'Ano', 'Ano, když je na internetu', 'Ano, když ho upravím'], 'Bez licence nesmím.'],
    ['Smíš upravit dílo pod CC BY-ND?', '', ['Ne', 'Ano', 'Jen oříznout', 'Jen ve škole'], 'ND = bez úprav.'],
    ['Smíš použít dílo CC BY-NC v placené reklamě?', '', ['Ne', 'Ano', 'Ano, když uvedu autora', 'Jen v noci'], 'NC = nekomerčně.'],
    ['Co musíš u CC BY-SA udělat s upraveným dílem?', '', ['Zveřejnit ho pod stejnou licencí', 'Prodat ho', 'Smazat autora', 'Nic'], 'Share alike.'],
    ['Co platí pro CC BY?', '', ['Smím upravit i komerčně, ale musím uvést autora', 'Nesmím nic', 'Jen nekomerčně', 'Bez úprav'], 'Nejvolnější s uvedením.'],
    ['Co je CC0?', '', ['Volné dílo bez podmínek', 'Zákaz použití', 'Jen nekomerčně', 'Jen bez úprav'], 'Public domain.'],
    ['Je oříznutí fotky úprava díla?', '', ['Ano', 'Ne', 'Jen u videa', 'Jen u hudby'], 'Každá změna je úprava.'],
    ['Co je komerční použití?', '', ['Použití s cílem vydělat, např. reklama nebo prodej', 'Školní referát', 'Prohlížení', 'Uložení do počítače'], 'Výdělek.'],
    ['Zůstává původní autor autorem i po tvé úpravě?', '', ['Ano, musím ho uvést', 'Ne, teď jsem autor já', 'Jen u hudby', 'Jen 1 rok'], 'Autorství trvá.'],
    ['Kdo rozhoduje o licenci tvých vlastních záběrů?', '', ['Já', 'YouTube', 'Škola vždy', 'Nikdo'], 'Jsi autor.'],
    ['Smíš do videa dát písničku z rádia?', '', ['Ne, bez licence ne', 'Ano', 'Ano, krátce', 'Ano, když uvedu interpreta'], 'Chráněná hudba.'],
    ['Kde najdeš hudbu, kterou smíš použít?', '', ['V knihovnách volné hudby, např. YouTube Audio Library', 'Na Spotify', 'V rádiu', 'V cizím videu'], 'Volná hudba dle licence.'],
    ['Co se může stát s videem s chráněnou hudbou na YouTube?', '', ['Může být ztlumené nebo zablokované', 'Dostane víc zhlédnutí', 'Nic', 'Zrychlí se'], 'Automatická detekce.'],
    ['Pomůže věta „nechtěl jsem porušit autorská práva“?', '', ['Ne', 'Ano', 'Ano, v popisku', 'Ano, na začátku videa'], 'Nemá právní účinek.'],
    ['Co patří do závěrečných titulků?', '', ['Všechna použitá díla s autorem, zdrojem a licencí', 'Jen tvoje jméno', 'Nic', 'Jen název školy'], 'Uvedení autorů.'],
    ['Jak uvedeš upravenou fotku?', '', ['Foto: autor, zdroj, licence (oříznuto)', 'Jen „foto z internetu“', 'Zdroj: Google', 'Neuvádím'], 'Uvést i úpravu.'],
    ['Smíš použít fotku z cizího Instagramu?', '', ['Ne, bez souhlasu autora', 'Ano', 'Ano, když dám odkaz', 'Ano, když ji ořežu'], 'Chráněné dílo.'],
    ['Je školní projekt zveřejněný zdarma obvykle komerční?', '', ['Ne, obvykle nekomerční', 'Ano, vždy', 'Jen na YouTube', 'Jen v pátek'], 'Bez výdělku.'],
    ['Které použití je v pořádku?', '', ['Vlastní záběry a hudba z knihovny volné hudby dle licence', 'Klip z filmu', 'Písnička ze Spotify', 'Cizí TikTok'], 'Vlastní a licencované.']
  ]
});
