/* Knowledge – 6. ročník – Scratch • podmínky */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['scratch-podminky'] = K => ({
  lead: 'Program nemusí dělat pořád totéž. Podmínkou se zeptá, jestli něco platí, a podle odpovědi zvolí, co udělá dál.',
  sections: [
    { title: 'Podmínka: pravda, nebo nepravda',
      html:
        '<p><b>Podmínka</b> je otázka, na kterou je odpověď jen <b>pravda</b> (ano, platí) nebo <b>nepravda</b> (ne, neplatí). Ve Scratchi mají podmínky tvar <b>šestiúhelníku</b> a vkládají se do bloků „když“.</p>' +
        K.cards([
          ['?', 'dotýká se barvy černá?', 'pravda, když postava stojí na černé cestě'],
          ['?', 'klávesa mezerník stisknuta?', 'pravda, jen když držíš mezerník'],
          ['?', '(skóre) > (10)', 'pravda, když je skóre větší než 10']
        ]) },
    { title: 'Když – jinak: větvení',
      html:
        '<div class="kn-two">' + K.sb('when flag clicked\nforever\n  if <touching color [černá]?> then\n    say [Jsem na cestě]\n  else\n    say [Ztratil jsem se!]') +
        '<div>' + K.flow({ cond: 'na cestě?', yes: 'Jsem na cestě', no: 'Ztratil jsem se!' }) + '</div></div>' +
        '<p><b>Když … pak</b> (if) provede bloky uvnitř jen tehdy, když podmínka platí. <b>Když … pak … jinak</b> (if-else) má dvě větve: horní pro pravdu, dolní pro nepravdu. Vždy se provede <b>právě jedna</b> z nich. Tomu se říká <b>větvení</b> programu.</p>' },
    { title: 'Proč je podmínka v cyklu',
      html:
        '<p>Blok „když“ se zeptá jen <b>jednou</b> – ve chvíli, kdy na něj program dojde. Kdyby nebyl v cyklu, postava by stav zkontrolovala jen na začátku. Proto se podmínka, která má hlídat hru, vkládá do <b>opakuj stále</b>: zeptá se mnohokrát za sekundu.</p>' +
        K.note('Častá chyba: „když stisknuta klávesa“ bez cyklu. Program se zeptá jednou hned po spuštění, klávesa ještě není stisknutá, a dál se už nikdy neptá.', 'warn') },
    { title: 'Opakuj, dokud nenastane',
      html:
        '<div class="kn-two">' + K.sb('when flag clicked\ngo to x: (-200) y: (0)\nrepeat until <touching [Cíl]?>\n  move (5) steps\nsay [Jsem v cíli!]') +
        '<p><b>Opakuj, dokud nenastane</b> (repeat until) je cyklus s podmínkou. Opakuje tělo, <b>dokud je podmínka nepravda</b>. Jakmile se stane pravdou (postava se dotkne cíle), cyklus skončí a program pokračuje blokem pod ním.</p></div>' }
  ],
  remember: ['Podmínka = šestiúhelník, odpověď pravda nebo nepravda.', 'když–jinak: provede se právě jedna větev.', 'Hlídání ve hře patří do opakuj stále. Opakuj dokud nenastane končí, když podmínka začne platit.'],
  map: { label: 'Scratch • podmínky', kids: [
    { label: 'Podmínka', kids: [{ label: 'šestiúhelník' }, { label: 'pravda / nepravda' }, { label: 'dotyk, klávesa, porovnání' }] },
    { label: 'Když', kids: [{ label: 'když … pak' }, { label: 'jen když platí' }] },
    { label: 'Když – jinak', kids: [{ label: 'dvě větve' }, { label: 'právě jedna se provede' }, { label: 'větvení' }] },
    { label: 'S cyklem', kids: [{ label: 'v opakuj stále' }, { label: 'opakuj dokud nenastane' }, { label: 'konec při pravdě' }] }
  ]},
  quiz: [
    ['Jaké odpovědi může mít podmínka?', '', ['Pravda, nebo nepravda', 'Libovolné číslo', 'Text', 'Barvu'], 'Podmínka je ano/ne.'],
    ['Jaký tvar mají podmínky ve Scratchi?', '', ['Šestiúhelník', 'Kroužek', 'Písmeno C', 'Klobouček'], 'Šestiúhelníky se vkládají do „když“.'],
    ['Kdy je pravda podmínka „dotýká se barvy černá?“', '', ['Když postava stojí na černé', 'Vždy', 'Nikdy', 'Když je stisknutá klávesa'], 'Dotyk barvy.'],
    ['Co udělá blok „když … pak“?', '', ['Provede bloky uvnitř jen, když podmínka platí', 'Opakuje bloky pořád', 'Provede je vždy', 'Smaže je'], 'If = jen při pravdě.'],
    ['Kolik větví má „když … pak … jinak“?', '', ['Dvě', 'Jednu', 'Tři', 'Žádnou'], 'Pravda a nepravda.'],
    ['Kolik větví se v „když–jinak“ provede?', '', ['Právě jedna', 'Obě', 'Žádná', 'Náhodně'], 'Buď horní, nebo dolní.'],
    ['Kdy se provede větev „jinak“?', '', ['Když podmínka neplatí', 'Když podmínka platí', 'Vždy', 'Nikdy'], 'Jinak = nepravda.'],
    ['Co je větvení?', '', ['Program se podle podmínky rozhodne mezi různými kroky', 'Opakování', 'Kreslení stromu', 'Posloupnost'], 'Větvení = rozhodování.'],
    ['Co postava řekne, když stojí na černé cestě?', K.sb('if <touching color [černá]?> then\n  say [Jsem na cestě]\nelse\n  say [Ztratil jsem se!]'), ['Jsem na cestě', 'Ztratil jsem se!', 'Obojí', 'Nic'], 'Podmínka platí → horní větev.'],
    ['Co postava řekne, když stojí na zelené trávě?', K.sb('if <touching color [černá]?> then\n  say [Jsem na cestě]\nelse\n  say [Ztratil jsem se!]'), ['Ztratil jsem se!', 'Jsem na cestě', 'Obojí', 'Nic'], 'Podmínka neplatí → jinak.'],
    ['Kolikrát se zeptá blok „když“ bez cyklu?', '', ['Jednou, když na něj program dojde', 'Pořád', 'Desetkrát', 'Nikdy'], 'Jen jednou.'],
    ['Proč dáváš podmínku do „opakuj stále“?', '', ['Aby se program ptal pořád dokola', 'Aby se ptal jen jednou', 'Aby se zastavil', 'Kvůli barvě'], 'Hlídání musí být v cyklu.'],
    ['Proč nefunguje „když stisknuta klávesa“ bez cyklu?', '', ['Program se zeptá jen na začátku, klávesa ještě není stisknutá', 'Klávesy ve Scratchi nefungují', 'Chybí barva', 'Funguje vždy'], 'Jednou a dost.'],
    ['Co je „opakuj, dokud nenastane“?', '', ['Cyklus s podmínkou', 'Podmínka bez cyklu', 'Událost', 'Kostým'], 'Repeat until.'],
    ['Dokdy opakuje „opakuj, dokud nenastane“ tělo?', '', ['Dokud je podmínka nepravda', 'Dokud je podmínka pravda', 'Pořád', 'Jednou'], 'Skončí při pravdě.'],
    ['Co se stane, když se postava dotkne cíle?', K.sb('repeat until <touching [Cíl]?>\n  move (5) steps\nsay [Jsem v cíli!]'), ['Cyklus skončí a postava řekne „Jsem v cíli!“', 'Postava jde dál', 'Program začne znovu', 'Nic'], 'Podmínka začne platit.'],
    ['Kdy je pravda „(skóre) > (10)“, když je skóre 12?', '', ['Je pravda', 'Je nepravda', 'Nedá se říct', 'Je to chyba'], '12 je větší než 10.'],
    ['Jak se anglicky jmenuje blok „když … pak … jinak“?', '', ['if-else', 'forever', 'repeat', 'broadcast'], 'if-else.'],
    ['Do čeho se vkládají šestiúhelníkové podmínky?', '', ['Do bloků „když“ a „opakuj dokud“', 'Do pohybu', 'Do kostýmů', 'Do pozadí'], 'Podmínky patří do rozhodovacích bloků.'],
    ['Co udělá program, když podmínka v „když … pak“ neplatí?', '', ['Přeskočí bloky uvnitř a jde dál', 'Zastaví se', 'Provede je dvakrát', 'Spadne'], 'Bez „jinak“ se nic neprovede.']
  ]
});
