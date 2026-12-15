/* Knowledge – 9. ročník – Internetové připojení */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['internetove-pripojeni'] = K => ({
  lead: 'Když otevřeš web, požadavek projde několika zařízeními: tvým počítačem, routerem, modemem, sítí poskytovatele až k serveru. Kde se cesta přeruší, tam je problém.',
  sections: [
    { title: 'Cesta požadavku k webu',
      html:
        K.chain([['Počítač', 'Wi-Fi / Ethernet'], ['Router', 'domácí síť'], ['Modem', 'převod signálu'], ['Poskytovatel', 'ISP'], ['Internet', 'DNS, další sítě'], ['Server', 'web zs6.cz']]) +
        K.table(['Zařízení / pojem', 'Úloha'], [
          ['<b>Router</b>', 'vytváří domácí (lokální) síť, rozděluje připojení mezi zařízení, často vysílá Wi-Fi'],
          ['<b>Modem</b>', 'převádí signál z linky poskytovatele (kabel, optika, DSL) na data pro router; často je v jedné krabičce s routerem'],
          ['<b>Poskytovatel (ISP)</b>', 'firma, která tě připojuje k internetu a dává ti veřejnou IP adresu'],
          ['<b>Server</b>', 'počítač, na kterém běží web a který odpoví na tvůj požadavek']
        ]) },
    { title: 'IP adresa a DNS',
      html:
        '<p>Každé zařízení v síti má <b>IP adresu</b> – číslo, podle kterého k němu data najdou cestu, např. <code>192.168.0.15</code> (v domácí síti) nebo <code>93.184.216.34</code> (na internetu). Lidé si ale pamatují jména. <b>DNS</b> (Domain Name System) je jako telefonní seznam: přeloží <b>doménu</b> <code>zs6.cz</code> na IP adresu serveru.</p>' +
        K.chain([['zadáš zs6.cz', ''], ['DNS', 'jaká je IP?'], ['odpověď', '81.2.194.xx'], ['spojení', 's touto IP']]) +
        K.note('Když funguje <code>ping 8.8.8.8</code> (IP adresa), ale weby podle jména ne, je problém nejspíš v DNS.') },
    { title: 'Wi-Fi není internet',
      html:
        K.vs(['Připojení k Wi-Fi', ['spojení zařízení s <b>routerem</b>', 'ikona Wi-Fi svítí, plný signál', 'funguje i tehdy, když je internet venku vypadlý']],
             ['Přístup k internetu', ['router má spojení přes modem a poskytovatele dál do světa', 'Windows ukáže „Bez internetu“, když chybí', 'potřebuje funkční celou cestu']]) +
        '<p>Plný signál Wi-Fi tedy neznamená, že internet funguje. Když web nejde: zkus jiný web, jiné zařízení; když nejde nic na žádném zařízení, restartuj router a modem, případně kontaktuj poskytovatele.</p>' },
    { title: 'Rychlost a latence',
      html:
        K.cards([
          ['Mb/s', 'Rychlost přenosu', 'kolik dat projde za sekundu, v megabitech za sekundu. <b>Stahování</b> (download) a <b>odesílání</b> (upload) bývají různé.'],
          ['ms', 'Latence (ping)', 'jak dlouho trvá cesta tam a zpět, v milisekundách. Důležitá pro hry a videohovory: čím menší, tím lépe.'],
          ['Wi-Fi', 'Proč je to pomalé', 'daleko od routeru, zdi, moc zařízení naráz, rušení; kabel bývá rychlejší a stabilnější']
        ]) +
        '<p>Rychlost změříš webem pro test rychlosti (speedtest). Na 4K video stačí kolem 25 Mb/s; pro hraní je důležitější nízká latence (pod 50 ms) než vysoká rychlost.</p>' }
  ],
  map: { label: 'Internetové připojení', kids: [
    { label: 'Cesta', kids: [{ label: 'počítač' }, { label: 'router' }, { label: 'modem' }, { label: 'poskytovatel' }, { label: 'server' }] },
    { label: 'Adresy', kids: [{ label: 'IP adresa' }, { label: 'doména' }, { label: 'DNS překládá' }] },
    { label: 'Wi-Fi vs internet', kids: [{ label: 'Wi-Fi = k routeru' }, { label: 'internet = celá cesta' }, { label: '„Bez internetu“' }] },
    { label: 'Kvalita', kids: [{ label: 'rychlost Mb/s' }, { label: 'download / upload' }, { label: 'latence ms' }, { label: 'speedtest' }] }
  ]},
  quiz: [
    ['Co dělá router?', '', ['Vytváří domácí síť a rozděluje připojení mezi zařízení', 'Překládá domény na IP', 'Je to web', 'Tiskne'], 'Lokální síť.'],
    ['Co dělá modem?', '', ['Převádí signál z linky poskytovatele na data pro router', 'Ukládá weby', 'Vysílá Bluetooth', 'Zálohuje'], 'Převod signálu.'],
    ['Kdo je poskytovatel internetu (ISP)?', '', ['Firma, která tě připojuje k internetu', 'Výrobce počítače', 'Web školy', 'Router'], 'Internet service provider.'],
    ['Co je server?', '', ['Počítač, na kterém běží web a odpoví na požadavek', 'Domácí router', 'Kabel', 'Tvůj prohlížeč'], 'Odpovídá na požadavky.'],
    ['V jakém pořadí jde požadavek z domova?', '', ['počítač → router → modem → poskytovatel → server', 'server → počítač → modem', 'modem → počítač → DNS', 'počítač → server přímo'], 'Cesta dat.'],
    ['Co je IP adresa?', '', ['Číslo zařízení v síti, podle kterého k němu data najdou cestu', 'Heslo k Wi-Fi', 'Název webu', 'Rychlost'], 'Adresa v síti.'],
    ['Která je IP adresa?', '', ['192.168.0.15', 'zs6.cz', 'jan.novak@zs6.cz', 'https'], 'Čísla s tečkami.'],
    ['Co je doména?', '', ['Jméno webu, např. zs6.cz', 'IP adresa', 'Router', 'Kabel'], 'Lidské jméno.'],
    ['Co dělá DNS?', '', ['Přeloží doménu na IP adresu', 'Zrychlí Wi-Fi', 'Ukládá hesla', 'Vysílá signál'], 'Telefonní seznam internetu.'],
    ['Funguje ping na IP 8.8.8.8, ale weby podle jména ne. Kde je problém?', '', ['Nejspíš v DNS', 'V monitoru', 'V klávesnici', 'Nikde'], 'Překlad jmen nefunguje.'],
    ['Co znamená připojení k Wi-Fi?', '', ['Spojení zařízení s routerem', 'Že internet určitě funguje', 'Spojení se serverem', 'Bluetooth'], 'Jen k routeru.'],
    ['Plná Wi-Fi, ale Windows hlásí „Bez internetu“. Proč?', '', ['Router nemá spojení dál přes modem a poskytovatele', 'Počítač je vypnutý', 'Chybí monitor', 'Wi-Fi je moc silná'], 'Wi-Fi ≠ internet.'],
    ['Na žádném zařízení nejde internet. Co uděláš nejdřív?', '', ['Restartuji router a modem', 'Koupím nový počítač', 'Smažu prohlížeč', 'Změním tapetu'], 'Restart síťových zařízení.'],
    ['Co je rychlost přenosu?', '', ['Kolik dat projde za sekundu (Mb/s)', 'Doba cesty tam a zpět', 'Počet zařízení', 'Síla Wi-Fi v %'], 'Megabity za sekundu.'],
    ['Co je download?', '', ['Stahování dat k tobě', 'Odesílání od tebe', 'Latence', 'DNS'], 'Stahování.'],
    ['Co je upload?', '', ['Odesílání dat od tebe', 'Stahování', 'Ping', 'Router'], 'Odesílání.'],
    ['Co je latence (ping)?', '', ['Jak dlouho trvá cesta tam a zpět (ms)', 'Počet Mb/s', 'IP adresa', 'Heslo'], 'Zpoždění.'],
    ['Co je pro online hry důležitější?', '', ['Nízká latence', 'Velká obrazovka', 'Dlouhé heslo', 'Velký disk'], 'Rychlá odezva.'],
    ['Proč může být Wi-Fi pomalá?', '', ['Daleko od routeru, zdi, moc zařízení', 'Kvůli barvě routeru', 'Kvůli délce hesla', 'Nikdy není pomalá'], 'Rušení a vzdálenost.'],
    ['Čím změříš rychlost připojení?', '', ['Testem rychlosti (speedtest)', 'Kalkulačkou', 'Pravítkem', 'Správcem úloh vždy přesně'], 'Speedtest.']
  ]
});
