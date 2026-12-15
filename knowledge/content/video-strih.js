/* Knowledge – 8. ročník – Video • střih */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['video-strih'] = K => {
  const c = K.c;
  const tl = '<svg class="kn-fig" style="max-width:600px;margin:0 auto" viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    [0, 5, 10, 15, 20, 25].map((t, i) => '<text x="'+(70 + i * 64)+'" y="12" font-size="10" text-anchor="middle" fill="'+c.muted+'">0:'+String(t).padStart(2, '0')+'</text>').join('') +
    '<text x="0" y="34" font-size="11" fill="'+c.text2+'">Titulky</text><rect x="80" y="22" width="90" height="18" rx="4" fill="'+c.warn+'"/><text x="125" y="35" font-size="10" text-anchor="middle" fill="#fff">Třídíme!</text>' +
    '<text x="0" y="66" font-size="11" fill="'+c.text2+'">Video</text><rect x="70" y="50" width="110" height="26" rx="4" fill="'+c.info+'"/><rect x="183" y="50" width="70" height="26" rx="4" fill="'+c.info+'"/><rect x="256" y="50" width="120" height="26" rx="4" fill="'+c.info+'"/>' +
    '<rect x="172" y="50" width="22" height="26" fill="'+c.purple+'" opacity=".8"/><text x="183" y="92" font-size="10" text-anchor="middle" fill="'+c.purple+'">přechod</text>' +
    '<text x="0" y="120" font-size="11" fill="'+c.text2+'">Hudba</text><rect x="70" y="106" width="306" height="22" rx="4" fill="'+c.accent+'" opacity=".75"/>' +
    '<line x1="210" y1="18" x2="210" y2="140" stroke="'+c.danger+'" stroke-width="2"/><text x="214" y="146" font-size="10" fill="'+c.danger+'">přehrávací hlava</text></svg>';
  return {
    lead: 'Střihem poskládáš natočené záběry do příběhu: vybereš nejlepší části, seřadíš je, přidáš titulky a hudbu a výsledek uložíš jako video.',
    sections: [
      { title: 'Klip a časová osa',
        html: tl +
          K.terms([
            ['Klip', 'jeden kus videa, zvuku nebo obrázku na časové ose'],
            ['Časová osa', 'pás, kde klipy leží za sebou zleva doprava v čase; víc stop nad sebou'],
            ['Stopa', 'řádek časové osy: video, titulky, hudba; horní stopa překrývá spodní'],
            ['Přehrávací hlava', 'svislá čára, ukazuje, kde se právě přehrává']
          ]) },
      { title: 'Střih a ořez',
        html:
          K.vs(['Ořez (trim)', ['zkrátí klip na začátku nebo konci', 'tažením okraje klipu', 'odstraní „ehm“, třesení na začátku']], ['Střih (split)', ['rozdělí klip na dva v místě přehrávací hlavy', 'prostřední část pak smažeš', 'klávesa S nebo ikona nůžek v mnoha programech']]) +
          '<p>Střih je <b>nedestruktivní</b>: původní soubor z telefonu se nezmění, program jen pamatuje, kterou část použít. Dobrý střih je <b>krátký</b> – záběr trvá tak dlouho, aby divák pochopil, co vidí, většinou 2 až 6 sekund.</p>' },
      { title: 'Přechody, titulky, zvuk',
        html:
          K.cards([
            ['⇄', 'Přechod', 'efekt mezi dvěma klipy (prolínačka, setmění). Používej střídmě, většinou stačí obyčejný střih.'],
            ['T', 'Titulky', 'text v obraze: název, jméno mluvčího, popisky. Dost velké, kontrastní a dost dlouho na přečtení.'],
            ['♪', 'Zvuková stopa', 'hudba nebo komentář. Hudba pod řečí se ztiší, aby šlo rozumět.']
          ]) +
          K.note('Hudbu z internetu nepoužívej bez licence. Bezpečné jsou knihovny volné hudby přímo ve střihovém programu.', 'warn') },
      { title: 'Export MP4',
        html:
          K.steps([['Přehraj celé', 'kontrola'], ['Export', 'Dokončit video / Exportovat'], ['MP4', 'H.264'], ['Rozlišení', '1080p'], ['Zkontroluj soubor', 'pusť ho celý']]) +
          '<p><b>Export</b> (render) vytvoří z projektu jeden video soubor. Nejpoužívanější formát je <b>MP4</b>, přehraje ho každý telefon i počítač. Projekt střihu (např. soubor Clipchampu) není video – bez exportu ho jinde nepřehraješ. Po exportu si video <b>pusť celé</b>: zkontroluj zvuk, titulky a konec.</p>' }
    ],
    map: { label: 'Video • střih', kids: [
      { label: 'Časová osa', kids: [{ label: 'klip' }, { label: 'stopy' }, { label: 'přehrávací hlava' }] },
      { label: 'Úpravy', kids: [{ label: 'ořez = zkrátit' }, { label: 'střih = rozdělit' }, { label: 'nedestruktivní' }, { label: 'záběr 2–6 s' }] },
      { label: 'Doplňky', kids: [{ label: 'přechod střídmě' }, { label: 'titulky čitelné' }, { label: 'hudba s licencí' }] },
      { label: 'Export', kids: [{ label: 'MP4' }, { label: '1080p' }, { label: 'projekt ≠ video' }, { label: 'zkontrolovat' }] }
    ]},
    quiz: [
      ['Co je klip?', '', ['Jeden kus videa, zvuku nebo obrázku na časové ose', 'Celé hotové video', 'Program na střih', 'Titulek'], 'Klip = díl.'],
      ['Co je časová osa?', '', ['Pás, kde klipy leží za sebou v čase', 'Seznam souborů', 'Exportní formát', 'Hudba'], 'Osa času.'],
      ['Co je stopa?', '', ['Řádek časové osy, např. video, titulky, hudba', 'Jeden snímek', 'Přechod', 'Export'], 'Více stop nad sebou.'],
      ['Která stopa je v obraze vidět, když se překrývají?', '', ['Horní', 'Spodní', 'Žádná', 'Obě průhledně'], 'Horní překrývá spodní.'],
      ['Co ukazuje přehrávací hlava?', '', ['Kde se právě přehrává', 'Konec videa', 'Hlasitost', 'Titulky'], 'Svislá čára.'],
      ['Co je ořez (trim)?', '', ['Zkrácení klipu na začátku nebo konci', 'Rozdělení klipu na dva', 'Přidání hudby', 'Export'], 'Tažením okraje.'],
      ['Co je střih (split)?', '', ['Rozdělení klipu na dva v místě přehrávací hlavy', 'Zkrácení okraje', 'Smazání projektu', 'Titulek'], 'Rozdělit.'],
      ['Jak odstraníš kus uprostřed klipu?', '', ['Dvakrát střihnu a prostřední část smažu', 'Ořežu začátek', 'Přidám přechod', 'Exportuji'], 'Split + smazat.'],
      ['Změní střih původní soubor z telefonu?', '', ['Ne, střih je nedestruktivní', 'Ano, smaže ho', 'Ano, zkrátí ho', 'Přepíše ho'], 'Originál zůstává.'],
      ['Jak dlouho většinou trvá jeden záběr v dobrém střihu?', '', ['2 až 6 sekund', '1 minutu', '10 minut', '0,1 sekundy'], 'Krátké záběry.'],
      ['Co je přechod?', '', ['Efekt mezi dvěma klipy', 'Titulek', 'Hudba', 'Export'], 'Prolínačka, setmění.'],
      ['Jak často používat přechody?', '', ['Střídmě, většinou stačí obyčejný střih', 'Mezi každým klipem jiný', 'Nikdy', 'Co nejvíc'], 'Méně je víc.'],
      ['Jaké mají být titulky?', '', ['Dost velké, kontrastní a dost dlouho na přečtení', 'Drobné a rychlé', 'Bez kontrastu', 'Jen v angličtině'], 'Čitelnost.'],
      ['Co uděláš s hudbou, když někdo mluví?', '', ['Ztlumím ji', 'Zesílím ji', 'Nechám stejně', 'Smažu řeč'], 'Řeč musí být slyšet.'],
      ['Jakou hudbu můžeš použít?', '', ['S licencí, např. z knihovny ve střihovém programu', 'Jakoukoli z internetu', 'Písničku z rádia', 'Cizí video'], 'Autorská práva.'],
      ['Co je export?', '', ['Vytvoření jednoho video souboru z projektu', 'Otevření projektu', 'Smazání klipu', 'Přidání titulků'], 'Render.'],
      ['Jaký formát videa je nejpoužívanější?', '', ['MP4', 'DOCX', 'PNG', 'XLSX'], 'MP4 přehraje vše.'],
      ['Je projekt střihu video?', '', ['Ne, bez exportu ho jinde nepřehraju', 'Ano', 'Jen na telefonu', 'Jen v Teams'], 'Projekt ≠ video.'],
      ['Co uděláš po exportu?', '', ['Pustím video celé a zkontroluji ho', 'Smažu ho', 'Hned ho pošlu bez kontroly', 'Nic'], 'Kontrola výsledku.'],
      ['Jak zkrátíš záběr, kde se na začátku třese kamera?', '', ['Ořežu začátek klipu', 'Přidám přechod', 'Zesílím hudbu', 'Exportuji ho'], 'Trim začátku.']
    ]
  };
};
