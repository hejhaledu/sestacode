/* Knowledge – 4. ročník – Logické hry */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['logicke-hry'] = K => {
  // bludiště: # zeď, . cesta, S start, C cíl, o projitá cesta
  const maze = rows => '<div class="kn-pix" style="grid-template-columns:repeat('+rows[0].length+',30px)">' + rows.join('').split('').map(ch => {
    const bg = ch === '#' ? 'var(--text-2)' : ch === 'o' ? 'var(--accent-soft)' : 'var(--bg-app)';
    const t = ch === 'S' || ch === 'C' ? ch : '';
    return '<i style="background:'+bg+';display:grid;place-items:center;font:700 13px var(--font);color:'+(ch === 'S' ? 'var(--info)' : 'var(--ok)')+'">'+t+'</i>'; }).join('') + '</div>';
  const M2 = ['#######', '#So.#C#', '##o##o#', '#.oooo#', '#######'];
  return {
    lead: 'Logické hry trénují myšlení programátora: najdeš cíl, dodržíš pravidla a naplánuješ přesné kroky. Takový plán se jmenuje algoritmus.',
    sections: [
      { title: 'Cíl, pravidla a kroky',
        html:
          K.terms([
            ['Cíl', 'čeho chci dosáhnout, např. dostat se do políčka C'],
            ['Pravidlo', 'co se smí a nesmí: nesmím projít zdí, jdu jen po políčkách'],
            ['Krok', 'jeden pohyb nebo jedna instrukce: ↑ ↓ ← →'],
            ['Směr', 'kam se pohnu: nahoru, dolů, doleva, doprava']
          ]) },
      { title: 'Algoritmus',
        html:
          '<p><b>Algoritmus</b> je přesný postup kroků, který vede k cíli. Musí být <b>jednoznačný</b> (každý ho provede stejně) a kroky jdou <b>v daném pořadí</b>. Algoritmem je i recept nebo návod na stavebnici.</p>' +
          '<div class="kn-two">' + maze(M2) +
          '<div><p><b>Úkol:</b> dostat robota ze S do C.</p>' + K.code('→ ↓ ↓ → → → ↑ ↑', 'txt') + '<p>Každá šipka = jeden krok o jedno políčko.</p></div></div>' },
      { title: 'Chyba a oprava',
        html:
          '<p>Když algoritmus nevede k cíli, je v něm <b>chyba</b>. Robot narazí do zdi nebo skončí jinde. Chybu najdeš tak, že algoritmus <b>projdeš krok po kroku</b> a sleduješ, kde se robot odchýlil. Pak opravíš jen chybný krok a algoritmus <b>vyzkoušíš znovu</b>.</p>' +
          K.steps([['Spusť', 'projdi kroky'], ['Najdi', 'kde se robot ztratil'], ['Oprav', 'jen ten krok'], ['Otestuj', 'znovu od začátku']]) +
          K.note('Hledání a oprava chyb v programu se jmenuje ladění. Programátoři ho dělají každý den.') }
    ],
    map: { label: 'Logické hry', kids: [
      { label: 'Zadání', kids: [{ label: 'cíl' }, { label: 'pravidla' }, { label: 'směr ↑ ↓ ← →' }] },
      { label: 'Algoritmus', kids: [{ label: 'přesný postup' }, { label: 'kroky v pořadí' }, { label: 'jednoznačný' }, { label: 'recept, návod' }] },
      { label: 'Chyba', kids: [{ label: 'robot nedojde do cíle' }, { label: 'projít krok po kroku' }, { label: 'opravit krok' }, { label: 'otestovat znovu' }] }
    ]},
    quiz: [
      ['Co je algoritmus?', '', ['Přesný postup kroků, který vede k cíli', 'Druh bludiště', 'Chyba v programu', 'Počítačová myš'], 'Algoritmus = přesný návod.'],
      ['Co z toho je také algoritmus?', '', ['Recept na palačinky', 'Barva stěny', 'Jméno psa', 'Obrázek hory'], 'Recept je postup v krocích.'],
      ['Jaký musí být algoritmus?', '', ['Jednoznačný – každý ho provede stejně', 'Co nejdelší', 'Napsaný anglicky', 'Náhodný'], 'Nejasný postup by každý provedl jinak.'],
      ['Záleží v algoritmu na pořadí kroků?', '', ['Ano', 'Ne', 'Jen v bludišti', 'Jen u robota'], 'Kroky jdou v daném pořadí.'],
      ['Co je cíl v logické hře?', '', ['Čeho chci dosáhnout', 'Zakázaný tah', 'Jeden krok', 'Chyba'], 'Cíl je výsledek, ke kterému míříme.'],
      ['Co je pravidlo?', '', ['Co se ve hře smí a nesmí', 'Konečné políčko', 'Šipka doprava', 'Oprava chyby'], 'Pravidla určují, jak hrát.'],
      ['Co je krok?', '', ['Jeden pohyb nebo instrukce', 'Celý algoritmus', 'Cíl hry', 'Zeď v bludišti'], 'Algoritmus se skládá z kroků.'],
      ['Robot stojí na S a dostane krok →. Kam se posune?', '', ['O jedno políčko doprava', 'O jedno políčko dolů', 'Na cíl', 'Nikam'], 'Šipka určuje směr jednoho kroku.'],
      ['Jaké pravidlo platí v bludišti?', '', ['Nesmím projít zdí', 'Můžu skákat přes zdi', 'Cíl je kdekoli', 'Kroky nemají směr'], 'Zeď je překážka.'],
      ['Algoritmus nevede k cíli. Co to znamená?', '', ['Je v něm chyba', 'Je správně', 'Robot je rychlý', 'Cíl je špatně'], 'Chybný algoritmus nedojde do cíle.'],
      ['Jak najdeš chybu v algoritmu?', '', ['Projdu ho krok po kroku', 'Smažu ho celý', 'Napíšu ho rychleji', 'Nehledám'], 'Sleduji, kde se robot odchýlil.'],
      ['Co opravíš, když najdeš chybný krok?', '', ['Jen ten chybný krok', 'Všechny kroky', 'Cíl hry', 'Pravidla'], 'Stačí opravit chybu.'],
      ['Co uděláš po opravě?', '', ['Algoritmus znovu vyzkouším', 'Nic', 'Smažu ho', 'Změním cíl'], 'Oprava se musí otestovat.'],
      ['Jak se jmenuje hledání a oprava chyb v programu?', '', ['Ladění', 'Kreslení', 'Ukládání', 'Kódování'], 'Programátoři chyby ladí.'],
      ['Které šipky jsou směry v bludišti?', '', ['↑ ↓ ← →', 'A B C D', '1 2 3', '+ − × ÷'], 'Čtyři směry.'],
      ['Robot má jít 3 políčka doleva. Který zápis je správný?', '', ['← ← ←', '→ → →', '↑ ↑ ↑', '← →'], 'Každá šipka = jeden krok.'],
      ['Robot narazil do zdi. Co je pravděpodobně špatně?', '', ['Jeden krok má špatný směr', 'Robot je rozbitý', 'Bludiště nemá cíl', 'Nic'], 'Špatný směr vede do zdi.'],
      ['Co je směr?', '', ['Kam se pohnu: nahoru, dolů, doleva, doprava', 'Počet kroků', 'Barva políčka', 'Název hry'], 'Směr určuje šipka.'],
      ['Proč plánuješ cestu bludištěm předem?', '', ['Aby robot došel do cíle bez chyb', 'Aby trvala déle', 'Aby se bludiště změnilo', 'Nemá to smysl'], 'Plán = algoritmus.'],
      ['Kolik kroků má zápis → → ↓?', '', ['3', '2', '1', '4'], 'Tři šipky = tři kroky.']
    ]
  };
};
