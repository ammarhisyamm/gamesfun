# Dukuh Senja

A light, cozy farming and story game set in Dukuh Senja, a terraced village between hills and sea in Indonesia. You leave the city for your grandfather Mbah Wirya's land, and have three years to restore it before the village decides whether to sell to a villa developer. The world and story follow the owner's own story bible.

![The home farm with every upgrade](docs/lahan-4.png)

![The village and its crossroads](docs/village.png)

## Play

Open `dist/index.html` in a browser. It is one file with no server and no install. Progress saves in that browser.

- **Phone and tablet:** joystick to walk, the red button to use whatever is nearby. Tapping a place, person or plot also works, and so does holding a finger on the ground.
- **Laptop:** arrows or WASD to walk, space to act, 1 to 6 to choose seeds, B for bag, Q for story, K for calendar.
- **Weekly events:** morning market, night watch, kite contest, beach picnic, gamelan practice. The calendar on the wall at home lists the week.
- **Home farm:** Mbah Wirya's joglo, chickens, a pond, a horse stable and a garden on one large property. The board by the well builds a bigger house (three steps), more garden (two steps) and bamboo spouts that water it.
- **Minibus:** from the stop at the crossroads to Kota Cakra (bookshop, bakery, clothes, herb shop, theatre, ferris wheel) and Lereng Kopi (coffee and tea picking, the Randu tree, hot spring, tea house, lake). It also carries parcels.
- **Stories you decide:** three side stories end the way you choose, and the choice changes routines, events and prices.
- **Places:** the village, the beach past the south gate, and the spice forest up the hill. Four pages of Grandpa's journal are hidden out there.
- **Every place has a job:** harvest box by the garden (paid next morning), request board in the square, rice mill at the barn, shawls at Laras's house, fish stall and drying rack at the beach, jamu in the spice forest. The map in the menu explains each one, shows who is there and takes you there.
- **Village life:** twenty people follow an hourly routine (`src/desa.js`), shelter from rain, greet you and chat with each other. Side stories unfold as you get to know them.
- **Light:** cloud shadows, low sun shafts, a lantern at night, the lighthouse beam. All still use the one palette.
- **Simpang Senja:** Ayu's shop, Nadia's Posyandu, the village mosque, Kang Taufik's smithy, and Bayu's stable with a race track.
- **A year of twelve months:** January to December, seven days each, one season per quarter. Trees blossom, fruit, turn red and go bare; beds, crops, weather and events change with them. Crops wither when their season ends unless they grow in the greenhouse.
- **Start from nothing:** a one-room hut and an overgrown yard. Clear it, build the wooden house, the room for two and the family wing; marriage and a child follow.
- **One tap:** fishing, milking, serving, climbing and the rest are a single tap when the sign appears. Cooking is instant, and dishes you have not learned show as ??????.
- **Guide:** eight short steps for a first day, skippable at any time.
- **Grandpa's secret:** a mystery in five chapters. Eight clues can be found in any order, each at its own place, hour or weather. Your decision leads to one of four endings, one of them hidden.
- **Heart scenes:** forty short scenes that start by themselves when closeness, place, hour and weather fit. The villagers menu hints at the next one. Choices are remembered in later scenes.
- **Main story:** sixteen chapters over three years, eight polaroid clues to the missing page 36, a village assembly with three outcomes, and a fourth ending for two.
- **Festival year:** twelve festivals from the New Year prayer to Year's End on the hilltop, plus Lebaran, on fixed dates, with a programme, an activity, a keepsake and a hidden scene each.
- **Chance meetings:** fourteen small encounters that depend on weather, season and hour.
- **Rasa Pulang:** five stages from Stranger to Lifelong Friend. Every villager has favourite gifts and a birthday. Play as a girl or a boy: a boy can court Nadia, Laras, Sekar, Ayu and Mei, a girl can court Rama, Bayu, Rangga and Damar. Every heart gained brings a small moment, with full scenes at 2, 5 and 8 hearts.
- **Walk in:** 22 buildings have a room behind the door, with the owner inside at work and things to use: cook, bake, forge, rest, read, strike the drum, visit neighbours.
- **Pick anything that sparkles:** beds, pots and fruit trees grow back after four days. Fruit follows the season. Finds fly straight into the bag.
- **Barber:** four hairstyles and seven hair colours at Pangkas Rapi.
- **Sound:** recorded effects for tools, animals, doors, footsteps (soil, wood), and a background for each place: morning birds, night crickets, rain, sea, town, mountain wind.
- **One map:** all seven areas joined in one picture; tap an area to see its places and go there.
- **Contests and events:** horse race, greasy pole climb, cooking contest, lantern night.
- **Upgrades:** axe, hoe, watering can, wardrobe, television and your own horse. New recipes come from friends and TV.
- **Long stories:** six side stories of four or five steps, told by several people, that leave something changed: a busier warung, neighbours playing a duet, a heirloom in the museum, a night market, a cave behind the waterfall.
- **Livestock and greenhouse:** buy chickens, goats and cows from Bayu, build and enlarge the barn, feed, pet and milk them. Your own greenhouse grows anything in any season.
- **Birthdays and gifts:** parties for villagers and for you, and gifts people would rather not get.
- **A reason to come back tomorrow:** daily stock at Ayu's shop, fishing and livestock contests, friendly five-day races with four villagers, achievements that people talk about.
- **At home:** cook, change clothes, tune the radio, water the plant, and place decorations bought at the market.
- **Settings:** larger text, a plainer font, camera distance, joystick and motion effects.
- Indonesian and English, switchable at any time.

