/* Knowledge – 9. ročník – Bezpečnost účtů */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['bezpecnost-uctu'] = K => ({
  lead: 'Tvé účty – e-mail, sociální sítě, školní účet – jsou klíče k tvému digitálnímu životu. Připrav se dopředu, abys o ně nepřišel ani při úniku hesla nebo ztrátě telefonu.',
  sections: [
    { title: 'Únik údajů a jedinečné heslo',
      html:
        '<p><b>Únik údajů</b> nastane, když útočníci ukradnou databázi nějaké služby – e-maily a hesla uživatelů. Uniklá hesla pak zkoušejí i jinde. Když máš <b>všude stejné heslo</b>, únik z jedné hry otevře i tvůj e-mail. Proto <b>jedinečné heslo</b> pro každou službu a správce hesel.</p>' +
        K.chain([['Únik', 'z herního webu'], ['Útočník', 'zkouší e-mail + heslo'], ['Stejné heslo?', 'otevře e-mail'], ['E-mail', 'reset hesel všude']]) +
        K.note('Zda tvůj e-mail unikl, zjistíš na webu <b>haveibeenpwned.com</b>. Když ano, změň heslo u té služby i všude, kde jsi ho použil.') },
    { title: 'Vícefaktorové ověření a obnovovací kódy',
      html:
        '<p><b>Vícefaktorové ověření</b> (MFA) chce kromě hesla i druhý faktor – kód z aplikace nebo potvrzení v telefonu. Co když ale ztratíš právě ten telefon? Proto si při zapnutí MFA ulož <b>obnovovací kódy</b>.</p>' +
        K.terms([
          ['Obnovovací kód', 'jednorázový záložní kód, kterým se přihlásíš bez telefonu. Vytiskni nebo zapiš a ulož doma na bezpečné místo, ne do telefonu.'],
          ['Obnovovací e-mail a telefon', 'kontakty, kam služba pošle odkaz pro obnovu účtu. Musí být aktuální.']
        ]) },
    { title: 'Aktivní relace',
      html:
        '<p><b>Relace</b> je přihlášení na jednom zařízení. Přehled <b>aktivních relací</b> najdeš v nastavení účtu (Zabezpečení → Kde jste přihlášeni / Zařízení). Ukáže zařízení, místa a časy přihlášení. Neznámou relaci <b>ukonči</b> a změň heslo. Volba <b>Odhlásit se ze všech zařízení</b> odhlásí všechny relace kromě té, ve které právě jsi.</p>' +
        K.win('Účet › Zabezpečení › Zařízení', ['<b>Tento počítač</b> · Praha · nyní', 'iPhone 13 · Praha · před 2 h', '<span style="color:var(--danger)">Neznámý Windows · Lagos · včera</span> <span class="btn out" style="margin-left:8px">Odhlásit</span>'].map(x => '<div class="row">'+x+'</div>').join('')) },
    { title: 'Postup po ztrátě telefonu',
      html:
        K.steps([['Najít zařízení', 'zamknout / smazat na dálku'], ['Z jiného zařízení', 'přihlásit se do účtů'], ['Obnovovací kódy', 'když chybí MFA'], ['Ukončit relace', 'odhlásit ztracený telefon'], ['Změnit hesla', 'hlavní účty: e-mail, škola'], ['Operátor', 'zablokovat SIM']]) +
        '<p>Začni u <b>e-mailu</b>: přes něj jde obnovit většinu ostatních účtů. Pak školní účet, sociální sítě a hry. Dej vědět i rodičům a škole.</p>' },
    { title: 'Obnova účtu',
      html:
        '<p>Když se do účtu nedostaneš (zapomenuté heslo, napadený účet), použij <b>Zapomenuté heslo / Obnovit účet</b> přímo na oficiálním webu služby. Služba ověří tvou identitu přes obnovovací e-mail, telefon nebo kódy. Nikdy nepiš heslo ani kódy nikomu, kdo „nabízí pomoc s obnovou“ – je to častý podvod. U školního účtu se obrať na správce školy.</p>' }
  ],
  map: { label: 'Bezpečnost účtů', kids: [
    { label: 'Hesla', kids: [{ label: 'únik údajů' }, { label: 'jedinečné heslo' }, { label: 'haveibeenpwned' }] },
    { label: 'MFA', kids: [{ label: 'druhý faktor' }, { label: 'obnovovací kódy' }, { label: 'obnovovací e-mail' }] },
    { label: 'Relace', kids: [{ label: 'aktivní relace' }, { label: 'ukončit neznámou' }, { label: 'odhlásit všude' }] },
    { label: 'Ztráta telefonu', kids: [{ label: 'najít zařízení' }, { label: 'nejdřív e-mail' }, { label: 'změnit hesla' }, { label: 'zablokovat SIM' }] }
  ]},
  quiz: [
    ['Co je únik údajů?', '', ['Útočníci ukradnou databázi služby s e-maily a hesly', 'Ztráta telefonu', 'Pomalý internet', 'Smazaný soubor'], 'Data breach.'],
    ['Proč je nebezpečné mít všude stejné heslo?', '', ['Únik z jedné služby otevře i ostatní účty', 'Je těžké na zapamatování', 'Služby to zakazují', 'Není to nebezpečné'], 'Útočníci zkoušejí hesla jinde.'],
    ['Co je jedinečné heslo?', '', ['Pro každou službu jiné heslo', 'Velmi krátké heslo', 'Heslo stejné všude', 'Jméno a rok'], 'Unikátní.'],
    ['Jak zjistíš, jestli tvůj e-mail unikl?', '', ['Na webu haveibeenpwned.com', 'Zeptám se kamaráda', 'Nejde to', 'V kalkulačce'], 'Kontrola úniků.'],
    ['Tvůj e-mail unikl. Co uděláš?', '', ['Změním heslo u té služby i všude, kde jsem ho použil', 'Nic', 'Smažu e-mail', 'Pošlu heslo podpoře'], 'Výměna hesel.'],
    ['Co je obnovovací kód?', '', ['Jednorázový záložní kód pro přihlášení bez telefonu', 'Kód Wi-Fi', 'PIN k SIM', 'Číslo účtu'], 'Záloha MFA.'],
    ['Kam uložíš obnovovací kódy?', '', ['Vytisknu je a uložím doma na bezpečné místo', 'Do telefonu, který můžu ztratit', 'Na sociální síť', 'Do chatu kamarádovi'], 'Mimo telefon.'],
    ['K čemu je obnovovací e-mail a telefon?', '', ['Služba na ně pošle odkaz pro obnovu účtu', 'K reklamě', 'K ničemu', 'K platbám'], 'Musí být aktuální.'],
    ['Co je relace?', '', ['Přihlášení na jednom zařízení', 'Heslo', 'Záloha', 'Únik'], 'Session.'],
    ['Kde najdeš aktivní relace?', '', ['V nastavení účtu, Zabezpečení → Zařízení', 'V koši', 'V galerii', 'V kalkulačce'], 'Přehled přihlášení.'],
    ['V relacích je neznámé zařízení z jiné země. Co uděláš?', '', ['Ukončím relaci a změním heslo', 'Nic', 'Napíšu mu', 'Smažu svůj e-mail'], 'Někdo má přístup.'],
    ['Co udělá „Odhlásit se ze všech zařízení“?', '', ['Odhlásí všechny relace kromě té, ve které jsem', 'Smaže účet', 'Změní heslo', 'Vypne MFA'], 'Ukončí ostatní přihlášení.'],
    ['Ztratil jsi telefon. Co uděláš nejdřív?', '', ['Přes Najít zařízení ho zamknu nebo smažu na dálku', 'Počkám týden', 'Koupím nový a nic neřeším', 'Napíšu heslo na sítě'], 'Zabezpečit zařízení.'],
    ['Který účet zabezpečíš po ztrátě telefonu jako první?', '', ['E-mail', 'Hru', 'Kalkulačku', 'Počasí'], 'Přes e-mail jdou obnovit ostatní.'],
    ['Jak se přihlásíš do účtu s MFA, když nemáš telefon?', '', ['Obnovovacím kódem', 'Nijak', 'Heslem bez ničeho', 'Přes kamaráda'], 'Záložní kódy.'],
    ['Komu zavoláš kvůli ztracené SIM?', '', ['Operátorovi, aby ji zablokoval', 'Škole', 'Nikomu', 'Výrobci aplikace'], 'Blokace SIM.'],
    ['Co uděláš se zapomenutým heslem?', '', ['Zapomenuté heslo na oficiálním webu služby', 'Napíšu cizímu „pomocníkovi“', 'Založím 10 nových účtů', 'Nic'], 'Oficiální obnova.'],
    ['Někdo v chatu nabízí pomoc s obnovou účtu, když mu pošleš kód. Co to je?', '', ['Častý podvod', 'Oficiální podpora', 'Kamarádská pomoc', 'Bezpečný postup'], 'Kódy nikomu.'],
    ['Na koho se obrátíš s problémem u školního účtu?', '', ['Na správce školy', 'Na neznámého v chatu', 'Na herní podporu', 'Na nikoho'], 'Školní IT.'],
    ['Komu dáš vědět o ztrátě telefonu?', '', ['Rodičům a škole', 'Nikomu', 'Jen na sociální síti', 'Útočníkovi'], 'Informovat blízké.']
  ]
});
