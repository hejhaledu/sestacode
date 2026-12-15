/* Knowledge – 5. ročník – E-mail a přílohy */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['e-mail-a-prilohy'] = K => ({
  lead: 'E-mail je elektronický dopis. Dojde během pár vteřin a můžeš k němu přiložit soubor. Aby ho adresát pochopil, musí mít správné části.',
  sections: [
    { title: 'E-mailová adresa',
      html:
        '<p style="text-align:center;font:700 22px var(--mono);margin:14px 0"><span style="color:var(--info)">jan.novak</span><span style="color:var(--danger)">@</span><span style="color:var(--kn-purple)">zs6.cz</span></p>' +
        K.cards([
          ['jan.novak', 'Jméno schránky', 'Kdo zprávu dostane. Každý ho má jiné.'],
          ['@', 'Zavináč', 'Odděluje jméno a doménu. Čte se „at“. Napíšeš ho ' + K.keys(['AltGr', 'V']) + '.'],
          ['zs6.cz', 'Doména', 'Kde schránka „bydlí“: škola, Seznam, Gmail…']
        ]) +
        K.note('Adresa nesmí mít mezery ani háčky a čárky. Jedno špatné písmeno = zpráva nedojde nebo dojde někomu jinému.', 'warn') },
    { title: 'Části e-mailu',
      html:
        K.win('Nová zpráva', '<div class="row" style="border-bottom:1px solid var(--border)"><b style="width:70px">Komu:</b>p.kralova@zs6.cz</div>' +
          '<div class="row" style="border-bottom:1px solid var(--border)"><b style="width:70px">Předmět:</b>Domácí úkol – Jan Novák, 5.A</div>' +
          '<div class="row" style="border-bottom:1px solid var(--border)">' + K.fi('t') + ' ukol-jan-novak.docx</div>' +
          '<div style="padding:10px 8px;line-height:1.6">Dobrý den, paní učitelko,<br>posílám domácí úkol z informatiky.<br><br>S pozdravem<br>Jan Novák, 5.A</div>' +
          '<span class="btn">Odeslat</span>') +
        K.table(['Část', 'Co do ní patří'], [
          ['<b>Příjemce</b> (Komu)', 'adresa toho, komu píšeš'],
          ['<b>Předmět</b>', 'krátce, o čem zpráva je – adresát podle něj pozná, co čte'],
          ['<b>Oslovení</b>', '„Dobrý den, paní učitelko,“ – zdvořilý začátek'],
          ['<b>Text</b>', 'krátce a jasně, co chceš'],
          ['<b>Podpis</b>', 'tvoje jméno (a třída), aby bylo jasné, kdo píše'],
          ['<b>Příloha</b>', 'přiložený soubor (tlačítko se sponkou)']
        ]) },
    { title: 'Příloha',
      html:
        K.steps([['Sponka', 'Připojit soubor'], ['Vyber soubor', 've složce'], ['Zkontroluj', 'název a velikost'], ['Odeslat', '']]) +
        '<p>Přílohu přidáš tlačítkem se <b>sponkou</b> (Připojit) nebo soubor do zprávy přetáhneš. Před odesláním zkontroluj, že je to <b>správný soubor</b> (dobrá verze, dobrý název). Velké soubory (třeba video) poštou často neprojdou – pošli raději odkaz.</p>' +
        K.note('Napíšeš-li v textu „posílám v příloze“, ověř, že tam příloha opravdu je. Zapomenutá příloha je nejčastější chyba.') },
    { title: 'Odpověď a přeposlání',
      html:
        K.table(['Tlačítko', 'Komu zpráva půjde'], [
          ['<b>Odpovědět</b>', 'jen odesílateli původní zprávy; předmět dostane „Re:“'],
          ['<b>Odpovědět všem</b>', 'odesílateli i všem dalším příjemcům'],
          ['<b>Přeposlat</b>', 'komukoli dalšímu, adresu napíšeš; předmět dostane „Fw:“ a přílohy jdou s ní']
        ]) +
        '<p>U učitele vždy piš <b>zdvořile</b>, se spisovným oslovením a podpisem. E-mail není chat.</p>' }
  ],
  map: { label: 'E-mail a přílohy', kids: [
    { label: 'Adresa', kids: [{ label: 'jméno@doména' }, { label: 'zavináč AltGr + V' }, { label: 'bez mezer a háčků' }] },
    { label: 'Části zprávy', kids: [{ label: 'příjemce' }, { label: 'předmět' }, { label: 'oslovení' }, { label: 'podpis' }] },
    { label: 'Příloha', kids: [{ label: 'sponka' }, { label: 'správný soubor' }, { label: 'velké = odkaz' }] },
    { label: 'Odpověď', kids: [{ label: 'Odpovědět (Re:)' }, { label: 'Odpovědět všem' }, { label: 'Přeposlat (Fw:)' }] }
  ]},
  quiz: [
    ['Co odděluje v e-mailové adrese jméno a doménu?', '', ['Zavináč @', 'Tečka', 'Pomlčka', 'Mezera'], 'Adresa = jméno@doména.'],
    ['Jak napíšeš zavináč na české klávesnici?', '', ['AltGr + V', 'Shift + 2', 'Ctrl + A', 'Alt + Tab'], 'Zavináč je AltGr + V.'],
    ['Která adresa je zapsaná správně?', '', ['jan.novak@zs6.cz', 'jan novak@zs6.cz', 'jan.novák@zs6.cz', 'jan.novak.zs6.cz'], 'Bez mezer, bez diakritiky, se zavináčem.'],
    ['Co je v adrese jan.novak@zs6.cz doména?', '', ['zs6.cz', 'jan.novak', '@', 'jan'], 'Doména je za zavináčem.'],
    ['Co se stane, když v adrese uděláš překlep?', '', ['Zpráva nedojde nebo dojde někomu jinému', 'Nic', 'Opraví se sama', 'Zpráva dojde rychleji'], 'Jedno písmeno může změnit adresáta.'],
    ['Co patří do pole Komu?', '', ['Adresa příjemce', 'Můj podpis', 'Předmět', 'Příloha'], 'Komu = příjemce.'],
    ['K čemu je předmět?', '', ['Krátce říká, o čem zpráva je', 'Je to podpis', 'Je to příloha', 'Je to heslo'], 'Podle předmětu adresát pozná obsah.'],
    ['Který předmět je nejlepší pro úkol učitelce?', '', ['Domácí úkol – Jan Novák, 5.A', 'ahoj', '(bez předmětu)', '!!!'], 'Výstižný předmět řekne, co a od koho.'],
    ['Jak začneš e-mail paní učitelce?', '', ['Dobrý den, paní učitelko,', 'Čau,', 'Hele,', 'Bez oslovení'], 'Oslovení má být zdvořilé.'],
    ['K čemu je podpis na konci e-mailu?', '', ['Aby bylo jasné, kdo píše', 'Aby se zpráva zrychlila', 'Aby se přidala příloha', 'Nemá význam'], 'Podpis = tvoje jméno a třída.'],
    ['Jaká ikona přidává přílohu?', '', ['Sponka', 'Koš', 'Hvězdička', 'Zámek'], 'Připojit soubor = sponka.'],
    ['Co zkontroluješ u přílohy před odesláním?', '', ['Že je to správný soubor', 'Barvu ikony', 'Čas odeslání', 'Nic'], 'Ověř správný soubor a verzi.'],
    ['Co je nejčastější chyba při posílání přílohy?', '', ['Zapomenutá příloha', 'Moc dlouhé oslovení', 'Správný předmět', 'Podpis'], 'Napíšeš „v příloze“ a soubor chybí.'],
    ['Jak pošleš velké video?', '', ['Raději pošlu odkaz', 'Přiložím ho vždy', 'Vytisknu ho', 'Nejde to'], 'Velké soubory poštou často neprojdou.'],
    ['Komu půjde zpráva po kliknutí na Odpovědět?', '', ['Jen odesílateli původní zprávy', 'Všem ve škole', 'Nikomu', 'Mně'], 'Odpovědět = jen odesílateli.'],
    ['Co udělá Odpovědět všem?', '', ['Pošle odpověď odesílateli i všem dalším příjemcům', 'Smaže zprávu', 'Pošle zprávu jen mně', 'Přepošle přílohy cizím lidem'], 'Všem, kdo zprávu dostali.'],
    ['Co udělá Přeposlat?', '', ['Pošle zprávu i s přílohami dalšímu člověku', 'Odpoví odesílateli', 'Smaže přílohu', 'Uloží koncept'], 'Přeposlat = poslat dál.'],
    ['Co se přidá k předmětu při odpovědi?', '', ['Re:', 'Fw:', '@', 'PS:'], 'Re: = odpověď.'],
    ['Co se přidá k předmětu při přeposlání?', '', ['Fw:', 'Re:', 'Odp:', 'Nic'], 'Fw: = forward, přeposláno.'],
    ['Jak se píše e-mail učiteli?', '', ['Zdvořile, s oslovením a podpisem', 'Jako chat, bez pozdravu', 'Jen smajlíky', 'Velkými písmeny'], 'E-mail není chat.']
  ]
});
