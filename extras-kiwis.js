/* The James NZ — Kiwi Adventures › Prime Ministers of New Zealand and Famous Kiwis (December 2026).
   Short, neutral backgrounds written by The James NZ. */
(function () {
  'use strict';
  var R = import_react, h = jH, useState = R.useState;

  // [number, name, years, party, born–died, background]
  var PMS = [
    [1, 'Henry Sewell', '1856', '—', '1807–1879', 'An English-born lawyer who led New Zealand’s first responsible government in 1856. His ministry lasted only about two weeks, but he later served as colonial treasurer and helped set up the colony’s finances.'],
    [2, 'William Fox', '1856 · 1861–62 · 1869–72 · 1873', '—', '1812–1893', 'Led the government four separate times. A writer and painter as well as a politician, he campaigned for provincial government and supported temperance (less drinking of alcohol).'],
    [3, 'Edward Stafford', '1856–61 · 1865–69 · 1872', '—', '1819–1901', 'Born in Scotland, he was premier three times and the longest-serving leader of the early colony. His governments worked to build a stronger central government for the whole country.'],
    [4, 'Alfred Domett', '1862–63', '—', '1811–1887', 'A poet and friend of the English poet Robert Browning. As premier he dealt with the growing conflict of the New Zealand Wars and later wrote long poems about New Zealand.'],
    [5, 'Frederick Whitaker', '1863–64 · 1882–83', '—', '1812–1891', 'An Auckland lawyer who served as attorney-general many times. His first government was in office during the Waikato War, when large areas of Māori land were confiscated.'],
    [6, 'Frederick Weld', '1864–65', '—', '1823–1891', 'A sheep farmer who pushed for self-reliance — that New Zealand should manage its own defence instead of relying on British troops. Parliament first met in Wellington, the new capital, in 1865 while he was premier.'],
    [7, 'George Waterhouse', '1872–73', '—', '1824–1906', 'Had already been premier of South Australia before coming to New Zealand, making him one of the few people to lead two colonies. His New Zealand ministry was short.'],
    [8, 'Julius Vogel', '1873–75 · 1876', '—', '1835–1899', 'New Zealand’s first Jewish premier. His “Great Public Works” plan borrowed money overseas to build railways, roads and telegraph lines and to bring in thousands of immigrants.'],
    [9, 'Daniel Pollen', '1875–76', '—', '1813–1896', 'Born in Ireland, he was a doctor and Auckland businessman. He led the government for a short time while Julius Vogel was in London.'],
    [10, 'Harry Atkinson', '1876–77 · 1883–84 · 1884 · 1887–91', '—', '1831–1892', 'A Taranaki farmer who was premier four times. The provinces were abolished in 1876, early in his first term, and he proposed one of the world’s first national insurance schemes.'],
    [11, 'Sir George Grey', '1877–79', '—', '1812–1898', 'The only person to serve as both governor and premier of New Zealand. He supported votes for all men and gave his large book collection to the Auckland public library.'],
    [12, 'Sir John Hall', '1879–82', '—', '1824–1907', 'A Canterbury farmer. His government introduced votes for all adult men (1879). Later, as an MP, he presented the women’s suffrage petitions to Parliament that led to women winning the vote in 1893.'],
    [13, 'Sir Robert Stout', '1884 · 1884–87', '—', '1844–1930', 'A lawyer from the Shetland Islands who supported education and women’s rights. After politics he became Chief Justice and helped found what is now Victoria University of Wellington.'],
    [14, 'John Ballance', '1891–93', 'Liberal', '1839–1893', 'Founded the Liberal Party and led the first party-based government. He brought in land and income taxes and supported women’s suffrage, but died in office shortly before women won the vote.'],
    [15, 'Richard Seddon', '1893–1906', 'Liberal', '1845–1906', '“King Dick” is New Zealand’s longest-serving premier. His government made women the first in a self-governing country to vote (1893) and started the old-age pension in 1898. He began using the title “Prime Minister”.'],
    [16, 'William Hall-Jones', '1906', 'Liberal', '1851–1936', 'A builder who became acting leader after Seddon died suddenly in 1906, serving about seven weeks until Joseph Ward returned from overseas.'],
    [17, 'Sir Joseph Ward', '1906–12 · 1928–30', 'Liberal / United', '1856–1930', 'A businessman from Melbourne who grew up in Bluff. New Zealand became a dominion during his first term (1907). He led the country again from 1928 at the start of the Great Depression.'],
    [18, 'Thomas Mackenzie', '1912', 'Liberal', '1853–1930', 'An explorer and farmer who mapped parts of Fiordland. His government lasted only a few months before Reform took office. He later represented New Zealand in London.'],
    [19, 'William Massey', '1912–25', 'Reform', '1856–1925', '“Farmer Bill” led New Zealand through the First World War and the 1918 influenza pandemic. He helped many farmers buy the land they leased, and died in office.'],
    [20, 'Sir Francis Bell', '1925', 'Reform', '1851–1936', 'The first New Zealand-born prime minister. A Wellington lawyer, he led the government for 16 days after Massey died.'],
    [21, 'Gordon Coates', '1925–28', 'Reform', '1878–1943', 'A First World War hero who was decorated for bravery. A modern campaigner, he built roads and power stations and later served in coalition governments during the Depression and the Second World War.'],
    [22, 'George Forbes', '1930–35', 'United / Coalition', '1869–1947', 'A Canterbury farmer who led the country through the worst of the Great Depression. His coalition government cut spending and wages, which was unpopular, and it lost the 1935 election.'],
    [23, 'Michael Joseph Savage', '1935–40', 'Labour', '1872–1940', 'New Zealand’s first Labour prime minister. His government built state houses and created the welfare state, including free health care and social security. He was much loved and died in office.'],
    [24, 'Peter Fraser', '1940–49', 'Labour', '1884–1950', 'Born in Scotland, he led New Zealand through the Second World War. He helped set up the United Nations in 1945 and improved education and Māori welfare.'],
    [25, 'Sir Sidney Holland', '1949–57', 'National', '1893–1961', 'The first National Party prime minister. His government abolished the Legislative Council (Parliament’s upper house) in 1950, so Parliament has had one house since then.'],
    [26, 'Sir Keith Holyoake', '1957 · 1960–72', 'National', '1904–1983', 'A farmer from the Bay of Plenty who led New Zealand through the 1960s. After politics he became Governor-General, the only person to serve as both prime minister and governor-general.'],
    [27, 'Sir Walter Nash', '1957–60', 'Labour', '1882–1968', 'Born in England, he had been finance minister under Savage. He became prime minister at 75 and his government’s 1958 “Black Budget” raised taxes on cars, beer and cigarettes.'],
    [28, 'Sir Jack Marshall', '1972', 'National', '1912–1988', 'A lawyer and Second World War veteran who was prime minister for most of 1972. As a minister he was known for his work protecting New Zealand’s trade with Britain.'],
    [29, 'Norman Kirk', '1972–74', 'Labour', '1923–1974', '“Big Norm” left school at 12 and worked as an engine driver. He sent a navy frigate to protest French nuclear tests at Mururoa and made Waitangi Day (then called New Zealand Day) a national holiday. He died in office.'],
    [30, 'Bill Rowling', '1974–75', 'Labour', '1927–1995', 'A former teacher who took over after Kirk died. His government set up the Waitangi Tribunal in 1975. Later he was New Zealand’s ambassador to the United States.'],
    [31, 'Sir Robert Muldoon', '1975–84', 'National', '1921–1992', '“Rob” Muldoon was also finance minister. He led big energy projects called “Think Big” and a wage and price freeze, and called the snap election of 1984.'],
    [32, 'David Lange', '1984–89', 'Labour', '1942–2005', 'A witty lawyer and great speaker. His government made New Zealand nuclear-free (1987) and made big changes to the economy. He was famous for an Oxford Union debate against nuclear weapons.'],
    [33, 'Sir Geoffrey Palmer', '1989–90', 'Labour', 'born 1942', 'A law professor who worked on New Zealand’s constitution, including the Constitution Act 1986 and the Bill of Rights Act 1990. His government also introduced the law that became the Resource Management Act.'],
    [34, 'Mike Moore', '1990', 'Labour', '1949–2020', 'Prime minister for about eight weeks before the 1990 election. He later became Director-General of the World Trade Organization in Geneva and New Zealand’s ambassador to the United States.'],
    [35, 'Jim Bolger', '1990–97', 'National', 'born 1935', 'A King Country farmer. During his time voters chose the MMP voting system (first used in 1996), and his government made the first big Treaty of Waitangi settlements with Waikato-Tainui and Ngāi Tahu.'],
    [36, 'Dame Jenny Shipley', '1997–99', 'National', 'born 1952', 'New Zealand’s first woman prime minister. A former teacher, she led the National–NZ First coalition and then a minority government, and hosted the APEC leaders’ meeting in Auckland in 1999.'],
    [37, 'Helen Clark', '1999–2008', 'Labour', 'born 1950', 'The first woman elected prime minister at an election. Her governments brought in KiwiSaver, Working for Families and interest-free student loans. She then led the United Nations Development Programme.'],
    [38, 'Sir John Key', '2008–16', 'National', 'born 1961', 'Grew up in a state house in Christchurch and became a foreign-exchange trader. He led the country after the Canterbury earthquakes and the global financial crisis, and held two referendums on changing the flag.'],
    [39, 'Sir Bill English', '2016–17', 'National', 'born 1961', 'A Southland farmer’s son who was finance minister for eight years before becoming prime minister. He later became a company director.'],
    [40, 'Dame Jacinda Ardern', '2017–23', 'Labour', 'born 1980', 'Became leader at 37 and was the second world leader to give birth while in office. She led New Zealand through the Christchurch mosque attacks, the Whakaari/White Island eruption and the COVID-19 pandemic.'],
    [41, 'Chris Hipkins', '2023', 'Labour', 'born 1978', 'Grew up in the Hutt Valley and had been education and COVID-19 response minister. He was prime minister from January to November 2023 and then became Leader of the Opposition.'],
    [42, 'Christopher Luxon', '2023 –', 'National', 'born 1970', 'Born in Christchurch and a former chief executive of Air New Zealand. He was sworn in on 27 November 2023 leading a National–ACT–NZ First coalition. After the 7 November 2026 election he stayed on as caretaker Prime Minister while National negotiated with ACT, NZ First and Opportunity to form the next government (as at 7 December 2026).']
  ];
  var ERAS = [['All', 0, 99], ['Colony 1856–1890', 1, 13], ['Liberal & Reform 1891–1935', 14, 22], ['1935–1984', 23, 31], ['1984 – today', 32, 99]];
  var PARTY_COL = { 'Liberal': '#c0392b', 'Liberal / United': '#c0392b', 'Reform': '#2e5aa8', 'United / Coalition': '#7a5195', 'Labour': '#d62828', 'National': '#1d4ed8', '—': '#6b7280' };

  // [name, category, emoji, known for, story]
  var FAMOUS = [
    ['Richie McCaw', 'All Blacks', '🏉', 'Captained the All Blacks to two Rugby World Cups', 'A farm boy from Kurow in the Waitaki Valley, Richie played 148 tests for the All Blacks — 110 of them as captain. He lifted the Rugby World Cup in 2011 and again in 2015, and was the first player to win 100 test matches. Off the field he is a helicopter pilot.'],
    ['Jonah Lomu', 'All Blacks', '🏉', 'Rugby’s first global superstar', 'Jonah burst onto the world stage at the 1995 Rugby World Cup, where he ran over defenders to score four tries against England in the semi-final. He played 63 tests and scored 37 tries while living with a serious kidney illness. He died in 2015 aged 40 and is remembered as a gentle giant.'],
    ['Dan Carter', 'All Blacks', '🏉', 'Test rugby’s top points scorer', 'Dan grew up in Southbridge, Canterbury, practising goal kicks over a set of posts his dad put up in the backyard. He scored 1,598 points in tests, won World Rugby Player of the Year three times, and was named player of the final when the All Blacks won the 2015 Rugby World Cup.'],
    ['Sir Colin Meads', 'All Blacks', '🏉', '“Pinetree”, a King Country legend', 'Colin was a sheep farmer from Te Kūiti who played 133 matches for the All Blacks between 1957 and 1971, including 55 tests. Famous for his strength, he once played on with a broken arm. He was named New Zealand’s rugby player of the century.'],
    ['Portia Woodman-Wickliffe', 'Black Ferns', '🏉', 'Try-scoring champion of women’s rugby', 'From Northland, Portia is one of the greatest try scorers in rugby. She won Rugby World Cups with the Black Ferns and Olympic gold medals in rugby sevens at Tokyo 2020 and Paris 2024.'],
    ['Ruby Tui', 'Black Ferns', '🏉', 'World champion with a big heart', 'Ruby grew up in Christchurch and found a family in rugby. She won Olympic medals in sevens and the 2021 Rugby World Cup (played in 2022) with the Black Ferns, then led the crowd in song after the final. She talks openly about kindness and mental health.'],
    ['Lorraine Downes', 'Miss Universe', '👑', 'Miss Universe 1983', 'Born in Auckland, Lorraine won the Miss Universe title in 1983 in St Louis, USA — the first and so far only New Zealander to win it. She later became a dancer, TV personality and charity supporter, and was married to cricketer Martin Crowe.'],
    ['Sir Edmund Hillary', 'Explorers', '🏔️', 'First to the top of Mount Everest', 'An Auckland beekeeper, Ed and Tenzing Norgay were the first people confirmed to reach the summit of Mount Everest, on 29 May 1953. He later drove a tractor to the South Pole and spent decades building schools and hospitals for Sherpa people in Nepal. He is on the $5 note.'],
    ['Jean Batten', 'Explorers', '✈️', 'Record-breaking pilot', 'Born in Rotorua, Jean sold her piano to help pay for flying lessons. In 1936 she made the first solo flight from England to New Zealand, taking 11 days. Newspapers called her “the Garbo of the skies”.'],
    ['Sir Peter Blake', 'Explorers', '⛵', 'America’s Cup hero in red socks', 'Peter led Team New Zealand to win the America’s Cup in 1995, when people all over the country wore red socks for luck. He also won the round-the-world Whitbread race. He later worked to protect the oceans, and died in 2001 while on an environmental expedition on the Amazon.'],
    ['Kate Sheppard', 'Changemakers', '🗳️', 'Won the vote for women', 'Kate led the campaign of huge petitions that helped New Zealand become, in 1893, the first self-governing country where women could vote in national elections. She is on the $10 note, and a white camellia is the symbol of her cause.'],
    ['Dame Whina Cooper', 'Changemakers', '🚶‍♀️', 'Led the 1975 Māori Land March', 'From Te Karaka in Hokianga, Whina was 79 when she led the Land March from the top of the North Island to Parliament in Wellington, holding her mokopuna’s hand. The march called for an end to the loss of Māori land.'],
    ['Sir Āpirana Ngata', 'Changemakers', '📜', 'Leader, scholar and MP', 'From Ngāti Porou on the East Coast, Āpirana was the first Māori to finish a degree at a New Zealand university (1893). As an MP for nearly 40 years he worked to develop Māori land and revive haka, carving and waiata. He is on the $50 note.'],
    ['Te Puea Hērangi', 'Changemakers', '🏡', 'Built Tūrangawaewae marae', 'A Waikato leader of the Kīngitanga, Te Puea cared for families through the 1918 flu pandemic and built Tūrangawaewae marae at Ngāruawāhia, which is still a centre of the Māori King movement.'],
    ['Ernest Rutherford', 'Science', '⚛️', 'Father of nuclear physics', 'Born near Nelson, Ernest won the Nobel Prize in Chemistry in 1908. He discovered that atoms have a tiny nucleus at their centre, and his team was the first to split the atom. He is on the $100 note.'],
    ['Sir Archibald McIndoe', 'Science', '🩺', 'Pioneering plastic surgeon', 'Born in Dunedin, Archibald treated badly burned airmen in England during the Second World War. His patients called themselves the “Guinea Pig Club”, and he helped them rebuild their lives as well as their faces.'],
    ['Richard Pearse', 'Science', '🛩️', 'Early aviation inventor', 'A Canterbury farmer who built a flying machine in his shed and made flights around 1903. Nobody is sure exactly how far he flew, but he is remembered as one of the world’s first aviation pioneers.'],
    ['Sir Peter Snell', 'Sport', '🏃', 'Triple Olympic champion runner', 'Peter won the 800 metres at the 1960 Rome Olympics, then both the 800 and 1500 metres at Tokyo in 1964. He later became a scientist studying exercise and health.'],
    ['Sir John Walker', 'Sport', '🏃', 'First to run a mile under 3 min 50', 'In 1975 John became the first person to run a mile in under 3 minutes 50 seconds, and he won the 1500 metres at the 1976 Olympics. He ran more than 100 sub-four-minute miles and later served on the Auckland Council.'],
    ['Dame Valerie Adams', 'Sport', '🥇', 'Shot put champion', 'Valerie won Olympic gold in the shot put in 2008 and 2012, plus silver and bronze at later Games, and four world titles. She competed at the Tokyo Olympics after becoming a mum of two.'],
    ['Dame Lisa Carrington', 'Sport', '🛶', 'New Zealand’s most successful Olympian', 'A kayaker of Te Aitanga-a-Māhaki and Ngāti Porou descent, Lisa has won eight Olympic gold medals between London 2012 and Paris 2024 — more than any other New Zealander.'],
    ['Dame Sophie Pascoe', 'Sport', '🏊', 'Paralympic swimming star', 'Sophie lost part of her leg in a lawnmower accident when she was two. She began swimming and went on to win more Paralympic medals than any other New Zealander, competing from Beijing 2008 onwards.'],
    ['Lydia Ko', 'Sport', '⛳', 'Golf’s youngest world No. 1', 'Lydia moved to New Zealand from Korea as a little girl and became the youngest world No. 1 in professional golf at 17. She has an Olympic medal of every colour, finishing with gold at Paris 2024.'],
    ['Sir Richard Hadlee', 'Sport', '🏏', 'Cricket’s first to 400 test wickets', 'A fast bowler from Christchurch, Richard was the first bowler to take 400 test wickets (1990). He was knighted while still playing, a first for a cricketer.'],
    ['Kane Williamson', 'Sport', '🏏', 'World test champion captain', 'From Tauranga, Kane captained the Black Caps to win the first World Test Championship final in 2021. He is famous for calm, polite leadership and great batting.'],
    ['Steven Adams', 'Sport', '🏀', 'NBA big man from Rotorua', 'The youngest of 18 children, Steven was picked 12th in the 2013 NBA draft by the Oklahoma City Thunder and became one of the most respected centres in the league.'],
    ['Scott Dixon', 'Sport', '🏎️', 'Six-time IndyCar champion', 'Scott won the 2008 Indianapolis 500 and six IndyCar championships, making him one of the most successful racing drivers in American open-wheel racing history.'],
    ['Bruce McLaren', 'Sport', '🏁', 'Founder of a famous racing team', 'Bruce grew up in Remuera, Auckland, and won Formula One races. He started the McLaren racing team in 1963, which is still one of the biggest names in motor racing. He died in a testing crash in 1970.'],
    ['Charles Upham', 'Heroes', '🎖️', 'Victoria Cross and Bar', 'A shy Canterbury farmer, Charles is the only combat soldier to receive the Victoria Cross twice, for bravery in Crete and Egypt during the Second World War.'],
    ['Sir Peter Jackson', 'Arts', '🎬', 'Brought Middle-earth to life', 'Peter began making films as a boy in Pukerua Bay. He filmed The Lord of the Rings trilogy in New Zealand, and The Return of the King won 11 Academy Awards in 2004.'],
    ['Taika Waititi', 'Arts', '🎬', 'Oscar-winning filmmaker', 'Taika, of Te Whānau-ā-Apanui descent, grew up between Wellington and the East Coast. His films include Boy and Hunt for the Wilderpeople, and he won an Academy Award for writing Jojo Rabbit.'],
    ['Lorde', 'Arts', '🎤', 'Grammy-winning singer', 'Ella Yelich-O’Connor from Devonport, Auckland, wrote “Royals” as a teenager. It went to number one in the United States and won two Grammy Awards in 2014.'],
    ['Dame Kiri Te Kanawa', 'Arts', '🎶', 'World-famous opera singer', 'Born in Gisborne, Kiri became one of the world’s best-known sopranos. About 600 million people watched her sing at the wedding of Prince Charles and Lady Diana in 1981.'],
    ['Katherine Mansfield', 'Arts', '✍️', 'Short-story writer', 'Born in Wellington, Katherine wrote short stories, including “At the Bay” and “The Garden Party”, that changed the way stories are written. She died at 34.'],
    ['Janet Frame', 'Arts', '📚', 'Novelist and poet', 'Janet grew up in Ōamaru and became one of New Zealand’s greatest writers. Her autobiography, “An Angel at My Table”, became a well-known film.']
  ];

  function initials(n) { return n.replace(/^(Sir|Dame) /, '').split(' ').map(function (w) { return w[0]; }).filter(function (c) { return /[A-ZĀ]/.test(c); }).slice(0, 2).join(''); }

  function PMPage(props) {
    var er = useState('All'), era = er[0], setEra = er[1];
    var qq = useState(''), q = qq[0], setQ = qq[1];
    var e = ERAS.find(function (x) { return x[0] === era; }), lq = q.trim().toLowerCase();
    var list = PMS.filter(function (p) { return p[0] >= e[1] && p[0] <= e[2] && (!lq || (p[1] + ' ' + p[3] + ' ' + p[5]).toLowerCase().indexOf(lq) >= 0); });
    return h('div', null,
      JNZX.Header('KIWI ADVENTURES · PRIME MINISTERS', 'New Zealand’s Prime Ministers.', 'All 42 leaders of government since 1856, from Henry Sewell to Christopher Luxon — with a short background on each.'),
      h('div', { className: 'jx-page' },
        h('p', { className: 'jx-muted' }, 'Early leaders were called “premier”. Richard Seddon started using the title “Prime Minister” in 1900. Numbers follow the official list from the Department of the Prime Minister and Cabinet.'),
        h(JNZX.Chips, { label: 'Era', options: ERAS.map(function (x) { return x[0]; }), value: era, onChange: setEra }),
        h('input', { type: 'search', className: 'jx-kw-search', placeholder: 'Search by name, party or fact…', value: q, onChange: function (ev) { setQ(ev.target.value); }, 'aria-label': 'Search prime ministers' }),
        h('ol', { className: 'jx-kw-list' }, list.map(function (p) {
          return h('li', { key: p[0], className: 'jx-kw-card' + (p[0] === 42 ? ' is-now' : '') },
            h('div', { className: 'jx-kw-badge', style: { background: PARTY_COL[p[3]] || '#6b7280' }, 'aria-hidden': true }, h('b', null, initials(p[1])), h('small', null, '#' + p[0])),
            h('div', { className: 'jx-kw-body' },
              h('h3', null, p[1], p[0] === 42 && h('span', { className: 'jx-kw-now' }, 'Current')),
              h('p', { className: 'jx-kw-meta' }, h('span', null, '🗓️ ' + p[2]), p[3] !== '—' && h('span', null, '🏛️ ' + p[3]), h('span', null, '🌱 ' + p[4])),
              h('p', null, p[5])));
        })),
        !list.length && h('p', { className: 'jx-muted' }, 'No prime ministers match that search.'),
        h('p', { className: 'small-note' }, 'Updated 7 December 2026. Written by The James NZ as a family-friendly summary. Sources: Department of the Prime Minister and Cabinet and Te Ara – the Encyclopedia of New Zealand.')),
      h(JNZX.ShareBar, { tab: props.tab }));
  }

  function FamousPage(props) {
    var cats = ['All'].concat(Array.from(new Set(FAMOUS.map(function (f) { return f[1]; }))));
    var ct = useState('All'), cat = ct[0], setCat = ct[1];
    var op = useState(null), open = op[0], setOpen = op[1];
    var list = FAMOUS.filter(function (f) { return cat === 'All' || f[1] === cat; });
    return h('div', null,
      JNZX.Header('KIWI ADVENTURES · FAMOUS KIWIS', 'Famous New Zealanders.', 'All Blacks, Black Ferns, Miss Universe, explorers, scientists, sports stars and artists — tap a card for their story.'),
      h('div', { className: 'jx-page' },
        h(JNZX.Chips, { label: 'Category', options: cats, value: cat, onChange: setCat }),
        h('div', { className: 'jx-kw-grid' }, list.map(function (f) {
          var isOpen = open === f[0];
          return h('article', { key: f[0], className: 'jx-kw-person' + (isOpen ? ' is-open' : '') },
            h('button', { type: 'button', className: 'jx-kw-top', 'aria-expanded': isOpen, onClick: function () { setOpen(isOpen ? null : f[0]); } },
              h('span', { className: 'jx-kw-emoji', 'aria-hidden': true }, f[2]),
              h('span', null, h('strong', null, f[0]), h('small', null, f[1] + ' · ' + f[3])),
              h('span', { className: 'jx-kw-chev', 'aria-hidden': true }, isOpen ? '−' : '+')),
            isOpen && h('p', { className: 'jx-kw-story' }, f[4]));
        })),
        h('p', { className: 'small-note' }, 'Updated 7 December 2026. Short stories written by The James NZ for families. Know a Kiwi who should be here? Let us know.')),
      h(JNZX.ShareBar, { tab: props.tab }));
  }

  JNZX.register('x:pms', PMPage);
  JNZX.register('x:famous', FamousPage);
  JNZX.kiwiData = { PMS: PMS, FAMOUS: FAMOUS };
})();
