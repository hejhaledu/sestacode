/* Knowledge – 7. ročník – Scratch • proměnné */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['scratch-promenne'] = K => ({
  lead: 'Proměnná je pojmenovaná krabička, do které si program uloží hodnotu – třeba skóre nebo počet životů – a během hry ji mění.',
  sections: [
    { title: 'Název a hodnota',
      html:
        '<div class="kn-two w40">' +
        '<div style="display:flex;flex-direction:column;gap:8px;align-items:center">' +
          '<div style="background:#FF8C1A;color:#fff;border-radius:6px;padding:6px 12px;font-weight:700">skóre <span class="sb-num" style="margin-left:6px">7</span></div>' +
          '<div style="background:#FF8C1A;color:#fff;border-radius:6px;padding:6px 12px;font-weight:700">životy <span class="sb-num" style="margin-left:6px">3</span></div>' +
          '<span class="muted" style="font-size:12px">ukazatele proměnných na scéně</span></div>' +
        '<p>Každá proměnná má <b>název</b> (skóre, životy, čas) a <b>hodnotu</b> (7, 3, 60). Název se během hry nemění, hodnota ano. Proměnnou vytvoříš v kategorii <b>Proměnné</b> (oranžová) tlačítkem <b>Vytvoř proměnnou</b>. Zaškrtnutím se na scéně ukáže její <b>ukazatel</b>.</p></div>' +
        K.note('Dávej proměnným výstižné názvy: „skóre“ je lepší než „a“ nebo „proměnná1“.') },
    { title: 'Nastav a změň o',
      html:
        K.vs(['nastav (set) skóre na 0', ['dá do proměnné <b>přesnou</b> hodnotu', 'stará hodnota se zahodí', 'používá se na začátku hry']],
             ['změň (change) skóre o 1', ['<b>přičte</b> k hodnotě číslo', 'o −1 = odečte 1', 'bod za sebraný předmět, ztráta života']]) +
        K.table(['Hodnota před', 'Blok', 'Hodnota po'], [['7', 'nastav skóre na 0', '0'], ['7', 'změň skóre o 1', '8'], ['3', 'změň životy o −1', '2']]) },
    { title: 'Inicializace',
      html:
        '<div class="kn-two">' + K.sb('when flag clicked\nset [skóre] to (0)\nset [životy] to (3)\nforever\n  if <touching [Jablko]?> then\n    change [skóre] by (1)') +
        '<p><b>Inicializace</b> = nastavení počáteční hodnoty na začátku programu. Proměnná si hodnotu pamatuje i po zastavení hry. Kdybys skóre nevynuloval, další hra by začala s body z té minulé. Proto první bloky po vlajce nastavují proměnné.</p></div>' },
    { title: 'Proměnná v podmínce',
      html:
        '<div class="kn-two">' + K.sb('if <(životy) = (0)> then\n  say [Konec hry!]\n  stop [all]') +
        '<p>Hodnotu proměnné použiješ i v podmínce a ve výpočtu: oválný blok s názvem proměnné vložíš do operátoru. Když životy klesnou na 0, hra skončí. Proměnná <b>pro všechny postavy</b> je společná (skóre), proměnná <b>jen pro tuto postavu</b> má každá postava svou.</p></div>' }
  ],
  map: { label: 'Scratch • proměnné', kids: [
    { label: 'Proměnná', kids: [{ label: 'název' }, { label: 'hodnota' }, { label: 'Vytvoř proměnnou' }, { label: 'ukazatel na scéně' }] },
    { label: 'Bloky', kids: [{ label: 'nastav na = přesně' }, { label: 'změň o = přičti' }, { label: 'o −1 = odečti' }] },
    { label: 'Inicializace', kids: [{ label: 'na začátku po vlajce' }, { label: 'skóre na 0' }, { label: 'životy na 3' }] },
    { label: 'Použití', kids: [{ label: 'skóre' }, { label: 'životy' }, { label: 'v podmínce' }, { label: 'pro všechny / jen pro postavu' }] }
  ]},
  quiz: [
    ['Co je proměnná?', '', ['Pojmenované místo, kam program ukládá hodnotu', 'Postava', 'Pozadí', 'Zvuk'], 'Krabička na hodnotu.'],
    ['Co má každá proměnná?', '', ['Název a hodnotu', 'Kostým a zvuk', 'Barvu a tvar', 'Jen číslo'], 'Název + hodnota.'],
    ['Co se během hry mění?', '', ['Hodnota', 'Název', 'Obojí vždy', 'Nic'], 'Název zůstává.'],
    ['Jakou barvu mají bloky proměnných?', '', ['Oranžovou', 'Modrou', 'Fialovou', 'Zelenou'], 'Proměnné jsou oranžové.'],
    ['Jak vytvoříš proměnnou?', '', ['Tlačítkem Vytvoř proměnnou v kategorii Proměnné', 'Nakreslím ji', 'Napíšu ji do bubliny', 'Nejde to'], 'Kategorie Proměnné.'],
    ['Co udělá „nastav skóre na 0“, když je skóre 7?', '', ['Skóre bude 0', 'Skóre bude 7', 'Skóre bude 8', 'Skóre bude −7'], 'Nastav = přesná hodnota.'],
    ['Co udělá „změň skóre o 1“, když je skóre 7?', '', ['Skóre bude 8', 'Skóre bude 1', 'Skóre bude 7', 'Skóre bude 0'], 'Změň = přičti.'],
    ['Jak odečteš jeden život?', '', ['změň životy o −1', 'nastav životy na −1', 'změň životy o 1', 'nastav životy na 1'], 'Záporná změna.'],
    ['Co je inicializace?', '', ['Nastavení počáteční hodnoty na začátku programu', 'Smazání proměnné', 'Zastavení hry', 'Změna kostýmu'], 'Začátek hry.'],
    ['Proč nastavuješ skóre na 0 po kliknutí na vlajku?', '', ['Jinak by nová hra začala s body z minulé', 'Aby se zastavila hra', 'Aby se změnila barva', 'Nemusím'], 'Proměnná si hodnotu pamatuje.'],
    ['Pamatuje si proměnná hodnotu i po zastavení hry?', '', ['Ano', 'Ne', 'Jen skóre', 'Jen v pátek'], 'Proto inicializace.'],
    ['Kolik bodů bude mít hráč po sebrání 3 jablek?', K.sb('set [skóre] to (0)\nrepeat (3)\n  change [skóre] by (1)'), ['3', '0', '1', '4'], '0 + 1 + 1 + 1.'],
    ['Co se stane, když životy klesnou na 0?', K.sb('if <(životy) = (0)> then\n  say [Konec hry!]\n  stop [all]'), ['Postava řekne Konec hry! a vše se zastaví', 'Hra pokračuje', 'Životy se nastaví na 3', 'Nic'], 'Podmínka platí.'],
    ['Co je ukazatel proměnné?', '', ['Okénko na scéně s názvem a hodnotou', 'Šipka myši', 'Kostým', 'Pozadí'], 'Zapne se zaškrtnutím.'],
    ['Který název proměnné je nejlepší?', '', ['skóre', 'a', 'proměnná1', 'x2'], 'Výstižný název.'],
    ['Jak použiješ hodnotu proměnné v podmínce?', '', ['Vložím oválný blok s jejím názvem do operátoru', 'Napíšu ji do bubliny', 'Změním kostým', 'Nejde to'], 'Ovál proměnné.'],
    ['Co je proměnná „pro všechny postavy“?', '', ['Společná pro celý projekt', 'Jen pro jednu postavu', 'Jen pro pozadí', 'Žádná'], 'Např. skóre.'],
    ['Co je proměnná „jen pro tuto postavu“?', '', ['Každá postava má svou vlastní', 'Sdílí ji všechny', 'Je jen na pozadí', 'Je zakázaná'], 'Vlastní hodnota postavy.'],
    ['Kolik bude skóre po: nastav na 10, změň o −3?', '', ['7', '13', '10', '−3'], '10 − 3.'],
    ['Kolik životů na začátku nastavuje tento scénář?', K.sb('when flag clicked\nset [skóre] to (0)\nset [životy] to (3)'), ['3', '0', '1', 'Žádné'], 'Inicializace na 3.']
  ]
});
