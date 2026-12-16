# ZANG Arcade • After Hours

The browser build is a walkable neighborhood with 20 original GBA games. Serve the repository over HTTP and open `/arcade/`. The WebGL 2 client and the games are local. An internet connection is needed to use the optional YouTube player in the apartment.

Start in the apartment and turn around to leave. Open **Map** or press Tab with the game focused for your position and a numbered directory. The apartment is H. The cyan arrow is you. A green stop marks a collected cartridge. Hover or focus a title to highlight its machine. Fast travel puts you near the activity, and the challenge remains yours to complete.

Walk with WASD or arrows and hold Shift to run. Press M for mouse look, Escape to release it, or drag to look with the pointer free. Press E near an object to interact. I opens the inventory, and H raises your handheld wherever you stand. Lower handheld or Escape returns to the same camera position with the emulator paused. Touch uses a walking pad, Run toggle, and separate game buttons. The renderer idles during settled gameplay. The shelf and neighborhood share a tab. The current interior and cartridge persist for the session.

On a controller, the sticks move and look, L2 / LT toggles sprint, Cross / A interacts, Square / X inspects, and Triangle / Y raises the handheld. Create / View opens inventory. Options / Menu opens the map and shelf link. Use the D-pad to browse, Cross / A to select, and Circle / B to back out. Press the right stick (R3 / RS) during play to save and lower the handheld. Start remains an in-game input once the ROM is running.

