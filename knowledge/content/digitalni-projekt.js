/* Knowledge – 8. ročník – Digitální projekt */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['digitalni-projekt'] = K => {
  const c = K.c;
  const weeks = ['1. týden', '2. týden', '3. týden', '4. týden'];
  const tasks = [['Návrh a role', 0, 1, c.info], ['Sběr materiálů', 1, 2, c.purple], ['Tvorba', 1, 3, c.accent], ['Testování', 3, 4, c.warn], ['Obhajoba', 4, 4, c.danger]];
  const gantt = '<svg class="kn-fig" style="max-width:570px;margin:0 auto" viewBox="0 0 412 172" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    weeks.map((w, i) => '<text x="'+(150 + i * 62 + 31)+'" y="14" font-size="10.5" text-anchor="middle" fill="'+c.muted+'">'+w+'</text><line x1="'+(150 + i * 62)+'" y1="20" x2="'+(150 + i * 62)+'" y2="165" stroke="'+c.border+'"/>').join('') +
    tasks.map(([t, a, b, col], i) => '<text x="0" y="'+(40 + i * 28)+'" font-size="11.5" fill="'+c.text+'">'+t+'</text>' +
      (a === b ? '<polygon points="'+(150 + a * 62 - 8)+','+(35 + i * 28)+' '+(150 + a * 62)+','+(27 + i * 28)+' '+(150 + a * 62 + 8)+','+(35 + i * 28)+' '+(150 + a * 62)+','+(43 + i * 28)+'" fill="'+col+'"/>'
        : '<rect x="'+(150 + a * 62 + 2)+'" y="'+(28 + i * 28)+'" width="'+((b - a) * 62 - 4)+'" height="16" rx="5" fill="'+col+'"/>')).join('') +
    '<text x="398" y="168" font-size="10" text-anchor="end" fill="'+c.danger+'">◆ milník</text></svg>';
  return {
    lead: 'Týmový projekt – video, web, prezentace – se povede, když víte, co a pro koho děláte, kdo co má na starosti a do kdy. Plánování je stejně důležité jako samotná tvorba.',
    sections: [
      { title: 'Cíl a publikum',
        html:
          '<p><b>Cíl</b> říká, co má projekt na konci dokázat: „Video, které za 2 minuty vysvětlí šesťákům, jak třídit odpad.“ Dobrý cíl je <b>konkrétní a ověřitelný</b>. <b>Publikum</b> jsou lidé, pro které projekt děláte; podle nich volíte jazyk, délku i styl.</p>' +
          K.vs(['Slabý cíl', ['„udělat něco o odpadu“']], ['Konkrétní cíl', ['„2minutové video pro 6. třídy o třídění odpadu, hotové do 20. 3.“']]) },
      { title: 'Role v týmu',
        html:
          K.cards([['vedoucí', 'Vedoucí projektu', 'hlídá termíny a úkoly, svolává schůzky'], ['obsah', 'Scenárista / redaktor', 'píše texty, scénář, hledá informace'], ['tvorba', 'Grafik / kameraman / střihač', 'vyrábí výstup'], ['kontrola', 'Tester / korektor', 'kontroluje chyby a pravopis']], 4) +
          '<p>Každý člen má <b>roli</b> a za ni odpovídá. Role nebrání pomáhat si, ale je jasné, kdo za co ručí. Úkoly zapisujte do sdíleného seznamu (Teams Planner, tabulka) s <b>odpovědnou osobou</b> a <b>termínem</b>.</p>' },
      { title: 'Harmonogram a milníky',
        html:
          gantt +
          '<p><b>Harmonogram</b> je časový plán: které úkoly kdy proběhnou. <b>Milník</b> je důležitý bod, kdy musí být něco hotové (scénář schválený, hrubý střih, odevzdání). Úkol rozdělte na menší kroky, které jdou zvládnout za pár dní. Termíny počítejte <b>od konce</b>: když je obhajoba 20. 3., testování musí skončit dřív.</p>' },
      { title: 'Verze, zpětná vazba a obhajoba',
        html:
          K.steps([['Verze 1', 'první celek'], ['Zpětná vazba', 'od učitele, spolužáků'], ['Úpravy', 'verze 2'], ['Kontrola', 'chyby, pravopis'], ['Obhajoba', 'představení výsledku']]) +
          '<p><b>Verze</b> označujte číslem nebo datem v názvu (<code>video-v2.mp4</code>, <code>scenar_2026-03-10.docx</code>), ať je jasné, která je nejnovější. <b>Zpětná vazba</b> je hodnocení od ostatních – konkrétní, co funguje a co zlepšit. Při <b>obhajobě</b> představíte cíl, postup, výsledek a co jste se naučili; každý člen řekne svůj podíl.</p>' }
    ],
    map: { label: 'Digitální projekt', kids: [
      { label: 'Zadání', kids: [{ label: 'konkrétní cíl' }, { label: 'publikum' }, { label: 'termín' }] },
      { label: 'Tým', kids: [{ label: 'role' }, { label: 'odpovědná osoba' }, { label: 'sdílený seznam úkolů' }] },
      { label: 'Plán', kids: [{ label: 'harmonogram' }, { label: 'milníky' }, { label: 'malé kroky' }, { label: 'plánovat od konce' }] },
      { label: 'Dokončení', kids: [{ label: 'verze v názvu' }, { label: 'zpětná vazba' }, { label: 'obhajoba' }] }
    ]},
    quiz: [
      ['Co říká cíl projektu?', '', ['Co má projekt na konci dokázat', 'Kdo je v týmu', 'Jakou má barvu', 'Kolik stojí'], 'Cíl = výsledek.'],
      ['Jaký má být dobrý cíl?', '', ['Konkrétní a ověřitelný', 'Co nejobecnější', 'Tajný', 'Bez termínu'], 'Musí jít poznat, že je splněný.'],
      ['Který cíl je lepší?', '', ['2minutové video pro 6. třídy o třídění odpadu, hotové do 20. 3.', 'Udělat něco o odpadu', 'Video', 'Projekt do informatiky'], 'Konkrétní: co, pro koho, do kdy.'],
      ['Co je publikum?', '', ['Lidé, pro které projekt děláme', 'Členové týmu', 'Program na střih', 'Učitel'], 'Podle publika volíme styl.'],
      ['Co ovlivňuje publikum?', '', ['Jazyk, délku a styl', 'Název souboru', 'Rychlost počítače', 'Nic'], 'Šesťákům jinak než dospělým.'],
      ['Co je role v týmu?', '', ['Úkol, za který člen odpovídá', 'Hodnost', 'Heslo', 'Název souboru'], 'Kdo za co ručí.'],
      ['Co dělá vedoucí projektu?', '', ['Hlídá termíny a úkoly', 'Jen stříhá video', 'Nic', 'Píše jen pravopis'], 'Koordinace.'],
      ['Co dělá tester / korektor?', '', ['Kontroluje chyby a pravopis', 'Píše scénář', 'Vede schůzky', 'Natáčí'], 'Kontrola kvality.'],
      ['Co zapíšete k úkolu ve sdíleném seznamu?', '', ['Odpovědnou osobu a termín', 'Jen název', 'Hesla', 'Nic'], 'Kdo a do kdy.'],
      ['Co je harmonogram?', '', ['Časový plán úkolů', 'Seznam rolí', 'Druh videa', 'Zpětná vazba'], 'Kdy co proběhne.'],
      ['Co je milník?', '', ['Důležitý bod, kdy musí být něco hotové', 'Každý malý úkol', 'Jméno člena', 'Verze souboru'], 'Např. schválený scénář.'],
      ['Jak počítat termíny?', '', ['Od konce, od data obhajoby', 'Od začátku bez konce', 'Náhodně', 'Netřeba'], 'Zpětné plánování.'],
      ['Proč dělit velký úkol na menší?', '', ['Malé kroky jdou zvládnout za pár dní a hlídat', 'Aby bylo víc práce', 'Kvůli barvám', 'Není důvod'], 'Lepší kontrola.'],
      ['Jak označíte verze souborů?', '', ['Číslem nebo datem v názvu, např. video-v2', 'Stejným názvem pořád', 'Náhodně', 'Neoznačujeme'], 'Je jasné, co je nejnovější.'],
      ['Co je zpětná vazba?', '', ['Hodnocení od ostatních: co funguje a co zlepšit', 'Vrácení souboru', 'Smazání verze', 'Pochvala bez obsahu'], 'Konkrétní hodnocení.'],
      ['Kdy získáte zpětnou vazbu?', '', ['Po první verzi, abyste mohli upravit', 'Až po obhajobě', 'Nikdy', 'Před zadáním'], 'Verze 1 → zpětná vazba → verze 2.'],
      ['Co představíte při obhajobě?', '', ['Cíl, postup, výsledek a co jste se naučili', 'Jen jména', 'Jen chyby', 'Nic'], 'Shrnutí projektu.'],
      ['Co řekne každý člen při obhajobě?', '', ['Svůj podíl na projektu', 'Nic', 'Jen své jméno', 'Hodnocení ostatních'], 'Každý mluví za svou práci.'],
      ['Brání role v tom, aby si členové pomáhali?', '', ['Ne, jen je jasné, kdo za co ručí', 'Ano', 'Pomoc je zakázaná', 'Jen vedoucímu'], 'Role ≠ zákaz pomoci.'],
      ['Kam si tým zapisuje úkoly?', '', ['Do sdíleného seznamu (Planner, tabulka)', 'Každý do hlavy', 'Na lístek do koše', 'Nikam'], 'Sdílený přehled.']
    ]
  };
};
