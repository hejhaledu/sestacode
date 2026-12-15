/* Knowledge – 9. ročník – Python • seznamy */
window.KN_CONTENT = window.KN_CONTENT || {};
window.KN_CONTENT['python-seznamy'] = K => {
  const c = K.c;
  const boxes = (vals) => '<svg class="kn-fig" style="max-width:380px;margin:0 auto" viewBox="0 0 '+(vals.length * 72 + 20)+' 90" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">' +
    vals.map((v, i) => '<rect x="'+(10 + i * 72)+'" y="20" width="66" height="40" rx="6" fill="'+c.infoSoft+'" stroke="'+c.info+'" stroke-width="2"/>' +
      '<text x="'+(43 + i * 72)+'" y="46" font-size="15" font-weight="700" text-anchor="middle" fill="'+c.text+'">'+v+'</text>' +
      '<text x="'+(43 + i * 72)+'" y="80" font-size="12" text-anchor="middle" fill="'+c.danger+'" font-weight="700">['+i+']</text>').join('') +
    '<text x="10" y="13" font-size="11" fill="'+c.muted+'">body</text></svg>';
  return {
    lead: 'Seznam (list) uloží víc hodnot do jedné proměnné. Místo pěti proměnných pro pět výsledků máš jeden seznam, ke kterému přidáváš a který procházíš cyklem.',
    sections: [
      { title: 'Seznam a prvky',
        html:
          K.code('body = [12, 8, 15, 10]\nprint(body)') + K.out('[12, 8, 15, 10]') +
          '<p><b>Seznam</b> zapíšeš do <b>hranatých závorek</b>, hodnoty oddělíš čárkou. Jednotlivé hodnoty jsou <b>prvky</b>. Seznam může obsahovat čísla, texty i obojí: <code>["Eva", "Petr"]</code>. Prázdný seznam je <code>[]</code>.</p>' },
      { title: 'Index od nuly',
        html: boxes([12, 8, 15, 10]) +
          K.code('print(body[0])    # první prvek\nprint(body[2])    # třetí prvek\nprint(body[-1])   # poslední prvek\nbody[1] = 9       # změna druhého prvku') + K.out('12\n15\n10') +
          '<p>Každý prvek má <b>index</b> = pořadí. <b>Indexuje se od nuly</b>: první prvek má index 0, druhý 1… Záporný index počítá od konce: <code>[-1]</code> je poslední. Index, který neexistuje (<code>body[4]</code> u 4 prvků), skončí chybou <code>IndexError</code>.</p>' },
      { title: 'len() a append()',
        html:
          K.code('body = [12, 8, 15, 10]\nbody.append(7)\nprint(len(body))\nprint(body)') + K.out('5\n[12, 8, 15, 10, 7]') +
          K.table(['Zápis', 'Co udělá'], [['<code>len(body)</code>', 'vrátí <b>počet prvků</b> seznamu'], ['<code>body.append(7)</code>', 'přidá prvek <b>na konec</b> seznamu'], ['<code>body[len(body) - 1]</code>', 'poslední prvek – index o 1 menší než délka']]) },
      { title: 'Průchod seznamem',
        html:
          '<div class="kn-two">' + K.code('body = [12, 8, 15, 10]\nfor b in body:\n    print(b)') + K.code('for i in range(len(body)):\n    print(str(i + 1) + ". kolo:", body[i])') + '</div>' +
          '<p><b>Průchod seznamem</b> = cyklem projdeš prvky po jednom. <code>for b in body:</code> dá do <code>b</code> postupně každý prvek. Když potřebuješ i pořadí, projdi indexy <code>range(len(body))</code>. Výsledky z <code>input()</code> přidáváš do seznamu pomocí <code>append()</code> a na konci je vypíšeš po jednom.</p>' +
          K.code('vysledky = []\nfor i in range(3):\n    v = int(input("Výsledek: "))\n    vysledky.append(v)\nfor v in vysledky:\n    print(v)') }
    ],
    map: { label: 'Python • seznamy', kids: [
      { label: 'Seznam', kids: [{ label: 'list [ ]' }, { label: 'prvky s čárkami' }, { label: 'prázdný []' }] },
      { label: 'Index', kids: [{ label: 'od nuly' }, { label: '[-1] poslední' }, { label: 'IndexError' }, { label: 'změna body[1] = 9' }] },
      { label: 'Funkce', kids: [{ label: 'len() počet' }, { label: 'append() na konec' }] },
      { label: 'Průchod', kids: [{ label: 'for b in body' }, { label: 'range(len(body))' }, { label: 'vypsat po jednom' }] }
    ]},
    quiz: [
      ['Co je seznam (list)?', '', ['Více hodnot v jedné proměnné', 'Jedno číslo', 'Funkce print', 'Chyba'], 'Kolekce hodnot.'],
      ['Jakými závorkami se zapisuje seznam?', '', ['Hranatými [ ]', 'Kulatými ( )', 'Složenými { }', 'Lomenými < >'], '[12, 8, 15].'],
      ['Jak se jmenují jednotlivé hodnoty v seznamu?', '', ['Prvky', 'Indexy', 'Funkce', 'Cykly'], 'Prvky seznamu.'],
      ['Jak zapíšeš prázdný seznam?', '', ['[]', '()', '{}', '""'], 'Prázdné hranaté závorky.'],
      ['Jaký index má první prvek?', '', ['0', '1', '−1', 'Nemá index'], 'Indexuje se od nuly.'],
      ['Co vypíše program?', K.code('body = [12, 8, 15, 10]\nprint(body[2])'), ['15', '8', '12', '10'], 'Index 2 = třetí prvek.'],
      ['Co vypíše program?', K.code('body = [12, 8, 15, 10]\nprint(body[0])'), ['12', '8', '10', 'chybu'], 'Index 0 = první.'],
      ['Co vrátí body[-1]?', K.code('body = [12, 8, 15, 10]'), ['10', '12', '15', 'chybu'], 'Poslední prvek.'],
      ['Co se stane při body[4], když má seznam 4 prvky?', '', ['IndexError', 'Vypíše 10', 'Vypíše 0', 'Přidá prvek'], 'Indexy jsou 0–3.'],
      ['Co udělá body[1] = 9?', K.code('body = [12, 8, 15, 10]\nbody[1] = 9'), ['Změní druhý prvek na 9', 'Přidá 9 na konec', 'Změní první prvek', 'Smaže seznam'], 'Přiřazení do prvku.'],
      ['Co vrátí len(body) pro [12, 8, 15, 10]?', '', ['4', '3', '45', '10'], 'Počet prvků.'],
      ['Co udělá append()?', '', ['Přidá prvek na konec seznamu', 'Smaže první prvek', 'Seřadí seznam', 'Vrátí délku'], 'Přidání na konec.'],
      ['Co vypíše program?', K.code('body = [12, 8]\nbody.append(7)\nprint(body)'), ['[12, 8, 7]', '[7, 12, 8]', '[12, 8]', '[19, 7]'], 'Na konec.'],
      ['Kolik prvků má seznam po append?', K.code('body = [12, 8, 15, 10]\nbody.append(7)\nprint(len(body))'), ['5', '4', '7', '6'], '4 + 1.'],
      ['Jaký index má poslední prvek seznamu délky 5?', '', ['4', '5', '0', '6'], 'Délka − 1.'],
      ['Co dělá for b in body?', '', ['Postupně dá do b každý prvek seznamu', 'Sečte seznam', 'Smaže seznam', 'Vypíše délku'], 'Průchod prvky.'],
      ['Kolik řádků vypíše program?', K.code('for b in [12, 8, 15]:\n    print(b)'), ['3', '1', '0', '15'], 'Jeden řádek na prvek.'],
      ['Jak projdeš seznam, když potřebuješ i pořadí prvku?', '', ['for i in range(len(body))', 'for i in body', 'while True', 'print(body)'], 'Průchod indexy.'],
      ['Jak uložíš tři výsledky z input() do seznamu?', '', ['V cyklu je přidám pomocí append()', 'Každý do nové proměnné a seznam nepotřebuji', 'print()', 'len()'], 'append v cyklu.'],
      ['Může seznam obsahovat texty?', '', ['Ano, např. ["Eva", "Petr"]', 'Ne, jen čísla', 'Jen jeden text', 'Jen bez uvozovek'], 'Libovolné hodnoty.']
    ]
  };
};