The shared ZANG Field Player uses a Hunyuan3D-2mv shell baked from six original reference views. Its screen opening aligns with the emulator’s 3:2 viewport, and the cartridge seats at 1.28× its original held scale. The D-pad, A/B, shoulders, Start, and Select follow inputs accepted by the emulator. The player samples the left and right edges of the live GBA image to light the controls. During play the runtime reuses the still room view while it redraws the handheld. See [the build notes](../docs/cartridge-models.md#zang-field-player).

In the apartment, approach the couch and press E, tap the interaction button, or press A / Cross. Drag or use the right stick to look around while seated. Watch TV zooms into the set, where you can paste a YouTube video link, load it, and use the player’s own controls. Back to couch or B / Circle closes the video. Stand up returns you to the same spot. The collection shelf is along the right wall.

The couch and television use four-view Hunyuan3D-2mv meshes with Blender-baked surface art. `tools/cartridge-pipeline/bake-apartment-prop.py` exports the web models. The window is an illustration of the neighborhood at dusk.

Discovered cartridges persist under `zang-arcade:<site-path>:museum-collection-v1`. Bring them to the living-room shelf and use **Box new cartridges**. Once stored, face an individual box and interact to pull it out and load its title into your portable selection. Earlier visitors keep their saved collection and last selected cartridge. Fish saved in Kingfisher still count toward the floor grate. Undergrowth Advance uses a translucent amber shell with a visible board and contacts.

## Three neighborhoods

The pocket map covers 111 connected sections. Select a number or a gold diamond to find it in the travel list, then select the name to go there. You can still play all twenty games from the shelf. The amber outline follows the selected destination.

**ZANG, 0 m.** Step outside 604 and follow the parcel lanes. The first side street after the two shops leads west to Spin Cycle. Pass the laundry drums and the Eight Minute Hotel to descend straight to Molt Ward. East of Moth Club, the Night Orchard and Steam Club hide a second path into Respiration.

**Trashland, +3.5 m.** Four slopes rise to the water. Find the sorting works at the crane, or cross west to the radio stack and tune the mixing desk. Bell Rope branches off Bottle Bridge towards Nest Island. From the eastern fish market walk through the Bottle Garden and take Glasshouse Hill back into ZANG.

**Gut Punch, −9 m, −12 m and −16 m.** Two inner intakes flank the nursery and the living pump. Scan a tank's nameplate to read its record. Follow the western ribs to sound seven pipes in Choir Pit, or head east to Double Iris. Below Lower Management, pass through Internal Mail and choose either descent. The Hymn and Echo Passage connect the chapel and the Quiet Engine.

Twelve optional stops are available with `?room=` followed by `laundry`, `hotel`, `orchard`, `baths`, `radio`, `nursery` (Bottle Garden), `nest`, `choir`, `lens`, `records`, `chapel` or `quiet`. The old links still work, including `?room=gongfrog`.

### Cabinet Workshop

Use the map or open one of these local stops.

| Stop | What to try |
| --- | --- |
| [Sugar Drum](./?room=sugar-drum) | Stop three candy reels. Each hit locks one reel in place. |
| [Swamp Rocket](./?room=swamp-rocket) | Run the four buoys, then walk around the machine to see its propeller. |
| [Specimen Run](./?room=gut-punch-specimen-run) | Step sideways to see the iris follow you. Seal the sample while the eye is open or shut. |
| [Garden Song](./?room=garden-song) | Play the root organ and return to the opening note. |
| [The Weather Engine](./?room=the-weather-engine) | Balance the boiler gauge. |
| [Slip 07](./?room=slip) | Rev Tub 07 from the dock. The three racers stay moored. |
| [Eight Minute Hotel](./?room=hotel) | Ring the bell below the sleeping pods. |
| [Civic Exchange](./?room=exchange) | Visit the application kiosk under the concrete fins. |
| [Second Pour](./?room=pour) | Buzz the apartments made from detergent jugs. |
| [Badge Crab](./?room=crab) | Scan to see the crab salute with its claws. |
| [Spare Moon](./?room=moon) | Watch the orbit change when you scan the tank. |
| [Rent Jelly](./?room=jelly) | Scan the nameplate. Watch the contraction travel from the bell down the eight tentacles. |
| [Plug Moth](./?room=moth) | Look for the discontinued socket pattern on its wings and scan to trigger a startle response. |

The five sculpted machines show title captures while idle. At play time the camera moves up to the glass and the same GBA emulator used by the Field Player takes over. Only one game runs at a time.

The workshop uses nine Hunyuan3D-2mv models. Four views condition each reconstruction and six project onto the reduced Blender mesh. The cabinet electronics, moving dials, candy reels and iris live in `cabinet-workshop.js`. The jelly bell, one shared arm mesh, the moth body and the crab shell are separate assets. `living-cultures.js` binds each arm to its own eleven bones and flexes four hinged wing surfaces. It also drives eight legs and two pincers on the Badge Crab, and builds the orbiting Spare Moon. The original models remain available while assets load and on a failed request. All workshop assets load by proximity.

Run `node tools/check-workshop.cjs` with Playwright available alongside the neighborhood check. It exercises the five screens, the creature rigs, reduced motion, scans and the dock starter. Run `node tools/check-cabinet.cjs` to play a real game, check cancellation, collect the prize, resume and replay. The optional first argument is the local site root URL, including the trailing slash.

### Earning games

- Walk up to the front of a cabinet. If a white pointer is moving, press E, the on-screen prompt or Cross/A while it passes through green. Gold lights on the machine change to green as you finish the sequence. For Gongfrog, open Express, then strike the gong.
- For floor routes, walk over the glowing numbered switches in order. Wrong turns are free. Garden Song repeats its opening note. Swamp Rocket gives you eleven seconds from the first buoy. Step away and back onto the first buoy to retry after a timeout.
- Choose **Play** at the unlocked cabinet. Once **Exit to collect** appears, leave with Escape, R3 or **Exit cabinet** to receive the game’s 3D cartridge. Backing out during startup leaves the machine unlocked for another try. Unfinished challenges and unclaimed unlocks last until reload.
- Press H to resume on the Field Player. Your collection and shelf storage persist in this browser on this origin. Collected games allow free cabinet replays.
- Landfill, ZONK and Kingfisher have tabletop cabinets at the ends of their interior routes. The flat game shelf still gives immediate access to all 20 games.

### Extending the plan

- `district-layout.js` defines horizontal decks, inclined paths, return points and the four interior thresholds. Coordinates are metres with +Z south. Connect rectangles at shared edges with equal floor heights. Both the renderer and collision interpolate the two elevations.
- `district-architecture.js` builds the deck surfaces, boundaries, lights and residents. `market.js`, `trashland.js` and `works.js` dress each zone. `street-kit.js` combines static geometry into local batches. Register solid props with block() and moving subtrees with animate().
- `street-games.js` assigns each cabinet a catalog ID, position, orientation in quarter-turns, task, dialogue and either meter centres or a path of switch coordinates. The optional last number sets a time limit. New minigames can use the same unlock, play and collect path. `field-map.js` reads the live layout and collection.
- Add an optional stop to `excursions` in `district-layout.js` to populate the map and travel list. The buildings and props in `facades.js`, `slipway.js`, `night-life.js`, `tidal-islands.js` and `organs.js` can be extended independently. Model the cabinet ornament in `machine-shop.js`. The base cabinet and reward system stay shared.
- For new tanks add a ledger entry and its unit-sized creature to `specimens.js`, then place a tank at the end of the list in `organs.js`. Scan plates and animation use the tank transform. Run `node tools/check-neighborhood.cjs` with Playwright installed, a local preview running and CHROME_BIN set if using system Chrome. The check covers floor joins, ramp centers, scan positions, fast travel, challenges and walkable area.
- Existing save identifiers and the museum-v1 emulator bridge remain stable for returning players. Changing the host, port or site prefix gives the preview a separate local collection.

## Landfill Coastal Sorting Works

Enter from Print Row by the crane, pick Landfill on the map, or open `./arcade/?room=landfill` from the site root. The 24 × 42 metre yard has three independently timed chutes under an 11 metre gantry. Blue lanes are clear, amber signals a coming change, and a red lane sends visitors back to the safe side of the sorting floor. Follow the ramp to the coast to meet the cook and play the Landfill cabinet.

`landfill-layout.js` defines the yard in metres and is shared by the browser and the Chisel capture tool. Run `node tools/capture-landfill.cjs <output-dir>` with Node 22+ and Playwright installed. Set `CHROME_BIN` for a system Chrome or install a Playwright Chromium build. The tool writes six 1280 × 720 grayscale 16-bit log-depth PNGs and `cameras.json` with the pinhole poses. Empty pixels are zero. Upload the PNGs with the World Labs CLI, pass the matching camera and PNG asset ID with `zMin` and `zMax` in each `targetFrames` entry, and run `atlasChisel` with `returnDepth: true` to obtain aligned photographs and estimated depth. [Chisel depth-guided generation](https://docs.atlas.worldlabs.ai/depth-guided-generation)

The playable coast uses an edited subset of the five-view draft reconstruction. To reproduce it, run `node tools/bake-landfill-splats.cjs arcade/landfill-atlas/draftSplat.spz arcade/art/landfill/coast.spz`. The crop keeps the generated van, lamp, railing, and pier and removes baked sea and sky samples. The authored layout supplies collision, the timed chutes, and cart placement. A planar reflection of the Atlas horizon animates the ocean. The authored coastline serves as a fallback if the splat fails to load. The optional **Atlas draft** link opens the full SPZ in a separate Spark viewer. Both scenes are served from the repository and require no Atlas credentials.

## Cartridge and save signal

`roms/Kingfisher-V10-Room-v1.gba` is a byte-identical copy of the existing Kingfisher V10 ROM, given its own filename for native battery-save isolation. Its separate emulator ID is `2268921765`, game name is `Kingfisher V10 room-v1`, and battery save is `/data/saves/mGBA/Kingfisher-V10-Room-v1.srm`. The room redirects its own IDBFS instance to the IndexedDB database `zang-arcade:<site-path>:room:kingfisher-v1:battery` before mounting. Its save lifecycle operates entirely in that database. The catalog cartridge uses its existing filename, database, ID, settings, and state name.

Other museum games use their existing ROM files with museum-specific emulator IDs, names and per-title battery databases. Kingfisher's existing room save keeps its original database and ID.

The unmodified Kingfisher game already saves its landed-fish count. `kingfisher-save.js` validates the 32,768-byte SRAM file, both 16,384-byte banks, `KFA1` signature, schema 3, 13,928-byte payload length, CRC32, and generation. The landed count is a little-endian unsigned 16-bit field at payload offset 14. The active and parked aquarium worlds each have their own count. Either world reaching ten opens the grate. The observatory adds one stylized 3D fish per saved catch up to ten. Those models visualize the count. They use a shared set of meshes and colors.

The game requests a save on a successful catch and also autosaves during play. Each bank takes roughly 109 emulated frames to write. `player-bridge.js` reads actual save bytes through `gameManager.getSaveFile()`, checks the parser result, and sends save metadata to its same-origin parent. Before lowering, it allows an in-progress bank write to finish, pauses the core, and awaits `FS.syncfs(false)` for IndexedDB persistence. The parent accepts messages only from its own player iframe. Grate progress is stored under `zang-arcade:<site-path>:room:kingfisher-v1` in localStorage and survives a refresh.

The nine- and ten-fish validation saves were produced by sequential normal game input. Read-only emulator telemetry helped time the minigame controls during verification. Save fixtures and test helpers remain outside the published site.

## Included dependency

Three.js 0.187.0 is vendored from its official npm package. Its license is in `vendor/THREE-LICENSE.txt`. Existing arcade artwork supplies the cartridge label and posters.

The underwater vista in `art/kingfisher-window.webp` and the enamel surface in `art/guts-enamel.webp` were made with the built-in image generator. The original PNGs and full prompts are stored outside the published site. Museum posters and cases use independent print materials for cover colors.
