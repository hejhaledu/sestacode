/* Knowledge – 6. ročník – OneDrive */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['onedrive'] = K => ({
  lead: 'OneDrive je úložiště v cloudu. Soubory, které do něj dáš, máš k dispozici na každém zařízení, kde se přihlásíš školním účtem.',
  sections: [
    { title: 'Cloud a místní úložiště',
      html:
        K.vs(['Místní úložiště', ['disk v konkrétním počítači', 'soubor je jen tady', 'když se počítač pokazí, soubor můžeš ztratit', 'funguje bez internetu']],
             ['Cloud (OneDrive)', ['soubory na serverech Microsoftu', 'přístup odkudkoli s účtem a internetem', 'počítač ve škole, doma, telefon', 'soubor přežije i ztrátu počítače']]) +
        '<p><b>Cloud</b> („mrak“) znamená počítače na internetu, které ti uloží data. Ke školnímu účtu Microsoft 365 patří OneDrive s velkým prostorem.</p>' },
    { title: 'Nahrání, stažení a synchronizace',
      html:
        K.chain([['Počítač ve škole', 'Nahrát'], ['OneDrive v cloudu', ''], ['Počítač doma', 'otevřít nebo Stáhnout']]) +
        K.terms([
          ['Nahrání', 'kopie souboru z počítače do cloudu (tlačítko <b>Nahrát</b> nebo přetažení do OneDrive)'],
          ['Stažení', 'kopie souboru z cloudu do počítače (tlačítko <b>Stáhnout</b>)'],
          ['Synchronizace', 'OneDrive sám udržuje složku v počítači a v cloudu stejnou; změna na jednom místě se projeví všude']
        ]) +
        '<p>Ikona u souboru ukazuje stav: <b>zelená fajfka</b> = soubor je uložený v počítači i v cloudu, <b>obláček</b> = je jen v cloudu, <b>kroužící šipky</b> = právě se synchronizuje.</p>' +
        K.note('Než doma otevřeš rozdělanou práci, počkej, až se ve škole dokončí synchronizace. Jinak by doma byla starší verze.', 'warn') },
    { title: 'Historie verzí',
      html:
        '<p>OneDrive si pamatuje předchozí podoby souboru. Když něco smažeš nebo pokazíš, otevři <b>Historii verzí</b> (pravým tlačítkem na soubor → Historie verzí), najdi verzi podle data a času a zvol <b>Obnovit</b>.</p>' +
        K.table(['Verze', 'Uloženo', ''], [['3 (aktuální)', 'dnes 14:10', 'chybí kapitola'], ['2', 'dnes 11:42', '<b>Obnovit</b>'], ['1', 'včera 19:05', '']]) +
        '<p>Smazaný soubor najdeš ještě v <b>Koši OneDrive</b> (u školního účtu až 93 dní).</p>' }
  ],
  map: { label: 'OneDrive', kids: [
    { label: 'Cloud', kids: [{ label: 'úložiště na internetu' }, { label: 'přístup odkudkoli' }, { label: 'školní účet' }] },
    { label: 'Místní úložiště', kids: [{ label: 'disk v počítači' }, { label: 'bez internetu' }, { label: 'riziko ztráty' }] },
    { label: 'Přenos', kids: [{ label: 'nahrát' }, { label: 'stáhnout' }, { label: 'synchronizace' }, { label: 'ikony stavu' }] },
    { label: 'Záchrana', kids: [{ label: 'historie verzí' }, { label: 'obnovit' }, { label: 'koš OneDrive' }] }
  ]},
  quiz: [
    ['Co je OneDrive?', '', ['Úložiště souborů v cloudu', 'Program na kreslení', 'Tiskárna', 'Webový prohlížeč'], 'OneDrive ukládá soubory na internet.'],
    ['Co znamená cloud?', '', ['Počítače na internetu, které ukládají data', 'Disk uvnitř mého počítače', 'Druh kabelu', 'Mrak na obloze bez souvislosti'], 'Cloud = servery na internetu.'],
    ['Co je místní úložiště?', '', ['Disk v konkrétním počítači', 'OneDrive', 'Server Microsoftu', 'E-mail'], 'Místní = v tom počítači.'],
    ['Kde otevřeš soubor z OneDrivu?', '', ['Na jakémkoli zařízení, kde se přihlásím a mám internet', 'Jen na školním počítači', 'Jen na tiskárně', 'Nikde'], 'Přístup odkudkoli.'],
    ['Co se stane se souborem jen v místním úložišti, když se počítač pokazí?', '', ['Můžu ho ztratit', 'Přesune se do cloudu', 'Nic', 'Pošle se e-mailem'], 'Místní soubor nemá zálohu.'],
    ['Co je nahrání?', '', ['Kopie souboru z počítače do cloudu', 'Kopie z cloudu do počítače', 'Smazání', 'Tisk'], 'Nahrát = nahoru do cloudu.'],
    ['Co je stažení?', '', ['Kopie souboru z cloudu do počítače', 'Kopie do cloudu', 'Přejmenování', 'Synchronizace hesla'], 'Stáhnout = dolů do počítače.'],
    ['Co je synchronizace?', '', ['Udržování stejného obsahu v počítači a v cloudu', 'Mazání souborů', 'Tisk', 'Změna hesla'], 'Změna se projeví všude.'],
    ['Co znamená zelená fajfka u souboru?', '', ['Soubor je v počítači i v cloudu', 'Soubor je smazaný', 'Soubor se synchronizuje', 'Soubor je jen v cloudu'], 'Fajfka = vše uloženo.'],
    ['Co znamená obláček u souboru?', '', ['Soubor je jen v cloudu', 'Soubor je v koši', 'Soubor je chybný', 'Soubor se tiskne'], 'Obláček = jen online.'],
    ['Co znamenají kroužící šipky?', '', ['Soubor se právě synchronizuje', 'Soubor je hotový', 'Soubor je smazaný', 'Chyba disku'], 'Probíhá synchronizace.'],
    ['Proč počkáš na dokončení synchronizace?', '', ['Jinak bych doma otevřel starší verzi', 'Aby se soubor smazal', 'Aby se zrychlil internet', 'Nemusím'], 'Změny se ještě nenahrály.'],
    ['Co je historie verzí?', '', ['Seznam předchozích podob souboru', 'Seznam smazaných účtů', 'Kalendář', 'Seznam tiskáren'], 'OneDrive si pamatuje starší verze.'],
    ['Jak otevřeš historii verzí?', '', ['Pravým tlačítkem na soubor → Historie verzí', 'Klávesou F7', 'V nabídce Start', 'Ve Wordu Vložení'], 'Je v místní nabídce.'],
    ['Pokazil jsi soubor. Jak vrátíš dopolední podobu?', '', ['V historii verzí najdu dopolední verzi a obnovím ji', 'Napíšu ho znovu', 'Smažu ho', 'Nejde to'], 'Obnovit starší verzi.'],
    ['Kde najdeš smazaný soubor z OneDrivu?', '', ['V koši OneDrive', 'V Konceptech', 'V Teams chatu', 'Nikde'], 'Koš drží soubory ještě dny.'],
    ['Funguje místní úložiště bez internetu?', '', ['Ano', 'Ne', 'Jen v cloudu', 'Jen v pátek'], 'Místní disk internet nepotřebuje.'],
    ['Jaký účet používáš pro školní OneDrive?', '', ['Školní účet Microsoft 365', 'Účet spolužáka', 'Žádný', 'Účet z hry'], 'OneDrive je součást školního účtu.'],
    ['Jak nahraješ soubor do OneDrivu?', '', ['Tlačítkem Nahrát nebo přetažením', 'Vytištěním', 'Klávesou Delete', 'Změnou přípony'], 'Nahrát nebo přetáhnout.'],
    ['Proč je dobré mít práci v OneDrivu?', '', ['Mám ji všude a přežije i ztrátu počítače', 'Je pak barevnější', 'Nejde ji smazat', 'Nemusím ji ukládat'], 'Cloud je zároveň záloha.']
  ]
});
