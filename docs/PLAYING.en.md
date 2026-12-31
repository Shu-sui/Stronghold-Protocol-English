# Player guide

[中文](PLAYING.md) · English

This is an English edition of the Chinese guide. It covers the same sections and rules but leaves out the notes on where each number came from and how each animation was timed. If the two disagree, the Chinese guide is the maintained one.

Stronghold Protocol is an auto-battler combined with tower defense. In the **Rest Phase** you recruit Operators at the Dispatch Center, place them and give them equipment. In battle they deploy by themselves and fight the enemies coming from the red gate. Enemies that get through cost LP. Team Simulation is **cooperative** (no PvP) for 1–4 players by default, and up to 20 here. Beat the enemy Leader in Round 14 to win; if you meet the conditions you can go on to the Hidden Core.

## Where to find things

| I want to… | Open |
| --- | --- |
| Start alone or find teammates | Solo Simulation or Team Simulation at the bottom right of the lobby |
| Set up Operators or read item effects | Operator Loadout: skills, modules, Custom Squad and presets. In the Supply Depot, switch between Operators and items at the bottom left and filter by tier on the right |
| Test before playing | Battle training in the lobby: a dummy, a full lineup, or two setups compared with the same random seeds |
| Split card pools or speed up battles | The host turns this on in [Alliance Settings](#manual-pools-and-speed-vote) |
| Chat and emotes | The gray robot at the bottom left of a Team match. Unread messages open the chat first, otherwise the emotes. The pin keeps the window open |
| Look for an Operator or item | [Pool & Wishlist](#pool--wishlist-and-tools) from the shop in the Rest Phase |
| See the last match or a replay | Statistics → Match history → [Replay](#battle-replays), then Battle events or Rehearse |
| Move to another device or address | [Personal data](#personal-data-backup) on the title screen or in the lobby: create and save a recovery code |

**Language.** The menu at the top right of the title screen, or Settings, switches between 中文, English, 日本語, 한국어 and 繁體中文. The choice is remembered and needs no refresh. In this copy English is the default. Player names stay as typed, and the official tutorial pictures contain Chinese text with English titles.

**Voices.** Settings → Operator Voices sets the volume, and Voice Language chooses English (default in this copy), Japanese, Chinese or Korean. Lines missing in a language play in Chinese. "Native language" lets Operators with a dub in their own language use it. You can choose a voice per Operator in the loadout. Operators speak when you select them, also in the Rest Phase. Substitutes, prototype Operators and summons have no official voice.

**Teammates.** The white triangle on the left points at you, and LP is shown under each avatar. Expand the quick view for names and Dispatch Center levels, or turn off "Compact team avatars" in Settings → Battle Display to keep names visible.

## 1. How a match goes

```
Confirm Match Info (Team: 25 s) → choose a Strategy → Protocol starts
→ each round: [Improv] → Rest Phase → battle → [Unite] → settlement
→ Round 14: Final Assault → (if conditions are met) Round 15: Hidden Core → results
```

| Phase | What happens |
| --- | --- |
| Confirm Match Info | Shows the map, three special enemy types, **the disabled Alliances and their Operators**, and the Leader. Standard always uses Battlefield #01; Perilous draws from 8 maps, Dire and Ultimate from the 7 others. Hover, focus or long-press an enemy type for its description. Team matches wait at most 25 seconds; with one real player there is no time limit |
| Choose a Strategy | One of 40 Strategies sets your **starting LP (20–45)** and one permanent rule. In a Team match players choose in random order, **50 seconds each**; a Strategy already taken cannot be chosen again, and each player can **skip once** and go last. If time runs out, the one you have selected is used. In Solo you choose freely with no limit in Season 2. Match Info at the top shows the Leader, battlefield and disabled Alliances again |
| Improv | Before some rounds. Team: 6 cards, each player takes 1 in turn (30 seconds for the first, 16 for the others). Solo: 1 of 3. Cards give equipment, Funds, Operators, Alliance stacks or bounties. **Click twice**: once to select, again to confirm. Bounties last for the next battle or the next two battles, and whoever defeats the enemy gets the Funds. Secret Shop items are free. Tactical Decision cards may appear twice; each works once |
| Rest Phase | Buy, place, equip, freeze or refresh, and level up the Dispatch Center. Team matches have a timer (65–215 seconds, growing with the round). Season 2 Solo, and a Team match with only AI teammates, have no limit. Season 1 Solo has 300 seconds per round unless "No time limit" is on. The battle starts early once everyone is ready; you can cancel until then |
| Battle | Everyone fights on their own battlefield. Operators deploy **column by column from the left, top to bottom in each column**, paying DP (10 at the start, +1 per second). The limit is 45–115 seconds; enemies still alive then count as leaked |
| Unite | See [section 5](#5-unite-team-matches) |
| Settlement | LP is deducted, bounty Funds paid and stacks settled. A player at 0 LP is eliminated and their Operators return to the pool |

In battle, the pill at the top shows enemies dealt with out of this round's enemies. Enemies created by splitting or summoning are not in that number, but still cost LP if they leak. When an enemy enters the blue gate, LP does not change yet: the loss is marked in red as "−N" (at most 10 per normal round) and deducted at settlement.

A defeated Operator stays on its tile and redeploys there when the timer ends and there is enough DP. The green ring is the timer; a yellow "DP" means there is not enough DP. The ring under a unit shows elemental damage: it empties as damage builds up, then bursts, and refills in the color of the element while the burst lasts. No elemental damage builds up during that time.

**Special terrain and devices.** Click Originium terrain, swamps, vents, deep water, gates and teleporters for a card with their exact values on this map. Barricades, turrets, shooting platforms and Originium flow generators have cards too.

**Disconnecting and leaving.** In a Team match, reopen the page within 10 minutes to return to your seat. Your lineup keeps fighting and timers choose for you, but nothing is bought. For AI to play for you, choose Step Away under Leave Simulation. A Solo match can be continued within **24 hours** in the same browser while the server is running. Solo battles can be paused with the Pause button or Space; Team battles cannot. Abandon Simulation ends a Solo match; in a Team match it counts as your elimination and the others play on.

| Difficulty | Team: rounds / Improv rounds | Solo: rounds / Improv rounds |
| --- | --- | --- |
| Standard | 14 / 3, 9 | 9 (Leader in Round 9) / none |
| Perilous | 14 (+15) / 3, 6, 9 | 14 (+15) / 6, 9 |
| Dire · Ultimate | 14 (+15) / 3, 9, 11 | 14 (+15) / 3, 9, 11 |

Higher difficulty means stronger and more dangerous enemies and more Leader HP.

### Manual pools and speed vote

**Manual pool groups.** With at least 6 occupied seats (AI included), the host turns off Independent pools and ticks Manual pool groups in the room settings. Click two members of different pools, or drag one onto the other, to swap them. Six players make 3+3, eight 4+4, twenty five groups of four. Swapping changes only whose stock of Operators and equipment they share. Adding or removing seats restores automatic groups. These matches are marked unofficial.

**Speed vote.** The host turns it on in the same settings (off by default). Connected, surviving real players click "Vote ×2" to agree and again to withdraw. Votes are checked at the start of each normal battle; all must agree. A battle and the Unite after it then run at twice the base speed. Final Assault and Hidden Core always use the base speed.

## 2. Economy

| Item | Value |
| --- | --- |
| Funds per round | Alliance seasons (1 and 2): `min(3 + round, 12)`, so 4, 5, 6 … and 12 from Round 9. Regulation (Season 3): `min(3 + round, 11)`. Quick Simulation: `min(5 + round, 11)` |
| Unspent Funds | **Lost at the end of the Rest Phase** (except with the Strategy Cannot). The game asks once if you ready up with Funds left |
| Recruiting, tiers I–VI | 2 / 3 / 3 / 3 / 4 / 4 |
| Refresh | 1 |
| Selling an Operator | Always returns **1**, Elites included |
| Freeze | Free; keeps the unsold slots for the next round |
| Dispatch Center level 1→2 … 5→6 | Perilous and above 5 / 8 / 11 / 12 / 13; Team Standard 5 / 8 / 10 / 11 / 11; Solo Standard 1 / 1 / 5 / 8 / 10. The price falls by **1 every round** (to 0 at least) |
| Other income | Bounties, the Foresight and Marvel Alliances, Knightly Savings, some Strategies and traits |

The Dispatch Center level decides the **highest tier** the shop can offer and the number of slots (Perilous and above: 3 / 4 / 4 / 5 / 5 / 5 Operator slots plus 1 equipment slot). A new slot stays empty until the next refresh.

**Equipment** cannot be sold; on the Bench it can only be destroyed. Equipment given to an Operator is locked to them. A third item replaces one you choose, which is destroyed. Equipment returns to the Bench when the Operator is sold or merged into an Elite. Items used up on equipping, such as the Alliance Coin and Doctor Hologram, also destroy the chosen item first; Elites cannot use Doctor Hologram.

- **Mutated Cells** destroy the wearer after the battle, return to the Bench with the other equipment, and give a random normal Operator one tier higher (up to VI). The cells can be used again.
- **Sturdy Victorian Hammer** keeps its wearer alive for 8 seconds at the first fatal hit, once per deployment.
- **Pointing Stick** (from Dobermann's Strategy) offers 3 bounties when used on the board. You cannot ready up until you choose one. If a Team timer runs out, one is chosen at random.

## 3. Recruiting, the Bench and promotion

- **Buying takes two clicks.** The first selects a card and opens its details; clicking the card or the gold bar again buys it. Click elsewhere or press Esc to cancel. Leveling up and promotion rewards work the same way. Free picks from Strategies or equipment appear in the shop slots.
- **Pool.** Solo has 12 / 14 / 18 / 16 / 8 / 5 copies of each Operator for tiers I–VI, with a few exceptions. A four-player alliance shares twice as many. An owned normal Operator uses 1 copy, an Elite 3. Cards already shown can still be bought when none are left.
- **Equipment stock** is 4 / 6 / 7 / 8 / 7 / 3 per item by tier, for Solo and Team alike, with a few lower limits. Advanced equipment uses 2.
- **Limits.** At most **8** Operators on the board and **10** places on the Bench. With a full Bench you cannot buy or take recruits, even the third copy that would make an Elite. Units you receive in other ways go to the **temporary Bench** (5 shown, more wait in line) and move to the Bench as places open. In Seasons 1 and 2 you cannot ready up while it holds units. In Season 3 you can, after a warning, and what is left there is destroyed. Units that arrive during battle or settlement stay until the end of the next Rest Phase.
- **Elites.** Three copies of an Operator merge automatically into an **Elite** (Kazemaru needs 2). If one of them is on the board, the Elite appears on its tile with the same facing; otherwise it goes to the Bench. Equipment returns to the Bench.
- **Promotion reward.** Each promotion offers 1 of 3 different random Operators **one tier higher** (up to VI) for free. It cannot be refreshed or frozen, but waits until you choose.

### Operator Loadout

It has three tabs and is saved outside matches: changes made before Confirm Match Info ends count for this match, later ones for the next.

- **Loadout**: skill, module (Elites only), Potential (1–6) and level for each Operator. The defaults are Potential 6 and Elite 2 level 60. Level gives an ownership bonus: Elite 1 ATK and DEF +5%; Elite 2 ATK +10%, DEF and HP +5%; Elite 2 level 60 +10% to all three. The card view shows the Operators by tier, and Quick Setup changes settings directly on the cards. Import and export carry everything.
- **Operator Roster**: mark Operators you do not own. As in the official game, 55 pieces can be replaced by a **substitute**, for example Sharp for SilverAsh. The substitute's stats, skills, talents and range are used, while Alliance, trait, tier, price and merging stay those of the original. Everything is owned by default.
- **Custom Squad**: candidates for tiers V and VI (four slots each, six in Season 3); you take up to two per tier into a match. A slot holds a 6★ Operator you own or a prototype Operator. They appear **only in your own shop**, from Dispatch Center level 5 and 6, with their own stock (Solo 8 and 5, Team 16 and 10). Promotion rewards can offer them one level earlier. They have no trait and count for the Alliances of their faction. All six seasons also offer Ash, Kirin R Yato, Violet Mizutsune Orchid, Ela, Marcille, Sakiko Togawa and Makoto Yuki.

In Seasons 1 and 2, click Adjust at the bottom of Confirm Match Info to choose 0, 1 or 2 per tier, then apply the list. In Season 3 you choose from six preset slots per tier after the Strategy; if you do not confirm in time, you play without Custom Squad Operators.

**Skins** come from cosmetic plugins that the host installs and you turn on in Settings. They change only the look. Teammates see your skins; "show other players' skins" controls what you see.

## 4. Placing and facing

- Drag an Operator from the Bench to the board; valid tiles light up. Melee Operators go on the ground, ranged ones on high ground. Hookmasters and Push Strokers can use both. Nothing can be placed in deep water.
- After releasing, slide on the **direction wheel** up, right, down or left. Orange stripes preview the range. Release in the center or click ✕ to cancel. To change only the facing, drag the Operator back onto its own tile.
- **Click by the tile on the ground**: the unit standing on that tile is selected. Click enemies on the body or near their feet.
- Clicking an Operator shows its range with Retreat and Sell. Right-click or long-press for details. In battle the details show live values, green when above and red when below the base value. Base values follow your Potential and level at 0 Trust.
- **Summons** are placed by hand. Placing their Operator puts the summons on the Bench; drag them out like Operators. They do not use a deployment slot. Reinforcements of Tacticians (Vigil's wolves, Muelsyse's Fluid Mass) must be in the summoner's range. Catherine's devices shield the Operator on the tile they face. Silence's Medic Drone and Shamare's doll deploy once free at the start and again with each skill. Units that leave after a time take no damage; their HP bar is the timer.
- **Blocking** needs contact: enemies within about 0.7 tiles. Ground Operators cannot block flying or hovering enemies. When a blocker falls, another Operator in contact with a free block takes over at once. **An Operator can always attack what it blocks**, whatever its range or facing, and prefers it; Marksmen still shoot flying enemies first, and Medics keep healing.
- Blocked enemies attack their blocker. Unblocked ranged enemies choose the highest taunt level, then the unit deployed last, so summons and Operators at the lower right are hit more.
- **Prep coverage heatmap** (Settings → Battle Display in a match, off by default): click the eye at the bottom left and choose attack, physical, Arts, anti-air, healing, block or skill. The number on a tile is how many units cover it; for block it is the total block.

## 5. Unite (Team matches)

Unite starts when **someone leaked and someone else had a Perfect Battle** (everything defeated, nothing leaked). Up to 2 of those teammates bring their lineup to fight all the leaked enemies.

- They keep only their HP ratio and SP. Skills that were active are off again. Operators who were down start down with a full redeployment time.
- Helpers are chosen by: most units on the board, then having an active Alliance, then most units standing, then seat order. With two helpers, the first one takes the right half and meets the enemies first.
- It is fought on this round's battlefield, on both halves. **Alliances do not gain stacks** in Unite.
- Whoever defeats a bounty enemy gets its Funds.
- Enemies that survive cost LP to the player who leaked them. If nobody had a Perfect Battle, LP is deducted directly. Each player loses **at most 10 LP** in a normal round.
- The orange "×N" at the top is how many of your leaked enemies are still on the Unite battlefield.
- The result appears in the settlement box: cyan if everything was stopped, orange if some got through but you lost nothing, red if you lost LP.

## 6. Alliances

Operators belong to 1–2 Alliances. An Alliance becomes active when enough **different** members are on the board. For Foresight, Marvel and Investor, members on the Bench count too.

- **Core Alliances** (Yan, Sargon, Victoria, Kjerag, Laterano, Ægir, Siracusa, Kazimierz): active with 3, with a strong extra effect at 6.
- **Additional Alliances** (Precision, Swift, Agile, Arcane, Durable, Aid, Foresight, Marvel, Investor, Raid, Resilient, Harmony, Assist Operator, Solo, Elite): mostly 2 or 3. Solo needs **exactly 1**; Elite counts the Elites on the board. Operators without a faction Alliance are Assist Operators.
- **Disabled this match**: some Alliances are drawn at random and their Operators do not appear. Standard always disables Laterano, Ægir, Kazimierz, Agile, Arcane, Marvel, Investor, Raid, Solo and Elite. They are gray with a ✕.
- **Harmony**: while active, every core Alliance with members on the board counts one more.
- **Yan at 6**: summons a flying guardian (two at 9) that follows the enemy with the highest taunt and breathes fire on it. It cannot be healed or buffed by allies.
- **Stacks** make an Alliance stronger. They last the whole match, but work only while the Alliance is active, and most can only be gained then. Rewards reached while inactive (such as Victoria's hammer every 25 stacks) are given when it becomes active, once each. The limit is **999**.
- **Traits** about the start or end of the Rest Phase or refreshing work only for Operators on the board, unless the text says they also work on the Bench (Lappland, Perfumer, Podenco and some others). Traits on gaining or selling always work. Lappland's stack comes with the first manual refresh each round that she sees.
- **Bonuses**: "+X%" to ATK, DEF and HP from Alliances, Strategies, equipment, cards, traits and skills are **added** together. Damage multipliers multiply each other, but the same effect counts only once, at its strongest.
- Two copies of an item merge into a stronger one. Some combinations give extra Alliances: a Damazti Isomorph with an Alliance's equipment makes the wearer count as a member of it.

If the Alliance bar covers the board, use Collapse on its left. In the Rest Phase it shows the stacks you are expected to gain at the end; random sources and teammates are not included.

## 7. Final Assault and Hidden Core

- **Final Assault** (Round 14; Round 9 in Solo Standard): players are paired at random, one on each half of a shared battlefield (the right half is mirrored). **Everyone reduces the same Leader HP bar**, which grows with the number of surviving players. The team's LP becomes one pool without the limit of 10. The battle **continues** after the 120-second countdown, but the team then loses 1 LP per second (after 150 seconds for teams that started with AI teammates). The Leader at 0 HP means victory; LP at 0 means defeat. Alliances gain no stacks.
- **Damage limit**: a single hit of **300000 or more on a Leader does nothing**. 299999 counts normally. Parts, guards and drones are not affected.
- In the Rest Phase before these rounds you place on your half of the Leader's battlefield and see your partner's lineup live. Partners have a green frame.
- **Leader parts**: destroying a drone of "Hypothetical Adversary: Armor" removes 2% of the Leader's HP. In the Hidden Core, damage to its sword, hammer and the other Leader's spring also counts against the HP bar; 15 hits on the flying sword or hammer paralyze it.
- **Large Leaders** can be hit on any of about 5×3 tiles and cannot be blocked.
- **Hidden Core** (Round 15, Perilous and above): opens after victory if the team's active Alliance stacks total **more than 1200** (Solo more than 350) and LP is at least 2. Losing there does not affect your victory.

## 8. Emotes and spectating

- The communication button at the bottom left opens 6 sets of 6 emotes. One emote per second, shown for 3 seconds.
- In the Rest Phase or after your own battle, click a teammate's avatar and go to their battlefield. To do it during your own battle, turn on "Watch teammates during battle" in Settings → Battle Display; slow devices may stutter. In Unite and Final Assault, ‹ › switches between left half, full view and right half.
- The quick view beside the team bar shows each seat's Alliances, Operators and Strategy.
- When eliminated, you can watch any battlefield, and the view follows the player you last chose.
- **Spectators**: each alliance has 2 extra seats by default (2–20 if the host allows). Enter the key under Select Alliance Mode and click Spectate, also during a match. Spectators cannot buy, place, ready up or send emotes. The creator can remove them. Switch to spectator in the waiting room gives up your seat; Take a Seat returns to it.
- The Alliance bar always shows the player you are watching, with their name in front.

## 9. Results and titles

Each title goes to one player: **Stronghold Star** (most Leader damage, victories only), **Steadfast Alliance** (most active stacks), **Rock-Solid Defense** (least LP lost), **Elites Assemble** (most promotions), **Fully Armed** (most equipment given) and **Big Spender** (most Funds spent).

After a short intro you see your own report, then the alliance page with a card for each seat. The data button opens all statistics. On the alliance page you can **like** each real teammate once per match; it cannot be undone and changes no rewards.

**Level**: matches earn Stronghold Certification by rounds cleared, difficulty and mode, up to level 60. The Daily Goal gives 300 extra once a day at 200 points; the day changes at 04:00 local time. Levels come from this browser's records, and unofficial matches do not count.

## 10. Tips

- Early on, getting one Alliance active is safer than buying scattered high-tier Operators. Three copies also give a free recruit of a higher tier.
- Funds do not carry over: refresh or level up instead. If you cannot afford a card, **freeze** the shop.
- The level price falls every round, so waiting a round or two can pay off.
- Check the enemy preview at the top right. Keep ranged Operators for flying enemies; **hovering** enemies also count as air units until they are stunned, frozen or asleep.
- In a Team match, avoid taking the same Alliance as a teammate, since the pool is shared.
- Around 10 LP, a Perfect Battle comes first, because one round can cost up to 10.
- A lineup that clears reliably helps everyone, because only Perfect Battles can join Unite.
- The Hidden Core looks at the team's **total active stacks**, so build stacks late. More than 999 in one Alliance is wasted.
- Operators can be placed inside **orange fences**, where ground enemies cannot walk. They attack in range but block nothing and are rarely hit.
- The host changes the difficulty at the bottom of the waiting room; the others then ready up again.
- **S.W.E.E.P.** on the right of the lobby lists Alliances, Strategies and enemies. The Protocol Database has the official rules and update notes.

## 11. Hotkeys

| Default key | Action |
| --- | --- |
| `W` | Buy the shop card under the pointer |
| `R` | Refresh the shop |
| `F` | Freeze / unfreeze the shop |
| `D` | Level up the Dispatch Center |
| `Q` | Retreat the selected Operator, or the one under the pointer |
| `X` | Sell the selected Operator, or the one under the pointer |
| `Space` | Ready / cancel; pause / resume in Solo battles |
| `Esc` | Cancel / close (cannot be changed) |

Except for `Esc` and pausing, they work only in the Rest Phase, and not while you type, spectate or are stepped away. Change them in Settings → Controls → Hotkeys: click a key, then press the new one. If it is in use, the two swap. Letters, digits, Space, punctuation and Delete / Insert / Home / End / PageUp / PageDown are allowed.

**Settings** have six groups: Interface, Audio, Battle Display, Controls, Appearance, and Resources & Feedback. The box at the top searches the options available where you are; some exist only inside a match and some only outside.

- **Damage Numbers** (on) shows every hit and heal. **Official Damage Numbers** (off) shows only the red numbers of the official game.
- **Ammo and energy numbers** (off) shows remaining ammo and stored energy under the bars.
- **Screen Fit**: four sliders move the edges for phones with notches or curved screens; 50 is neutral. **UI Size** (75–100%) shrinks the interface on phones when Text Size is Small.
- **PRTS hand cursor**: the skeleton-finger pointer, with a size setting.
- **Interface theme**: import a theme ZIP or folder in Appearance. It is stored only in this browser. "Classic UI" brings back the older lobby.
- **Plugins**: hosts can install plugins on the server. Cosmetic ones change only pictures and sound, for the whole room or just for you.

**Full screen on iPhone and iPad**: open the game in Safari, tap Share → Add to Home Screen, keep "Open as Web App" on, then start it from the Home Screen and turn the device sideways.

## 12. Reporting a problem

Open Settings → Report a problem, click Copy diagnostics and paste it into a GitHub issue with a description. It contains the version, browser and device, phase and round, downloads and recent errors, and by default the current battle so it can be reproduced. It is created in your browser and never sent automatically. Player names and room codes are replaced with placeholders.

## 13. Statistics (this device)

Open Personal data → Statistics in the lobby, or Statistics on the title screen or in the waiting room. Records are in this browser only, so export them before changing browser or clearing site data. Importing merges records and skips duplicates.

| Tab | Content |
| --- | --- |
| Overview | Name, trophies, Solo and Team totals, titles, wins, Hidden Core, best rounds, by difficulty |
| Alliances & Strategies | Usage and results, with the Operators of your most used Alliances |
| Battle totals | Time, enemies defeated, damage and more |
| Match history | One row per match. Full records reopen the results page; saved replays have a Replay button |

A match counts if it reached the results, or if you left after clearing at least one round (counted as an elimination). Leaving earlier is listed but not counted. Test matches never count. Matches with gameplay plugins, independent or manual pools, repeated Strategies, Teammate rescue or a changed enemy HP multiplier are left out unless you include unofficial matches. The latest 1000 matches are kept, up to about 0.8 MB, and Team records contain your teammates' names.

### Battle replays

Saving is on by default (Settings → Battle Display). Open Statistics → Match history → Replay.

1. Choose a round and view, then pause, change speed or drag the bar. The battle is simulated again from its recorded input, so jumping takes a moment.
2. Battle events filters by Operator and type. Clicking an event starts two seconds before it. You can add marks.
3. Rehearse opens the battle in training to try another setup. It works for normal battles on one battlefield.
4. Share Replay exports a file or a share code without tokens, room codes or server addresses. Import Replay reads them on another device.

At most 50 replays are kept, 16 MiB each and 64 MiB in all; the oldest are removed first. Another game version may give a different result.

### Personal data backup

Choose export / import on the title screen or under Personal data, click Generate Recovery Code, then copy it or save the `.spdata` file. It contains your profile, name, avatar, records, achievements, loadouts and settings, so keep it private. Replays are not included. In a new browser or at a new address, load the file or paste the code, check the preview and confirm.

### Convenience and recovery

- "Resume local match" on the title screen or in the lobby returns to a match whose window was closed.
- Any seated player can start **Reroll setup** while confirming match info, once every 30 seconds. All real players must agree.
- **Assets & resources** preloads art and voices or imports an asset ZIP. Imports work only over HTTPS or on localhost. The pack of voices to download is separate from the voice you play with, and each Operator keeps at least one.
- **Lobby background and music**: seasonal, built-in or your own files. Images up to 30 MB, videos up to 60 MB (MP4, WebM, 1080p), music up to 20 MB.
- **Allow spectators to take over AI seats** (off by default): a spectator asks in the Rest Phase, and more than half of the connected real players in the room must agree within 30 seconds.

## 14. Test rooms

Test rooms exist only if the host starts the server with `SP_TEST_MODE=1` or `--test-mode 1` (`force` when the computer has a public address). Tick Test room when creating a room. They are marked as tests everywhere and record nothing. The creator gets a panel, toggled with the backquote key, to change Funds, LP, rounds, phases, the next shop, stacks and more.

## 15. Game versions

| Version | Official event | Dates (Beijing time) |
| --- | --- | --- |
| Season 1 · Part 1 | Stronghold Protocol: Alliance V1_1 | 2025-11-14 – 11-25 |
| Season 1 · Part 2 | V1_2 | 2025-11-25 – 12-12 |
| Season 2 · Part 1 | V2_1 | 2026-03-14 – 03-27 |
| Season 2 · Part 2 | V2_2 | 2026-03-27 – 04-25 |
| Season 3 · Part 1 | Stronghold Protocol: Regulation, Sequence I, V3_1 | 2026-11-08 – 12-02 |
| Season 3 · Part 2 | V3_1_1 with adjustment 1.0.1 | from 2026-12-02 |

New players start with Season 3 · Part 2. The version button at the top right of the lobby changes the version, and the browser remembers it. Alliances, Strategies, Operators and difficulties follow the version; Seasons 1 and 2 · Part 1 have no Ultimate.

A room has its own version, and joining loads its data. The creator can propose a switch; every seated real player must agree within 60 seconds, and everyone readies up again. Loadouts and ownership are saved per Operator and shared by all versions, while each version has its own Custom Squad. Statistics can be filtered by version. Alliance and Regulation differ in some rules, such as Funds and the temporary Bench above.

**Regulation (Season 3)** adds Quick Simulation and Solo levels 1–20. Its start screen lists the modes or levels, with rounds, Hidden Core and battlefield at the bottom.

## Pool & Wishlist and tools

Open Pool & Wishlist at the top right of the shop in the Rest Phase to see your pool's Operators and equipment. Filter by tier or name, hide sold-out ones or sort by what is left.

- **Follow**: click ☆ in the pool, Alliance members, details or on a shop card; click ★ to remove it.
- **Notice**: when a target appears, its card gets a gold frame and ★, and a short notice opens. The sound is off by default.
- **Refresh protection**: if a target is still in the shop, refreshing asks first.

The same switches are in Settings → Battle Display during a match. Settings → Interface can hide the tool buttons at the lower left and the emote and ping bar.
