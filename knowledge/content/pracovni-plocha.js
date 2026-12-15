/* Knowledge – 4. ročník – Pracovní plocha */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['pracovni-plocha'] = K => ({
  lead: 'Plocha je první obrazovka, kterou po přihlášení uvidíš. Odtud spouštíš programy a přepínáš mezi okny.',
  sections: [
    { title: 'Co je na ploše',
      html:
        K.win('Plocha Windows', '<div style="position:relative;height:170px;background:linear-gradient(135deg,var(--info-soft),var(--accent-soft));border-radius:8px">' +
          '<div style="position:absolute;left:14px;top:12px;display:flex;flex-direction:column;gap:12px;font-size:11.5px;text-align:center">' +
            '<div><div style="width:34px;height:28px;margin:0 auto 3px;border-radius:6px;background:var(--warn)"></div>Dokumenty</div>' +
            '<div><div style="width:34px;height:28px;margin:0 auto 3px;border-radius:6px;background:var(--info);position:relative"><span style="position:absolute;left:-3px;bottom:-3px;width:14px;height:14px;border-radius:3px;background:#fff;color:#000;font-size:10px;line-height:14px">↗</span></div>Word</div>' +
          '</div>' +
          '<div style="position:absolute;left:0;right:0;bottom:0;height:34px;background:var(--bg-app);border-top:1px solid var(--border);border-radius:0 0 8px 8px;display:flex;align-items:center;justify-content:center;gap:8px">' +
            '<span style="width:22px;height:22px;border-radius:5px;background:var(--info)"></span><span style="width:22px;height:22px;border-radius:5px;background:var(--warn)"></span><span style="width:22px;height:22px;border-radius:5px;background:var(--ok)"></span><span style="width:22px;height:22px;border-radius:5px;background:var(--kn-purple)"></span>' +
            '<span style="position:absolute;right:12px;font-size:11px;color:var(--muted)">10:45</span></div></div>', { pad: 0 }) +
        K.cards([
          ['plocha', 'Plocha', 'Velká obrazovka po přihlášení, na které leží ikony.'],
          ['ikona', 'Ikona', 'Malý obrázek, který představuje program, soubor nebo složku.'],
          ['↗', 'Zástupce', 'Ikona se šipkou v rohu. Jen odkazuje na program, není to program samotný.'],
          ['lišta', 'Hlavní panel', 'Pruh dole s tlačítkem Start, ikonami programů a hodinami.'],
          ['Start', 'Nabídka Start', 'Otevře seznam programů, vyhledávání a vypnutí počítače.'],
          ['okno', 'Okno', 'Rámeček, ve kterém běží otevřený program.']
        ]) +
        '<p>Když smažeš <b>zástupce</b>, program v počítači zůstane. Smažeš jen odkaz na něj.</p>' },
    { title: 'Jak spustit program',
      html:
        K.steps([['Dvojklik', 'na ikonu na ploše'], ['Nebo Start', 'najdi program v nabídce'], ['Nebo kliknutí', 'na ikonu v hlavním panelu']]) +
        '<p>Na ploše se program spouští <b>dvojklikem</b>. V hlavním panelu a v nabídce Start stačí <b>jedno kliknutí</b>. V nabídce Start můžeš program i vyhledat: začni psát jeho název.</p>' },
    { title: 'Okno a jeho tlačítka',
      html:
        K.win('Malování', '<div style="height:60px;display:grid;place-items:center" class="muted">obsah okna</div>') +
        K.table(['Tlačítko v pravém horním rohu', 'Co udělá'], [
          ['<b>–</b> minimalizovat', 'Okno schová do hlavního panelu. Program dál běží, vrátíš ho kliknutím na jeho ikonu dole.'],
          ['<b>□</b> maximalizovat', 'Okno roztáhne přes celou obrazovku. Druhým kliknutím se vrátí na menší velikost.'],
          ['<b>✕</b> zavřít', 'Program ukončí. O neuloženou práci bys mohl přijít, proto se program zeptá na uložení.']
        ]) },
    { title: 'Přepínání mezi programy',
      html:
        '<p>Můžeš mít otevřených víc programů najednou. Přepneš se mezi nimi kliknutím na jejich ikonu v <b>hlavním panelu</b> nebo klávesami ' + K.keys(['Alt', 'Tab']) + '. Aktivní je vždy to okno, které je navrchu: do něj právě píšeš.</p>' +
        K.note('Program zavřeš také klávesami ' + K.keys(['Alt', 'F4']) + '. Funguje to na okno, které je právě aktivní.') }
  ],
  map: { label: 'Pracovní plocha', kids: [
    { label: 'Plocha', kids: [{ label: 'ikony' }, { label: 'zástupce se šipkou' }, { label: 'dvojklik spustí' }] },
    { label: 'Hlavní panel', kids: [{ label: 'tlačítko Start' }, { label: 'ikony programů' }, { label: 'hodiny' }] },
    { label: 'Okno', kids: [{ label: '– minimalizovat' }, { label: '□ maximalizovat' }, { label: '✕ zavřít' }] },
    { label: 'Přepínání', kids: [{ label: 'klik v hlavním panelu' }, { label: 'Alt + Tab' }, { label: 'aktivní okno navrchu' }] }
  ]},
  quiz: [
    ['Co je plocha?', '', ['Obrazovka po přihlášení, na které leží ikony', 'Program na kreslení', 'Tlačítko pro vypnutí', 'Složka v koši'], 'Plocha je první obrazovka po přihlášení.'],
    ['Co je ikona?', '', ['Malý obrázek, který představuje program, soubor nebo složku', 'Velké okno programu', 'Klávesa na klávesnici', 'Heslo k účtu'], 'Ikona je obrázek, na který klikneš a otevře se to, co představuje.'],
    ['Jak poznáš zástupce?', '', ['Má v rohu ikony malou šipku', 'Je vždy červený', 'Nemá žádný obrázek', 'Je v hlavním panelu vpravo'], 'Zástupce má v rohu šipku, protože jen odkazuje na program.'],
    ['Co se stane, když smažeš zástupce?', '', ['Smaže se jen odkaz, program zůstane', 'Smaže se celý program', 'Vypne se počítač', 'Smažou se všechny soubory'], 'Zástupce je jen odkaz, program v počítači zůstává.'],
    ['Kde je hlavní panel?', '', ['Jako pruh dole na obrazovce', 'Uprostřed plochy', 'V koši', 'Uvnitř každého okna'], 'Hlavní panel je lišta dole s tlačítkem Start.'],
    ['Co najdeš v nabídce Start?', '', ['Seznam programů, vyhledávání a vypnutí', 'Jen hodiny', 'Jen koš', 'Heslo k účtu'], 'Nabídka Start obsahuje programy, vyhledávání i napájení.'],
    ['Jak spustíš program z ikony na ploše?', '', ['Dvojklikem', 'Pravým tlačítkem a smazat', 'Jedním kliknutím kolečkem', 'Klávesou Delete'], 'Na ploše se ikony otevírají dvojklikem.'],
    ['Kolik kliknutí stačí na ikonu v hlavním panelu?', '', ['Jedno', 'Dvě', 'Tři', 'Musím ji přetáhnout'], 'V hlavním panelu se program spustí jedním kliknutím.'],
    ['Jak najdeš program, který není na ploše?', '', ['V nabídce Start, můžu začít psát jeho název', 'V koši', 'Na monitoru vzadu', 'Nejde to'], 'Nabídka Start umí programy vyhledávat.'],
    ['Co udělá tlačítko – (minimalizovat)?', '', ['Schová okno do hlavního panelu, program běží dál', 'Program úplně ukončí', 'Roztáhne okno přes celou obrazovku', 'Smaže soubor'], 'Minimalizované okno vrátíš kliknutím na ikonu dole.'],
    ['Co udělá tlačítko □ (maximalizovat)?', '', ['Roztáhne okno přes celou obrazovku', 'Okno zavře', 'Okno schová', 'Uloží práci'], 'Maximalizace zvětší okno na celou obrazovku.'],
    ['Co udělá tlačítko ✕?', '', ['Zavře program', 'Schová okno dolů', 'Zvětší okno', 'Zamkne počítač'], 'Křížek program ukončí.'],
    ['Proč se program při zavření zeptá na uložení?', '', ['Abych nepřišel o neuloženou práci', 'Protože je rozbitý', 'Aby se zrychlil', 'Aby se smazal'], 'Zavřením by se neuložená práce ztratila.'],
    ['Jak vrátíš minimalizované okno?', '', ['Kliknu na jeho ikonu v hlavním panelu', 'Restartuji počítač', 'Otevřu koš', 'Stisknu Delete'], 'Minimalizovaný program dál běží a čeká v hlavním panelu.'],
    ['Které klávesy přepínají mezi otevřenými programy?', '', ['Alt + Tab', 'Ctrl + V', 'Win + L', 'Shift + A'], 'Alt + Tab přepíná mezi okny.'],
    ['Které okno je aktivní?', '', ['To, které je navrchu a do kterého právě píšu', 'To nejmenší', 'To minimalizované', 'Vždy to první otevřené'], 'Aktivní okno je navrchu.'],
    ['Které klávesy zavřou aktivní okno?', '', ['Alt + F4', 'Alt + Tab', 'Ctrl + C', 'Win + L'], 'Alt + F4 zavře okno, které je právě aktivní.'],
    ['Můžeš mít otevřených víc programů najednou?', '', ['Ano, přepínám mezi nimi', 'Ne, vždy jen jeden', 'Jen dva', 'Jen když vypnu internet'], 'Programů může běžet víc, přepínáš mezi nimi.'],
    ['Co je okno?', '', ['Rámeček, ve kterém běží otevřený program', 'Ikona se šipkou', 'Pruh s hodinami', 'Tlačítko Start'], 'Každý otevřený program má své okno.'],
    ['Co je v hlavním panelu kromě tlačítka Start?', '', ['Ikony programů a hodiny', 'Jen koš', 'Klávesnice', 'Heslo'], 'Hlavní panel ukazuje i ikony programů a čas.']
  ]
});
