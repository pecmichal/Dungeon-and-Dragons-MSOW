# Folio · správa postav

[**Spustit Folio 2.1.0**](https://pecmichal.github.io/Dungeon-and-Dragons-MSOW/)

Folio slouží hráčům MSOW ke správě postav pro D&D 2024 a Warcraft. V aplikaci můžeš vytvářet a rozvíjet postavy, sledovat životy, používat kouzla, vybavení a kostky a procházet tabulky úrovní. Rozhraní je v angličtině. Postavy se ukládají do zařízení.

## Instalace

Otevři [aplikaci](https://pecmichal.github.io/Dungeon-and-Dragons-MSOW/) přímo v Safari nebo v Chromu. Při prvním spuštění potřebuješ internet.

### iPhone

1. V Safari otevři adresu aplikace.
2. Klepni na **Sdílet** a potom na **Přidat na plochu**. Pokud položku nevidíš, uprav seznam akcí ve sdílení.
3. Pokud se nabízí **Otevřít jako webovou aplikaci**, zapni tuto volbu. Klepni na **Přidat**.
4. Klepni na ikonu Folio na ploše. První spuštění dokonči s připojením k internetu.

### Android

1. V Chromu otevři adresu aplikace.
2. V menu **⋮** zvol **Přidat na plochu → Instalovat** nebo **Instalovat aplikaci**. Podle verze Chromu se název liší. Pokud je přímo ve Foliu v nabídce App tlačítko Install Folio, můžeš použít i to.
3. Potvrď instalaci a spusť Folio z nové ikony. Zůstaň připojený k internetu.

### Zkouška před hrou

Otevři **App**. Počkej, až uvidíš **Offline ready**. Zavři aplikaci, zapni režim Letadlo, vypni případnou Wi-Fi a znovu ji spusť z ikony. Zkus otevřít **App → Rules → Classes** a hodit kostkou. Pokud se aplikace nenačte, připoj se, znovu ji otevři, ověř stav v App a test zopakuj. Externí odkazy potřebují internet.

## Postavy, zálohy a soukromí

- Otevři postavu v původní aplikaci. Přes **My characters → Export JSON** ji ulož do souboru. Postup opakuj pro každou postavu.
- V nainstalované aplikaci klepni na **My characters → Import JSON** a vyber zálohu. Import přidává postavu. Před opakováním zkontroluj seznam, ať nevzniknou kopie.
- Různá zařízení, adresy a některá okna prohlížeče mají oddělené úložiště. Přenos probíhá ručně. Postavy se neposílají do repozitáře ani ostatním hráčům.
- Pravidelně exportuj postavy. Vymazání dat webu, odinstalace, anonymní režim či uvolnění místa systémem mohou záznamy odstranit.
- Pravidla jsou součástí aplikace. Vlastní obsah přeneseš přes **App → Rules → Homebrew Editor → Export JSON**. Soubor balíčku neobsahuje postavy. Záloha postavy obsahuje kopie jejích používaných položek.
- **Finish later** uloží v prohlížeči jeden rozpracovaný návrh. Otevřeš ho přes **My characters → New character → Resume draft**. Export dokončené postavy tento návrh neobsahuje.

## Aktualizace

1. Dokonči úpravy a zazálohuj postavy přes **My characters → Export JSON**.
2. Připoj se k internetu a ve Foliu otevři **App → Check for updates**.
3. Jakmile se objeví **Update and reopen**, klepni na něj a potvrď nové spuštění. Pokud se nabídka nezobrazí, zavři všechna okna Folia a aplikaci znovu spusť.
4. V nabídce **App** ověř verzi **2.1.0** a stav **Offline ready**.

Používej stejnou adresu a stejný profil prohlížeče.

## Folio 2.1.0 – Survival & Supplies

- **Rest → Long Rest → Finish** zobrazí chybějící denní dávky, dostupné zásoby, zůstatek po spotřebě a následky. Jídlo a vodu vyber zvlášť. **Backpack** odečte zásoby, **External** pokryje potřebu mimo batoh, **Skip** ji ponechá nepokrytou. Volbu potvrď. Zavření okna nic neodečte a odpočinek zůstane rozpracovaný. Pokračuj přes **Rest**.
- **Equipment → Backpack** umožňuje vybalit zásoby ze sady, jíst, pít a doplnit měchy. Starší měchy se při prvním použití považují za plné. Denní dávku pro Small a Medium představuje jedna položka Rations (1 day) a dva plné měchy. Částečně spotřebované zásoby mění nesenou hmotnost.
- **Special → Travel & environment → Survival** zobrazí aktuální den, příjem, hladovění a vyčerpání. **End day** vyhodnotí zásoby bez odpočinku. Následující Long Rest stejný den přeskočí, pokud už postava nezačala další den cestovat nebo čerpat zásoby.
- **Special → Campaign → Survival settings** řídí sledování, připomínku, postihy a volitelné společníky. Při vypnuté připomínce používej **End day** ručně. Pokud jsou denní potřeby splněné nebo má mnich Self-Restoration, dialog se přeskočí. U společníků ověř velikost a účast v sekci Survival.
- Čerstvé zásoby vytvořené kouzly jsou k dispozici do ukončení sledovaného dne. **Goodberry** použij v batohu. Zdroje vyčerpání z hladu a žízně vyžadují plnou denní dávku před zotavením.
- Podrobnosti najdeš v **App → Quick Help → Food & water**. Před aktualizací doporučujeme zálohu postavy.

[Archiv 2.0.0](https://github.com/pecmichal/Dungeon-and-Dragons-MSOW/releases/tag/v2.0.0)

## Folio 2.0.0

- **Dice → Roll dice** – nastav počet 1 až 100 a vyber d4 až d100. Při více kostkách se výsledky sčítají. Výhoda a nevýhoda se v tomto panelu uplatní pouze na 1d20.
- **App → Rules → Filters** – vyber PHB 2024, Warcraft nebo aktivní Homebrew. V kapitolách najdeš filtry povolání, featů, výbavy a kouzel. Při hledání kouzel se procházejí obě části abecedy.
- **Roll damage / Roll healing** na kartě kouzla slouží ke zkušebnímu hodu bez spotřeby zdrojů. **Cast** otevře běžný postup seslání u dostupných kouzel. Účinky na ostatní postavy řeší jejich hráči.
- **Equipment → Backpack** – otevři Acid, Alchemist’s Fire, Holy Water nebo Antitoxin a zvol **Use**. Po potvrzení se odečte kus a v boji i odpovídající útok nebo bonusová akce.
- Přepracované nápovědy pro Rage, Monk’s Focus, Indomitable, Dwarf, featy a vybraná kouzla. Dostupnost featů vychází z předpokladů postavy. Samotný výběr probíhá při tvorbě nebo zvýšení úrovně.

[Archiv 1.9.2](https://github.com/pecmichal/Dungeon-and-Dragons-MSOW/releases/tag/v1.9.2)

## Folio 1.9.2

- **App** – červená značí dostupnou aktualizaci, oranžová připojení k síti, zelená připravenou offline kopii bez známé aktualizace. Šedá znamená, že offline kopie zatím není ověřená. Po obnovení připojení Folio zkontroluje aktualizace.
- **Equipment** – poškození, cena a hmotnost jsou pod názvem. Běžný řádek má výšku tlačítek ±. Dlouhé názvy se zalomí.

## Folio 1.9.1

[Archiv verze 1.9.1 na GitHubu](https://github.com/pecmichal/Dungeon-and-Dragons-MSOW/releases/tag/v1.9.1)

- **Actions** má v první řadě Reaction, Action a Bonus. Duplicitní lišta nad statistikami zmizela.
- **Equipment** uvádí údaje v závorce za názvem a počet kusů před tlačítkem Edit.

## Folio 1.9.0

[Archiv verze 1.9.0 na GitHubu](https://github.com/pecmichal/Dungeon-and-Dragons-MSOW/releases/tag/v1.9.0)

### Vlastní druhy, původy a specializace

1. V **App → Rules → Homebrew Editor** otevři balíček nebo založ nový. Pro obě hry vyber **Both systems**. U konkrétního druhu a specializace vždy urči i herní systém.
2. Pokud chceš přidat schopnost, nejdřív ji ve stejném balíčku vytvoř přes **New entry → Feature**.
3. Přes **New entry** přidej jednu z voleb v tabulce. Pod **Features by level** můžeš přes **Add feature** přiřadit schopnosti a nastavit úroveň odemčení. Každé přiřazení ukládá kopii. Po změně zdrojové schopnosti ji pro aktualizaci odeber a přidej znovu.
4. Výsledek zkontroluj přes **Preview** a ulož přes **Save entry**. V průvodci poznáš vlastní volby podle ✦. Po **Quick build** lze otevřít krok **Origin** a změnit druh či původ.

| Volba | Parametry | Kde ji vybereš |
| --- | --- | --- |
| Species | Zděděné vlastnosti zvoleného druhu, velikost, základní rychlost a schopnosti podle úrovně postavy | Origin → Species |
| Background | Výchozí sada výbavy, tři vlastnosti, dvě dovednosti, nástroj, origin feat a schopnosti | Origin → Background |
| Specialization | Zděděné mechaniky podtřídy a další schopnosti podle úrovně povolání | D&D při postupu na 3. úroveň daného povolání, Warcraft při výběru povolání |

**My class** ukazuje schopnosti vlastní specializace v tabulce. Přehled najdeš také ve **Features**. Aktivní schopnosti se objeví v **Actions** po dosažení potřebné úrovně. Pasivní účinky podle popisu vyhodnocuje hráč s PJ. Při změně balíčku si již vytvořená postava ponechá svou původní volbu včetně schopností. Pro přenos použij export postavy nebo export balíčku v editoru. Nové typy vyžadují Folio 1.9.0 nebo novější.

### Souboj

V **Actions** se tlačítko **Start combat** po zahájení boje změní na **End combat**. Pod ním jsou na telefonu v první řadě **Reaction → Action → Bonus**, ve druhé **Tactics → pohyb → Next turn**. Klepnutím na zbývající vzdálenost upravíš pohyb. Ukončení boje zachová aktivní efekty.

## Folio 1.8.0

[Archiv verze 1.8.0 na GitHubu](https://github.com/pecmichal/Dungeon-and-Dragons-MSOW/releases/tag/v1.8.0)

### Homebrew Editor

1. V **App → Rules → Homebrew Editor** zvol **New pack**. Vyplň název, zvol D&D 2024, Warcraft nebo oba systémy a potvrď **Create pack**.
2. Přes **New entry** přidej předmět, zbraň, kouzlo nebo schopnost. Vyplň popis a parametry. Použij **Preview** a poté **Save entry**.
3. Otevři uloženou položku a klepni na **Add to** se jménem aktivní postavy. Postava dostane vlastní kopii. Při změně balíčku ji můžeš aktualizovat ručně. Vypnutí nebo smazání balíčku ponechá kopie postavám.

| Typ | Co Folio zpracuje |
| --- | --- |
| Item | Inventář, cena a hmotnost |
| Weapon | Základní zbraň, její vlastnosti a samostatné bonusy k útoku a poškození |
| Spell | Sloty, posílení vyšším slotem, soustředění, hod na útok nebo cílové číslo záchrany |
| Feature | Aktivace, počet použití a obnova po odpočinku nebo ručně |

Léčení a dočasné životy se aplikují na aktivní postavu. Účinky na jiné cíle, trvání, materiální složky a zvláštní vlastnosti předmětů vyhodnocuje hráč podle popisu.

### Sdílení a obnova

- **Export JSON** uloží vybranou verzi balíčku. Na druhém zařízení zvol **Homebrew Editor → Import JSON**, zkontroluj náhled a potvrď **Import pack**. Formát `folio.homebrew`, schéma 1, podporuje až 100 položek v balíčku. Jako vzor použij export z editoru.
- Změny vytvářejí místní verze. K dřívější se vrátíš přes **Review version → Use version**. Při konfliktu stejného ID a verze s odlišným obsahem můžeš import uložit jako novou verzi. Před vymazáním dat prohlížeče exportuj balíčky i postavy zvlášť.
- Vestavěné přehledy a výpočty fungují bez soukromých knih. Staré knihy se nenačítají ani nepřevádějí na Homebrew. Pokud prohlížeč umožňuje jejich zjištění, nabídne **App** samostatné odstranění starých dat bez smazání postav.

## Folio 1.7.0

[Archiv verze 1.7.0 na GitHubu](https://github.com/pecmichal/Dungeon-and-Dragons-MSOW/releases/tag/v1.7.0)

- V nabídce **App** otevřeš **Rules** (pravidla), **Quick Help** (výpočty a nápověda) a po výběru postavy také **My class** (tabulka povolání). Klepnutím na vlastnost, záchranu nebo dovednost na archu rovnou házíš. Vysvětlení najdeš v **App → Quick Help**. U výbavy, schopností a kouzel otevři detail klepnutím na název.
- **Rules** začíná částí **Disclaimer**. V **Sources & credits** najdeš odkaz na originál v Shardu a licence. Následují povolání, původy, druhy, featy, výbava, kouzla A–M a N–Z, dodatky A–D a samostatný Warcraft. Hledání v obsahu prochází celou knihu, hledání v kapitole jen danou kapitolu.
- **Classes** obsahuje tabulky úrovní 1–20. **Base class** zobrazí základní postup. Vyber podtřídu nebo specializaci pro její schopnosti. Na telefonu přepíná **Show full table** mezi stručným a úplným přehledem. Zvýrazněný řádek označuje úroveň této třídy na otevřeném archu.
- **Spells** nabízí dosah, trvání, složky a u podporovaných kouzel náhled hodu pro vyšší slot. Náhled nic nespotřebuje. **Appendix C** uvádí vyvolané tvory a objekty. **Appendix D** má čtyři starší profily pro Create Undead. Jejich použití schvaluje PJ.
- **Animate Objects** nyní určuje limit podle opravy sesílací vlastnosti. Nové animované předměty používají zranění Force. U už existujícího efektu se záloha nepřepisuje.
- Kniha obsahuje vlastní stručné popisy, příklady a výpočty. U některých předmětů uvádí obecný postup. Označení **Manual** znamená, že daný účinek vyřeší hráč s PJ. Plné znění příruček zůstává mimo aplikaci.

## Folio 1.6.6

[Archiv verze 1.6.6 na GitHubu](https://github.com/pecmichal/Dungeon-and-Dragons-MSOW/releases/tag/v1.6.6)

- **App → Glossary** nebo **Rules → Glossary** otevře slovník se 180 hesly. Vyhledej pojem nebo vyber kategorii. U vybraných pravidel uvidíš výpočet pro svou postavu.
- V **Equipment** klepni na název zbraně nebo předmětu. Na kartě zbraně najdeš útok, poškození, kritický zásah a mistrovství. **Equip** zapne sledování rukou. Přepnutí úchopu platí pro všechny všestranné zbraně. Zbroj najdeš pod **Armor details**.
- V **My characters → New character** vyber systém a povolání. **Quick build** navrhne vlastnosti, výcvik, výbavu a kouzla. Před uložením můžeš návrh upravit.
- Přes **App → Print / PDF** vytiskni arch postavy, bojový přehled, knihu kouzel nebo osm vystřihovacích karet kouzel na stránku. Zvol A4 na výšku, měřítko 100 % a vypni záhlaví a zápatí prohlížeče.

## Folio 1.6.5

[Archiv verze 1.6.5 na GitHubu](https://github.com/pecmichal/Dungeon-and-Dragons-MSOW/releases/tag/v1.6.5)

Po potvrzení **Use Inspiration – Reroll** je nová hodnota vybrané kostky závazná, i když je nižší. Při výhodě nebo nevýhodě se druhá kostka nemění. **Skip reroll · keep Inspiration** před přehozením zachová původní hod i inspiraci. Jakmile inspiraci utratíš, nejde tento krok vrátit přes **Undo** ani návratem kola. Další běžné změny můžeš vracet jako dřív.

## Folio 1.6.4

**Heroic Inspiration**

- Po udělení inspirace klikni na **◇ Inspiration**. Symbol ✦ znamená, že máš jednu inspiraci. Dalším kliknutím otevřeš nabídku.
- Po hodu vyber jednu kostku a potvrď **Use Inspiration – Reroll**. Platí nová hodnota, i když je nižší. Při výhodě či nevýhodě se znovu vybere vyšší či nižší výsledek z dvojice. Tlačítko **Skip reroll · keep Inspiration** i klávesa Escape zachovají původní hod a inspiraci.
- U navazujících hodů, kde aplikace potřebuje výsledek ihned, se zobrazí potvrzení prohlížeče. U více kostek zadej pořadové číslo jedné z nich. Zrušením ponecháš původní hod.
- Pro fyzické kostky použij **Spent at table**. Omylem udělenou inspiraci oprav přes **Remove without spending**. Oprava neaktivuje schopnosti vázané na spotřebu.
- Další udělenou inspiraci můžeš přes **I gained another** předat hráči bez inspirace. V nabídce jsou ostatní uložené postavy ve stejném systému. **Give at the table** zapíše předání pouze do deníku dárce. Příjemce si ji zapíše u sebe.
- Champion od 10. úrovně doplní chybějící inspiraci na začátku vlastního tahu v boji, včetně prvního. Warcraft zachovává vlastní schopnosti. Amani si při použití obnoví jednu utracenou životní kostku. Bardic Inspiration má samostatné počítadlo.

Před aktualizací exportuj postavy. Pro zachování dat používej stejný prohlížeč a stejnou adresu webu.

## Folio 1.6.3-DMG

Opravy pravidel a volitelné funkce podle DMG 2024. Před aktualizací exportuj postavy. Pro pokračování na stejném zařízení a ve stejném prohlížeči zachovej adresu webu.

- **Special → Magic items** obsahuje sladění, svitky a účinky předmětů. Skutečná smrt ukončí sladění. Vyčerpání 6, smrt přebytkem zranění i třetí neúspěšný hod ukončí vazby. Samotný pokles na 0 HP je zachová.
- **Found spell scroll** přidá nalezený svitek. U vyrobeného svitku se ukládají údaje sesilatele. Starší svitek bez uloženého autora používá do potvrzení původu tabulku DMG. V **Read scroll** lze příslušné kouzlo také opsat do knihy. Ověření čtenáře a záchrana cíle mají odlišné DC.
- **Special → Prices** mění zdroj cen nových předmětů pro danou postavu. D&D používá DMG, Warcraft Shard. U neověřených položek zůstane katalogová hodnota. Nabídka Custom umožňuje uložit vlastní cenu. Staré výchozí hodnoty Bag of Holding, Bomb a Smoke Grenade se opraví při načtení. Odchylky od původních hodnot se zachovají. Warcraft používá vlastní obchodní pravidla, profese, materiály a frakce.
- **Bag of Holding** sleduje obsah, hmotnost a zadaný objem. U složených kusů eviduj každou naplněnou brašnu jako samostatnou položku. Chybějící údaje, přetížení a neobvyklé kombinace posoudí PJ.
- **Initiative** rozlišuje hod vyhlášený PJ a cvičný hod bez obnovy schopností. **Special → Travel & environment** sleduje délku cestování, vyčerpání, vystavení horku, chladu, hluboké vodě a silnému větru.
- **Workshop** nabízí nové recepty pro D&D. Platí požadavky na Arcana, nářadí a připravená kouzla. U spotřebovaných materiálních složek odečti skutečné položky při dokončení svitku. **Administer** umožní podat léčivý lektvar další postavě. Výsledek kombinování lektvarů rozhodne PJ podle hodu v **Mixing**.
- **Special → Campaign** nastavuje výcvik, vyžadování XP, porážku místo smrti a požehnání. Obecná pověst a správa Bastionu mají samostatnou evidenci. Řešení událostí, odměn, kouzelných darů a neautomatizovaných účinků zůstává na PJ.
- U 96 předmětů se ověřilo povinné sladění. U položek označených jako ruční aplikace sleduje sladění a umožňuje zadat dodatečné vlastnosti. Záznam v katalogu nezaručuje automatické provedení všech účinků.


## Folio 1.6.2-WoW

Opravy Warcraftu pokrývají 12 nálezů A, 13 nálezů B a 4 nálezy C. Před aktualizací si exportuj postavy. Pro zachování místních dat používej stejnou adresu webu a stejný profil prohlížeče.


- **Vampiric Blood** zvýší maximum HP o 10. Aktuální HP se při seslání nezmění. Po skončení účinku se omezí běžným maximem.
- V **Companions** vyber rodinu zvířete. Pokud si zvíře vedeš jinde, potvrď přes **Track separately**, že je v dosahu, a vyber jeho specializaci. Při vzdálení tuto volbu vypni.
- **Charge** dovoluje zadat jména cílů, které neuspěly v záchranném hodu. Odděl je čárkami a používej v témže tahu stejné názvy. Bez jmen hlídá opakování zásahu hráč.
- U staršího neutrálního Dracthyra můžeš v panelu původu doplnit Ebon Scales nebo Healing Wings. Dosavadní Renown zůstane zachované.

## Pro správce

GitHub Pages nasazuje obsah kořene větve `main`. Aplikace používá `index.html`, `manifest.webmanifest`, `sw.js` a čtyři ikony PNG. Při ruční změně souborů uprav i identifikátor verze v `sw.js`, aby se aktualizovala offline kopie. Soukromá pravidla, příručky a zálohy postav uchovávej mimo veřejný repozitář.

[Safari na iPhonu](https://support.apple.com/guide/iphone/iphea86e5236/ios) · [Chrome na Androidu](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=cs) · [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Zdroje pravidel

Členění Rules vychází z [knihy v Shardu](https://play.shardtabletop.com/#book?id=7uiobn2myo8nmfdv). Folio je nezávislá neoficiální pomůcka. Pravidla vycházejí z Player’s Handbook 2024 a dodané konverze Warcraft. Přehled názvů hesel byl porovnán s dd2024.fr/en. Herní terminologie vychází také ze System Reference Document 5.2.1 od Wizards of the Coast LLC (https://www.dndbeyond.com/srd), licence CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Texty jsou zkrácené a doplněné o vlastní příklady a výpočty.