## One look for everything

![Kota Cakra](docs/kota.png)

![Lereng Kopi](docs/gunung.png)

![The beach](docs/pantai.png)

![Simpang Senja](docs/simpang.png)

![The spice forest](docs/candi.png)

![Characters](docs/characters.png)

All art is drawn by code, not collected from different sources. `tools/palette.mjs` holds the only palette (22 colour ramps). Houses, trees, people, portraits, crops and icons all go through the same small renderer with the same sun, so they always match. Time of day recolours that same palette while you play.

| File | What it holds |
| --- | --- |
| `tools/palette.mjs` | The shared colours |
| `tools/render.mjs` | Shapes to pixel art: light, shadow, outline |
| `tools/models.mjs`, `characters.mjs`, `items.mjs` | Buildings, plants, people, animals, crops, icons |
| `tools/world.mjs`, `places.mjs`, `town.mjs`, `jauh.mjs`, `jalan.mjs` | Village map and house interior; beach and spice forest; Simpang Senja; home farm, city and tea valley; roads and minibus |
| `src/story.js` | Every line of story and interface text, `[Indonesian, English]` |
| `src/desa.js`, `src/hidup.js`, `src/jauh.js` | Places, routines, villagers, seasons, crops, recipes, events |
| `src/babad.js`, `src/babad_run.js` | Grandpa's secret, heart scenes, festivals, chance meetings: the text, and what runs it |
| `src/kota.js` | Shops, horse, contests, dating, wedding, TV (merged into `game.js` when building) |
| `src/jelajah.js` | Building at home, the minibus, the city and the valley (merged into `game.js` when building) |
| `src/rumah8.js`, `src/masuk.js` | Rooms, new villagers, barber, plants to pick, heart moments, the map |
| `src/ramai.js` | Version 10: post office, bank, street stalls, fish auction, turtle nest, campfire tales, stargazing, photos, the travel journal, people strolling the city |
| `src/duduk.js` | Version 11: sitting, lying down, meals, prayer times and Friday prayer, sleeping villagers, illness and its cures |
| `src/cerita12.js`, `src/ternak.js` | Version 12: long stories, birthdays, dislikes, achievements, rivals (text); livestock, greenhouse, contests, daily stock (logic) |
| `src/surat.js` | Version 13: letters (mailbox at home, counter at the post office, answers that arrive two days later, festival invitations) |
| `src/isi14.js` | Tool levels, fish, new recipes, texts for the 14 new places |
| `src/alat.js` | Tool levels, forge, fish log |
| `src/obrol.js`, `src/obrol_run.js` | Villager lines and questions, and the no-repeat picker |
| `src/isi15.js` | Who gives which recipe for what, how long animals take to grow, the opening memories |
| `src/kandang15.js` | Hen house, barn and stable: feeding, water, sweeping, eggs, hatching, milking, growing up |
| `src/resep15.js` | Recipes as notes, cooking them at home to learn them; small secrets (bridge, festival fishing) |
| `src/awal15.js` | Name, birthday and the skippable opening memories |
| `src/dapur.js` | Cooking: recipe list, locked dishes, free mixing |
| `src/bulan16.js`, `src/musim16.js` | The calendar, festivals by month, what grows when, seasonal plants |
| `src/rumah16.js` | From hut to family house: building scenes, debris, baby, old saves |
| `src/satu16.js` | One-tap interactions and fishing |
| `src/panduan16.js` | The skippable guide |
| `src/tempat14.js` | What the 14 new places do |
| `tools/benda.mjs` | Objects that belong to each place (stalls, tents, telescope, volleyball net and so on) |
| `tools/ruang.mjs`, `tools/dinding.mjs` | The rooms and their walls |
| `tools/tempat14.mjs` | Models for the 14 new places and the kitchen |
| `assets/sfx/`, `src/audio.js` | Sound effects and ambience (made with ElevenLabs), the live gamelan music, the player |
| `src/game.js`, `audio.js`, `style.css` | The game, the live gamelan-style music, the interface |
| `src/isi17.js` | Version 17 data: opening hours, ore tools, crops, legendary fish, other couples, blessings, the village review, six festivals |
| `src/kerja17.js` | Shop hours, the mine and ice cave, tiredness, sickle, cheese and salted eggs, home shopping |
| `src/cerita17.js` | Other couples and their weddings, blessings, the peddler, the three-year review, heart colours |
| `src/isi18.js` | Version 18 data: sheep and wool, the three kids, bag levels, medal prizes, jewellery, juices, two animal festivals, village events |
| `src/kerja18.js` | Shearing and spinning, births, kids who help, the store chest, the prize stall, storms, the animal contest and race |
| `tools/isi18.mjs` | Art for version 18: sheep, kids, crops, items, spinning wheel, chest, stall |
| `tools/rumah19.mjs` | The seven homes of the villagers: floor plans with a kitchen, dining table, bedroom and a corner for their trade |
| `src/pasangan19.js` | Heart colours for marriage candidates only, lines per colour, yard signs, fridges, the winter gift day, the egg order |
| `src/senja20.js`, `src/senja20_run.js`, `tools/senja20.mjs` | Dukuh Senja: chapters, clues, endings, festivals, crops, dishes, legends; the village assembly and old-save migration; new art |

## Change it

Needs Node 20 or newer, no packages.

```
node tools/bake.mjs    # redraw all art into src/art.js (after changing art or the map)
node tools/build.mjs   # make dist/index.html
```
