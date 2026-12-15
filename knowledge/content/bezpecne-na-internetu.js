/* Knowledge – 5. ročník – Bezpečně na internetu */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['bezpecne-na-internetu'] = K => ({
  lead: 'Na internetu se učíš, hraješ a píšeš si s kamarády. Abys byl v bezpečí, chraň své osobní údaje a nevěř každé zprávě.',
  sections: [
    { title: 'Osobní údaje a soukromí',
      html:
        K.vs(['Nesdílej s cizími', ['celé jméno a příjmení', 'adresu bydliště a školu', 'telefonní číslo', 'hesla', 'fotky, na kterých je poznat, kde bydlíš']],
             ['Můžeš sdílet', ['přezdívku', 'oblíbenou hru nebo zvíře', 'obrázky bez osobních informací']]) +
        '<p><b>Osobní údaj</b> je informace, podle které tě někdo pozná nebo najde. <b>Soukromí</b> znamená, že sám rozhoduješ, kdo co o tobě ví. Co jednou zveřejníš, už nemusíš dostat zpátky – někdo si to mohl uložit.</p>' },
    { title: 'Silné heslo',
      html:
        K.table(['Heslo', 'Hodnocení'], [['<code>1234</code>, <code>heslo</code>', '<b style="color:var(--danger)">slabé</b> – uhodne ho každý'], ['<code>Pepa2015</code>', '<b style="color:var(--warn)">slabé</b> – jméno psa a rok se dají zjistit'], ['<code>ZelenyKos-skace-7x!</code>', '<b style="color:var(--ok)">silné</b> – dlouhé, víc slov, čísla a znaky']]) +
        '<p><b>Silné heslo</b> je dlouhé (aspoň 12 znaků), nedá se uhodnout a nepoužíváš ho jinde. Dobře se pamatuje věta z několika slov. Heslo neříkej nikomu kromě rodičů.</p>' },
    { title: 'Cizí kontakt',
      html:
        '<p>Na internetu nevíš, kdo je na druhé straně. „Desetiletá Klára“ může být dospělý člověk. Varovné znaky: cizí člověk ti píše jako první, chce tvoje fotky nebo adresu, nabízí dárky, chce se sejít nebo žádá, abys to <b>nikomu neříkal</b>.</p>' +
        K.note('Když ti někdo cizí píše, chce fotky nebo schůzku, <b>neodpovídej</b> a hned to řekni rodičům nebo učiteli. Nikdy nechoď sám na schůzku s někým z internetu.', 'warn') },
    { title: 'Podezřelý odkaz',
      html:
        K.win('Zpráva', '<b>Vyhrál jsi iPhone!!!</b><div class="muted">Klikni do 10 minut a zadej heslo ke svému účtu:</div><div style="color:var(--info);text-decoration:underline">http://vyhra-iphone-zdarma.xyz</div>') +
        '<p>Podezřelá zpráva slibuje výhru, straší („tvůj účet bude zrušen“), spěchá („do 10 minut“) a chce heslo nebo údaje. Na takový <b>odkaz neklikej</b>. Skutečná firma po tobě heslo nikdy nechce.</p>' },
    { title: 'Blokování a nahlášení',
      html:
        K.steps([['Neodpovídej', ''], ['Udělej snímek', 'obrazovky jako důkaz'], ['Zablokuj', 'uživatele'], ['Nahlas', 'v aplikaci'], ['Řekni dospělému', 'rodiče, učitel']]) +
        '<p><b>Zablokování</b> zařídí, že ti člověk už nemůže psát. <b>Nahlášení</b> upozorní provozovatele aplikace, že někdo porušuje pravidla. Když ti někdo ubližuje nebo se bojíš, řekni to dospělému, kterému věříš. Pomoc najdeš i na Lince bezpečí (116 111), zdarma a nonstop.</p>' }
  ],
  map: { label: 'Bezpečně na internetu', kids: [
    { label: 'Osobní údaje', kids: [{ label: 'jméno a adresa' }, { label: 'telefon' }, { label: 'heslo' }, { label: 'co zveřejním, zůstane' }] },
    { label: 'Heslo', kids: [{ label: 'dlouhé' }, { label: 'nedá se uhodnout' }, { label: 'nikomu ho neříkat' }] },
    { label: 'Cizí kontakt', kids: [{ label: 'nevím, kdo píše' }, { label: 'nechodit na schůzku' }, { label: 'říct dospělému' }] },
    { label: 'Ochrana', kids: [{ label: 'neklikat na podezřelý odkaz' }, { label: 'zablokovat' }, { label: 'nahlásit' }, { label: 'Linka bezpečí 116 111' }] }
  ]},
  quiz: [
    ['Co je osobní údaj?', '', ['Informace, podle které tě někdo pozná nebo najde', 'Oblíbená barva', 'Název hry', 'Přezdívka ve hře'], 'Jméno, adresa, telefon…'],
    ['Co nesdílíš s cizími lidmi na internetu?', '', ['Adresu bydliště', 'Oblíbené zvíře', 'Přezdívku', 'Oblíbenou hru'], 'Adresa je osobní údaj.'],
    ['Co znamená soukromí?', '', ['Sám rozhoduji, kdo co o mně ví', 'Že nemám internet', 'Že mám hodně kamarádů', 'Že nemám heslo'], 'Soukromí chráníš.'],
    ['Co se může stát s fotkou, kterou zveřejníš?', '', ['Někdo si ji uloží a už ji nedostanu zpátky', 'Sama zmizí', 'Nic', 'Smaže se za hodinu'], 'Co je venku, nedostaneš zpět.'],
    ['Které heslo je nejsilnější?', '', ['ZelenyKos-skace-7x!', '1234', 'Pepa2015', 'heslo'], 'Dlouhé, víc slov a znaků.'],
    ['Proč je Pepa2015 slabé heslo?', '', ['Jméno psa a rok se dají zjistit', 'Je moc dlouhé', 'Má velké písmeno', 'Je silné'], 'Dá se uhodnout.'],
    ['Jak dlouhé má být silné heslo?', '', ['Aspoň 12 znaků', '3 znaky', '1 slovo', 'Na délce nezáleží'], 'Delší = bezpečnější.'],
    ['Komu můžeš říct své heslo?', '', ['Rodičům', 'Kamarádovi z chatu', 'Komukoli, kdo se zeptá', 'Firmě v e-mailu'], 'Jen rodiče.'],
    ['Můžeš si být jistý, kdo ti píše na internetu?', '', ['Ne', 'Ano, vždy', 'Ano, když má fotku', 'Ano, když je mu 10 let'], 'Kdokoli se může vydávat za někoho jiného.'],
    ['Který znak je varovný u cizího kontaktu?', '', ['Žádá, abych to nikomu neříkal', 'Píše o škole', 'Má přezdívku', 'Hraje stejnou hru'], 'Tajnosti jsou varování.'],
    ['Cizí člověk z internetu se chce sejít. Co uděláš?', '', ['Nepůjdu a řeknu to rodičům', 'Půjdu sám', 'Půjdu s kamarádem bez dospělých', 'Pošlu mu adresu'], 'Nikdy sám na schůzku.'],
    ['Co dělá podezřelá zpráva?', '', ['Slibuje výhru, spěchá a chce heslo', 'Zdraví od babičky', 'Posílá rozvrh', 'Je od učitele'], 'Výhra + spěch + heslo = podvod.'],
    ['Přišla ti zpráva „Vyhrál jsi iPhone, zadej heslo“. Co uděláš?', '', ['Na odkaz neklikám', 'Kliknu a zadám heslo', 'Pošlu ji kamarádům', 'Odpovím'], 'Je to podvod.'],
    ['Chce skutečná firma po tobě heslo e-mailem?', '', ['Nikdy', 'Ano, vždy', 'Jen v pátek', 'Jen když vyhraješ'], 'Heslo nikdo legitimní nechce.'],
    ['Co udělá zablokování uživatele?', '', ['Už mi nemůže psát', 'Smaže můj účet', 'Pošle mu zprávu', 'Nic'], 'Blokování zastaví kontakt.'],
    ['Co udělá nahlášení?', '', ['Upozorní provozovatele aplikace na porušení pravidel', 'Zablokuje mi internet', 'Smaže moje fotky', 'Pošle mi výhru'], 'Nahlášení řeší provozovatel.'],
    ['Proč uděláš snímek obrazovky?', '', ['Jako důkaz', 'Na památku', 'Aby se zpráva smazala', 'Kvůli heslu'], 'Důkaz se hodí dospělým.'],
    ['Komu řekneš, když ti někdo na internetu ubližuje?', '', ['Dospělému, kterému věřím', 'Nikomu', 'Jen útočníkovi', 'Celému chatu'], 'Hned dospělému.'],
    ['Jaké číslo má Linka bezpečí?', '', ['116 111', '112', '155', '1234'], 'Linka bezpečí 116 111, zdarma a nonstop.'],
    ['Co můžeš o sobě klidně sdílet?', '', ['Oblíbenou hru', 'Telefonní číslo', 'Heslo', 'Adresu'], 'Hra není osobní údaj.']
  ]
});
