/* Knowledge – 7. ročník – Kryptoměny */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['kryptomeny'] = K => {
  const vals = [1000, 1300, 900, 1600, 1200, 700];
  const lab = ['led', 'úno', 'bře', 'dub', 'kvě', 'čvn'];
  return {
    lead: 'Kryptoměna jsou digitální peníze, které nevydává žádná banka ani stát. Existují jen jako záznamy v počítačové síti a jejich cena se může prudce měnit.',
    sections: [
      { title: 'Kryptoměna a bitcoin',
        html:
          K.vs(['Koruna', ['vydává ji Česká národní banka', 'existuje i jako mince a bankovky', 'za chybnou platbu odpovídá banka', 'cena je poměrně stálá']],
               ['Kryptoměna', ['nevydává ji banka ani stát', 'existuje jen digitálně', 'transakce nejde vrátit', 'cena se prudce mění']]) +
          '<p><b>Bitcoin</b> (BTC) je první a nejznámější kryptoměna, vznikla v roce 2009. Dnes jich existují tisíce. Slovo „krypto“ odkazuje na <b>kryptografii</b> – matematické šifrování, které chrání záznamy.</p>' },
      { title: 'Blockchain a transakce',
        html:
          K.chain([['Blok 1', 'transakce'], ['Blok 2', 'transakce'], ['Blok 3', 'transakce'], ['nový blok', 'připojí se na konec']]) +
          '<p><b>Transakce</b> je převod kryptoměny z jedné adresy na druhou. Transakce se seskupují do <b>bloků</b> a bloky se řetězí za sebou – proto <b>blockchain</b> (řetěz bloků). Kopii blockchainu mají tisíce počítačů po světě. Každý blok je matematicky svázaný s předchozím, takže starý záznam nejde nenápadně přepsat. Proto se potvrzená transakce <b>nedá vrátit</b>.</p>' },
      { title: 'Peněženka a soukromý klíč',
        html:
          K.terms([
            ['Peněženka', 'aplikace nebo zařízení, které spravuje tvoje kryptoměny a ukazuje zůstatek'],
            ['Adresa', 'veřejné „číslo účtu“, které můžeš dát druhým, aby ti poslali platbu'],
            ['Soukromý klíč', 'tajný kód, kterým potvrzuješ odeslání. Kdo ho zná, ovládá všechny peníze na adrese.']
          ]) +
          K.note('Soukromý klíč (nebo záchrannou frázi) nikdy nikomu nesděluj a neukládej do fotek či chatu. Když ho ztratíš, peníze už nikdo neobnoví – žádná banka, která by pomohla.', 'warn') },
      { title: 'Kurz a volatilita',
        html:
          '<div class="kn-two">' + K.line({ values: vals, labels: lab, title: 'Fiktivní kurz 1 mince (Kč)', step: 500, showValues: true }) +
          '<p><b>Kurz</b> je cena jedné jednotky kryptoměny v korunách nebo dolarech. Určuje ho to, kolik jsou lidé ochotni zaplatit. <b>Volatilita</b> znamená, jak moc a jak rychle se cena mění. Kryptoměny jsou velmi volatilní.</p></div>' +
          K.table(['Měsíc', 'Kurz', 'Hodnota 2 mincí'], vals.map((v, i) => [lab[i], v + ' Kč', '<b>' + (2 * v) + ' Kč</b>'])) +
          '<p>Kdo by v lednu koupil 2 mince za 2 000 Kč, měl by v dubnu hodnotu 3 200 Kč, ale v červnu jen 1 400 Kč. <b>Množství</b> mincí se nezměnilo, změnila se jejich <b>hodnota</b>. Ztráta i zisk je skutečný až při prodeji.</p>' +
          K.note('Kryptoměny jsou riskantní. Lákavé nabídky „zaručeného zisku“ bývají podvod. Za kryptoměny se často platí i při vydírání, proto o nich mluv s dospělým.') }
    ],
    map: { label: 'Kryptoměny', kids: [
      { label: 'Kryptoměna', kids: [{ label: 'digitální peníze' }, { label: 'nevydává banka' }, { label: 'bitcoin 2009' }] },
      { label: 'Blockchain', kids: [{ label: 'řetěz bloků' }, { label: 'transakce' }, { label: 'kopie na tisících PC' }, { label: 'nejde vrátit' }] },
      { label: 'Bezpečí', kids: [{ label: 'peněženka' }, { label: 'veřejná adresa' }, { label: 'soukromý klíč tajný' }] },
      { label: 'Cena', kids: [{ label: 'kurz' }, { label: 'volatilita' }, { label: 'hodnota × množství' }, { label: 'riziko' }] }
    ]},
    quiz: [
      ['Co je kryptoměna?', '', ['Digitální peníze, které nevydává banka ani stát', 'Bankovka', 'Druh platební karty', 'Hra'], 'Existuje jen digitálně.'],
      ['Která kryptoměna byla první?', '', ['Bitcoin', 'Koruna', 'Euro', 'Dolar'], 'Bitcoin, 2009.'],
      ['Kdy vznikl bitcoin?', '', ['2009', '1990', '2020', '1800'], 'V roce 2009.'],
      ['Kdo vydává českou korunu?', '', ['Česká národní banka', 'Nikdo', 'Bitcoin', 'Každý sám'], 'Na rozdíl od kryptoměn.'],
      ['Na co odkazuje slovo „krypto“?', '', ['Na kryptografii – šifrování', 'Na krypty v kostele', 'Na krystaly', 'Na kreditku'], 'Šifrování chrání záznamy.'],
      ['Co je transakce?', '', ['Převod kryptoměny z jedné adresy na druhou', 'Heslo', 'Kurz', 'Peněženka'], 'Platba.'],
      ['Co je blockchain?', '', ['Řetěz bloků se záznamy transakcí', 'Jedna mince', 'Banka', 'Kurz'], 'Block + chain.'],
      ['Kde je uložený blockchain?', '', ['Kopii mají tisíce počítačů po světě', 'Jen v jedné bance', 'Na papíře', 'Nikde'], 'Rozprostřený.'],
      ['Proč nejde starý záznam nenápadně přepsat?', '', ['Každý blok je matematicky svázaný s předchozím', 'Je zamčený klíčem od banky', 'Je vytištěný', 'Jde přepsat snadno'], 'Řetězení bloků.'],
      ['Jde potvrzená transakce vrátit?', '', ['Ne', 'Ano, v bance', 'Ano, kdykoli', 'Jen v pátek'], 'Nevratná.'],
      ['Co je peněženka?', '', ['Aplikace nebo zařízení, které spravuje kryptoměny', 'Kožená peněženka na mince', 'Banka', 'Kurz'], 'Ukazuje zůstatek.'],
      ['Co je adresa?', '', ['Veřejné „číslo účtu“ pro příjem plateb', 'Tajný kód', 'Bydliště', 'Heslo do školy'], 'Můžeš ji dát druhým.'],
      ['Co je soukromý klíč?', '', ['Tajný kód, kterým potvrzuješ odeslání', 'Veřejná adresa', 'Kurz', 'Název mince'], 'Kdo ho zná, ovládá peníze.'],
      ['Co se stane, když soukromý klíč ztratíš?', '', ['Peníze už nikdo neobnoví', 'Banka ho pošle znovu', 'Nic', 'Vytvoří se nový sám'], 'Žádná banka nepomůže.'],
      ['Komu můžeš sdělit soukromý klíč?', '', ['Nikomu', 'Kamarádovi', 'Podpoře v chatu', 'Do fotky na sítě'], 'Je tajný.'],
      ['Co je kurz kryptoměny?', '', ['Cena jedné jednotky v korunách nebo dolarech', 'Počet mincí', 'Rychlost internetu', 'Adresa'], 'Kurz = cena.'],
      ['Co znamená volatilita?', '', ['Jak moc a rychle se cena mění', 'Počet bloků', 'Rychlost transakce', 'Velikost peněženky'], 'Kryptoměny jsou velmi volatilní.'],
      ['Kolik byly 2 mince v dubnu, když kurz byl 1 600 Kč?', K.line({ values: vals, labels: lab, title: 'Fiktivní kurz 1 mince (Kč)', step: 500, showValues: true }), ['3 200 Kč', '1 600 Kč', '2 000 Kč', '1 400 Kč'], '2 × 1 600.'],
      ['Koupil jsi 2 mince v lednu (1 000 Kč/ks). Jaká je jejich hodnota v červnu (700 Kč/ks)?', '', ['1 400 Kč', '2 000 Kč', '700 Kč', '3 200 Kč'], '2 × 700.'],
      ['Co se změnilo mezi lednem a červnem?', '', ['Hodnota mincí, ne jejich množství', 'Množství mincí', 'Obojí', 'Nic'], 'Množství je stále 2.']
    ]
  };
};
