# Stronghold Protocol: Alliance

[中文](README.zh.md) · English

Recruit Operators in your browser, set up a lineup and fight alongside friends. This is a non-commercial, extended fan version of the Arknights mode *Stronghold Protocol: Alliance*. It supports Solo Simulation and **Team Simulation for 1–4 players**. The host can raise the limit to 20 players, and AI can fill empty seats.

**[Project page and feature gallery](https://zhewang448.github.io/Stronghold-Protocol/)** · [Download the release](https://github.com/zhewang448/Stronghold-Protocol/releases/latest) · [Run the game](#run-the-game) · [Play with friends](#play-with-friends) · [Features in detail](#features-in-detail) · [Report a problem](https://github.com/zhewang448/Stronghold-Protocol/issues)

This source is extended version **`v0.4.2-extended.10`**, based on upstream v0.4.2 and following upstream up to [round 119](CHANGELOG.md). [Changes and upgrade notes](docs/RELEASE-V0.4.2-EXTENDED.10.md) · [Update history](docs/LOCAL-CHANGELOG.md) (both in Chinese)

Operators and summons now strike on the hit frame of their attack animation. Kazemaru's "Paper Substitute" only unfreezes the slot it replaces, and the list of disabled Operators only shows those loaded in the current mode. Server hosts can configure a certificate to enable HTTPS.

> This project is not affiliated with or licensed by Arknights. The rights to game assets and data belong to their owners; see [NOTICE.md](NOTICE.md).

## English in this copy

- The game opens in English with English voices for anyone who has not saved another choice. If your browser already saved Chinese, switch at the top right of the title screen or open `http://localhost:3000/?lang=en`.
- All six seasons have English game text. Official English is used where it exists; the rest is a community translation. The overlays of three older seasons were made for this copy.
- The host console, setup, doctor and start scripts are in English. Set `SP_ADMIN_LANG=zh` to get the Chinese console back.
- The developer documents, changelogs and source comments are still in Chinese, and so is any Chinese text drawn inside official pictures.

## Run the game

You need **Node.js 22 or 24** and a modern browser with WebGL. Windows, macOS and Linux can all host. Phones work best in landscape. Battles are simulated in each player's browser, so device speed affects smoothness.

### Start it

- **Windows**: double-click `scripts\start-windows.bat`.
- **macOS / Linux**: run `bash scripts/start.sh` in the project folder.

The script checks the environment and assets, starts the server and opens the browser. The game address is `http://localhost:3000` by default. The console address is on the `Console:` line of the start log. Press `Ctrl+C` in the window to stop the server.

By hand:

```powershell
git clone https://github.com/Shu-sui/Stronghold-Protocol-English.git
cd Stronghold-Protocol-English
npm ci
npm run setup
npm start
```

`setup` prepares the data and the default art. The project's documents put the first download at about 720 MB, while its asset list adds up to about 3.3 GB, so keep at least 4 GB free. If it is interrupted, run it again to resume. If the download fails, try:

```powershell
node tools/setup.mjs --asset-source=mirror
```

Skins are installed separately. Restart the server and refresh the game page afterwards:

```powershell
node tools/install-skins.mjs --all
```

If something does not start, run `npm run doctor` to check the Node version, assets, port and network.

### Windows launcher 1.4.3

[Download the Windows launcher 1.4.3 (x64 ZIP)](https://github.com/zhewang448/Stronghold-Protocol/releases/download/v0.4.2-extended.10/StrongholdProtocolLauncher-v1.4.3-win-x64.zip). Extract it and double-click `StrongholdProtocolLauncher.exe`. Choose an empty folder to install the game and a portable Node.js automatically, or import an existing instance. Closing the window leaves the game server running; to stop it, use the launcher's stop server button. For the download proxy, updates and instance management see the [launcher notes](launcher/README.md). Note that the launcher downloads the published release, which does not contain the English additions of this copy.

### Release packages

**A basic install is the Lite program package plus three asset packs: common, local and fx.** The launcher assembles them for you. To install by hand, merge the folders of the four ZIPs of the same version; add the dynamic ZIP if you want animated illustrations. The 37 new audio files of Season 3 Part 2 come with the asset packs, so Lite with art from public sources may lack them. [Releases](https://github.com/zhewang448/Stronghold-Protocol/releases)

| File | What it is for |
| --- | --- |
| `*-lite.zip` | Game code and runtime dependencies. Combine with the three basic asset packs for a new instance |
| `*-update.zip`, `*-update-index.json` | Direct incremental upgrade from `v0.4.2-extended.9` only. For older versions, check the upgrade paths in the console |
| `*-common-art.zip`, `*-local-art.zip`, `*-fx-art.zip` | Signed asset packs, downloaded as needed by the updater and launcher |
| `*-dynamic-art.zip` | Optional animated illustrations; tick it when creating an instance, or add it later in the console |
| `*-art-index.json` | Used by the launcher and updater to verify assets and match packs |
| `SHA256SUMS.txt` | SHA-256 checksums of the packages |
| `SHA256SUMS.txt.sig` | The maintainer's Ed25519 signature of the checksums; older versions do not have it |

### Upgrading

**This incremental package only upgrades `v0.4.2-extended.9` to `v0.4.2-extended.10`.** End matches, back up the install folder and saves, then check for updates in the host console. Old Rest Phase snapshots may not be recoverable, and old replays simulated again with the new battle timing may give a different result. Restart the service after updating and have all players refresh the page. An official update replaces files in this folder, including the English changes.

For older versions, follow the console's prompts step by step. If an old console cannot update, install this version in a new folder with the launcher, or stop the service and extract it to a new folder, then move the records and settings you need from the old `logs/`. For upgrades across seasons see the [deployment guide](docs/DEPLOY.md#本库控制台的增量链与素材分包).

### Official local assets

Emotes and the tutorial pictures come from public mirrors with the other art. The default download does not include official battlefield scenes, the 3D board, summon models and other local assets. Without scenes the 3D board falls back to metal tiles.

The best source is `*-local-art.zip` and `*-fx-art.zip` from the [release of the same version](https://github.com/zhewang448/Stronghold-Protocol/releases), or extraction from a game client on your computer. If you only have the upstream full package of the **same base version**, copy `public/assets/local/` and `data/local-assets.json` from it. Assets added by the extended version must still come from this project; see the [deployment guide, section 6](docs/DEPLOY.md#6-本地客户端素材可选).

## Six game versions

Seasons 1 to 3 each have two parts. Season 3 Part 2 is the default for new players; an existing player's saved choice comes first. An existing alliance switches version when the host proposes it and all real players agree. The seven locally added collaboration Operators can join a Custom Squad in all six seasons. The host can limit the server to one version with `--versions act2autochess`, or give a list and default with `--versions <id,id> --version-default <id>`. [Deployment options](docs/DEPLOY.md#11-六版本开放与部署配置)

## Play with friends

1. Start the server and send friends the **local network address** from the start log. Players on the same network open it in a browser.
2. Choose Team Simulation and create an alliance, then share the 4-character key or the invitation link. You can also invite online players of this server from the waiting room; they join after accepting.
3. Wait for friends or add AI teammates to empty seats, then start the match.

If you are not on the same network, the Windows script can create a temporary public address. Install Node.js and cloudflared and prepare the game first:

```powershell
winget install Cloudflare.cloudflared
.\scripts\start-tunnel.bat
```

If you have a certificate, set `SP_TLS_CERT` and `SP_TLS_KEY` to serve [HTTPS/WSS](docs/DEPLOY.md#24-反向代理与-https有域名时) directly. The host console still uses its own port.

A temporary address can change when the tunnel restarts, so [export your personal data](#personal-data-backup-and-domain-migration) before changing address. `Ctrl+C` stops the processes this window started; when connected to an existing service it only closes the tunnel. For ports, running in the background and other ways to connect, see the [script notes](scripts/README.md) and the [deployment guide](docs/DEPLOY.md).

Your own reverse proxy must forward the WebSocket `/ws` and run one permanent Node.js instance at the root path of the domain. Player profiles are stored in the local browser; there is no online account system, so anyone who knows the game address can enter. By default the host console is limited to the hosting computer.

After a refresh or a lost connection, you can return to a Team match within **10 minutes** and to your seat in a Solo match within **24 hours**, as long as the server and match are still running. By default a recovery file is saved on the host at every Rest Phase. After a restart of the same version, matches in progress resume at the start of the latest Rest Phase with the same Improv choice; a restart during battle means replaying the round. Players reconnect with the same browser identity. Waiting rooms and chat are not restored. Matches cannot resume if recovery is off or the version fingerprint differs, and matches with gameplay plugins cannot be recovered across a service restart yet.

## Features in detail

![Overview of the interface: shop wishlist, manual pool groups, likes after a match and re-simulation](docs/img/features/branch-overview.webp)

| I want to… | Go to |
| --- | --- |
| Try a lineup before a match | [Battle training](#battle-training) · [Named loadout presets](#named-loadout-presets) · [Custom Squad](docs/FORK-FEATURES.md#自选编队每阶最多带两名) |
| Play with teammates | [Pools and speed vote](#larger-alliances-and-groups) · [Room settings](#alliance-and-room-settings) · [Invite players](#online-players-status-and-invitations) · [Chat and pings](#notices-chat-and-battlefield-pings) |
| Find cards, set up and review | [Wishlist and coverage heatmap](#shop-wishlist-and-coverage-heatmap) · [Statistics and replays](#in-match-statistics-records-and-replays) |
| Change device or look | [Personal data backup](#personal-data-backup-and-domain-migration) · [Collaboration Operators and skins](#collaboration-operators-skins-and-team-posters) · [Phones and personalization](#phones-and-personalization) |
| Host a server | [Host console](#host-console) · [Assets](#assets-and-loading) · [Plugins](#plugins-and-test-tools) · [Updates and recovery](#hosting-updates-and-recovery) |

The [feature gallery](docs/FORK-FEATURES.md) (Chinese) shows each screen with its options. [Repositories](#repositories) lists the original project and community contributions.

### Battle training

**A real training ground for comparing skills, equipment, Alliances and positions.** Every player can open Battle training near Operator Loadout in the lobby; no room or studio key is needed. Available since `v0.3.3-extended.15`.

![A battle trial on a real battlefield: Exusiai's range and live statistics against a dummy](docs/img/features/training-battlefield.webp)

- **Single-Operator dummy and lineup simulation**: choosing an Operator places it for testing. You can also set up a board, turn units, change skills, promote to Elite and drag equipment. Supports the six built-in versions enabled on the server, normal waves and Leader battles with one or two battlefields.
- **A/B comparison under equal conditions**: copy a setup, change skills, modules, equipment, Alliance stacks or positions, then compare total damage, DPS, healing, damage taken, leaks and time. Use quick calculation, or a synchronized split view on desktop.
- **Expandable battle report**: damage-type bars, contribution ranking with portraits, effective healing/HPS, unit details and A/B curves over time. Playback can be paused, sped up, replayed and scrubbed.
- **Replay re-simulation and battle events**: take a normal single-battlefield battle into a trial, keep the original as A and adjust B. Jump back two seconds before events such as leaks, Operator defeats and skill activations, or add your own marks.
- **Batch trials and coverage heatmap**: compare A and B with the same 1–100 seeds for success rate, leaks and damage spread, and open typical samples. See theoretical coverage during preparation and where damage actually landed afterwards.
- **Separate setups**: trials read a copy of your personal loadout. Drafts and named setups are stored in the browser and can be imported and exported. Phones get a single battlefield with detail and statistics panels; without assets a 2D or portrait battlefield is used.

![Training ground comparing two setups with the same seeds](docs/img/features/training-batch.webp)

Trials do not change your loadout or real matches and do not count toward your record. Damage is HP actually removed, and summons count for their Operator. Average DPS includes the opening animation and idle time. See [Battle training](docs/TRAINING.md) (Chinese).

### Named loadout presets

On the Loadout page you can name and save the current setup and switch with the selector in the top bar, up to 20 presets. Presets can be renamed, saved as new and deleted. Changes never overwrite a preset by themselves; before switching you can save them, switch anyway or cancel.

Presets are shared between game versions. They save skills, modules, Potential, level and skins by default, with optional random-skin rules, locked lists and the Custom Squad of a chosen version. Empty squads are labeled. Applying a preset replaces only the ticked parts. Presets live in this browser and site only and can be moved with the personal data recovery code. Ownership can be saved too; board positions and match equipment are not included.

When saving, choose everything or limit the Operators to game versions open on this server. "Exclusive to a version" is only available when all six versions are open and their lists are loaded; with several versions ticked, the exclusive Operators of each are combined. The list is fixed when you save, and settings outside it are kept when you apply it. The same "all / exclusive" filters work for browsing, exporting and importing. Import previews the format, source range and optional fields, and lets you narrow the range or leave fields out. Files with ranges or substitutes use this project's newer format, which old pages may refuse. Upstream-compatible exports leave out this project's additions and keep only the first two candidates in place; the limits are explained before exporting.

The screenshots here were taken on 2026-12-12 on an isolated local instance with demo data; see the [screenshot notes](docs/img/features/README.md).

### Larger alliances and groups

**The four-player limit is lifted to twenty.** After creating an alliance, the host can choose **4 / 8 / 10 / 16 / 20 players** in Alliance Settings (the gear at the bottom of the waiting room). The default is four. The limit is fixed once the match starts, and AI can fill empty seats.

![Player limit in the alliance settings](docs/img/features/expanded-coop-capacity.webp)

Groups depend on the number of participants at the start, including AI but not empty seats or spectators. From six players on, pools are split by seat by default; twenty players make **five groups A–E of four**. Each group has its own Operator and equipment stock. Strategy and Improv drafts run in parallel between groups and in order within a group, with six Improv choices per group. Groups do not change after someone leaves or is eliminated.

![Strategy draft with twenty players in groups A–E](docs/img/features/expanded-coop-groups.webp)

Each Unite battle still has at most two helpers, with up to five rounds for a fixed number of groups. Leader battles remain two players per battlefield. Statistics can be filtered by group or all players, twenty seats have fixed colors, and the host's monitor wall pages by four seats.

Thanks to **LongQianChen** for the larger-alliance design and **SiderLock** for adapting it to an earlier version. In the convenience settings the host can also swap members between pools by hand, or allow a unanimous vote to speed up the next battle. After a match you can like real teammates. See the [credits](NOTICE.md#同盟分池结算互赞与投票加速) and the [rules](docs/EXPANDED-COOP.md) (Chinese).

Both house rules are off by default, and a room using them cannot search publicly for teammates. Manual groups need at least six occupied seats (AI included): turn off independent pools, then click or drag two members of different pools to swap them. Adding or removing seats returns to automatic groups.

![Swapping members of different pools before a twenty-player match](docs/img/features/manual-pools.webp)

Speeding up needs the agreement of every connected, surviving real player. It starts with the next normal battle, and the following Unite also runs at double speed. Withdrawing a vote during a battle does not affect that battle. Final Assault and Hidden Core keep normal speed.

![Speed vote button and number of votes](docs/img/features/speed-vote.webp)

The battle report opens on your own page. Likes do not change rewards; they survive a reconnect and are cleared when a new match starts.

![Four-seat battle report with like buttons for real teammates](docs/img/features/settlement-likes.webp)

### Alliance and room settings

Click the gear at the bottom of the waiting room for Alliance Settings. Before the match, the host can set a private room, the player limit, AI teammates choosing last and, if the server host allows it, spectators replacing AI or Unite stacking. Alliance options that do not apply have no effect in Solo Simulation.

![Convenience rules and room options](docs/img/features/room-settings.webp)

The convenience settings are: equipment on the Bench, no time limit in Season 1 Solo Simulation, changing skills and modules during the Rest Phase, taking equipment off, and the Shapeshifter enhancement. In new rooms the first three are on and the last two off; rules declared by a plugin come first. Settings affect only this room and cannot change after the start. Changing them makes the other real players ready up again.

The room can also multiply enemy HP by **0.1–100** (default **1**). For normal enemies this multiplies the existing difficulty and round multipliers, and it also applies to a Leader's shared life pool. For example, 1.728 with a room value of 2 gives 3.456. Rooms with a value other than 1 are not in public matchmaking, and their matches are marked unofficial and left out of overall statistics and achievements by default. The console's all-match summary counts only confirmed default matches by default and can show custom, unknown or all records; old records without rule information are unknown. The replay page does not show the room multiplier separately.

The host can also turn on independent pools (off by default): every player and AI has a complete stock of alliance Operators and equipment. Custom Squads still use personal stock. Drafts and Unite groups follow the usual rules, and cards already shown can still be over-bought as before. This is an unofficial rule: the room leaves public matchmaking and the match does not count toward local official statistics or achievements by default.

The host can preset each AI seat's opening Strategy, or leave it on automatic. If a teammate has already taken it, the AI chooses another and the host is told. Teammate Rescue (off by default) lets a connected real player who took part in Unite and leaked nothing that round pay 10 LP within 15 seconds to save a teammate about to be eliminated, with 1 LP. The rescuer needs at least 11 LP, each teammate can be saved once per match, and AI does not rescue. This is also unofficial.

There are two spectator seats by default. The server default can be set with `SP_MAX_SPECTATORS`; a permitted host can set 2–20 before the match, but not fewer than the spectators already present.

### Online players, status and invitations

Click the online count at the top right of the lobby to see the visible players of **this server**, search names and see whether they are in the lobby, a room or a match. You can be online, away, busy or invisible, and the choice is remembered in this browser. Invisible players are not listed or counted and cannot send or receive invitations.

After creating a room, use Invite Players in the waiting room; the other player joins only after accepting. Invitations respect capacity, phase and privacy, and expire after 60 seconds. You can also share the **4-character alliance key** or the room link. No online account is needed.

![Online players and their status](docs/img/features/online-players.webp)

The server host can separately control the list, invitations, status, invisibility, the visible count and "only the host can invite". Invisible affects discovery and invitations; seats in a shared room stay visible. In the waiting room you can also pre-pick a core Alliance to tell teammates your plan; it is only for communication.

### Host console

By default the console works only on the hosting computer, at `http://127.0.0.1:3100`; the actual port is on the `Console:` line of the start log. To manage from another device, read [login and remote access](docs/DEPLOY.md#主机控制台登录与非本机访问) first.

The top shows players online, rooms, matches, CPU and memory. Rooms have Actions and Data tabs, player changes are in expandable sections, and match records can be searched, 20 per page.

![Host console with room overview and player actions](docs/img/features/host-console.webp)

| Feature | What it does |
| --- | --- |
| Rooms and players | End the Rest Phase, pause / resume Solo Simulation, end a match, close a room; change LP, Funds, Shop level, free refreshes and autopilot |
| Lineups and grants | Grant Operators, items, Custom Pick skills and modules; edit the board, Elites and equipment; manage effects, bounties and Improv cards |
| Watch live and take control | Uses the game interface, synced about every 500 ms. Read-only by default; with control on you buy, place, equip and ready up under the normal rules |
| Roll back and enemy schedule | Return to the start of any round's Rest Phase, restoring random numbers, statistics and Leader partners; view and choose enemy lineups |
| Monitoring and service | A four-seat read-only monitor wall, resources and RTT, battlefield status and takeovers; room rules, what blocks a start, and stock by group; server-wide notices, restart and shutdown |
| Event log | Connections, errors, takeovers and host actions by room, with values before and after. Keeps the latest 2000 on this computer |

Except when taking control, host changes apply directly and cost no Funds, so agree on them with the other players. Granting more than the shared stock needs confirmation, and the Hand and Bench limits still apply. Taking control does not take over a player's identity or results; AI and players who left or were eliminated can only be viewed.

### Notices, chat and battlefield pings

Server-wide notices support **up to 30 drafts** that can be saved, loaded, copied, overwritten and deleted, four templates (maintenance, update, room rules, temporary problem) and a safe live Markdown preview. Saving a draft or using a template publishes nothing. Published notices survive a restart by default with their original times; expired or removed ones do not return. The host can turn this off.

![Notice management with a draft and preview](docs/img/features/announcement-drafts.webp)

Waiting room and match share a chat window that can be moved and pinned. In a match, click the communication button at the bottom left and switch between the chat log and emotes at the top. Both pages take text, up to 200 characters per message. The latest 50 messages are kept, with history after a reconnect, unread notices and drafts; spectators can only read. When pinned, the window stays open while you click the board or send emotes.

In the console's Chat Management you can **send a host message to the room**, clear the chat, mute / unmute, and kick players or spectators. Filtered words match plain text ignoring case, are replaced with `***`, apply to later player and host messages, and are kept after a restart.

![Chat management: message log and host message box](docs/img/features/chat-management.webp)

The host settings are **Match Settings → Communication → Records & Recovery → Maintenance & Extensions → Data Cleanup**, each saved separately. They cover the Rest Phase duration, optional Unite stacking, round statistics in matches, filtered words, replay recording, restart recovery and automatic updates when idle, plus the Plugin Studio. Unite stacking is off by default; when on, supporting Operators get a new stacking allowance in Unite.

Each room can choose Unite stacking itself if the server host allows it (not allowed by default). Final Assault and Hidden Core gain no stacks from it.

![Host settings with match options and communication](docs/img/features/host-settings.webp)

Battlefield pings include attention, attack, danger, retreat, question mark and heart, with the sender's name, an animation and a sound, and disappear after 2.5 seconds. Choose a type and click a tile, or **right-click an empty tile or an Operator**. Everyone watching the same battlefield sees them. Chat and pings do not enter battle simulation, rollbacks or replays.

### Shop wishlist and coverage heatmap

Star Operators and equipment in the pool window, Alliance members, card details or the shop. The wishlist lasts for this match in this browser tab. Both the normal and canvas shops mark your targets and show a short notice when one appears. If a target can still be bought, refreshing asks for confirmation.

![Pool and wishlist window](docs/img/features/wishlist.webp)

The wishlist, shop stars, notices and refresh protection are on by default; the notice sound is off. Turning off only the shop stars still shows a gold frame. In Settings → Battle Display you can also turn on the Rest Phase coverage heatmap (off by default) to check attack and healing ranges before placing units.

### In-match statistics, records and replays

Open player replays in Personal data → Statistics → Match history. Saving is on by default and supports twenty seats. The browser keeps at most 50 matches, 16 MiB each and 64 MiB in all, and removes older ones at the limit; export important ones as a file or share code. In Battle Events you can filter leaks, defeats and skill changes, jump to an event or add a mark. A supported normal battle on one battlefield can be opened in a trial with Re-simulate. Unite, shared life pools and battles with Custom Pick slots are not supported there yet.

![Event list, progress and re-simulation of a local replay](docs/img/features/battle-replay.webp)

**Round statistics**, next to the communication button, switches between **round curves** and an **Operator damage ranking per round** for players and spectators. Curves can change metric and show a table; the ranking filters by round, player and top ten / all. The Alliance curve lists only stackable Alliances. It is on by default and the host can turn it off for all rooms.

![Round curves of several players](docs/img/features/round-chart.webp)

![Operator damage ranking by round and player](docs/img/features/round-ranking.webp)

The original **DPS / HPS battle statistics are on by default** and can be turned off in the player settings; a saved choice is kept. They are separate from the panel of settled rounds.

The console also has LP / Funds curves, leak details, income and spending by source and count, damage totals, and win rate, Operator and Alliance usage over all matches, filtered by time, mode, version, difficulty and rules. Finished matches and events are saved in `logs/results/`. The player's own statistics are stored separately in the browser and can be imported and exported.

The host console records whole matches separately, keeping the latest **50**, under Match Records → Replay. View lineups, enemies and results by round and play normal and Unite battles with pause, replay and 1 / 2 / 4 / 8× speed. Rounds 14 and 15 can be tried after a confirmation, but the shared life pool and team LP are not recorded live, so the result may differ. Matches with gameplay plugins cannot be recovered across a restart yet; replays that need extra script permission refuse to start.

![Battlefield choice, timeline and controls of a host replay](docs/img/features/host-replay.webp)

### Personal data backup and domain migration

Use **Lobby → Personal Data → Export / Import Personal Data** to create a recovery code, copy it or save it as a `.spdata` file. It contains your local profile, name and avatar, records and achievements, loadouts, ownership and Custom Squads, skin and interface preferences, personal plugin settings, and custom backgrounds and music. It does not contain reconnect tokens, host permissions or caches.

Import checks the code and shows a summary before restoring. Records are merged without duplicates, settings of the same name follow the backup, and a failure is rolled back. If the old domain still works and supports migration, you can also open the old site's window, confirm the target and allow the transfer.

![Personal data panel](docs/img/features/personal-data.webp)

**Changing domain does not move browser data by itself.** If a temporary address is gone or the browser data was cleared and you had no backup, it cannot be recovered. The recovery code contains personal data, so keep it safe. You are reminded on temporary domains or after a long time without an export; reminders can be postponed or turned off.

### Collaboration Operators, skins and team posters

The Custom Pick pool of all six seasons adds **7 collaboration Operators**: Ash, Ela, Kirin R Yato, Marcille, Sakiko Togawa, Makoto Yuki and Violet Mizutsune Orchid. Set them up in Operator Loadout → Custom Squad or grant them in the console. Some exclusive visuals are not finished; see the [notes](docs/LOCAL-DEV.md#8-联动干员进自选池) (Chinese).

Optional skins cover **169 Operators and 259 skins**, with manual choice, random equipping, import / export with loadout files, and syncing in co-op, reconnects and spectating. They change only the look, not battle values. Settings can preload images or all assets, show progress and cancel. See the [skin notes](docs/SKINS.md) (Chinese). The numbers come from the current [skin catalog](data/skins.json); what you can use depends on the installed assets.

![Loadout with card view, skins and random equipping](docs/img/features/operator-skins.webp)

If a waiting-room illustration fails to load, other versions and placeholders are tried in turn, with a limited retry when the network returns. The team poster has a change button; search Operators and illustrations by name. The choice is saved on your device and synced to teammates, separate from battle skins; clear it to return to automatic.

![Waiting room with team posters](docs/img/features/room-posters.webp)

You can also set your own **4-character alliance key** (leave it empty for a random one). Disabled Operators are grouped by Alliance in the briefing, Strategy choice and match information.

### Phones and personalization

Phones use **landscape**. The waiting room, top HUD, statistics and bottom tools adapt to small screens. Chat and pings can be moved and remember their place; tapping, long presses and swipes work. Toolbars scroll sideways when space is short.

![Lobby on a phone in landscape](docs/img/features/mobile-hub.webp)

In the lobby you can choose or upload a background, import local music, and set graphics quality, text size, a frame-rate limit and an FPS display. Personal choices are saved in this browser and move with a personal data backup. Lower the quality or frame rate to ease the load on a phone.

New users get the system pointer. In Settings → Controls you can turn on the skeleton-finger cursor with automatic size or 32–128 px. The host can set client defaults and permissions; locking a setting does not overwrite a player's own preference, which returns when it is unlocked.

### Assets and loading

Settings and the resource window can preload **required images, optional audio and voice languages**, with pause / resume, retry, cache clearing and import / export of resource ZIPs. What is optional depends on the assets installed on the server. HTTPS / localhost use the browser's resource cache; plain HTTP on a local network can still warm up. Clearing affects only this cache, not your settings and records. You still need a connection to the game server to play.

### Plugins and test tools

The upstream **Plugin Studio, Forge import, graphical templates and trial runs** are available from the host settings; content is checked against this project's plugin format and permissions. Plugins and host APIs of community forks are not interchangeable. See the [plugin guide](docs/PLUGIN-GUIDE.md) and the [community plugin index](docs/COMMUNITY-PLUGINS.md) (Chinese).

The console's **Developer Mode** gathers 6 simulation tools and 30 scenes that reuse the current local session. Test rooms must be turned on by the host and are off by default.

### Hosting, updates and recovery

| Step | What it does |
| --- | --- |
| One-click hosting | Windows scripts for local network and public access. Share the game address; the console uses its own port |
| Match recovery after a restart | Standard matches save a snapshot every Rest Phase. With the same version and rules they resume at the start of the latest Rest Phase; a restart during battle means replaying the round |
| Signed incremental updates | The console compares the size of the incremental chain, Lite package and asset packs, verifies and installs once; it uses the full package if packs are missing |
| Automatic updates when idle | Off until you turn it on. Waits for active matches to end and posts a notice first; a new match cancels the countdown |
| Start protection | Normal and public starts share the same preparation, check the instance's identity and never kill unknown processes. Planned restarts keep the tunnel, and retries are limited |
| Update verification | Checks download, extraction and backup space, a trial start, front-end files and WebSocket, then the real service |
| Backups | The console shows size and status. Keeps the latest 2 verified restore points by default (1–20) |

![Version updates and backup settings](docs/img/features/update-backups.webp)

Match recovery, program update backups and players' personal data backups are three different things. **Upgrading to another version does not guarantee that matches continue, and a program restore point is not a snapshot of the whole computer or of user data.** See the [deployment guide](docs/DEPLOY.md#本库控制台的增量链与素材分包) and [script notes](scripts/README.md) (Chinese).

## Controls

Recruit, equip and place units in the Rest Phase; battles run by themselves. When enemies leak, the top bar shows the pending loss in red with "−N", and the reduced LP appears when the round is settled. Click an Operator by the tile it stands on.

| Action | How |
| --- | --- |
| Buy / level up / choose Improv | Click once to select, click again to confirm |
| Place / move | Drag an Operator to a tile, choose the facing on the wheel and release |
| Change facing | Drag back onto the Operator's own tile and choose again |
| Equip | Drag onto the Operator's tile; 2 items each. Replacing destroys the old item, and given equipment is locked to the Operator |
| Details | Left-click an Operator on the board; right-click a card or an Operator on the Bench, or long-press |
| Hotkeys | `W` buy hovered, `R` refresh, `F` freeze, `D` level up, `Q` retreat, `X` sell, `Space` ready, `Esc` cancel / close; view or change them in Settings |
| Pause (Solo Simulation) | Pause button or `Space` during battle. Team battles cannot be paused |
| Text chat | Open it from the chat button; drag the button or title to move it. Enter sends, Shift+Enter adds a line, Esc closes. Spectators can only read |
| Pings | Choose a ping at the bottom left and click a tile, or right-click an empty tile or Operator to send the current type. Esc or a second click cancels |
| Round statistics | The statistics button after the communication button |
| Local statistics | Open Statistics from the title screen, lobby or waiting room |

Detailed rules, spectating and hotkeys are in the [player guide](docs/PLAYING.en.md). The interface supports 简体中文, English, 日本語, 한국어 and 繁體中文; switch on the title screen or in Settings.

## Configuration and stored data

| Environment variable | Default | Effect |
| --- | --- | --- |
| `PORT` | `3000` | Game port |
| `HOST` | `::` | Listening address for IPv4 / IPv6; use `127.0.0.1` for this computer only |
| `SP_ADMIN_PORT` | Game port + 100 | Console port |
| `SP_ADMIN` | `1` | `0` turns the console off (match records and replays are then not saved) |
| `SP_ADMIN_LANG` | English | `zh` serves the console in Chinese |
| `SP_ASSET_INDEX` | On | Asset addresses carry content hashes and are cached for a long time; `0` turns it off. The hash cache is `.cache/asset-hashes.json` |

For example, to use port `8080` in PowerShell:

```powershell
$env:PORT = '8080'
npm start
```

| Content | Stored in | After a server restart |
| --- | --- | --- |
| Waiting rooms, latest 50 chat messages, live console action log | Server memory | Cleared |
| Rest Phase recovery snapshots of active matches (with reconnect identities) | `logs/recovery/` | Restored by default; needs the same version and rules |
| Recovery and idle auto-update switches | `logs/recovery-settings.json`, `logs/auto-update.json` | Kept |
| Match history | `logs/results/` | Kept |
| Whole-match replays (latest 50) | `logs/replays/` | Kept |
| Host durations, Unite stacking, round statistics, social rules, filtered words, replay recording | `logs/admin-settings.json` | Kept |
| Notice drafts, notice retention and text | `logs/announcement-drafts.json`, `logs/announcement-state.json` | Drafts kept; notices follow their times and the switch |
| Update backups, version and retention | `logs/update-backups/`, `logs/release-version.json`, `logs/update-backup-settings.json` | Kept; use restore points in install order |
| Player identity, loadouts, skin preferences, local statistics, background and music | The player's browser storage | Usually unaffected; export a backup before changing browser or domain or clearing site data |
| Downloaded game and skin assets | `public/assets/` and other local folders | Kept |

For data locations and privacy checks before sharing, see the [data notes](docs/PRIVACY.md); for more hosting options, the [deployment guide](docs/DEPLOY.md) (Chinese).

## Documents and development

These documents are in Chinese unless noted.

| Document | Content |
| --- | --- |
| [Player guide](docs/PLAYING.en.md) | Rules, controls and hotkeys (English) |
| [Extension update log](docs/LOCAL-CHANGELOG.md) | This project's additions, versions and checks |
| [CHANGELOG.md](CHANGELOG.md) | Upstream version history |
| [Extension development notes](docs/LOCAL-DEV.md) | Console, rollback, replays, collaboration Operators |
| [Stardust UI migration](docs/STARDUST-UI-MIGRATION.md) / [acceptance record](docs/STARDUST-UI-ACCEPTANCE.md) | Damage ring, shop, minimap and other interface parts |
| [Feature gallery](docs/FORK-FEATURES.md) | Screens, entry points and defaults |
| [Battle training](docs/TRAINING.md) | Training ground, A/B comparison, reports |
| [Deployment guide](docs/DEPLOY.md) | Hosting, background service, playing over the internet, updates, local assets |
| [Community plugin index](docs/COMMUNITY-PLUGINS.md) | Plugin sources and compatibility |
| [Skin notes](docs/SKINS.md) | Installing, syncing, random equipping, preloading |
| [Start scripts](scripts/README.md) | Windows tunnel, stopping, background service |

```powershell
npm test             # unit and integration tests
npm run ci           # tests, start smoke test, lint, import boundaries and type check
npm run golden       # golden battle and match results of Season 2 Part 2
```

Run the tests for what you changed first, then the full check. Generated data is updated with `npm run build-data`; do not edit `data/*.json` by hand, and do not commit downloaded or extracted game assets.

Report problems and ideas in [Issues](https://github.com/zhewang448/Stronghold-Protocol/issues) with how you run the game, the extended version, the steps to reproduce and any logs.

## Repositories

Thanks to the original project and community authors. Exact commits, licenses and credits are in [NOTICE.md](NOTICE.md).

| Repository | What was used |
| --- | --- |
| [This project · Stronghold-Protocol](https://github.com/zhewang448/Stronghold-Protocol) | Host tools and co-op extensions; this README, the packages and Issues belong here |
| [Original project · sganggs/Stronghold-Protocol](https://github.com/sganggs/Stronghold-Protocol) | Gameplay, deterministic simulation, official data and the plugin system, by **sganggs and upstream contributors** |
| [Larger alliances · LongQianChen](https://github.com/LongQianChen/Stronghold-Protocol/tree/feat/IncreasePlayerCapacity) | Lifting the four-player limit, fixed pool groups and parallel drafts |
| [0.3.1 adaptation · SiderLock](https://github.com/SiderLock/Stronghold-Protocol) | The adaptation this project's migration is based on |
| [Stardust-minus/Stronghold-Protocol](https://github.com/Stardust-minus/Stronghold-Protocol) | Manual pool seats, likes and speed-up timing; also independent pools, AI opening Strategies, ownership presets, more spectators, Teammate Rescue, animated illustrations, new Custom Pick Operators and many interface parts (UI reference `7f39464`, GPL-3.0-or-later) |
| [Misyra/Stronghold-Protocol](https://github.com/Misyra/Stronghold-Protocol) | Manual pool group rules and performance control for animated illustrations |
| [YanhaoZhuang/Stronghold-actest](https://github.com/YanhaoZhuang/Stronghold-actest) | Unanimous speed vote for normal battles |
| [NeoPecos/Stronghold-Protocol](https://github.com/NeoPecos/Stronghold-Protocol) | Public room list, filters and join status |
| [DoingStone/Arknights-Mouse](https://github.com/DoingStone/Arknights-Mouse) | Resource format and press motion of the early cursor; the [current cursor](docs/CURSOR.md) follows upstream |
| [DoraCat (@DuolaCCCCat)](https://github.com/DuolaCCCCat) | Ideas, Issues, PRs and testing for stock display, skin effects, player avatars and custom illustrations |
| [Original community UI · isomerpoi](https://github.com/isomerpoi/Stronghold-Protocol) | Lobby, waiting room, loadout, match HUD and results screens |
| [Later UI adaptation · xinhai-ai](https://github.com/xinhai-ai/Stronghold-Protocol) | Reference for communication layout, hotkeys, resource display, notice Markdown and the phone interface |
| [Reference site archive (private)](https://github.com/zhewang448/stronghold-ui-site-archive) | Snapshots of the reference site's public front end; needs repository access |
| [Stronghold-Protocol-Forge-Mods](https://github.com/XiaMo233M/Stronghold-Protocol-Forge-Mods) | Forge workshop packages, for use with the Forge host below |
| [Stronghold-Protocol-Forge](https://github.com/XiaMo233M/Stronghold-Protocol-Forge) | Game host and mod API for Forge-Mods |
| [RyantArgnisan/Stronghold-Protocol](https://github.com/RyantArgnisan/Stronghold-Protocol) | Source of the room text chat |
| [Stronghold-Protocol-Lele-Mods](https://github.com/llleeeqi/Stronghold-Protocol-Lele-Mods) | Lele plugins; need their own host |

Plugin formats and host APIs of different forks are not interchangeable. **Forge-Mods and Lele plugins have not been verified to work here**; see the [community plugin index](docs/COMMUNITY-PLUGINS.md).

## Source and license

This project builds on the original; for its introduction, history and credits see the [original README](https://github.com/sganggs/Stronghold-Protocol/blob/master/README.md). Text chat is adapted from the GPL implementation of RyantArgnisan/Stronghold-Protocol; credits are in [NOTICE.md](NOTICE.md).

The code is released under **GPL-3.0-or-later**, see [LICENSE](LICENSE). Game assets and data are not covered by the code license; for copyright, the additional Spine terms and third-party components see [NOTICE.md](NOTICE.md) and [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). The project is non-commercial and does not accept ads, paid services or other monetization.
