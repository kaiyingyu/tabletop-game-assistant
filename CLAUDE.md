# Tabletop Game Assistant — Claude Context

## Project Overview

A D&D 5e companion app for mobile, built with **Angular 20 + Ionic 8** (NgModule architecture). Helps players create and manage characters, look up races/classes/backgrounds, and search spells.

---

## Commands

```powershell
# Build (always use local ng, not global — versions mismatch)
node_modules\.bin\ng.cmd build --configuration development

# Serve
node_modules\.bin\ng.cmd serve

# Install dependencies
npm install
```

---

## Tech Stack

- **Angular 20** — NgModule-based, NOT standalone components. All pages use `standalone: false`.
- **Ionic 8** — UI components. HTTP provided via `provideHttpClient()` in `app.module.ts` providers (not `HttpClientModule` import — that's deprecated in Angular 15+).
- **TypeScript ~5.9**
- **No backend** — character data persists in `localStorage`; race/class/spell data from `https://www.dnd5eapi.co/api` (SRD content only).

---

## File Structure

```
src/app/
  tabs/                        Tab shell — 3-tab bottom nav
  character-sheet/             Character list + creation & tracking pages
    character-list.page.ts/html/scss   Character roster (index)
    character-sheet.page.ts/html/scss  Single character view/edit
    character-sheet.module.ts  Declares both pages + all modal components + OrdinalPipe
    character-sheet-routing.module.ts  Three routes: list, view, edit
    race-select-modal.*        Two-step race → subrace modal with difficulty ratings
    option-select-modal.*      Reusable class/background modal with difficulty ratings (classes only)
    alignment-modal.*          3×3 alignment matrix with labeled axes
    cantrip-select-modal.*     Multi-select cantrip picker with inline spell detail view
    spell-select-modal.*       Multi-select leveled spell picker; fetches class spells from API
    info-popover.*             Lightweight popover for contextual help tooltips
  identity-lookup/             Races, Classes & Backgrounds lookup (tab: "Identities")
  spell-lookup/                Spell search by name and level (tab: "Spells")
  home/                        Original scaffold page — unused, not routed to
  pipes/
    ordinal.pipe.ts            '1st', '2nd', '3rd' etc. — used in spell slot display
  services/
    character.service.ts       Load/save characters to localStorage; modifier & prof bonus math
    dnd-api.service.ts         HTTP calls to dnd5eapi.co; backgrounds served from local data
  models/
    character.model.ts         Character, Abilities, AttackEntry interfaces + DEFAULT_CHARACTER
  data/
    character-options.data.ts  Race, class, background options + ability mappings
    backgrounds.data.ts        All 13 PHB backgrounds hardcoded (API only returns Acolyte)
    names.data.ts              FIRST_NAMES, LAST_NAMES arrays + pickRandom() helper
    equipment-options.data.ts  CLASS_STARTING_EQUIPMENT, LEVEL_EQUIPMENT_TIERS, EQUIPMENT_INFO, suggestedEquipment()
    attacks-options.data.ts    suggestedAttacks(), getSpellcastingInfo(), cantrip/spell data, full slot tables
    difficulty-options.data.ts CLASS_DIFFICULTY, RACE_DIFFICULTY — 1–5 beginner ratings with reasons
```

### Routing

```
/tabs/character-sheet          → CharacterListPage   (character roster)
/tabs/character-sheet/:id      → CharacterSheetPage  (view mode — read-only)
/tabs/character-sheet/:id/edit → CharacterSheetPage  (edit mode — full editing)
/tabs/identity-lookup          → IdentityLookupPage
/tabs/spell-lookup             → SpellLookupPage
```

---

## Data Layer

### `character-options.data.ts`

| Export | Type | Purpose |
|---|---|---|
| `RACE_OPTIONS` | `RaceOption[]` | Main race list; races with subraces have `subraces?: SubraceOption[]` |
| `CLASS_OPTIONS` | `CharacterOption[]` | All 12 PHB classes with hint text |
| `BACKGROUND_OPTIONS` | `CharacterOption[]` | 13 PHB backgrounds with skill hints |
| `CLASS_HIT_DIE` | `Record<string,number>` | Hit die per class for HP auto-calculation |
| `CLASS_ABILITY_PRIORITY` | `Record<string,AbilityKey[]>` | Ability priority order per class for suggested defaults |
| `RACE_ABILITY_BONUSES` | `Record<string,AbilityBonuses>` | Racial stat bonuses keyed by race/subrace value |
| `STANDARD_ARRAY` | `number[]` | `[15, 14, 13, 12, 10, 8]` |

**Note:** The previously documented RACE_ABILITY_BONUSES key mismatch is **resolved**. Subrace values use the long-form `'Elf – High'` format, which matches the RACE_ABILITY_BONUSES keys exactly.

### `equipment-options.data.ts`

- `CLASS_STARTING_EQUIPMENT` — PHB default gear per class (one choice selected per option)
- `LEVEL_EQUIPMENT_TIERS` — cumulative extras at levels 5, 11, 17
- `EQUIPMENT_INFO` — beginner-friendly descriptions for all ~40 standard items
- `suggestedEquipment(cls, level)` — merges both into a flat string array

### `attacks-options.data.ts`

- `suggestedAttacks(cls, level, abilities, profBonus)` — returns `AttackEntry[]` computed from live ability scores
- `getSpellcastingInfo(cls, level, abilities, profBonus)` — returns `SpellcastingInfo | null`
- Full PHB spell slot tables: `FULL_CASTER_SLOTS`, `HALF_CASTER_SLOTS`, `WARLOCK_PACT`
- Cantrip damage scaling, Monk Martial Arts die, Rogue Sneak Attack dice all scale by level
- `CLASS_CANTRIPS` — all PHB cantrips per spellcasting class
- `SUGGESTED_CANTRIPS` — DM-curated top cantrip picks per class (ordered by priority)
- `SUGGESTED_SPELLS` — DM-curated top leveled spell picks per class (ordered by priority)

**`SpellcastingInfo` interface:**
```typescript
interface SpellcastingInfo {
  abilityFull: string;
  abilityAbbr: string;
  saveDC: number;
  attackBonus: string;
  cantripsKnown: number;
  spellsAllowed: number;   // Known or Prepared count based on class/level/abilities
  spellsLabel: string;     // 'Known' (Bard/Sorcerer/Warlock/Ranger) or 'Prepared' (Cleric/Druid/Wizard/Paladin)
  maxSpellLevel: number;   // highest slot level the character currently has
  slots: number[];         // indices 0-8 = spell levels 1-9
  isPactMagic: boolean;
  pactSlotLevel: number;
}
```

`spellsAllowed` uses the PHB tables for known casters (Bard, Sorcerer, Warlock, Ranger) and `ability mod + level` for prepared casters (Cleric, Druid, Wizard, Paladin — with CHA + half level for Paladin).

### `difficulty-options.data.ts`

- `CLASS_DIFFICULTY` — all 12 classes rated 1–5 (Beginner → Expert) with a one-line reason
- `RACE_DIFFICULTY` — all main races and subraces rated 1–5
- Ratings are aimed at helping beginner players make informed choices, not power rankings

---

## Character Model — `character.model.ts`

```typescript
interface AttackEntry { name: string; atkBonus: string; damage: string; }

interface Character {
  id: string,           // unique key — set by CharacterService.create()
  name, race, characterClass, level,
  hpMax, hpCurrent, ac, speed,
  abilities: Abilities,
  background, alignment,
  equipment: string[],
  attacks: AttackEntry[],
  cantrips: string[],   // selected cantrip names (e.g. 'Fire Bolt')
  spells: string[],     // selected leveled spell names (e.g. 'Magic Missile')
  notes,
}
```

`DEFAULT_CHARACTER` has `id: ''`. A proper ID is always assigned in `CharacterService.create()`.

---

## CharacterService — `character.service.ts`

Stores `Character[]` under localStorage key `dnd_characters` (JSON array). On first load, automatically migrates a single character from the legacy `dnd_character` key.

| Method | Purpose |
|---|---|
| `getAll()` | Returns all characters |
| `getById(id)` | Returns one character by ID, or `undefined` |
| `create()` | Creates a new default character, saves it, returns it |
| `save(character)` | Upserts a character by ID |
| `delete(id)` | Removes a character |
| `exportCsv(character)` | Returns a CSV string (key-value format) |
| `importFromCsv(text)` | Parses CSV string → `Character \| null` (always assigns a fresh ID) |
| `getModifier(score)` | `Math.floor((score - 10) / 2)` |
| `getProficiencyBonus(level)` | `Math.floor((level - 1) / 4) + 2` |

**CSV format** — one `field,value` row per field; equipment pipe-separated (`Longsword|Shield`); attacks semicolon-separated with pipe-separated fields within each attack (`Longsword|+5|1d8+3 slashing;Handaxe|+5|1d6+3 slashing`); cantrips pipe-separated (`Fire Bolt|Mage Hand`); spells pipe-separated (`Magic Missile|Shield`).

---

## Character List Page — `character-list.page.ts`

Shown at `/tabs/character-sheet`. Refreshes character list in `ionViewWillEnter`.

- Each card shows: sprite thumbnail, name, class · race, level, HP
- **Tap card** → view mode (`/tabs/character-sheet/:id`)
- **Pencil button** → edit mode (`/tabs/character-sheet/:id/edit`)
- **Share button** → downloads character as `Name.csv` via `Blob` + anchor click
- **Trash button** → `AlertController` confirmation then `characterService.delete(id)`
- **Import button** (toolbar) → triggers hidden `<input type="file" accept=".csv">`, reads file via `FileReader`, calls `importFromCsv`, then `save`
- **FAB `+`** → `characterService.create()` then navigate to edit mode

---

## Character Sheet — View vs Edit Mode

The same `CharacterSheetPage` component handles both modes. Mode is determined in `ngOnInit`:

```typescript
this.editMode = this.route.snapshot.routeConfig?.path?.endsWith('/edit') ?? false;
```

### View mode (`editMode = false`)
- Header title = character name; pencil icon navigates to edit mode
- Back button → `/tabs/character-sheet` (character list)
- **HP tracker** — fully interactive (`[−] current/max [+]`)
- **Notes** — editable textarea
- Everything else read-only: name as static text, identity items non-tappable (no chevron), level as `Lvl. N`, AC/Speed as static values, ability scores as static modifier + score, attacks/equipment as display-only lists (no add/delete controls, no Suggested toggles)
- Cantrips and spells show in read-only lists with book icon to view spell detail

### Edit mode (`editMode = true`)
- Header title = "Edit Character"; back button → view mode for the same character
- Full character creation experience (same as before the split)
- `openEditMode()` uses `navCtrl.navigateForward` to push edit on the nav stack

### Header Layout (two columns)

```
[ Name (stacked first/last + dice) ]  [ Race      → ]
[ Character sprite image            ]  [ Class     → ]
[ Lvl. [−] [1] [+]  (edit)         ]  [ Background→ ]
[ Lvl. N            (view)          ]  [ Alignment → ]
```

- **Left column** (`.sprite-col`, fixed 170px): name container, 154×154px sprite, level block
- **Right column** (`.form-col`, `flex: 1`): ion-list of 4 items (buttons only in edit mode)
- Identity items use `[button]="editMode"` and `*ngIf="editMode"` on chevrons

### HP & Combat — Compact Widgets
HP and Combat are **side-by-side compact cards** in a `.compact-stats-row` flex row:
- HP card: `[−] current/max [+]` tracker — interactive in both modes
- Combat card: AC / Speed / Prof. — each stat is value → label → info button; AC and Speed are `ion-input` in edit mode, static `div.stat-value` in view mode
- `.stat-value` uses `min-height: 44px; display: flex; align-items: center` to match ion-input height

### Suggested Defaults Toggles (edit mode only)
Five independent toggles, all disabled until prerequisites are met:

| Toggle | Requires | Resets when |
|---|---|---|
| Ability Scores | Race + Class | Race or class changes |
| Attacks | Class | Class changes |
| Equipment | Class | Class changes |
| Cantrips | Class (must be a cantrip caster) | Class changes |
| Spells | Class (must have spell slots) | Class changes |

### Attacks & Spellcasting Card
- Attacks table grid uses `[style.grid-template-columns]` bound to `editMode` — 4 columns in edit (with delete button), 3 in view
- Spellcasting block always shown if class is a caster (computed live, no toggle)
- Add/delete controls and Suggested toggles hidden in view mode

**Spellcasting section order (inside the `*ngIf="spellcastingInfo as sc"` block):**
1. `spell-header-row` — 4-column grid: Ability | Save DC | Atk Bonus | Cantrips (shows `X/Y` selected/max)
2. **Cantrip list** — "Your Cantrips" label + Add button + Suggested toggle (edit) / book-icon list
3. **Leveled spell list** — "Spells Known/Prepared (X/Y)" label + Add button + Suggested toggle (edit) / book-icon list; hidden when `sc.spellsAllowed === 0`
4. **Spell Slots** — label + grid of slot chips

**Cantrip & Spell rows** both use the `.cantrip-row` / `.cantrip-name` / `.cantrip-lookup-btn` CSS classes. Book icon (`book-outline`) navigates to Spell Lookup with `{ spellName, returnTo }` state.

### Cantrip Select Modal (`cantrip-select-modal.*`)
- Multi-select — stays open; toggle `○`/`✓` icons per cantrip; **Done** confirms, **✕** discards
- Sub-toolbar shows `X / Y selected` with `· max reached` in red when full
- Already-at-max: unselected cantrips fade to 38% opacity and are pointer-events: none
- **ⓘ info button** per row fetches full spell detail inline via `DndApiService.getSpell()`; `‹` back button returns to cantrip list
- Changing class clears all selected cantrips and resets the toggle

### Spell Select Modal (`spell-select-modal.*`)
- Same multi-select pattern as cantrip modal
- On open, fetches `/api/classes/{classIndex}/spells` to get class spell indices, then fires parallel `getSpells({ level })` requests for each level 1–maxSpellLevel via `forkJoin`; intersects to build a level-annotated list
- Level filter chips (1st, 2nd, 3rd…) appear once loaded; tap to filter, tap again to clear
- Each row shows spell name + level label + ⓘ info button
- ⓘ button fetches and shows full spell detail inline; `‹` back to list

### Equipment Card
- List of string items with info ℹ button per row (always), delete ✕ button only in edit mode
- Add-item input and Suggested toggle only in edit mode

### Info Tooltips (`InfoPopoverComponent`)
- `showInfo(event, key)` looks up `INFO` dictionary keyed by string
- `showEquipmentInfo(event, name)` looks up `EQUIPMENT_INFO` by item name
- `PopoverController` handles positioning near the tapped icon

### Difficulty Ratings (Race & Class Modals)
Each option shows: `●●○○○ Moderate · brief reason` — coloured dots (green→teal→amber→orange→red) matching the 1–5 rating. Displayed as a third line below the hint text in each modal list item.

---

## Navigation: Modal → Identity Lookup → Back to Modal

1. Info button in race/class/background modal dismisses modal, navigates to `/tabs/identity-lookup` with state `{ raceIndex/classIndex/backgroundIndex, returnToModal, characterId }`
2. Identity lookup `ionViewWillEnter` reads state, stores `characterId`, switches segment, auto-selects item
3. Back button (`returnToModal` flag set) navigates back to `/tabs/character-sheet/${characterId}/edit` with `{ reopenModal: '...' }`
4. Character sheet `ionViewDidEnter` reads state, clears it with `history.replaceState`, re-opens correct modal

**Note:** `characterId` is always passed because modals are only accessible from edit mode. Back navigation always targets the edit path.

Pending auto-select handled via `pendingSegment`/`pendingIndex` resolved in ngOnInit subscription callbacks (for cases where the API hasn't responded yet).

---

## Navigation: Character Sheet → Spell Lookup → Back

Tapping the book icon (`book-outline`) on a cantrip or spell row calls `viewCantrip(name)` / `viewSpell(name)`, which navigates to `/tabs/spell-lookup` with state:
```typescript
{ spellName: 'Fire Bolt', returnTo: '/tabs/character-sheet/:id[/edit]' }
```
`SpellLookupPage.ionViewWillEnter` reads this state, fetches the spell directly (skipping the search UI), and stores `returnTo`. When the user taps `‹`, `back()` navigates to `returnTo` instead of clearing the spell — returning them to the character sheet.

`returnTo` is reset to `null` at the start of every `ionViewWillEnter` call so normal Spell Lookup usage is unaffected.

---

## Identity Lookup Page

- Three-segment view: Races | Classes | Backgrounds
- Races and Classes fetch from `dnd5eapi.co` on `ngOnInit`
- Backgrounds use local `PHB_BACKGROUNDS` array (13 backgrounds with full traits/ideals/bonds/flaws)
- `ionViewWillEnter` reads router state for `raceIndex`, `classIndex`, or `backgroundIndex` + `characterId`; auto-selects the matching item and shows a back `←` button when `returnToModal` is set
- `backToModal()` navigates to `/tabs/character-sheet/${characterId}/edit` with `{ reopenModal: '...' }` state

---

## Spell Lookup Page

- Searchbar (400ms debounce) + level filter chips (0–9, toggle)
- Only fires API call when at least one filter is active (prevents fetching 400+ spells)
- Spell detail: casting time, range, duration, components, concentration/ritual badges, description, at-higher-levels
- `ionViewWillEnter` accepts `{ spellName, returnTo }` state — auto-loads spell by index, stores `returnTo` for `back()`
- Empty state (`flash-outline` + hint text) only shows when `!loading && !searched && !selectedSpell` — prevents it appearing when navigating directly to a spell

---

## Services

### `CharacterService`
See **CharacterService** section above for full API. Storage key: `dnd_characters` (array). Legacy migration from `dnd_character` (single).

### `DndApiService`
- Races, classes, spells → `https://www.dnd5eapi.co/api`
- `getBackgrounds()` / `getBackground(index)` → returns `of(PHB_BACKGROUNDS)` (local data, not HTTP)
- `getClassSpells(classIndex)` → `GET /api/classes/{classIndex}/spells`; returns `{ count, results: [{ index, name, url }] }` — **no level in results**; use parallel `getSpells({ level })` calls to get level data

---

## Theme & Design

**Light-only** — `dark.system.css` import was removed from `global.scss`.

### Palette

| Variable | Hex | Role |
|---|---|---|
| `--ion-color-primary` | `#709775` | Sage green — toolbars, selected tabs, toggle |
| `--ion-color-secondary` | `#8c6039` | Warm brown — secondary accents |
| `--ion-color-tertiary` | `#0e9594` | Forest teal — tertiary chips, Lawful header |
| `--ion-color-success` | `#527a56` | Muted sage green — +HP button |
| `--ion-color-danger` | `#a85c4a` | Dusty terracotta — −HP button |
| `--ion-color-medium` | `#8a8c7e` | Sage grey |
| `--ion-color-light` | `#f0e6d2` | Warm parchment |
| `--ion-background-color` | `#faf5ec` | Page background |
| `--ion-card-background` | `#ffffff` | Cards pop off parchment background |
| `--ion-toolbar-background` | `#ffffff` | Secondary toolbars are white |

---

## Known Decisions & Gotchas

- **`ion-card` default margins** — when placing cards in a flex row, always set `margin: 0` AND the Ionic CSS vars `--margin-start/end/top/bottom: 0`, and add `min-width: 0` to flex children to prevent overflow.
- **`ion-card-subtitle` default margin** — inside `.card-title-row` flex containers, set `margin: 0; padding: 0; line-height: 1` on `ion-card-subtitle` to align it with sibling info buttons.
- **`ion-button` vertical padding** — use `--padding-top: 0; --padding-bottom: 0; margin: 0` for icon-only buttons that need to sit flush with text.
- **Modal → page navigation** — use `history.state` (not `router.getCurrentNavigation()`) inside `ionViewWillEnter`; always `history.replaceState({}, document.title)` immediately after reading state to prevent re-triggering.
- **`flatMap` not available** — TypeScript target is below ES2019; use `.reduce((acc, tier) => acc.concat(tier.items), [])` instead.
- **Spell slots display** — `OrdinalPipe` declared in `CharacterSheetPageModule` converts slot level numbers to ordinal strings (1st, 2nd, etc.).
- **Subrace display name** — `displayRace('Elf – Wood')` → `'Wood Elf'` (split on ` – `, swap parts). Stored value always stays as `'Elf – Wood'` so RACE_ABILITY_BONUSES keys continue to match.
- **View/edit mode detection** — `this.route.snapshot.routeConfig?.path?.endsWith('/edit')` is the canonical way to determine edit mode. Do NOT use query params — Ionic may not re-run ngOnInit when only query params change within the same component.
- **CSV storage limitation** — browsers cannot write to `src/assets` at runtime (static web server directory). Characters are stored in localStorage; CSV is available as downloadable/importable files via `Blob` + anchor click and `FileReader`.
- **`[button]="editMode"` on ion-item** — removes pointer cursor and ripple when false; pair with `(click)="editMode && openModal()"` to prevent clicks in view mode.
- **Spell name → API index** — use `name.toLowerCase().replace(/['']/g, '').replace(/\s+/g, '-')` to handle apostrophes (e.g. `"Hunter's Mark"` → `"hunters-mark"`). A plain `.replace(/\s+/g, '-')` keeps the apostrophe and the API returns 404.
- **`getClassSpells` has no level data** — the `/api/classes/{index}/spells` endpoint only returns `{ index, name, url }`. To get spell levels, fire parallel `getSpells({ level: N })` requests via `forkJoin` for levels 1–maxSpellLevel and intersect by index. This is what `SpellSelectModalComponent` does.
- **`forkJoin` imports** — `import { forkJoin } from 'rxjs'` (not from `rxjs/operators`).
- **Cantrip/spell modals share row styles** — both use `.cantrip-row`, `.cantrip-name`, `.cantrip-lookup-btn` from `character-sheet.page.scss`. Don't extract to a separate file; these are intentionally shared.
- **SpellLookupPage `returnTo` must be reset** — `ionViewWillEnter` sets `this.returnTo = null` unconditionally before reading state, so leftover state from a previous character-sheet navigation doesn't accidentally redirect normal spell searches.
