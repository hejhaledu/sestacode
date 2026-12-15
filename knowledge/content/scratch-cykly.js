/* Knowledge – 5. ročník – Scratch • cykly */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['scratch-cykly'] = K => ({
  lead: 'Když se má něco opakovat, nemusíš skládat stejné bloky pod sebe. Použiješ cyklus: blok, který jiné bloky zopakuje.',
  sections: [
    { title: 'Proč cyklus',
      html:
        '<div class="kn-two">' + K.sb('when flag clicked\nmove (10) steps\nmove (10) steps\nmove (10) steps\nmove (10) steps') +
        K.sb('when flag clicked\nrepeat (4)\n  move (10) steps') + '</div>' +
        '<p>Oba scénáře udělají totéž. Ten vpravo je kratší, přehlednější a snadno ho změníš: místo 4 napíšeš 40. Cyklus má tvar písmene <b>C</b> a bloky uvnitř se nazývají <b>tělo cyklu</b>.</p>' },
    { title: 'Opakuj a opakuj stále',
      html:
        K.vs(['opakuj 10 (repeat)', ['tělo zopakuje přesně tolikrát, kolik je číslo', 'potom program pokračuje blokem <b>pod</b> cyklem', 'má spodní „zobáček“, dá se pod něj připojit další blok']],
             ['opakuj stále (forever)', ['tělo opakuje pořád dokola', 'skončí až červeným tlačítkem STOP', 'dole je rovný, pod něj už nic nepřipojíš']]) +
        K.note('Bloky pod „opakuj stále“ by se nikdy neprovedly, proto je Scratch pod něj ani nedovolí připojit.') },
    { title: 'Animace pomocí kostýmů',
      html:
        '<div class="kn-two">' + K.sb('when flag clicked\nrepeat (10)\n  move (10) steps\n  next costume\n  wait (0.2) seconds') +
        '<p><b>Kostým</b> je jeden vzhled postavy. Kocour má dva kostýmy s různě nakročenýma nohama. Když je v cyklu střídáš blokem <b>další kostým</b>, vypadá to, že kocour jde. <b>Prodleva</b> (čekej 0,2 s) zpomalí cyklus, aby bylo střídání vidět.</p></div>' +
        K.steps([['Krok', 'posuň se o 10'], ['Kostým', 'další kostým'], ['Prodleva', 'čekej 0,2 s'], ['Znovu', 'od začátku těla']]) },
    { title: 'Kdy cyklus skončí',
      html:
        K.table(['Scénář', 'Kolikrát proběhne tělo', 'Kdy skončí'], [
          ['opakuj 5', '5×', 'po pátém opakování, pak jde dál pod cyklus'],
          ['opakuj stále', 'pořád', 'až po kliknutí na STOP'],
          ['opakuj 3 a uvnitř opakuj 2', '3 × 2 = 6× vnitřní blok', 'po třetím průchodu vnějšího cyklu']
        ]) +
        '<p>Cyklus může být i <b>uvnitř</b> jiného cyklu. Vnitřní se pak provede celý při každém průchodu vnějšího.</p>' }
  ],
  remember: ['Cyklus = blok ve tvaru C, opakuje bloky uvnitř (tělo cyklu).', 'opakuj 10 skončí po 10 opakováních, opakuj stále jen tlačítkem STOP.', 'Střídání kostýmů v cyklu + prodleva = animace.'],
  map: { label: 'Scratch • cykly', kids: [
    { label: 'Cyklus', kids: [{ label: 'tvar C' }, { label: 'tělo cyklu' }, { label: 'kratší program' }] },
    { label: 'opakuj N', kids: [{ label: 'přesně N krát' }, { label: 'pak pokračuje dál' }] },
    { label: 'opakuj stále', kids: [{ label: 'pořád dokola' }, { label: 'konec tlačítkem STOP' }, { label: 'pod něj nic' }] },
    { label: 'Animace', kids: [{ label: 'další kostým' }, { label: 'prodleva čekej' }, { label: 'chůze postavy' }] }
  ]},
  quiz: [
    ['K čemu slouží cyklus?', '', ['K opakování bloků', 'Ke smazání postavy', 'Ke změně pozadí', 'K uložení projektu'], 'Cyklus opakuje.'],
    ['Jaký tvar má blok cyklu?', '', ['Písmene C', 'Kolečka', 'Kloboučku', 'Šestiúhelníku'], 'Bloky se vkládají dovnitř C.'],
    ['Jak se jmenují bloky uvnitř cyklu?', '', ['Tělo cyklu', 'Hlava cyklu', 'Kostým', 'Pozadí'], 'Uvnitř je tělo cyklu.'],
    ['Kolikrát se provede tělo v bloku „opakuj 10“?', K.sb('repeat (10)\n  move (5) steps'), ['10krát', '1krát', 'Pořád', '5krát'], 'Číslo určuje počet opakování.'],
    ['Kolik kroků celkem ujde postava?', K.sb('repeat (4)\n  move (10) steps'), ['40', '10', '4', '14'], '4 × 10 = 40.'],
    ['Kdy skončí „opakuj stále“?', '', ['Až po kliknutí na STOP', 'Po 10 opakováních', 'Po jednom průchodu', 'Hned'], 'Forever běží pořád.'],
    ['Proč nejde pod „opakuj stále“ připojit blok?', '', ['Nikdy by se neprovedl', 'Je to zakázaná barva', 'Scratch je pomalý', 'Jde to vždy'], 'Cyklus nikdy neskončí.'],
    ['Co se stane po skončení „opakuj 5“?', '', ['Program pokračuje blokem pod cyklem', 'Program začne znovu', 'Postava zmizí', 'Nic už se neprovede'], 'Pak jde dál.'],
    ['Co je kostým?', '', ['Jeden vzhled postavy', 'Pozadí scény', 'Zvuk', 'Druh cyklu'], 'Postava může mít víc kostýmů.'],
    ['Co udělá blok „další kostým“?', '', ['Přepne postavu na další vzhled', 'Posune postavu', 'Zopakuje cyklus', 'Změní pozadí'], 'Střídání kostýmů = animace.'],
    ['Jak vytvoříš chůzi kocoura?', '', ['V cyklu střídám kostýmy a posouvám ho', 'Změním pozadí', 'Smažu kostým', 'Použiji jen jeden blok pohybu'], 'Kostýmy + pohyb v cyklu.'],
    ['K čemu je v animaci prodleva (čekej 0,2 s)?', '', ['Aby bylo střídání kostýmů vidět', 'Aby se program zastavil', 'Aby postava zmizela', 'K ničemu'], 'Bez pauzy je to moc rychlé.'],
    ['Proč je cyklus lepší než stejné bloky pod sebou?', '', ['Program je kratší a snadno se změní počet', 'Je barevnější', 'Je pomalejší', 'Není lepší'], 'Změníš jen číslo.'],
    ['Kolikrát se provede vnitřní blok? opakuj 3, uvnitř opakuj 2', K.sb('repeat (3)\n  repeat (2)\n    next costume'), ['6krát', '5krát', '3krát', '2krát'], '3 × 2 = 6.'],
    ['Může být cyklus uvnitř jiného cyklu?', '', ['Ano', 'Ne', 'Jen opakuj stále', 'Jen u pozadí'], 'Cykly se dají vnořit.'],
    ['Kdy se provede vnitřní cyklus?', '', ['Celý při každém průchodu vnějšího', 'Jen jednou na konci', 'Nikdy', 'Jen na začátku'], 'Vnitřní cyklus jde celý pokaždé.'],
    ['Jak se anglicky jmenuje „opakuj stále“?', '', ['forever', 'repeat', 'wait', 'move'], 'forever = navždy.'],
    ['Který cyklus použiješ, aby se postava točila, dokud hra běží?', '', ['opakuj stále', 'opakuj 1', 'žádný', 'čekej'], 'Má běžet pořád.'],
    ['Jak změníš, aby postava udělala 40 kroků místo 4?', K.sb('repeat (4)\n  move (10) steps'), ['Přepíšu 4 na 40 v opakuj', 'Přidám 36 bloků', 'Smažu cyklus', 'Změním kostým'], 'Stačí změnit číslo.'],
    ['Který blok má dole rovný konec bez zobáčku?', '', ['opakuj stále', 'opakuj 10', 'posuň se o 10 kroků', 'další kostým'], 'Pod forever nic nepřipojíš.']
  ]
});
