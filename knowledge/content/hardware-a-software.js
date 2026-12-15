/* Knowledge – 4. ročník – Hardware a software */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['hardware-a-software'] = K => ({
  lead: 'Počítač má dvě části: věci, na které si sáhneš, a programy, které v něm běží. Jedno bez druhého nefunguje.',
  sections: [
    { title: 'Hardware a software',
      html:
        K.vs(['Hardware = „železo“', ['všechno, na co si <b>sáhneš</b>', 'monitor, klávesnice, myš, tiskárna, reproduktory', 'části uvnitř počítače']],
             ['Software = programy', ['na software si <b>nesáhneš</b>, běží v počítači', 'operační systém Windows', 'aplikace: Word, Malování, prohlížeč, hry']]) +
        K.note('Pomůcka: když to můžeš upustit na zem, je to hardware. Když to musíš nainstalovat nebo spustit, je to software.') },
    { title: 'Vstup a výstup',
      html:
        '<p>Některé části hardwaru do počítače informace <b>posílají</b> (vstupní zařízení), jiné je od počítače <b>dostávají</b> a ukazují (výstupní zařízení).</p>' +
        K.chain([['Vstup', 'klávesnice, myš, mikrofon, kamera'], ['Počítač', 'zpracuje'], ['Výstup', 'monitor, tiskárna, reproduktory']]) +
        K.cards([
          ['vstup', 'Klávesnice', 'Píšeš do počítače písmena a čísla.'],
          ['vstup', 'Myš', 'Ovládáš kurzor a klikáš.'],
          ['výstup', 'Monitor', 'Ukazuje obraz.'],
          ['výstup', 'Tiskárna', 'Vytiskne dokument na papír.'],
          ['výstup', 'Reproduktory', 'Pouštějí zvuk.'],
          ['vstup', 'Mikrofon', 'Nahrává tvůj hlas.']
        ]) },
    { title: 'Operační systém a aplikace',
      html:
        K.chain([['Hardware', 'monitor, myš…'], ['Operační systém', 'Windows'], ['Aplikace', 'Word, Malování, hry']]) +
        '<p><b>Operační systém</b> je hlavní program. Spustí se hned po zapnutí počítače, řídí hardware a umožní spouštět další programy. Ve škole používáme <b>Windows</b>, v telefonech bývá Android nebo iOS.</p>' +
        '<p><b>Aplikace</b> (program) je software pro určitou práci: Word na psaní, Malování na kreslení, prohlížeč na internet. Aplikace běží „nad“ operačním systémem.</p>' }
  ],
  remember: ['Hardware si osaháš, software spustíš.', 'Vstup posílá do počítače (klávesnice, myš), výstup ukazuje (monitor, tiskárna).', 'Operační systém (Windows) řídí počítač a spouští aplikace.'],
  map: { label: 'Hardware a software', kids: [
    { label: 'Hardware', kids: [{ label: 'dá se na něj sáhnout' }, { label: 'monitor' }, { label: 'klávesnice, myš' }, { label: 'tiskárna' }] },
    { label: 'Software', kids: [{ label: 'programy' }, { label: 'nedá se osahat' }, { label: 'instaluje se, spouští' }] },
    { label: 'Vstup a výstup', kids: [{ label: 'vstup: klávesnice, myš' }, { label: 'vstup: mikrofon' }, { label: 'výstup: monitor' }, { label: 'výstup: tiskárna' }] },
    { label: 'Druhy softwaru', kids: [{ label: 'operační systém Windows' }, { label: 'aplikace Word' }, { label: 'aplikace Malování' }] }
  ]},
  quiz: [
    ['Co je hardware?', '', ['Části počítače, na které si sáhneš', 'Programy v počítači', 'Heslo k účtu', 'Internet'], 'Hardware je fyzická část počítače.'],
    ['Co je software?', '', ['Programy, které v počítači běží', 'Monitor a myš', 'Kabely', 'Stůl s počítačem'], 'Software jsou programy.'],
    ['Co z toho je hardware?', '', ['Monitor', 'Word', 'Windows', 'Malování'], 'Monitor si můžeš osahat.'],
    ['Co z toho je software?', '', ['Malování', 'Tiskárna', 'Klávesnice', 'Myš'], 'Malování je program.'],
    ['Je tiskárna hardware, nebo software?', '', ['Hardware', 'Software', 'Ani jedno', 'Obojí'], 'Tiskárna je zařízení, na které si sáhneš.'],
    ['Je Windows hardware, nebo software?', '', ['Software', 'Hardware', 'Kabel', 'Monitor'], 'Windows je operační systém, tedy software.'],
    ['Co je vstupní zařízení?', '', ['Zařízení, které posílá informace do počítače', 'Zařízení, které ukazuje výsledek', 'Program na kreslení', 'Koš'], 'Vstup posílá do počítače.'],
    ['Které zařízení je vstupní?', '', ['Klávesnice', 'Monitor', 'Tiskárna', 'Reproduktory'], 'Klávesnicí píšeš do počítače.'],
    ['Které zařízení je výstupní?', '', ['Monitor', 'Myš', 'Mikrofon', 'Klávesnice'], 'Monitor ukazuje obraz.'],
    ['K čemu je mikrofon?', '', ['Nahrává hlas, je to vstupní zařízení', 'Pouští zvuk', 'Tiskne', 'Ukazuje obraz'], 'Mikrofon posílá zvuk do počítače.'],
    ['Které zařízení pouští zvuk?', '', ['Reproduktory', 'Mikrofon', 'Myš', 'Klávesnice'], 'Reproduktory jsou výstup.'],
    ['Co udělá tiskárna?', '', ['Vytiskne dokument na papír', 'Nahraje hlas', 'Ovládá kurzor', 'Spustí Windows'], 'Tiskárna je výstupní zařízení.'],
    ['Co je operační systém?', '', ['Hlavní program, který řídí počítač a spouští další programy', 'Kabel k monitoru', 'Hra', 'Druh myši'], 'Operační systém je základ softwaru.'],
    ['Který operační systém používáme ve škole?', '', ['Windows', 'Word', 'Malování', 'Tinkercad'], 'Ve škole běží Windows.'],
    ['Kdy se spustí operační systém?', '', ['Hned po zapnutí počítače', 'Až po otevření Wordu', 'Jen při tisku', 'Nikdy'], 'Operační systém startuje jako první.'],
    ['Co je aplikace?', '', ['Program pro určitou práci, např. Word', 'Část monitoru', 'Heslo', 'Vstupní zařízení'], 'Aplikace je program na konkrétní úkol.'],
    ['Ve které aplikaci píšeš text?', '', ['Word', 'Malování', 'Kalkulačka', 'Windows'], 'Na psaní je Word.'],
    ['Jaký operační systém bývá v telefonech?', '', ['Android nebo iOS', 'Word', 'Malování', 'PNG'], 'Telefony mají Android nebo iOS.'],
    ['Podle čeho poznáš hardware?', '', ['Můžu si na něj sáhnout', 'Musím ho nainstalovat', 'Je v nabídce Start', 'Má příponu'], 'Pomůcka: dá se upustit na zem.'],
    ['Funguje počítač bez softwaru?', '', ['Ne, hardware potřebuje programy', 'Ano, bez problémů', 'Jen tiskárna', 'Jen myš'], 'Hardware a software spolupracují.']
  ]
});
