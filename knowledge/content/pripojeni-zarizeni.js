/* Knowledge – 6. ročník – Připojení zařízení */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['pripojeni-zarizeni'] = K => {
  const c = K.c;
  const port = (shape, name) => '<div style="display:flex;flex-direction:column;align-items:center;gap:6px">' + shape + '<b style="font-size:13px">'+name+'</b></div>';
  const s = (inner, w = 70, h = 40) => '<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>';
  const ports = '<div style="display:flex;gap:22px;justify-content:center;flex-wrap:wrap;margin:12px 0">' +
    port(s('<rect x="10" y="12" width="50" height="18" rx="2" fill="none" stroke="'+c.text+'" stroke-width="2.5"/><rect x="16" y="16" width="38" height="5" fill="'+c.text+'"/>'), 'USB-A') +
    port(s('<rect x="14" y="13" width="42" height="14" rx="7" fill="none" stroke="'+c.text+'" stroke-width="2.5"/><rect x="22" y="18" width="26" height="4" rx="2" fill="'+c.text+'"/>'), 'USB-C') +
    port(s('<path d="M8 12 H62 V22 L56 30 H14 L8 22 Z" fill="none" stroke="'+c.text+'" stroke-width="2.5"/>'), 'HDMI') +
    port(s('<rect x="16" y="6" width="38" height="30" rx="2" fill="none" stroke="'+c.text+'" stroke-width="2.5"/><rect x="28" y="28" width="14" height="8" fill="'+c.text+'"/>'), 'Ethernet (RJ-45)') + '</div>';
  return {
    lead: 'Monitor, myš, sluchátka nebo síť se k počítači připojují kabelem přes port, nebo bezdrátově. Každý způsob se hodí na něco jiného.',
    sections: [
      { title: 'Port a kabel',
        html:
          '<p><b>Port</b> je zdířka v počítači, do které zapojíš kabel. Každý port má jiný tvar, takže kabel nezapojíš špatně.</p>' + ports +
          K.table(['Port', 'K čemu', 'Poznámka'], [
            ['<b>USB-A</b>', 'myš, klávesnice, flash disk', 'obdélník, jde zasunout jen jedním směrem'],
            ['<b>USB-C</b>', 'nabíjení notebooku a telefonu, data, i monitor', 'malý ovál, oboustranný – jde zasunout oběma směry'],
            ['<b>HDMI</b>', 'obraz a zvuk do monitoru, televize, projektoru', 'lichoběžník'],
            ['<b>Ethernet</b>', 'kabelové připojení k síti a internetu', 'konektor RJ-45 se západkou']
          ]) },
      { title: 'Bezdrátově',
        html:
          K.vs(['Wi-Fi', ['bezdrátové připojení k <b>síti a internetu</b>', 'dosah po budově, desítky metrů', 'potřebuje router a heslo sítě']],
               ['Bluetooth', ['bezdrátové spojení <b>dvou zařízení</b> blízko sebe', 'sluchátka, myš, reproduktor', 'dosah asi 10 m, nejdřív se zařízení spárují']]) +
          K.steps([['Zapni Bluetooth', 'na počítači'], ['Párovací režim', 'na sluchátkách'], ['Přidat zařízení', 'v Nastavení'], ['Vyber', 'sluchátka ze seznamu']]) },
      { title: 'Kabel, nebo bezdrát?',
        html:
          K.table(['Situace', 'Nejlepší volba', 'Proč'], [
            ['monitor k počítači', '<b>HDMI</b> (nebo USB-C)', 'přenese obraz i zvuk ve vysoké kvalitě'],
            ['myš', '<b>USB</b> nebo <b>Bluetooth</b>', 'kabel nepotřebuje baterie, bezdrát nemá kabel na stole'],
            ['školní síť u stolního PC', '<b>Ethernet</b>', 'kabel je stabilnější a rychlejší než Wi-Fi a nepadá'],
            ['notebook v učebně', '<b>Wi-Fi</b>', 'notebook se přenáší, kabel by překážel'],
            ['sluchátka k telefonu', '<b>Bluetooth</b>', 'telefon často nemá konektor na sluchátka']
          ]) +
          K.note('Kabel = stabilní, rychlý, nevybije se. Bezdrát = pohodlný, ale může vypadávat a zařízení potřebuje baterii.') }
    ],
    map: { label: 'Připojení zařízení', kids: [
      { label: 'Kabelem', kids: [{ label: 'USB-A' }, { label: 'USB-C oboustranný' }, { label: 'HDMI obraz' }, { label: 'Ethernet síť' }] },
      { label: 'Bezdrátově', kids: [{ label: 'Wi-Fi síť' }, { label: 'Bluetooth zařízení' }, { label: 'párování' }] },
      { label: 'Volba', kids: [{ label: 'monitor HDMI' }, { label: 'PC síť Ethernet' }, { label: 'notebook Wi-Fi' }, { label: 'sluchátka Bluetooth' }] }
    ]},
    quiz: [
      ['Co je port?', '', ['Zdířka v počítači pro kabel', 'Druh myši', 'Program', 'Heslo k Wi-Fi'], 'Do portu se zapojuje kabel.'],
      ['Proč má každý port jiný tvar?', '', ['Aby se kabel nezapojil špatně', 'Kvůli barvě', 'Aby byl hezčí', 'Nemá jiný tvar'], 'Tvar zabrání záměně.'],
      ['Který port je oboustranný?', '', ['USB-C', 'USB-A', 'HDMI', 'Ethernet'], 'USB-C jde zasunout oběma směry.'],
      ['Čím připojíš monitor nebo projektor?', '', ['HDMI', 'Ethernet', 'Bluetooth', 'USB-A myš'], 'HDMI nese obraz i zvuk.'],
      ['Co přenáší HDMI?', '', ['Obraz a zvuk', 'Jen elektřinu', 'Jen internet', 'Jen data z flash disku'], 'HDMI = obraz + zvuk.'],
      ['Čím připojíš počítač ke školní síti kabelem?', '', ['Ethernet', 'HDMI', 'Bluetooth', 'USB-C sluchátka'], 'Ethernet = síťový kabel.'],
      ['Jak se jmenuje konektor síťového kabelu?', '', ['RJ-45', 'HDMI', 'USB-A', 'GHz'], 'Ethernet používá RJ-45.'],
      ['K čemu se hodí USB-A?', '', ['Myš, klávesnice, flash disk', 'Monitor 4K', 'Síť', 'Bezdrátová sluchátka'], 'Klasický obdélníkový USB.'],
      ['Co umí USB-C kromě dat?', '', ['Nabíjet notebook a telefon, přenést obraz', 'Nic', 'Jen zvuk', 'Jen síť'], 'USB-C je univerzální.'],
      ['K čemu je Wi-Fi?', '', ['Bezdrátové připojení k síti a internetu', 'Spojení sluchátek', 'Nabíjení', 'Obraz do monitoru'], 'Wi-Fi = bezdrátová síť.'],
      ['K čemu je Bluetooth?', '', ['Bezdrátové spojení dvou zařízení blízko sebe', 'Připojení k internetu v celé budově', 'Přenos obrazu do projektoru', 'Kabelová síť'], 'Bluetooth = krátký dosah.'],
      ['Jaký dosah má Bluetooth přibližně?', '', ['Asi 10 m', '1 km', '1 cm', 'Celý svět'], 'Krátký dosah.'],
      ['Co musíš udělat, než sluchátka přes Bluetooth poprvé použiješ?', '', ['Spárovat je', 'Zapojit HDMI', 'Vypnout Wi-Fi', 'Nic'], 'Párování propojí zařízení.'],
      ['Co potřebuješ k připojení na Wi-Fi?', '', ['Router a heslo sítě', 'HDMI kabel', 'Bluetooth sluchátka', 'Flash disk'], 'Síť má heslo.'],
      ['Proč je u stolního PC lepší Ethernet než Wi-Fi?', '', ['Je stabilnější a rychlejší', 'Je bezdrátový', 'Nepotřebuje kabel', 'Je to Bluetooth'], 'Kabel nevypadává.'],
      ['Co je lepší pro notebook, který se přenáší?', '', ['Wi-Fi', 'Ethernet', 'HDMI', 'Žádné'], 'Kabel by překážel.'],
      ['Čím připojíš sluchátka k telefonu bez konektoru?', '', ['Bluetooth', 'HDMI', 'Ethernet', 'USB-A'], 'Bezdrátová sluchátka.'],
      ['Jaká je nevýhoda bezdrátového připojení?', '', ['Může vypadávat a zařízení potřebuje baterii', 'Je vždy pomalejší než pošta', 'Nejde použít', 'Nemá nevýhodu'], 'Pohodlí za cenu stability.'],
      ['Jaká je výhoda kabelu?', '', ['Je stabilní, rychlý a nevybije se', 'Je bez kabelu', 'Má baterii', 'Je bezdrátový'], 'Kabel je spolehlivý.'],
      ['Jaký tvar má port HDMI?', '', ['Lichoběžník', 'Kruh', 'Malý ovál', 'Hvězda'], 'HDMI je lichoběžník.']
    ]
  };
};
