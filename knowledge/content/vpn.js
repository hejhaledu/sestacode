/* Knowledge – 9. ročník – VPN */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['vpn'] = K => {
  const c = K.c;
  const diag = '<svg class="kn-fig" style="max-width:620px;margin:0 auto" viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<rect x="5" y="60" width="70" height="44" rx="8" fill="'+c.infoSoft+'" stroke="'+c.info+'" stroke-width="2"/><text x="40" y="86" font-size="11.5" font-weight="700" text-anchor="middle" fill="'+c.text+'">Ty</text>' +
    '<rect x="95" y="60" width="74" height="44" rx="8" fill="'+c.subtle+'" stroke="'+c.border+'" stroke-width="2"/><text x="132" y="80" font-size="10.5" text-anchor="middle" fill="'+c.text+'">Wi-Fi</text><text x="132" y="94" font-size="10.5" text-anchor="middle" fill="'+c.text+'">kavárna</text>' +
    '<rect x="215" y="60" width="80" height="44" rx="8" fill="'+c.purpleSoft+'" stroke="'+c.purple+'" stroke-width="2"/><text x="255" y="80" font-size="10.5" font-weight="700" text-anchor="middle" fill="'+c.text+'">VPN server</text><text x="255" y="94" font-size="10" text-anchor="middle" fill="'+c.text2+'">IP 185.x.x.x</text>' +
    '<rect x="320" y="60" width="74" height="44" rx="8" fill="'+c.accentSoft+'" stroke="'+c.accent+'" stroke-width="2"/><text x="357" y="86" font-size="11.5" font-weight="700" text-anchor="middle" fill="'+c.text+'">web</text>' +
    '<path d="M75 72 H215" stroke="'+c.purple+'" stroke-width="10" opacity=".25"/><path d="M75 92 H215" stroke="'+c.purple+'" stroke-width="10" opacity=".25"/><path d="M75 82 H215" stroke="'+c.purple+'" stroke-width="3" stroke-dasharray="6 4"/>' +
    '<text x="145" y="45" font-size="11" font-weight="700" text-anchor="middle" fill="'+c.purple+'">šifrovaný tunel</text>' +
    '<path d="M295 82 H320" stroke="'+c.text2+'" stroke-width="3"/>' +
    '<text x="145" y="130" font-size="10.5" text-anchor="middle" fill="'+c.text2+'">kavárna vidí jen: spojení na VPN</text>' +
    '<text x="330" y="130" font-size="10.5" text-anchor="middle" fill="'+c.text2+'">web vidí IP VPN serveru</text></svg>';
  return {
    lead: 'VPN vytvoří šifrovaný tunel mezi tvým zařízením a serverem VPN. Chrání data v cizí síti a skryje tvou IP adresu – ale neudělá tě na internetu neviditelným.',
    sections: [
      { title: 'Jak VPN funguje',
        html: diag +
          K.terms([
            ['Virtuální privátní síť (VPN)', 'služba, která propojí tvé zařízení přes internet s jiným serverem, jako bys byl v jeho síti'],
            ['Šifrovaný tunel', 'data mezi tebou a VPN serverem jsou zašifrovaná; kdo je cestou zachytí, nepřečte je'],
            ['VPN server', 'počítač poskytovatele VPN; teprve on posílá požadavky dál na weby'],
            ['Veřejná IP adresa', 'adresa, pod kterou tě vidí weby. S VPN vidí <b>IP VPN serveru</b>, ne tvou.']
          ]) },
      { title: 'K čemu se VPN hodí',
        html:
          K.cards([
            ['Wi-Fi', 'Veřejná Wi-Fi', 'v kavárně nebo na nádraží správce sítě nevidí, co přenášíš'],
            ['práce', 'Vzdálený přístup', 'firma nebo škola dovolí z domova přístup do vnitřní sítě (sdílené disky, systémy)'],
            ['IP', 'Skrytí IP adresy', 'web nevidí tvou skutečnou IP a přibližnou polohu']
          ]) },
      { title: 'Co VPN neumí',
        html:
          '<p>Když se na webu <b>přihlásíš</b> (Instagram, Google, školní účet), web tě pozná podle <b>účtu</b>, ne podle IP. VPN tedy nezmění, že víš, kdo jsi – a web taky. Pozná tě i podle <b>cookies</b> a otisku prohlížeče. VPN neochrání před <b>phishingem</b>, viry ani před tím, co sám zveřejníš.</p>' +
          K.vs(['VPN chrání', ['data na cestě v cizí síti', 'tvou IP adresu před weby', 'před odposlechem ve veřejné Wi-Fi']], ['VPN nechrání', ['před poznáním přihlášeného uživatele', 'před phishingem a viry', 'před cookies a sledováním v účtu']]) },
      { title: 'Důvěra v poskytovatele',
        html:
          '<p>VPN přesouvá důvěru: místo poskytovatele internetu nebo správce Wi-Fi teď všechno vidí <b>poskytovatel VPN</b>. Proto záleží, komu věříš. <b>Bezplatné VPN</b> často vydělávají na prodeji dat o uživatelích nebo na reklamě. Vybírej známé služby s jasnými pravidly, které neukládají záznamy o tvé činnosti (no-log). Ve škole a v práci používej VPN, kterou určí správce.</p>' +
          K.note('Sítě a servery jsou dnes většinou chráněné i bez VPN přes HTTPS (zámek v adresním řádku). VPN přidává další vrstvu, není to kouzelný štít.', 'warn') }
    ],
    map: { label: 'VPN', kids: [
      { label: 'Princip', kids: [{ label: 'šifrovaný tunel' }, { label: 'VPN server' }, { label: 'web vidí IP serveru' }] },
      { label: 'Použití', kids: [{ label: 'veřejná Wi-Fi' }, { label: 'vzdálený přístup' }, { label: 'skrytí IP' }] },
      { label: 'Limity', kids: [{ label: 'přihlášený = poznaný' }, { label: 'cookies' }, { label: 'phishing a viry' }] },
      { label: 'Důvěra', kids: [{ label: 'vidí vše poskytovatel VPN' }, { label: 'pozor na bezplatné' }, { label: 'no-log' }] }
    ]},
    quiz: [
      ['Co znamená VPN?', '', ['Virtuální privátní síť', 'Velmi pomalý net', 'Veřejná počítačová nabídka', 'Video přes net'], 'Virtual Private Network.'],
      ['Co vytváří VPN mezi tebou a VPN serverem?', '', ['Šifrovaný tunel', 'Kabel', 'Nový e-mail', 'Druhý monitor'], 'Šifrované spojení.'],
      ['Co znamená, že jsou data v tunelu šifrovaná?', '', ['Kdo je cestou zachytí, nepřečte je', 'Jsou rychlejší', 'Jsou smazaná', 'Jsou veřejná'], 'Šifrování.'],
      ['Jakou IP adresu vidí web, když používáš VPN?', '', ['IP adresu VPN serveru', 'Tvou skutečnou IP', 'Žádnou', 'IP routeru v kavárně'], 'Server VPN je prostředník.'],
      ['Co je VPN server?', '', ['Počítač poskytovatele VPN, který posílá požadavky dál', 'Tvůj router', 'Webová stránka', 'Antivir'], 'Prostředník.'],
      ['Co vidí správce Wi-Fi v kavárně, když máš VPN?', '', ['Jen spojení na VPN server', 'Všechny tvé zprávy', 'Tvé heslo', 'Tvé fotky'], 'Obsah je zašifrovaný.'],
      ['K čemu se VPN hodí na veřejné Wi-Fi?', '', ['Chrání data před odposlechem v cizí síti', 'Zrychlí Wi-Fi', 'Nabije telefon', 'K ničemu'], 'Bezpečnost v cizí síti.'],
      ['Co je vzdálený přístup?', '', ['Přístup z domova do vnitřní sítě firmy nebo školy', 'Ovládání televize', 'Hraní her', 'Tisk'], 'Firemní VPN.'],
      ['Skryje VPN tvou IP adresu před weby?', '', ['Ano', 'Ne', 'Jen v pátek', 'Jen e-mail'], 'Web vidí IP serveru.'],
      ['Jsi přihlášený na Instagramu přes VPN. Pozná tě Instagram?', '', ['Ano, podle účtu', 'Ne, VPN mě skryje', 'Jen bez VPN', 'Nikdy'], 'Přihlášení = identita.'],
      ['Podle čeho tě web pozná i s VPN?', '', ['Podle přihlášeného účtu a cookies', 'Podle IP adresy', 'Nijak', 'Podle barvy prohlížeče'], 'Účet a cookies.'],
      ['Ochrání VPN před phishingem?', '', ['Ne', 'Ano, vždy', 'Jen e-maily', 'Jen ve škole'], 'Podvod je o tvém jednání.'],
      ['Ochrání VPN před virem staženým z internetu?', '', ['Ne', 'Ano', 'Jen na telefonu', 'Jen v noci'], 'VPN není antivir.'],
      ['Kdo vidí tvá data, když používáš VPN?', '', ['Poskytovatel VPN', 'Nikdo na světě', 'Jen ty', 'Jen škola'], 'Přesun důvěry.'],
      ['Proč jsou bezplatné VPN rizikové?', '', ['Často vydělávají na prodeji dat o uživatelích', 'Jsou moc rychlé', 'Nejdou nainstalovat', 'Nejsou rizikové'], 'Platíš daty.'],
      ['Co znamená no-log?', '', ['Poskytovatel neukládá záznamy o tvé činnosti', 'Nejde se přihlásit', 'Bez loga firmy', 'Bez internetu'], 'Bez záznamů.'],
      ['Jakou VPN použiješ ve škole nebo v práci?', '', ['Tu, kterou určí správce', 'Jakoukoli zdarma', 'Žádnou nikdy', 'Tu s nejvíc reklamami'], 'Pravidla organizace.'],
      ['Co znamená zámek (HTTPS) v adresním řádku?', '', ['Spojení s webem je šifrované i bez VPN', 'Web je zakázaný', 'Web je pomalý', 'Jsi ve VPN'], 'HTTPS šifruje.'],
      ['Je VPN kouzelný štít, který tě udělá neviditelným?', '', ['Ne, je to další vrstva ochrany', 'Ano', 'Ano, když je zdarma', 'Ano, na telefonu'], 'Má své limity.'],
      ['Zakresli spojení: v jakém pořadí jdou data s VPN?', '', ['ty → Wi-Fi → VPN server → web', 'ty → web → VPN server', 'web → ty → Wi-Fi', 'ty → web přímo'], 'Tunel do VPN serveru.']
    ]
  };
};
