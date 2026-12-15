/* Knowledge – 8. ročník – Internetová bezpečnost */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['internetova-bezpecnost'] = K => ({
  lead: 'Útočníci se většinou nedostanou do účtu prolomením počítače, ale tím, že oklamou člověka. Kdo pozná varovné znaky a má dobré návyky, je o krok napřed.',
  sections: [
    { title: 'Phishing a podvodná doména',
      html:
        K.win('Doručená pošta', '<b>Microsoft 365 – Váš účet bude zablokován</b><div class="muted">od: podpora@micros0ft-ucty.com</div>' +
          '<div style="margin:8px 0">Dobrý den, zjistili jsme podezřelou aktivitu. <b>Do 24 hodin</b> ověřte svůj účet, jinak bude smazán.</div>' +
          '<div style="color:var(--info);text-decoration:underline">https://login.microsoft.com.overeni-uctu.ru</div>') +
        '<p><b>Phishing</b> („rybaření“) je podvodná zpráva, která se tváří jako banka, škola nebo známá firma a chce tvoje heslo, kód nebo platbu. Varovné znaky v ukázce:</p>' +
        K.cards([
          ['0 ≠ o', 'Podvodná doména', '<code>micros0ft</code> s nulou; skutečná doména je jen <code>microsoft.com</code>'],
          ['24 h', 'Spěch a strach', 'hrozba smazáním, krátký termín'],
          ['.ru', 'Konec adresy', 'rozhoduje text <b>těsně před prvním lomítkem</b>: tady <code>overeni-uctu.ru</code>, ne microsoft.com'],
          ['?', 'Obecné oslovení', '„Dobrý den“ místo tvého jména'],
          ['@', 'Odesílatel', 'adresa nesedí na firmu'],
          ['heslo', 'Žádost o údaje', 'skutečná firma heslo e-mailem nechce']
        ]) },
    { title: 'Sociální inženýrství',
      html:
        '<p><b>Sociální inženýrství</b> je manipulace lidí, aby sami prozradili údaje nebo udělali chybu. Útočník zneužívá důvěru, spěch, strach, zvědavost nebo chuť pomoct: „Tady správce IT, nadiktuj mi kód z SMS“, „Kamarád: potřebuju rychle půjčit, pošli kód z platební brány“, „Vyhrál jsi, stačí zadat údaje karty“.</p>' +
        K.note('Pravidlo: <b>ověř jinou cestou</b>. Nevolej na číslo ze zprávy a neklikej na odkaz – napiš do aplikace sám, zavolej kamarádovi na známé číslo, zeptej se učitele osobně.') },
    { title: 'Vícefaktorové ověření',
      html:
        K.chain([['1. heslo', 'něco, co víš'], ['2. telefon', 'kód / schválení v aplikaci'], ['přihlášení', 'útočník s heslem neprojde']]) +
        '<p><b>Vícefaktorové ověření (MFA, 2FA)</b> chce kromě hesla ještě druhý důkaz: kód z aplikace (Microsoft Authenticator), potvrzení v telefonu nebo SMS. I když útočník heslo zjistí, bez tvého telefonu se nepřihlásí. Proto kód z MFA <b>nikdy nikomu nediktuj</b> a neschvaluj přihlášení, které jsi sám nespustil.</p>' },
    { title: 'Správce hesel a záloha',
      html:
        K.vs(['Správce hesel', ['pamatuje si dlouhá jedinečná hesla za tebe', 'pro každou službu jiné heslo – únik jednoho hesla pak neohrozí ostatní účty', 'pamatuješ si jen jedno silné hlavní heslo', 'vyplní heslo jen na správné doméně – podvodnou stránku pozná']],
             ['Záloha', ['kopie důležitých souborů na jiném místě (cloud, externí disk)', 'chrání proti ztrátě, poruše i ransomwaru', 'pravidlo: aspoň 2 kopie na různých místech']]) +
        '<p><b>Ransomware</b> je škodlivý program, který zašifruje soubory a chce výkupné. Kdo má zálohu, soubory obnoví bez placení.</p>' }
  ],
  map: { label: 'Internetová bezpečnost', kids: [
    { label: 'Phishing', kids: [{ label: 'podvodná doména' }, { label: 'spěch a strach' }, { label: 'žádost o heslo' }, { label: 'obecné oslovení' }] },
    { label: 'Manipulace', kids: [{ label: 'sociální inženýrství' }, { label: 'ověřit jinou cestou' }, { label: 'nediktovat kódy' }] },
    { label: 'Ochrana účtu', kids: [{ label: 'MFA / 2FA' }, { label: 'správce hesel' }, { label: 'jedinečná hesla' }] },
    { label: 'Data', kids: [{ label: 'záloha' }, { label: '2 kopie, 2 místa' }, { label: 'ransomware' }] }
  ]},
  quiz: [
    ['Co je phishing?', '', ['Podvodná zpráva, která se tváří jako známá firma a chce údaje', 'Druh antiviru', 'Zálohování', 'Silné heslo'], 'Rybaření po údajích.'],
    ['Která doména je podvodná?', '', ['micros0ft-ucty.com', 'microsoft.com', 'office.com', 'zs6.cz'], 'Nula místo o.'],
    ['Na kterou doménu vede odkaz https://login.microsoft.com.overeni-uctu.ru/ ?', '', ['overeni-uctu.ru', 'microsoft.com', 'login.microsoft.com', 'https.com'], 'Rozhoduje konec před prvním lomítkem.'],
    ['Který znak je typický pro phishing?', '', ['Spěch a hrozba: „do 24 hodin, jinak smažeme účet“', 'Oslovení tvým jménem od učitele', 'Rozvrh hodin', 'Žádný odkaz'], 'Tlak na rychlou reakci.'],
    ['Chce skutečná firma po tobě heslo e-mailem?', '', ['Nikdy', 'Ano, běžně', 'Jen banka', 'Jen v pátek'], 'Žádost o heslo = podvod.'],
    ['Co je sociální inženýrství?', '', ['Manipulace lidí, aby sami prozradili údaje', 'Stavba sociálních sítí', 'Programování', 'Záloha'], 'Útok na člověka.'],
    ['Co zneužívá sociální inženýrství?', '', ['Důvěru, spěch, strach, zvědavost', 'Rychlost internetu', 'Velikost disku', 'Barvy webu'], 'Lidské emoce.'],
    ['„Správce IT“ volá a chce kód z SMS. Co uděláš?', '', ['Nedám ho a ověřím to jinou cestou', 'Nadiktuji ho', 'Pošlu ho e-mailem', 'Dám mu i heslo'], 'Kódy se nediktují.'],
    ['Co znamená ověřit jinou cestou?', '', ['Kontaktovat odesílatele sám přes známý kanál, ne přes zprávu', 'Kliknout na odkaz ve zprávě', 'Zavolat na číslo ze zprávy', 'Odpovědět na zprávu'], 'Vlastní, známý kanál.'],
    ['Co je vícefaktorové ověření?', '', ['Kromě hesla ještě druhý důkaz, např. kód z telefonu', 'Dvě hesla za sebou', 'Záloha', 'Antivir'], 'MFA / 2FA.'],
    ['Proč MFA chrání účet?', '', ['Útočník se bez mého telefonu nepřihlásí ani s heslem', 'Zrychlí přihlášení', 'Nahradí heslo', 'Nechrání'], 'Druhý faktor.'],
    ['Telefon ti ukáže žádost o schválení přihlášení, které jsi nespustil. Co uděláš?', '', ['Odmítnu ji', 'Schválím ji', 'Ignoruji a schválím později', 'Pošlu kód kamarádovi'], 'Někdo zná tvé heslo.'],
    ['K čemu je správce hesel?', '', ['Pamatuje si dlouhá jedinečná hesla za mě', 'Vymýšlí phishing', 'Zálohuje fotky', 'Zrychluje internet'], 'Jedno hlavní heslo.'],
    ['Proč mít pro každou službu jiné heslo?', '', ['Únik jednoho hesla neohrozí ostatní účty', 'Je to hezčí', 'Kvůli rychlosti', 'Není to potřeba'], 'Jedinečná hesla.'],
    ['Jak správce hesel pomáhá proti phishingu?', '', ['Vyplní heslo jen na správné doméně', 'Smaže podvodné e-maily', 'Blokuje internet', 'Nijak'], 'Pozná falešnou stránku.'],
    ['Co je záloha?', '', ['Kopie důležitých souborů na jiném místě', 'Silné heslo', 'Podvodná zpráva', 'Druh viru'], 'Pojistka proti ztrátě.'],
    ['Kolik kopií důležitých dat je dobré mít?', '', ['Aspoň 2 na různých místech', 'Jednu na stejném disku', 'Žádnou', 'Jen v e-mailu'], 'Různá místa.'],
    ['Co je ransomware?', '', ['Program, který zašifruje soubory a chce výkupné', 'Správce hesel', 'Záloha', 'Antivir'], 'Vyděračský software.'],
    ['Jak se nejlépe bráníš následkům ransomwaru?', '', ['Mám zálohu a soubory obnovím', 'Zaplatím výkupné', 'Vypnu monitor', 'Smažu e-mail'], 'Záloha.'],
    ['Kterému oslovení ve zprávě od „banky“ věřit méně?', '', ['Obecné „Dobrý den“ bez jména', 'Žádné rozdíly nejsou', 'Oslovení jménem', 'Podpis'], 'Obecné oslovení je varovný znak.']
  ]
});
