/* =====================================================================
   Knowledge – seznam ročníků a témat (podle tabulky „Informatika 4.–9. ročník“)
   Každé téma: [název, klíčové pojmy, co žák zvládne]
   Id tématu (a název souboru v content/) se tvoří z názvu automaticky:
   malá písmena bez diakritiky, „•“ a mezery = pomlčka. „Excel • funkce“ → excel-funkce.
   Téma má článek a kvíz, když je jeho id v seznamu KN_READY.
   ===================================================================== */
window.KN_GRADES = [
  { g: 4, topics: [
    ['Účet a přihlášení', 'uživatelské jméno, heslo, přihlášení, zamknutí, odhlášení, vypnutí', 'Přihlásí se ke školnímu účtu a při odchodu počítač zamkne.'],
    ['Pracovní plocha', 'plocha, ikona, zástupce, hlavní panel, nabídka Start, okno, minimalizace', 'Otevře dvě aplikace, přepne mezi nimi a jednu zavře.'],
    ['Myš', 'kurzor, kliknutí, dvojklik, pravé tlačítko, místní nabídka, tažení, kolečko', 'Přetáhne objekt a pravým tlačítkem zobrazí jeho nabídku.'],
    ['Klávesnice', 'Shift, Enter, mezerník, Backspace, Delete, šipky, Ctrl+C, Ctrl+V', 'Napíše větu s diakritikou, opraví chybu a zkopíruje slovo.'],
    ['Soubory a složky', 'soubor, složka, název, přípona, uložit jako, přejmenování, přesun, koš', 'Vytvoří složku, uloží do ní obrázek a znovu ho najde.'],
    ['Hardware a software', 'hardware, software, monitor, klávesnice, tiskárna, operační systém, aplikace', 'Roztřídí vybavení učebny a programy na hardware a software.'],
    ['Word • první dokument', 'kurzor, výběr textu, písmo, velikost, tučné písmo, nadpis, odstavec, DOCX', 'Napíše pozvánku, zvýrazní nadpis a dokument uloží.'],
    ['Rastrová grafika', 'pixel, mřížka, rozlišení, RGB, CMYK, štětec, výplň, kapátko, PNG', 'Nakreslí ikonu, při zvětšení ukáže pixely a přiřadí RGB k obrazovce a CMYK k barevnému tisku.'],
    ['První 3D model', 'těleso, krychle, válec, pracovní plocha, posun, otočení, změna velikosti', 'Sestaví domek z několika těles a prohlédne ho ze všech stran.'],
    ['Data a informace', 'údaj, informace, číslo, text, obrázek, tabulka, třídění', 'Zapíše výsledky hry do tabulky a najde nejvyšší skóre.'],
    ['Kódování', 'symbol, znak, kód, legenda, kódování, dekódování, posloupnost', 'Podle legendy zakóduje slovo a přečte zprávu spolužáka.'],
    ['Logické hry', 'cíl, pravidlo, krok, směr, algoritmus, chyba, oprava', 'Naplánuje cestu bludištěm a opraví chybný krok.'],
    ['Scratch • první scénář', 'scéna, postava, blok, scénář, zelená vlajka, pohyb, bublina', 'Po kliknutí na vlajku postava popojde a pozdraví.']
  ]},
  { g: 5, topics: [
    ['E-mail a přílohy', 'adresa, zavináč, příjemce, předmět, oslovení, příloha, podpis, odpověď', 'Pošle učiteli zprávu s výstižným předmětem a správnou přílohou.'],
    ['Outlook', 'doručená pošta, koncepty, odeslaná pošta, složka, vyhledávání, kalendář', 'Vyhledá zprávu podle odesílatele a v kalendáři najde schůzku.'],
    ['Teams', 'tým, kanál, příspěvek, chat, soubory, zadání, odevzdání', 'Najde zadání, připojí soubor a ověří odevzdání.'],
    ['Word • úprava textu', 'zarovnání, odrážky, číslování, obrázek, obtékání, kontrola pravopisu', 'Vytvoří obrázkový návod s očíslovanými kroky.'],
    ['PDF', 'zdrojový dokument, export, PDF, rozložení stránky, náhled, tisk', 'Vyexportuje práci z Wordu do PDF a zkontroluje rozložení stránky.'],
    ['Rastr a vektor', 'pixel, vektor, křivka, uzel, škálování, JPEG, PNG, SVG', 'Porovná zvětšenou fotografii a vektorové logo a vysvětlí rozdíl.'],
    ['Tinkercad • skládání těles', 'plné těleso, otvor, seskupení, zarovnání, duplikování, výška', 'Vymodeluje přívěsek s průchozím otvorem pro kroužek.'],
    ['Canva • první návrh', 'šablona, formát, textové pole, prvek, pozadí, vrstva, kontrast, export', 'Vytvoří plakát, na kterém lze snadno najít čas a místo akce.'],
    ['Scratch • posloupnost a pohyb', 'pořadí bloků, souřadnice x a y, směr, kroky, otočení, čekání', 'Nastaví výchozí polohu postavy a naprogramuje cestu do cíle.'],
    ['Scratch • cykly', 'opakuj, opakuj stále, počet opakování, tělo cyklu, kostým, prodleva', 'Pomocí cyklu rozpohybuje postavu a vysvětlí, kdy se zastaví.'],
    ['Scratch • více postav', 'událost, souběh scénářů, zpráva, vysílání, příjem zprávy, pozadí', 'Sladí rozhovor dvou postav pomocí zpráv.'],
    ['Bezpečně na internetu', 'osobní údaj, soukromí, silné heslo, cizí kontakt, podezřelý odkaz, blokování, nahlášení', 'Na modelové zprávě ukáže, co nesdílet a kdy požádat dospělého o pomoc.']
  ]},
  { g: 6, topics: [
    ['Word • formátování', 'styl nadpisu, řádkování, mezery za odstavcem, odsazení, okraje, záhlaví, číslování stran', 'Upraví dvoustránkový referát pomocí stylů a očísluje stránky.'],
    ['OneDrive', 'cloud, místní úložiště, nahrání, stažení, synchronizace, historie verzí', 'Nahraje dokument, otevře ho na jiném zařízení a najde starší verzi.'],
    ['Sdílení a spolupráce', 'vlastník, odkaz, konkrétní osoby, čtení, úpravy, komentář, odebrání přístupu', 'Spolužákovi povolí úpravy, ostatním jen čtení a poté přístup odebere.'],
    ['Canva • prezentace', 'snímek, rozvržení, vizuální hierarchie, kontrast, zarovnání, jednotný styl', 'Připraví tři snímky s jednou hlavní myšlenkou na každém.'],
    ['Canva • animace', 'animace prvku, přechod, časová osa, délka, pořadí, náhled, MP4', 'Načasuje příchod textu a obrázku a vyexportuje krátkou animaci.'],
    ['Scratch • podmínky', 'podmínka, pravda, nepravda, když, jinak, větvení, opakuj dokud nenastane', 'Naprogramuje dvě různé reakce podle toho, zda postava stojí na cestě.'],
    ['Scratch • vnímání', 'dotyk postavy, dotyk barvy, stisk klávesy, poloha myši, vzdálenost, časovač', 'Vytvoří bludiště s ovládáním šipkami a návratem při dotyku stěny.'],
    ['Stavba počítače', 'základní deska, procesor, RAM, SSD, grafická karta, zdroj, chlazení', 'Přiřadí součástkám funkce a vysvětlí rozdíl mezi RAM a SSD.'],
    ['Připojení zařízení', 'port, USB-A, USB-C, HDMI, Ethernet, Wi-Fi, Bluetooth', 'Zvolí vhodné připojení pro monitor, myš a školní síť.'],
    ['AI • první použití', 'umělá inteligence, model, prompt, kontext, formát odpovědi, chybná odpověď, soukromí', 'Upřesní zadání bez osobních údajů a ověří jeden údaj z odpovědi v učebnici.']
  ]},
  { g: 7, topics: [
    ['Excel • tabulková data', 'sešit, list, řádek, sloupec, buňka, adresa, oblast, datový typ, filtr', 'Vytvoří tabulku výsledků a seřadí celé řádky podle bodů.'],
    ['Excel • vzorce', 'rovnítko, odkaz na buňku, relativní odkaz, operátor, závorky, automatické vyplnění', 'Vypočítá cenu podle množství a vzorec zkopíruje na další řádky.'],
    ['Excel • funkce', 'SUMA, MIN, MAX, PRŮMĚR, POČET, KDYŽ (IF), argument', 'Spočítá průměr bodů a pomocí KDYŽ označí splnění limitu.'],
    ['Scratch • proměnné', 'název, hodnota, inicializace, nastav, změň o, skóre, životy', 'Při startu vynuluje skóre a za každý sebraný předmět přičte bod.'],
    ['Scratch • operátory', 'aritmetika, porovnání, rovnost, a zároveň, nebo, negace, náhodné číslo', 'Sestaví podmínku pro výhru při dostatku bodů a zbývajícím čase.'],
    ['Scratch • klonování', 'originál, klon, vytvoření klonu, start klonu, lokální proměnná, zrušení klonu', 'Vytváří padající objekty a po dopadu každý klon odstraní.'],
    ['Scratch • vlastní program', 'návrh, pravidla, ovládání, stav hry, testování, ladění, restart', 'Dokončí hru, nechá ji otestovat spolužákem a opraví nalezenou chybu.'],
    ['Canva • grafický projekt', 'cílová skupina, kompozice, mřížka, typografie, paleta, vizuální identita, výstupní formát', 'Navrhne plakát a příspěvek pro stejnou akci v jednotném stylu.'],
    ['Tinkercad • technický návrh', 'rozměry, milimetry, pravítko, zarovnání, vůle, prototyp, STL', 'Navrhne držák podle rozměrů předmětu a zkontroluje prostor pro jeho vložení.'],
    ['Nastavení počítače', 'rozlišení displeje, měřítko, zvukový výstup, mikrofon, jazyk klávesnice, výchozí aplikace', 'Nastaví čitelné zobrazení, českou klávesnici a zvuk ve sluchátkách.'],
    ['Kryptoměny', 'kryptoměna, bitcoin, blockchain, transakce, peněženka, soukromý klíč, kurz, volatilita', 'Na fiktivním vývoji kurzu ukáže, jak se mění hodnota stejného množství kryptoměny.']
  ]},
  { g: 8, topics: [
    ['Digitální projekt', 'cíl, publikum, harmonogram, role, milník, verze, zpětná vazba, obhajoba', 'Rozdělí týmový projekt na úkoly, dodrží termíny a představí výsledek.'],
    ['Excel • kontingenční tabulka', 'zdrojová data, záhlaví, řádky, sloupce, hodnoty, součet, počet, filtr, aktualizace', 'Porovná počty účastníků podle tříd a po doplnění záznamů tabulku aktualizuje.'],
    ['Video • pořízení záběrů', 'scénář, storyboard, kompozice, velikost záběru, poměr stran, rozlišení, snímková frekvence', 'Podle scénáře natočí celek a detail ve stejném formátu.'],
    ['Video • střih', 'klip, časová osa, střih, ořez, přechod, titulky, zvuková stopa, export MP4', 'Sestříhá krátké video, doplní titulky a zkontroluje export.'],
    ['Voiceover • mluvený komentář', 'mikrofon, úroveň záznamu, šum, přebuzení, hlasitost, synchronizace, prolínání', 'Nahraje komentář, sladí ho s obrazem a ztiší hudbu pod řečí.'],
    ['Python • vstup a výstup', 'print(), input(), proměnná, přiřazení, str, int, float, přetypování', 'Načte dvě čísla, převede vstupy na čísla a vypíše součet.'],
    ['Python • rozhodování', 'if, elif, else, odsazení, porovnání, bool, and, or', 'Zařadí výsledek do tří pásem a otestuje hodnoty na hranicích.'],
    ['Python • cykly', 'for, range(), while, iterace, počítadlo, ukončovací podmínka, nekonečný cyklus', 'Vypíše násobky čísla a pomocí while opakuje dotaz do platné odpovědi.'],
    ['AI • kontrola výstupů', 'zadání, kontext, omezení, příklad, iterace, halucinace, ověření zdroje', 'Porovná dvě odpovědi AI a dohledá podklad pro sporné tvrzení.'],
    ['Internetová bezpečnost', 'phishing, podvodná doména, sociální inženýrství, vícefaktorové ověření, správce hesel, záloha', 'V ukázkové zprávě najde varovné znaky a navrhne bezpečné ověření odesílatele.'],
    ['Autorské právo • základy', 'autor, dílo, licence, souhlas, Creative Commons, uvedení autora, plagiát', 'Vyhledá obrázek s vhodnou licencí a uvede autora, zdroj a licenci.']
  ]},
  { g: 9, topics: [
    ['Životopis', 'kontaktní údaje, vzdělání, zkušenosti, dovednosti, jazyky, struktura, PDF', 'Sestaví jednostránkový životopis pro vybranou brigádu a doloží dovednosti příklady.'],
    ['Výzkum • návrh', 'cíl, výzkumná otázka, cílová skupina, výběr respondentů, vzorek, zkreslení', 'Formuluje tři výzkumné otázky a zdůvodní, koho osloví.'],
    ['Microsoft Forms', 'dotazník, otevřená otázka, uzavřená otázka, škála, povinná odpověď, anonymita, pilotní test, export', 'Připraví pět neutrálních otázek, ověří nastavení sběru jmen a dotazník otestuje.'],
    ['Výzkum • zpracování dat', 'export do Excelu, chybějící hodnota, duplicita, kategorie, četnost, podíl, procenta', 'Zkontroluje 20 až 50 odpovědí a vypočítá podíly z platných odpovědí.'],
    ['Výzkum • prezentace', 'sloupcový graf, osa, legenda, popisek, velikost vzorku, interpretace, omezení výzkumu', 'Pomocí grafů odpoví na výzkumné otázky a vysvětlí, pro koho závěry platí.'],
    ['Python • seznamy', 'list, prvek, index od nuly, len(), append(), průchod seznamem', 'Uloží výsledky do seznamu, doplní další a vypíše je po jednom.'],
    ['Počítač • správa systému', 'uživatelský účet, oprávnění správce, aktualizace, úložiště, správce úloh, záloha, obnova', 'Zjistí, co zabírá místo na disku, a obnoví zkušební soubor ze zálohy.'],
    ['Telefon • nastavení', 'zámek displeje, biometrie, oprávnění aplikací, poloha, oznámení, mobilní data, zálohování', 'Zkontroluje přístup aplikací k poloze a mikrofonu a zdůvodní nastavení.'],
    ['Internetové připojení', 'poskytovatel, modem, router, Wi-Fi, Ethernet, IP adresa, DNS, latence, rychlost přenosu', 'Na schématu popíše cestu požadavku k webu a odliší připojení k Wi-Fi od přístupu k internetu.'],
    ['VPN', 'virtuální privátní síť, šifrovaný tunel, VPN server, veřejná IP adresa, vzdálený přístup, důvěra v poskytovatele', 'Zakreslí spojení přes VPN a vysvětlí, proč přihlášený uživatel zůstává pro web rozpoznatelný.'],
    ['Bezpečnost účtů', 'únik údajů, jedinečné heslo, vícefaktorové ověření, obnovovací kód, aktivní relace, obnova účtu', 'Na modelovém případu popíše postup po ztrátě telefonu s přihlášenými účty.'],
    ['Citace a zdroje', 'přímá citace, uvozovky, parafráze, autor, název, datum vydání, URL, datum přístupu', 'Odliší vlastní shrnutí od doslovného převzetí a k oběma doplní dohledatelný zdroj.'],
    ['AI • odpovědné použití', 'zkreslení, syntetický obsah, deepfake, ověřování faktů, citlivá data, transparentnost, vlastní přínos', 'U projektu popíše vlastní práci, přizná použití AI a doloží ověření údajů.'],
    ['Autorské právo • publikování', 'licenční podmínky, CC BY, CC BY-SA, CC BY-NC, CC BY-ND, úprava díla, šíření, autorství', 'U hudby a fotografií ověří podmínky úprav a zveřejnění a připraví závěrečné titulky.']
  ]}
];
/* Hotová témata (mají soubor content/<id>.js s článkem, mapou a kvízem) */
window.KN_READY = ['ai-kontrola-vystupu', 'ai-odpovedne-pouziti', 'ai-prvni-pouziti', 'autorske-pravo-publikovani', 'autorske-pravo-zaklady', 'bezpecne-na-internetu', 'bezpecnost-uctu', 'canva-animace', 'canva-graficky-projekt', 'canva-prezentace', 'canva-prvni-navrh', 'citace-a-zdroje', 'data-a-informace', 'digitalni-projekt', 'e-mail-a-prilohy', 'excel-funkce', 'excel-kontingencni-tabulka', 'excel-tabulkova-data', 'excel-vzorce', 'hardware-a-software', 'internetova-bezpecnost', 'internetove-pripojeni', 'klavesnice', 'kodovani', 'kryptomeny', 'logicke-hry', 'microsoft-forms', 'mys', 'nastaveni-pocitace', 'onedrive', 'outlook', 'pdf', 'pocitac-sprava-systemu', 'pracovni-plocha', 'pripojeni-zarizeni', 'prvni-3d-model', 'python-cykly', 'python-rozhodovani', 'python-seznamy', 'python-vstup-a-vystup', 'rastr-a-vektor', 'rastrova-grafika', 'scratch-cykly', 'scratch-klonovani', 'scratch-operatory', 'scratch-podminky', 'scratch-posloupnost-a-pohyb', 'scratch-promenne', 'scratch-prvni-scenar', 'scratch-vice-postav', 'scratch-vlastni-program', 'scratch-vnimani', 'sdileni-a-spoluprace', 'soubory-a-slozky', 'stavba-pocitace', 'teams', 'telefon-nastaveni', 'tinkercad-skladani-teles', 'tinkercad-technicky-navrh', 'ucet-a-prihlaseni', 'video-porizeni-zaberu', 'video-strih', 'voiceover-mluveny-komentar', 'vpn', 'vyzkum-navrh', 'vyzkum-prezentace', 'vyzkum-zpracovani-dat', 'word-formatovani', 'word-prvni-dokument', 'word-uprava-textu', 'zivotopis'];
