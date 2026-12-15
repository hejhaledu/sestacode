/* Knowledge – 6. ročník – Canva • animace */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['canva-animace'] = K => {
  const c = K.c;
  const tl = '<svg class="kn-fig" style="max-width:600px;margin:0 auto" viewBox="0 0 400 140" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    '<text x="0" y="14" font-size="12.5" font-weight="700" fill="'+c.text+'">Časová osa</text>' +
    [0, 1, 2, 3, 4, 5].map(s => '<text x="'+(70 + s * 60)+'" y="34" font-size="10.5" text-anchor="middle" fill="'+c.muted+'">'+s+' s</text><line x1="'+(70 + s * 60)+'" y1="40" x2="'+(70 + s * 60)+'" y2="130" stroke="'+c.border+'"/>').join('') +
    '<text x="0" y="62" font-size="11.5" fill="'+c.text2+'">nadpis</text><rect x="70" y="50" width="300" height="18" rx="5" fill="'+c.info+'"/><rect x="70" y="50" width="30" height="18" rx="5" fill="'+c.accent+'"/>' +
    '<text x="0" y="92" font-size="11.5" fill="'+c.text2+'">obrázek</text><rect x="130" y="80" width="240" height="18" rx="5" fill="'+c.purple+'"/><rect x="130" y="80" width="30" height="18" rx="5" fill="'+c.accent+'"/>' +
    '<text x="0" y="122" font-size="11.5" fill="'+c.text2+'">snímek 2</text><rect x="370" y="110" width="30" height="18" rx="5" fill="'+c.warn+'"/><text x="355" y="140" font-size="10" fill="'+c.warn+'" text-anchor="middle">přechod</text></svg>';
  return {
    lead: 'Animace přidá do návrhu pohyb: text přiletí, obrázek se objeví. Krátké animované video z Canvy můžeš stáhnout jako MP4.',
    sections: [
      { title: 'Animace prvku a stránky',
        html:
          K.vs(['Animace prvku', ['týká se jednoho prvku: nadpisu, obrázku', 'vyber prvek → <b>Animovat</b>', 'např. Rozšíření, Vynoření, Psací stroj']],
               ['Animace stránky', ['celý snímek se animuje najednou', 'klikni na prázdné místo → <b>Animovat</b>', 'rychlé, ale méně pod kontrolou']]) +
          '<p>Animace má <b>vstup</b> (jak se prvek objeví) a může mít i <b>výstup</b> (jak zmizí). Méně je víc: jedna nebo dvě animace na snímek působí lépe než pohyb všude.</p>' },
      { title: 'Časová osa, délka a pořadí',
        html:
          tl +
          '<p><b>Časová osa</b> dole v editoru ukazuje stránky a jejich <b>délku</b> v sekundách (na hodinách u stránky). Délku stránky změníš tažením jejího okraje. U animace prvku nastavíš, <b>kdy</b> se má objevit: Canva prvky animuje v <b>pořadí</b>, ve kterém jsou na stránce, a pořadí změníš v nastavení animace (Upravit časování / pořadí).</p>' +
          K.note('Načasuj tak, aby divák stihl text přečíst. Krátký nadpis potřebuje aspoň 2–3 sekundy na obrazovce.') },
      { title: 'Přechod mezi stránkami',
        html:
          '<p><b>Přechod</b> je efekt při přepnutí z jedné stránky na další (prolnutí, posun, rozpuštění). Přidáš ho tak, že na časové ose najedeš <b>mezi dvě stránky</b> a klikneš na ikonu, která se objeví. Přechod je jiná věc než animace prvku: animace pohne prvkem, přechod spojí dvě stránky.</p>' },
      { title: 'Náhled a export MP4',
        html:
          K.steps([['Přehrát', 'tlačítko ▶ – náhled'], ['Uprav', 'délky a pořadí'], ['Sdílet', '→ Stáhnout'], ['Typ souboru', 'MP4 video'], ['Stáhnout', 'a otevřít']]) +
          '<p>Před stažením si animaci vždy přehraj v <b>náhledu</b>. Formát <b>MP4</b> je video, které přehraje každý počítač i telefon. Pozor: když stáhneš PNG nebo PDF, animace v nich <b>nebude</b> – jsou to statické formáty. Krátká smyčka bez zvuku jde uložit i jako <b>GIF</b>.</p>' }
    ],
    map: { label: 'Canva • animace', kids: [
      { label: 'Animace', kids: [{ label: 'prvku' }, { label: 'stránky' }, { label: 'vstup a výstup' }, { label: 'méně je víc' }] },
      { label: 'Časová osa', kids: [{ label: 'délka stránky' }, { label: 'pořadí prvků' }, { label: 'čas na přečtení' }] },
      { label: 'Přechod', kids: [{ label: 'mezi stránkami' }, { label: 'prolnutí, posun' }] },
      { label: 'Export', kids: [{ label: 'náhled ▶' }, { label: 'MP4 video' }, { label: 'PNG/PDF bez pohybu' }, { label: 'GIF smyčka' }] }
    ]},
    quiz: [
      ['Co je animace prvku?', '', ['Pohyb jednoho prvku, třeba nadpisu', 'Přepnutí stránky', 'Export do MP4', 'Změna barvy pozadí'], 'Animuje se vybraný prvek.'],
      ['Jak přidáš animaci prvku?', '', ['Vyberu prvek → Animovat', 'Sdílet → Stáhnout', 'Ctrl + D', 'Změním formát'], 'Tlačítko Animovat.'],
      ['Čím se liší animace stránky od animace prvku?', '', ['Animuje se celý snímek najednou', 'Animuje se jen obrázek', 'Není rozdíl', 'Stránku nejde animovat'], 'Celá stránka najednou.'],
      ['Co je vstup animace?', '', ['Jak se prvek objeví', 'Jak zmizí', 'Délka videa', 'Přechod'], 'Vstup = příchod.'],
      ['Kolik animací je na snímku vhodné?', '', ['Jedna nebo dvě', 'Co nejvíc', 'Na každém slově', 'Žádná nikdy'], 'Méně je víc.'],
      ['Co ukazuje časová osa?', '', ['Stránky a jejich délku v sekundách', 'Seznam písem', 'Barvy', 'Velikost souboru'], 'Časová osa je dole.'],
      ['Jak změníš délku stránky?', '', ['Tažením jejího okraje na časové ose', 'Změnou barvy', 'Exportem', 'Nejde to'], 'Délka se táhne.'],
      ['V jakém pořadí Canva prvky animuje?', '', ['V pořadí, ve kterém jsou na stránce; dá se změnit', 'Vždy náhodně', 'Podle barvy', 'Podle abecedy'], 'Pořadí upravíš v časování.'],
      ['Jak dlouho má být krátký nadpis vidět?', '', ['Aspoň 2–3 sekundy', '0,1 sekundy', '1 minutu', 'Nezáleží'], 'Divák ho musí stihnout přečíst.'],
      ['Co je přechod?', '', ['Efekt při přepnutí z jedné stránky na další', 'Pohyb prvku', 'Export', 'Písmo'], 'Přechod spojuje stránky.'],
      ['Kde přidáš přechod?', '', ['Na časové ose mezi dvěma stránkami', 'V nabídce Prvky', 'V exportu', 'V písmu'], 'Ikona se ukáže mezi stránkami.'],
      ['Jaký je rozdíl mezi animací a přechodem?', '', ['Animace pohne prvkem, přechod spojí dvě stránky', 'Žádný', 'Přechod je zvuk', 'Animace je export'], 'Dvě různé věci.'],
      ['Co uděláš před stažením animace?', '', ['Přehraju ji v náhledu', 'Smažu stránky', 'Změním formát', 'Nic'], 'Náhled ukáže chyby.'],
      ['V jakém formátu stáhneš animaci jako video?', '', ['MP4', 'PNG', 'PDF', 'DOCX'], 'MP4 = video.'],
      ['Co se stane s animací, když stáhneš PNG?', '', ['Animace v něm nebude', 'Bude se hýbat', 'Bude mít zvuk', 'Bude rychlejší'], 'PNG je statický obrázek.'],
      ['Jak se stahuje návrh v Canvě?', '', ['Sdílet → Stáhnout', 'Ctrl + G', 'Pravým tlačítkem na prvek', 'Animovat'], 'Stažení je pod Sdílet.'],
      ['Ve kterém formátu uložíš krátkou smyčku bez zvuku?', '', ['GIF', 'PDF', 'DOCX', 'TXT'], 'GIF je animovaný obrázek.'],
      ['Kde přehraje MP4?', '', ['Každý počítač i telefon', 'Jen Canva', 'Jen tiskárna', 'Nikde'], 'MP4 je běžný formát videa.'],
      ['Co je výstup animace?', '', ['Jak prvek zmizí', 'Jak se objeví', 'Export', 'Délka stránky'], 'Výstup = odchod.'],
      ['Jak spustíš náhled animace?', '', ['Tlačítkem přehrát ▶', 'Exportem do PDF', 'Smazáním stránky', 'Klávesou Delete'], 'Přehrát = náhled.']
    ]
  };
};
