/* Knowledge – 9. ročník – Životopis */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['zivotopis'] = K => {
  const cv = '<div style="background:#fff;color:#1F2328;border:1px solid var(--border);border-radius:8px;padding:14px 18px;font:12px/1.45 Inter,sans-serif">' +
    '<div style="display:flex;justify-content:space-between;border-bottom:2px solid #1F7A33;padding-bottom:6px;margin-bottom:8px"><div><div style="font-size:18px;font-weight:800">Jan Novák</div><div>Brigáda: pomocník v knihkupectví</div></div>' +
    '<div style="text-align:right">jan.novak@email.cz<br>+420 777 123 456<br>Šestajovice</div></div>' +
    '<b style="color:#1F7A33">Vzdělání</b><div>2017–2026 · ZŠ Šestajovice</div>' +
    '<b style="color:#1F7A33">Zkušenosti</b><div>2025 · dobrovolník na školním jarmarku – prodej, počítání tržby</div>' +
    '<b style="color:#1F7A33">Dovednosti</b><div>Excel: tabulka skladu pro kroužek · komunikace: moderuji školní akce</div>' +
    '<b style="color:#1F7A33">Jazyky</b><div>angličtina – A2 (domluvím se) · němčina – A1</div></div>';
  return {
    lead: 'Životopis je tvoje první vizitka u zaměstnavatele. Na jedné stránce přehledně ukáže, kdo jsi, co umíš a jak tě zastihnout.',
    sections: [
      { title: 'Co patří do životopisu',
        html:
          '<div class="kn-two">' + cv +
          K.terms([
            ['Kontaktní údaje', 'jméno, e-mail, telefon, obec. Seriózní e-mail (jmeno.prijmeni@…), ne „kocicka123“.'],
            ['Vzdělání', 'škola a roky, od nejnovějšího'],
            ['Zkušenosti', 'brigády, dobrovolnictví, kroužky, soutěže – i bez placené práce'],
            ['Dovednosti', 'co umíš, s <b>příkladem</b>'],
            ['Jazyky', 'jazyk a úroveň (A1–C2 nebo slovy)']
          ]) + '</div>' +
          K.note('Nepiš rodné číslo, adresu s číslem bytu ani číslo občanky. Fotka v Česku není povinná; když ji dáš, ať je slušná a aktuální.', 'warn') },
      { title: 'Struktura a vzhled',
        html:
          '<p>Životopis má <b>jednu stránku</b> (u žáka bohatě stačí). Oddíly mají jasné nadpisy a jdou ve stejném pořadí. Používej <b>jedno čitelné písmo</b>, dost bílého místa a stejné formátování dat (2025, ne jednou „2025“ a jindy „loni“). Text piš heslovitě, ne celé odstavce. Zaměstnavatel životopis přelétne asi za <b>30 sekund</b> – podstatné musí být vidět hned.</p>' },
      { title: 'Dovednosti doložené příkladem',
        html:
          K.vs(['Obecně – nic neříká', ['umím s počítačem', 'jsem komunikativní', 'jsem spolehlivý']], ['S příkladem – přesvědčí', ['Excel: vedu tabulku skladu pro kroužek robotiky', 'komunikace: moderuji školní akce pro 200 lidí', 'spolehlivost: 2 roky pravidelně venčím psa sousedům']]) +
          '<p><b>Přizpůsob</b> životopis konkrétní brigádě: do knihkupectví zdůrazni čtení, pečlivost a práci s lidmi, na brigádu u počítače zase digitální dovednosti. Uváděj jen <b>pravdu</b> – na pohovoru se na všechno mohou zeptat.</p>' },
      { title: 'Odeslání jako PDF',
        html:
          K.steps([['Napiš', 've Wordu / Canvě'], ['Zkontroluj', 'pravopis, kontakty'], ['Ulož jako PDF', 'vypadá všude stejně'], ['Název', 'Zivotopis_Jan_Novak.pdf'], ['Pošli', 's krátkým průvodním e-mailem']]) +
          '<p>Životopis posílej jako <b>PDF</b> – formátování se neposune a nikdo ho omylem nezmění. Soubor pojmenuj svým jménem, ať se mezi ostatními neztratí.</p>' }
    ],
    map: { label: 'Životopis', kids: [
      { label: 'Obsah', kids: [{ label: 'kontaktní údaje' }, { label: 'vzdělání' }, { label: 'zkušenosti' }, { label: 'dovednosti a jazyky' }] },
      { label: 'Struktura', kids: [{ label: 'jedna stránka' }, { label: 'jasné nadpisy' }, { label: 'heslovitě' }, { label: '30 sekund' }] },
      { label: 'Přesvědčivost', kids: [{ label: 'dovednost + příklad' }, { label: 'přizpůsobit brigádě' }, { label: 'jen pravda' }] },
      { label: 'Odeslání', kids: [{ label: 'PDF' }, { label: 'název se jménem' }, { label: 'seriózní e-mail' }, { label: 'bez rodného čísla' }] }
    ]},
    quiz: [
      ['Kolik stránek má mít životopis žáka?', '', ['Jednu', 'Pět', 'Co nejvíc', 'Půl řádku'], 'Jedna stránka stačí.'],
      ['Co patří do kontaktních údajů?', '', ['Jméno, e-mail, telefon, obec', 'Rodné číslo', 'Číslo občanky', 'Heslo k e-mailu'], 'Jak tě zastihnout.'],
      ['Který e-mail je do životopisu vhodný?', '', ['jan.novak@email.cz', 'kocicka123@email.cz', 'superhrac666@email.cz', 'Žádný'], 'Seriózní adresa.'],
      ['Co do životopisu nepíšeš?', '', ['Rodné číslo', 'E-mail', 'Vzdělání', 'Jazyky'], 'Citlivý údaj.'],
      ['V jakém pořadí píšeš vzdělání?', '', ['Od nejnovějšího', 'Od nejstaršího', 'Náhodně', 'Abecedně'], 'Nejnovější nahoře.'],
      ['Co můžeš napsat do zkušeností, když jsi ještě nepracoval?', '', ['Dobrovolnictví, kroužky, soutěže', 'Nic, oddíl vynechám', 'Vymyšlenou práci', 'Seznam her'], 'Zkušenost nemusí být placená.'],
      ['Jak napíšeš dovednost přesvědčivě?', '', ['S konkrétním příkladem', 'Jen „umím s počítačem“', 'Co nejobecněji', 'Velkými písmeny'], 'Příklad dokládá dovednost.'],
      ['Která věta je nejlepší?', '', ['Excel: vedu tabulku skladu pro kroužek robotiky', 'Umím s počítačem', 'Jsem šikovný', 'Znám Excel trochu'], 'Konkrétní příklad.'],
      ['Jak uvedeš jazyk?', '', ['Jazyk a úroveň, např. angličtina A2', 'Jen „angličtina“', 'Jen úroveň', 'Neuvádím'], 'Úroveň pomůže.'],
      ['Jak dlouho zaměstnavatel přibližně životopis čte poprvé?', '', ['Asi 30 sekund', '10 minut', 'Hodinu', 'Vůbec'], 'Podstatné musí být vidět hned.'],
      ['Jak píšeš text životopisu?', '', ['Heslovitě', 'Dlouhé odstavce', 'Jako básničku', 'Ve formě dopisu'], 'Stručně.'],
      ['Kolik písem použiješ?', '', ['Jedno čitelné', 'Pět různých', 'Každý oddíl jiné', 'Ozdobné ručně psané'], 'Jednoduchý vzhled.'],
      ['Proč přizpůsobit životopis konkrétní brigádě?', '', ['Zdůrazním dovednosti, které se na ni hodí', 'Aby byl delší', 'Kvůli barvám', 'Není to potřeba'], 'Relevance.'],
      ['Smíš si v životopisu něco vymyslet?', '', ['Ne, na pohovoru se mohou zeptat', 'Ano, nikdo to nepozná', 'Ano, zkušenosti', 'Jen jazyky'], 'Jen pravda.'],
      ['V jakém formátu životopis posíláš?', '', ['PDF', 'DOCX vždy', 'PNG fotka', 'Text do e-mailu bez přílohy'], 'PDF nezmění vzhled.'],
      ['Proč PDF?', '', ['Formátování se neposune a nikdo ho omylem nezmění', 'Je barevnější', 'Je kratší', 'Kvůli fotce'], 'Stabilní vzhled.'],
      ['Jak soubor pojmenuješ?', '', ['Zivotopis_Jan_Novak.pdf', 'dokument1.pdf', 'cv.pdf', 'nový.pdf'], 'Se jménem.'],
      ['Je fotka v českém životopisu povinná?', '', ['Ne', 'Ano, vždy', 'Jen selfie', 'Jen celopostava'], 'Nepovinná.'],
      ['Co pošleš spolu s životopisem?', '', ['Krátký průvodní e-mail', 'Nic', 'Rodný list', 'Heslo'], 'Zdvořilý průvodní text.'],
      ['Jak zapisuješ data v životopisu?', '', ['Stejným formátem všude, např. 2025', 'Pokaždé jinak', 'Slovy „loni“', 'Vůbec'], 'Jednotné formátování.']
    ]
  };
};
