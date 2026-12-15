/* Knowledge – 5. ročník – Canva • první návrh */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['canva-prvni-navrh'] = K => {
  const poster = (good) => '<div style="width:160px;height:226px;border-radius:6px;padding:14px;display:flex;flex-direction:column;gap:8px;margin:0 auto;' +
    (good ? 'background:#0B3D2E;color:#fff' : 'background:#F6E58D;color:#F9CA24') + ';font-family:Inter,sans-serif;border:1px solid var(--border)">' +
    '<div style="font-size:'+(good ? 22 : 13)+'px;font-weight:800;line-height:1.1">Školní jarmark</div>' +
    '<div style="font-size:'+(good ? 15 : 11)+'px;font-weight:700;'+(good ? 'background:#F9CA24;color:#0B3D2E;padding:4px 6px;border-radius:4px' : '')+'">pátek 12. 5. · 15:00</div>' +
    '<div style="font-size:'+(good ? 13 : 10)+'px">'+(good ? 'tělocvična ZŠ' : 'v tělocvičně naší školy, přijďte všichni, budou dobroty a hry a soutěže')+'</div>' +
    '<div style="margin-top:auto;height:'+(good ? 60 : 30)+'px;border-radius:6px;background:'+(good ? '#1F7A33' : '#F0932B')+'"></div></div>';
  return {
    lead: 'Canva je online nástroj na grafiku. Z hotové šablony rychle vytvoříš plakát, pozvánku nebo obrázek na web.',
    sections: [
      { title: 'Šablona a formát',
        html:
          '<p><b>Formát</b> je velikost a tvar návrhu: plakát A4, příspěvek na Instagram (čtverec), prezentace (široký obdélník). Vyber ho jako první, později se mění těžko. <b>Šablona</b> je hotový návrh, který si upravíš: vyměníš texty, barvy a obrázky.</p>' +
          K.steps([['Vytvořit návrh', 'zvol formát'], ['Šablona', 'vyber vlevo'], ['Uprav', 'texty, barvy, obrázky'], ['Sdílet → Stáhnout', 'PNG nebo PDF']]) },
      { title: 'Textové pole, prvek, pozadí',
        html:
          K.cards([
            ['T', 'Textové pole', 'Rámeček s textem. Dvojklikem do něj píšeš, nahoře měníš písmo, velikost a barvu.'],
            ['◆', 'Prvek', 'Tvar, čára, ikona, ilustrace nebo fotka z nabídky Prvky.'],
            ['▦', 'Pozadí', 'Barva nebo obrázek pod vším ostatním.']
          ]) +
          '<p><b>Vrstvy</b>: prvky leží na sobě jako papíry na stole. Co přidáš později, je navrchu. Pořadí změníš přes <b>Umístit</b> (Dopředu / Dozadu). Když se text schová pod obrázek, posuň ho dopředu.</p>' },
      { title: 'Plakát, na kterém se nic neztratí',
        html:
          '<div class="kn-two">' + '<div style="text-align:center">' + poster(false) + '<b style="color:var(--danger)">špatně</b></div>' + '<div style="text-align:center">' + poster(true) + '<b style="color:var(--ok)">dobře</b></div>' + '</div>' +
          K.table(['Pravidlo', 'Proč'], [
            ['<b>Kontrast</b> – světlý text na tmavém pozadí nebo naopak', 'žlutý text na žlutém pozadí nikdo nepřečte'],
            ['nejdůležitější je <b>největší</b>', 'název akce, čas a místo musí být vidět z dálky'],
            ['<b>málo textu</b>', 'plakát se čte za pár vteřin v chodbě'],
            ['nejvýš <b>2 písma</b>', 'víc písem působí neuspořádaně']
          ]) },
      { title: 'Export',
        html:
          '<p>Hotový návrh uložíš do počítače přes <b>Sdílet → Stáhnout</b>. Vybereš typ souboru: <b>PNG</b> na obrazovku nebo web, <b>PDF pro tisk</b> na tiskárně. Canva návrh sama průběžně ukládá do tvého účtu, takže se k němu můžeš vrátit a upravit ho.</p>' }
    ],
    map: { label: 'Canva • první návrh', kids: [
      { label: 'Začátek', kids: [{ label: 'formát' }, { label: 'šablona' }] },
      { label: 'Části', kids: [{ label: 'textové pole' }, { label: 'prvek' }, { label: 'pozadí' }, { label: 'vrstvy' }] },
      { label: 'Dobrý plakát', kids: [{ label: 'kontrast' }, { label: 'čas a místo velké' }, { label: 'málo textu' }, { label: 'max 2 písma' }] },
      { label: 'Export', kids: [{ label: 'Sdílet → Stáhnout' }, { label: 'PNG pro web' }, { label: 'PDF pro tisk' }] }
    ]},
    quiz: [
      ['Co je formát návrhu v Canvě?', '', ['Velikost a tvar návrhu, např. plakát A4', 'Barva písma', 'Druh fotky', 'Jméno souboru'], 'Formát = rozměry.'],
      ['Co vybereš jako první?', '', ['Formát', 'Barvu textu', 'Export', 'Vrstvy'], 'Formát se později mění těžko.'],
      ['Co je šablona?', '', ['Hotový návrh, který si upravím', 'Prázdný papír', 'Druh písma', 'Soubor PDF'], 'Šablona = předloha.'],
      ['Jak napíšeš do textového pole?', '', ['Dvojklikem do něj', 'Přetažením na pozadí', 'Klávesou Delete', 'Exportem'], 'Dvojklik a píšeš.'],
      ['Co je prvek?', '', ['Tvar, čára, ikona, ilustrace nebo fotka', 'Jen text', 'Formát', 'Export'], 'Prvky jsou v nabídce Prvky.'],
      ['Co je pozadí?', '', ['Barva nebo obrázek pod vším ostatním', 'Nejvyšší vrstva', 'Textové pole', 'Export'], 'Pozadí je nejspodnější.'],
      ['Který prvek je navrchu?', '', ['Ten, který jsem přidal později', 'Ten nejmenší', 'Vždy text', 'Vždy pozadí'], 'Později přidané leží nahoře.'],
      ['Text se schoval pod obrázek. Co uděláš?', '', ['Umístit → posunu text dopředu', 'Smažu pozadí', 'Změním formát', 'Exportuji'], 'Změníš pořadí vrstev.'],
      ['Co je kontrast?', '', ['Výrazný rozdíl mezi barvou textu a pozadí', 'Velikost plakátu', 'Počet písem', 'Typ souboru'], 'Kontrast zlepší čitelnost.'],
      ['Který text bude špatně čitelný?', '', ['Žlutý text na žlutém pozadí', 'Bílý text na tmavě zeleném pozadí', 'Černý text na bílém', 'Tmavý text na světlém'], 'Chybí kontrast.'],
      ['Co má být na plakátu akce největší?', '', ['Název akce, čas a místo', 'Jméno autora plakátu', 'Malá ikonka', 'Dlouhý popis'], 'Nejdůležitější je největší.'],
      ['Kolik textu má mít plakát?', '', ['Málo, čte se za pár vteřin', 'Co nejvíc', 'Celý referát', 'Žádný'], 'Plakát se čte rychle.'],
      ['Kolik písem použiješ nejvýš?', '', ['2', '5', '10', 'Co nejvíc'], 'Víc písem působí neuspořádaně.'],
      ['Jak stáhneš hotový návrh?', '', ['Sdílet → Stáhnout', 'Ctrl + D', 'Pravým tlačítkem na pozadí', 'Nejde to'], 'Stažení je pod Sdílet.'],
      ['V jakém formátu stáhneš plakát pro tisk?', '', ['PDF pro tisk', 'MP4', 'MP3', 'DOCX'], 'Na tisk je PDF.'],
      ['V jakém formátu stáhneš obrázek na web?', '', ['PNG', 'PDF pro tisk', 'MP3', 'SVG z Wordu'], 'Na obrazovku stačí PNG.'],
      ['Musíš návrh v Canvě ručně ukládat, abys o něj nepřišel?', '', ['Ne, Canva ho průběžně ukládá do mého účtu', 'Ano, každou minutu', 'Nejde uložit', 'Jen exportem'], 'Návrh je uložený v účtu.'],
      ['Jak změníš pořadí vrstev?', '', ['Přes Umístit (Dopředu / Dozadu)', 'Změnou formátu', 'Exportem', 'Smazáním pozadí'], 'Umístit mění vrstvy.'],
      ['Kde najdeš ikony a tvary?', '', ['V nabídce Prvky', 'V exportu', 'V nabídce Sdílet', 'V koši'], 'Prvky obsahují tvary a ilustrace.'],
      ['Proč má plakát mít čas a místo velkým písmem?', '', ['Aby byly vidět z dálky', 'Aby se vešel další text', 'Kvůli exportu', 'Nemá to význam'], 'Kolemjdoucí je musí přečíst rychle.']
    ]
  };
};
