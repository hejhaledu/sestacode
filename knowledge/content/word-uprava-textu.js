/* Knowledge – 5. ročník – Word • úprava textu */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['word-uprava-textu'] = K => {
  const page = (html) => '<div style="background:#fff;color:#111;border:1px solid var(--border);border-radius:6px;padding:12px 16px;font:13px/1.5 Calibri,Arial,sans-serif">'+html+'</div>';
  return {
    lead: 'Dobře upravený text se snadno čte. Ve Wordu ho zarovnáš, uspořádáš do seznamu, doplníš obrázkem a necháš zkontrolovat pravopis.',
    sections: [
      { title: 'Zarovnání',
        html:
          K.cards([
            ['|≡', 'Doleva', 'Běžný text. Řádky začínají na stejném místě vlevo.'],
            ['≡', 'Na střed', 'Nadpisy, pozvánky, básně.'],
            ['≡|', 'Doprava', 'Datum nebo podpis vpravo.'],
            ['|≡|', 'Do bloku', 'Oba okraje rovné, jako v knize nebo novinách.']
          ], 4) +
          '<p>Zarovnání najdeš na kartě <b>Domů</b> ve skupině Odstavec. Platí pro celý <b>odstavec</b>, ve kterém je kurzor. Zarovnání na střed rychle nastavíš zkratkou ' + K.keys(['Ctrl', 'E']) + '.</p>' },
      { title: 'Odrážky a číslování',
        html:
          '<div class="kn-two">' + page('<b>Co si vzít na výlet</b><ul style="margin:4px 0;padding-left:20px"><li>svačinu</li><li>pláštěnku</li><li>pití</li></ul>') +
          page('<b>Jak zasadit semínko</b><ol style="margin:4px 0;padding-left:20px"><li>Nasyp hlínu do květináče.</li><li>Udělej důlek.</li><li>Vlož semínko a zalij.</li></ol>') + '</div>' +
          '<p><b>Odrážky</b> (tečky) použij pro seznam, ve kterém nezáleží na pořadí. <b>Číslování</b> použij pro <b>postup</b> – kroky, které jdou za sebou. Word čísluje sám: když krok přidáš nebo smažeš, čísla se přepočítají. Seznam ukončíš dvojím stiskem Enteru.</p>' },
      { title: 'Obrázek a obtékání',
        html:
          '<p>Obrázek vložíš přes kartu <b>Vložení → Obrázky</b>. Velikost změníš tažením za <b>rohové úchyty</b> – za roh, aby se obrázek nedeformoval.</p>' +
          K.table(['Obtékání textu', 'Co se stane'], [
            ['<b>V řádku s textem</b>', 'obrázek je jako velké písmeno v řádku, posouvá se s textem'],
            ['<b>Čtverec</b>', 'text obtéká obrázek ze stran'],
            ['<b>Nahoře a dole</b>', 'obrázek má svůj řádek, text je jen nad ním a pod ním'],
            ['<b>Za textem / Před textem</b>', 'obrázek leží pod textem nebo přes něj']
          ]) +
          '<p>Obtékání nastavíš tlačítkem <b>Možnosti rozložení</b>, které se ukáže vedle vybraného obrázku. Pro návod s obrázky se hodí <b>Nahoře a dole</b> nebo <b>Čtverec</b>.</p>' },
      { title: 'Kontrola pravopisu',
        html:
          page('Pozvánka na <span style="text-decoration:underline wavy #E5484D">vílet</span> do zoo.') +
          '<p>Word podtrhne <b>červenou vlnovkou</b> slovo, které nezná nebo má chybu. Klikni na něj <b>pravým tlačítkem</b> a vyber správné slovo. Celý dokument zkontroluješ klávesou ' + K.keys(['F7']) + ' (Revize → Pravopis a gramatika).</p>' +
          K.note('Kontrola pravopisu nenajde všechno. „Byl jsem v mlýně“ a „bil jsem do bubnu“ jsou obě slova správně, ale jen ty víš, které patří do věty. Text si vždy přečti sám.', 'warn') }
    ],
    map: { label: 'Word • úprava textu', kids: [
      { label: 'Zarovnání', kids: [{ label: 'doleva' }, { label: 'na střed' }, { label: 'doprava' }, { label: 'do bloku' }] },
      { label: 'Seznamy', kids: [{ label: 'odrážky = bez pořadí' }, { label: 'číslování = postup' }, { label: 'přečíslování samo' }] },
      { label: 'Obrázek', kids: [{ label: 'Vložení → Obrázky' }, { label: 'rohové úchyty' }, { label: 'obtékání textu' }] },
      { label: 'Pravopis', kids: [{ label: 'červená vlnovka' }, { label: 'pravé tlačítko' }, { label: 'F7' }, { label: 'přečíst sám' }] }
    ]},
    quiz: [
      ['Jaké zarovnání se hodí na běžný text?', '', ['Doleva', 'Doprava', 'Na střed', 'Žádné'], 'Běžný text se zarovnává doleva.'],
      ['Jaké zarovnání má oba okraje rovné jako v knize?', '', ['Do bloku', 'Na střed', 'Doleva', 'Doprava'], 'Do bloku = oba okraje rovné.'],
      ['Kde najdeš tlačítka zarovnání?', '', ['Domů → skupina Odstavec', 'Vložení → Obrázky', 'Revize → Pravopis', 'Soubor → Uložit'], 'Zarovnání je u odstavce.'],
      ['Na co platí zarovnání?', '', ['Na celý odstavec s kurzorem', 'Jen na jedno písmeno', 'Na celý počítač', 'Jen na obrázek'], 'Zarovnání je vlastnost odstavce.'],
      ['Která zkratka zarovná na střed?', '', ['Ctrl + E', 'Ctrl + B', 'Ctrl + S', 'F7'], 'Ctrl + E = na střed.'],
      ['Co se hodí zarovnat na střed?', '', ['Nadpis pozvánky', 'Dlouhý odstavec referátu', 'Tabulku čísel', 'Nic'], 'Nadpisy a pozvánky bývají na střed.'],
      ['Kdy použiješ odrážky?', '', ['Pro seznam, ve kterém nezáleží na pořadí', 'Pro postup v krocích', 'Pro nadpis', 'Pro obrázek'], 'Odrážky = věci bez pořadí.'],
      ['Kdy použiješ číslování?', '', ['Pro postup, kroky jdou za sebou', 'Pro nákupní seznam', 'Pro nadpis', 'Nikdy'], 'Číslování = pořadí kroků.'],
      ['Co se stane s čísly, když smažeš jeden krok?', '', ['Word je přečísluje sám', 'Zůstane díra', 'Smaže se celý seznam', 'Nic'], 'Automatické číslování se přepočítá.'],
      ['Jak ukončíš seznam s odrážkami?', '', ['Dvakrát stisknu Enter', 'Stisknu F7', 'Stisknu Ctrl + E', 'Zavřu Word'], 'Druhý Enter seznam ukončí.'],
      ['Kde vložíš obrázek?', '', ['Vložení → Obrázky', 'Domů → Odstavec', 'Revize → Pravopis', 'Soubor → Tisk'], 'Obrázky jsou na kartě Vložení.'],
      ['Za co táhneš, aby se obrázek nedeformoval?', '', ['Za rohový úchyt', 'Za úchyt uprostřed strany', 'Za text', 'Za kurzor'], 'Roh mění velikost rovnoměrně.'],
      ['Co udělá obtékání „Čtverec“?', '', ['Text obtéká obrázek ze stran', 'Obrázek je jako písmeno v řádku', 'Obrázek je pod textem', 'Smaže text'], 'Text jde kolem obrázku.'],
      ['Co udělá obtékání „Nahoře a dole“?', '', ['Obrázek má svůj řádek, text je nad ním a pod ním', 'Text je přes obrázek', 'Obrázek zmizí', 'Text obtéká ze stran'], 'Text není vedle obrázku.'],
      ['Jak se chová obrázek „V řádku s textem“?', '', ['Jako velké písmeno, posouvá se s textem', 'Leží za textem', 'Je přes text', 'Je v rohu stránky'], 'Je součástí řádku.'],
      ['Kde nastavíš obtékání?', '', ['Tlačítkem Možnosti rozložení vedle obrázku', 'Klávesou F7', 'V nabídce Start', 'V Outlooku'], 'Možnosti rozložení se ukážou u obrázku.'],
      ['Co znamená červená vlnovka pod slovem?', '', ['Word slovo nezná nebo je v něm chyba', 'Slovo je tučně', 'Slovo je odkaz', 'Slovo je smazané'], 'Červená vlnovka = možná chyba.'],
      ['Jak opravíš podtržené slovo?', '', ['Pravým tlačítkem a výběrem správného slova', 'Smažu celý dokument', 'Zavřu Word', 'Stisknu Ctrl + E'], 'Word nabídne opravu.'],
      ['Která klávesa spustí kontrolu pravopisu?', '', ['F7', 'F2', 'Esc', 'Tab'], 'F7 = Pravopis a gramatika.'],
      ['Najde kontrola pravopisu všechny chyby?', '', ['Ne, text si musím přečíst sám', 'Ano, vždy', 'Jen v pátek', 'Najde i chyby v obrázcích'], 'Správně napsané, ale špatně použité slovo nepozná.']
    ]
  };
};
