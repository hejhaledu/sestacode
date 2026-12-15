/* Knowledge – 5. ročník – Outlook */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['outlook'] = K => {
  const folders = [['Doručená pošta', '3'], ['Koncepty', '1'], ['Odeslaná pošta', ''], ['Odstraněná pošta', ''], ['Informatika', '']];
  return {
    lead: 'Outlook je program na e-maily a kalendář. Ve škole se do něj přihlásíš školním účtem a najdeš v něm zprávy od učitelů.',
    sections: [
      { title: 'Okno Outlooku',
        html:
          K.win('Outlook – jan.novak@zs6.cz',
            '<div style="display:grid;grid-template-columns:170px 1fr;gap:10px">' +
              '<div>' + folders.map((f, i) => '<div class="row'+(i === 0 ? ' on' : '')+'">'+K.fi('d')+'<span style="flex:1">'+f[0]+'</span><b>'+f[1]+'</b></div>').join('') + '</div>' +
              '<div><div class="row" style="border:1px solid var(--border);margin-bottom:6px"><span class="muted">Hledat: </span>&nbsp;Králová</div>' +
              [['p.kralova@zs6.cz', 'Domácí úkol na pondělí', true], ['skola@zs6.cz', 'Výlet 5.A', false], ['p.kralova@zs6.cz', 'Re: Projekt', false]].map(m => '<div class="row" style="flex-direction:column;align-items:flex-start;gap:0;border-bottom:1px solid var(--border)"><b style="'+(m[2] ? '' : 'font-weight:500')+'">'+m[0]+'</b><span class="muted">'+m[1]+'</span></div>').join('') + '</div>' +
            '</div>') +
          '<p>Vlevo jsou <b>složky</b>, uprostřed seznam zpráv. <b>Tučně</b> jsou zprávy, které jsi ještě nečetl, a číslo u složky říká, kolik jich je.</p>' },
      { title: 'Složky pošty',
        html:
          K.table(['Složka', 'Co v ní je'], [
            ['<b>Doručená pošta</b>', 'zprávy, které ti přišly'],
            ['<b>Koncepty</b>', 'rozepsané zprávy, které jsi ještě neodeslal – Outlook je ukládá sám'],
            ['<b>Odeslaná pošta</b>', 'zprávy, které jsi poslal; tady ověříš, že e-mail opravdu odešel'],
            ['<b>Odstraněná pošta</b>', 'smazané zprávy, odtud je můžeš ještě vrátit']
          ]) +
          '<p>Můžeš si vytvořit <b>vlastní složku</b> (pravým tlačítkem na Doručenou poštu → Vytvořit novou složku), třeba „Informatika“, a zprávy do ní přetáhnout. Pošta pak bude přehlednější.</p>' },
      { title: 'Vyhledávání',
        html:
          '<p>Nahoře je pole <b>Hledat</b>. Napiš jméno odesílatele, slovo z předmětu nebo z textu a Outlook ukáže jen zprávy, které ho obsahují. Hledání podle <b>odesílatele</b> je nejrychlejší, když víš, kdo ti psal.</p>' +
          K.steps([['Klikni do Hledat', 'nahoře'], ['Napiš', 'Králová'], ['Enter', 'zobrazí se výsledky'], ['Zrušit hledání', 'křížek v poli']]) },
      { title: 'Kalendář',
        html:
          '<div class="kn-two">' +
          K.win('Kalendář – týden', '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;font-size:11.5px;text-align:center">' +
            ['Po', 'Út', 'St', 'Čt', 'Pá'].map(d => '<b>'+d+'</b>').join('') +
            '<span></span><span style="background:var(--info-soft);border-left:3px solid var(--info);border-radius:4px;padding:4px 2px">10:00<br>Konzultace</span><span></span><span></span><span style="background:var(--accent-soft);border-left:3px solid var(--accent);border-radius:4px;padding:4px 2px">8:00<br>Výlet</span></div>') +
          '<p>Ikona <b>kalendáře</b> vlevo dole (nebo na boku) přepne z pošty do kalendáře. Najdeš tu <b>schůzky</b> a události. Kliknutím na schůzku uvidíš čas, místo a kdo ji naplánoval. Pozvánka na schůzku přijde e-mailem a po přijetí se do kalendáře zapíše sama.</p></div>' }
    ],
    map: { label: 'Outlook', kids: [
      { label: 'Složky', kids: [{ label: 'Doručená pošta' }, { label: 'Koncepty' }, { label: 'Odeslaná pošta' }, { label: 'vlastní složka' }] },
      { label: 'Zprávy', kids: [{ label: 'tučně = nepřečtené' }, { label: 'číslo = počet nepřečtených' }, { label: 'přetažení do složky' }] },
      { label: 'Hledání', kids: [{ label: 'pole Hledat' }, { label: 'podle odesílatele' }, { label: 'slovo z předmětu' }] },
      { label: 'Kalendář', kids: [{ label: 'schůzky' }, { label: 'čas a místo' }, { label: 'pozvánka e-mailem' }] }
    ]},
    quiz: [
      ['K čemu je Outlook?', '', ['Na e-maily a kalendář', 'Na kreslení', 'Na 3D modely', 'Na střih videa'], 'Outlook = pošta + kalendář.'],
      ['Ve které složce jsou zprávy, které ti přišly?', '', ['Doručená pošta', 'Koncepty', 'Odeslaná pošta', 'Odstraněná pošta'], 'Příchozí zprávy jsou v Doručené poště.'],
      ['Co je v Konceptech?', '', ['Rozepsané, neodeslané zprávy', 'Smazané zprávy', 'Přijaté zprávy', 'Schůzky'], 'Koncept = rozepsaná zpráva.'],
      ['Kde ověříš, že tvůj e-mail opravdu odešel?', '', ['V Odeslané poště', 'V Konceptech', 'V Kalendáři', 'V Doručené poště'], 'Odeslaná pošta ukazuje poslané zprávy.'],
      ['Kam se dostane smazaná zpráva?', '', ['Do Odstraněné pošty', 'Do Konceptů', 'Do Kalendáře', 'Zmizí navždy hned'], 'Ze složky Odstraněná pošta jde ještě vrátit.'],
      ['Jak poznáš nepřečtenou zprávu?', '', ['Je napsaná tučně', 'Je červená', 'Je v koši', 'Má hvězdičku'], 'Nepřečtené zprávy jsou tučně.'],
      ['Co znamená číslo u složky?', '', ['Kolik je v ní nepřečtených zpráv', 'Kolik je hodin', 'Velikost složky', 'Číslo třídy'], 'Číslo = počet nepřečtených.'],
      ['Jak vytvoříš vlastní složku?', '', ['Pravým tlačítkem na Doručenou poštu → Vytvořit novou složku', 'Napíšu e-mail', 'Smažu zprávu', 'Otevřu kalendář'], 'Novou složku vytvoříš z místní nabídky.'],
      ['Jak dostaneš zprávu do vlastní složky?', '', ['Přetáhnu ji myší', 'Odpovím na ni', 'Přepošlu ji', 'Vytisknu ji'], 'Zprávy se přetahují do složek.'],
      ['K čemu jsou vlastní složky?', '', ['Pošta je přehlednější', 'Zprávy se rychleji posílají', 'Smažou se staré zprávy', 'K ničemu'], 'Třídíš zprávy podle témat.'],
      ['Kde je pole Hledat?', '', ['Nahoře', 'V kalendáři', 'V konceptech', 'V podpisu'], 'Vyhledávání je nahoře.'],
      ['Jak najdeš všechny zprávy od paní Králové?', '', ['Napíšu do Hledat její jméno', 'Projdu koš', 'Otevřu Koncepty', 'Napíšu jí'], 'Hledání podle odesílatele.'],
      ['Co ukáže hledání?', '', ['Jen zprávy, které hledané slovo obsahují', 'Všechny zprávy', 'Jen smazané zprávy', 'Kalendář'], 'Výsledky obsahují hledané slovo.'],
      ['Jak zrušíš hledání?', '', ['Křížkem v poli Hledat', 'Vypnutím počítače', 'Smazáním zprávy', 'Klávesou F2'], 'Křížek vrátí celou složku.'],
      ['Jak se přepneš do kalendáře?', '', ['Ikonou kalendáře v Outlooku', 'Tlačítkem Odpovědět', 'Pravým tlačítkem na zprávu', 'Nejde to'], 'Kalendář má svou ikonu.'],
      ['Co najdeš v kalendáři?', '', ['Schůzky a události', 'Koncepty', 'Přílohy', 'Hesla'], 'Kalendář ukazuje, kdy co je.'],
      ['Co uvidíš po kliknutí na schůzku?', '', ['Čas, místo a kdo ji naplánoval', 'Jen barvu', 'Seznam zpráv', 'Koncepty'], 'Detail schůzky.'],
      ['Jak se schůzka dostane do kalendáře z pozvánky?', '', ['Po přijetí pozvánky se zapíše sama', 'Musím ji přepsat ručně', 'Vůbec', 'Smazáním pozvánky'], 'Přijatá pozvánka se zapíše do kalendáře.'],
      ['Jak přijde pozvánka na schůzku?', '', ['E-mailem', 'Poštou na papíře', 'Přes tiskárnu', 'SMS na pevnou linku'], 'Pozvánka je zvláštní e-mail.'],
      ['Jak se přihlásíš do Outlooku ve škole?', '', ['Školním účtem', 'Bez účtu', 'Účtem spolužáka', 'Heslem učitele'], 'Používáš svůj školní účet.']
    ]
  };
};
