/* The webview side of the app. Every button lands in cli(): the same argv the
 * headless CLI takes (docs/DECISIONS/0004), so a click and a `cargo run --`
 * line are the same code path, down to the same JSON. The one piece of UI-only
 * logic is cancel: a crawl is issued as bounded --budget chunks, and Cancel
 * raises a flag the chunk loop checks at the next chunk boundary. The DB keeps
 * the progress (sync_state), so stopping is always resume-safe.
 *
 * Attribution: the footer link to TheWoWDB is developer-terms required and is
 * static HTML, so no JS path can hide it. */

var cancel_requested = false;
var sync_busy = false;
var last_hits = [];
var watched = [];
// v0.10.0 (ADR 0021): the recipes tab's shown rows, the same shape last_hits is
// for the search tab. v0.20.0 (ADR 0035): btn-recipes-watch died; btn-recipes-pin
// pins the SPELL ids of THESE rows (the recipe table's OWN namespace, never the
// item ids `watch` keeps), and the Pinned tab shows the whole pinned set.
var recipes_shown = [];
// v0.20.0 (ADR 0035): the PINNED set as SPELL ids, read by the DB's OWN LOCAL
// door `pin list` (ZERO requests, ZERO crawl): this array is the conditional
// nameplate's ONE truth, and pinned_shown are the rows that tab paints.
var pinned_ids = [];
var pinned_shown = [];

// v0.11.0 (ADR 0023): did ANY shown row carry live noise beside its stored money?
// Drives the ONE conditional note sentence (the ADR 0020 pattern: the note says
// cell = STORED min vs live = last ask, no numbers — numbers ride the cells).
var live_shown = false;

// v0.9.7 (ADR 0018): the one crammed page became seven activity tabs. The switch
// is ONE truth here: exactly one section with a data-tab is visible, the rest wear
// tab-off (display:none in app.css). Buttons inside a hidden section keep their
// listeners - a hidden button cannot be clicked (display:none gets no events), so
// "one activity at a time" is enforced by the layout, not by disabling handlers.
// Nothing in here touches a verb: every still-visible button lands in the SAME
// cli_ok(argv) path ADR 0014 locked (a click and a cargo line stay one code path).
// v0.15.0 (ADR 0029): the TWO CARD WINDOWS are NOT in this truth any more - their
// sections dropped data-tab with their nameplates, so this loop sees EIGHT
// nameplates and NINE data-tab sections, never a card window. v0.20.0 (ADR 0035):
// ONE of the SEVEN is CONDITIONAL (the Pinned nameplate and its card carry `pin-off`
// while the pinned set answers NO ids, and app.css hides that class - show_tab's loop
// never reads or writes it, ADR 0029's pip/pip-closed precedent kept for a tab that IS
// an activity), so the loop counts the DOM and SIX or SEVEN are PAINTED, the pinned
// half answering what the DB's OWN `pin list` says. v0.22.0 (ADR 0037): the CRAFT-profit
// tab is PERMANENT — an EMPTY ranking is a TRUTH its note counts, not a tab that may hide,
// so it rides only `tab-off`; the loop sees EIGHT nameplates / NINE sections (measured by
// grep off this tree — the honest census rides the era, as ADR 0036's class demands).
// visibility is held by open_pip/close_pip alone (below): it floats OVER whatever
// tab is already visible, and the tab machinery never hides or moves it.
var active_tab = "overview";

function show_tab(tab) {
  active_tab = tab;
  var sections = document.querySelectorAll("section[data-tab]");
  for (var i = 0; i < sections.length; i = i + 1) {
    sections[i].classList.remove("tab-off");
    if (sections[i].dataset.tab !== active_tab) { sections[i].classList.add("tab-off"); }
  }
  var tabs = document.querySelectorAll("button.tab[data-tab]");
  for (var j = 0; j < tabs.length; j = j + 1) {
    tabs[j].classList.remove("tab-on");
    if (tabs[j].dataset.tab === active_tab) { tabs[j].classList.add("tab-on"); }
  }
}

function tab_click(button) {
  if (button.dataset.tab !== active_tab) { show_tab(button.dataset.tab); }
}

// v0.15.0 (ADR 0029): the card windows in window - a window OVER the tab its
// click came from, never an activity of its own. These two class swaps are the
// ONLY thing that shows or hides a window: pip-closed hides it (the frame's
// SAME display:none mechanism tab-off uses, under a name that is not a tab),
// pip floats it (position + trim in app.css). Closing puts the window back
// where it was born: hidden, and the tab underneath stays exactly where it was.
function open_pip(section_id) {
  var s = document.getElementById(section_id);
  s.classList.remove("pip-closed");
  s.classList.add("pip");
}

function close_pip(section_id) {
  var s = document.getElementById(section_id);
  s.classList.remove("pip");
  s.classList.add("pip-closed");
}

// Escape once, everywhere: names from the API go into text nodes, not markup.
function esc(text) {
  return String(text)
    .replace("&", "&amp;")
    .replace("<", "&lt;")
    .replace(">", "&gt;")
    .replace('"', "&quot;");
}

function num(value) {
  if (value === null || value === undefined) { return null; }
  return Number(value).toLocaleString("en-US");
}

// v0.9.4 (ADR 0015): the money cell. The WORDS are not computed here - Rust's ONE
// money formatter (money_text in db.rs) wrote them into the very answer this cell
// reads, so the UI never does copper maths and cannot drift a price or invent the
// game's shape. The cell shows what the GAME writes (`1g 75c`, zero denominations
// dropped exactly as the DB's own tooltip copies write them) and the EXACT copper
// - the number the price sorts, the scripts and docs/DATABASE.md's numeric
// contract use - rides in the hover, so money never hides a number. A row with no
// price answers "no price", never 0c: "the AH has no offer" and "costs nothing"
// stay two answers (ADR 0004's rule against made-up zeros, again).
function money_cell(money, copper) {
  if (money === null || money === undefined) { return '<span class="muted">no price</span>'; }
  return '<span class="moneycell" title="' + esc(num(copper) + " copper exact") + '">' + esc(money) + "</span>";
}

// The one door to Rust: argv in, parsed verb JSON out. Failures throw the
// envelope's error object, which carries kind/exit/message/retry_after, so each
// handler has exactly one catch and the UI never re-derives an error shape.
async function cli_ok(argv) {
  var envelope;
  try {
    envelope = await window.__TAURI__.core.invoke("cli_call", { argv: argv });
  } catch (transport) {
    throw { kind: "network", exit: 3, message: "the GUI command did not reach Rust: " + String(transport) };
  }
  var parsed;
  try {
    parsed = JSON.parse(envelope);
  } catch (bad) {
    throw { kind: "decode", exit: 2, message: "the verb returned something that is not JSON" };
  }
  if (parsed.ok) { return parsed.result; }
  throw parsed.error;
}

function set_note(element, text, bad) {
  element.textContent = text;
  element.classList.remove("bad");
  if (bad) { element.classList.add("bad"); }
}

// v0.29.0 (ADR 0044): THE LANGUAGE law. The SETTING rides THIS DB (the ONE meta key the
// door `lang get|set en|de` owns - persisted across runs, read at paint time, NEVER
// guessed: unset answers `null` + `stated false` and the english words ride, said so).
// The WORDS in T are the app\u2019s OWN vocabulary: the app AUTHORS its UI words in both
// languages (they are its own strings, not upstream facts) and NEVER machine-translates
// - ZERO new request, ZERO invented word. A label with NO authored German half keeps
// ENGLISH, and the settings note COUNTS both halves BY NAME (an un-authored label is a
// NAMED gap, never a guessed word - ADR 0025\u2019s class re-rid at the WORD layer).
var lang = "en";

// [english, german] - ONLY the app\u2019s OWN words ride: the job words, the quality
// words and every item NAME are names this DB owns (or per-record copies the name host
// supplies), so a German PROFESSION word would be a claim about the GAME, not an app
// label - said so rather than laundered.
var T = [
  ["Overview", "\u00dcbersicht"],
  ["Search", "Suche"],
  ["job", "Beruf"],
  ["name", "Name"],
  ["icon", "Icon"],
  ["id", "ID"],
  ["recipe", "Rezept"],
  ["skill", "Skill"],
  ["quality", "Quality"]
];

// ONE reader the whole label surface shares (ADR 0014\u2019s one-code-path law): a word
// with NO pair answers `null` - the CALLER keeps the english word and says nothing,
// which is honest because the settings note counts the un-authored labels by name.
function t_of(word) {
  var walker = 0;
  while (walker < T.length) {
    if (T[walker][0] === word) { return T[walker][1]; }
    walker = walker + 1;
  }
  return null;
}

function en_of(word) {
  var walker = 0;
  while (walker < T.length) {
    if (T[walker][1] === word) { return T[walker][0]; }
    walker = walker + 1;
  }
  return null;
}

// The LABEL surface: every static word the page owns (heads, buttons, table headers,
// option words) rides the vocabulary. Swapping runs BOTH ways (en -> de -> en is the
// identity), so the switch never accumulates and never eats a word.
function apply_words() {
  var nodes = document.querySelectorAll("h2, button, th, option");
  var walker = 0;
  while (walker < nodes.length) {
    var raw = nodes[walker].textContent.trim();
    var swap = null;
    if (lang === "de") { swap = t_of(raw); }
    if (lang === "en") { swap = en_of(raw); }
    if (swap !== null && swap !== raw) { nodes[walker].textContent = swap; }
    walker = walker + 1;
  }
}

// The NAME half a row paints (ONE helper every item-name painter shares, ADR 0014's
// one-code-path law): with the setting on `de` a row shows its GERMAN half ONLY where the
// DB HOLDS one (a stamped copy or the user\u2019s stated override), and an absent half keeps
// the ENGLISH name BESIDE a state word saying WHY (never a blank, never a guessed
// translation - ADR 0025\u2019s class re-rid at the NAME layer).
function why_of(state) {
  if (state === "fallback") { return "the source fell BACK to english"; }
  if (state === "gone") { return "the name corpus has NO record for this id"; }
  if (state === "never") { return "never asked (sync --stage names copies it once)"; }
  return "no German name here";
}

function name_cell(one, de_key, en_key, state_key) {
  if (lang === "de" && one[de_key] !== null && one[de_key] !== undefined) {
    return esc(one[de_key]);
  }
  var word = esc(one[en_key] === null || one[en_key] === undefined ? "\u2014" : one[en_key]);
  if (lang === "de") {
    return word + " " + chip_word(why_of(one[state_key]), "dechip");
  }
  return word;
}

function fmt_state(state) {
  if (state.status === "never") { return "never run"; }
  if (state.status === "complete") { return "complete"; }
  if (state.status === "stopped") { return "stopped at page " + state.page + " of " + state.total; }
  if (state.status === "cancelled") { return "cancelled at page " + state.page + " of " + state.total; }
  if (state.status === "failed") { return "failed: " + String(state.message); }
  return String(state.status);
}

// ---- status card -----------------------------------------------------------
async function refreshStatus() {
  try {
    var status = await cli_ok(["status"]);
    var grid = [];
    grid.push(["db file", status.db.path]);
    grid.push(["items stored", num(status.items)]);
    grid.push(["with prices", num(status.coverage.priced) + " of " + num(status.coverage.items)]);
    grid.push(["details fetched", num(status.coverage.detailed) + " of " + num(status.coverage.items)]);
    grid.push(["checked as gone upstream", num(status.coverage.missing) + " answered 404, not re-fetched"]);
    grid.push(["icons copied", num(status.coverage.icons) + " of " + num(status.coverage.detailed) + " answered records"]);
    if (num(status.coverage.icon_missing) !== null && num(status.coverage.icon_missing) !== 0) {
      grid.push(["checked: no icon upstream", num(status.coverage.icon_missing) + " icon files gone, never asked again"]);
    }
    grid.push(["descriptions copied", num(status.coverage.tooltips) + " of " + num(status.coverage.detailed) + " answered records (the forever/item body carries no description: the tooltip door does, docs/API.md)"]);
    if (status.coverage.tooltip_missing !== null && status.coverage.tooltip_missing > 0) {
      grid.push(["checked: no description upstream", num(status.coverage.tooltip_missing) + " tooltips answered 404, never asked again"]);
    }
    if (status.coverage.edited !== null && status.coverage.edited > 0) {
      grid.push(["fields the user said", num(status.coverage.edited) + " rows wear a manual override (the crawl keeps them, ADR 0010)"]);
    }
    if (status.coverage.manual !== null && status.coverage.manual > 0) {
      grid.push(["items the user made", num(status.coverage.manual) + " rows in the reserved id block (never crawled, ADR 0010)"]);
    }
    if (status.coverage.deleted !== null && status.coverage.deleted > 0) {
      grid.push(["hidden by the user", num(status.coverage.deleted) + " tombstones: every query and the card refuse them"]);
    }
    grid.push(["price samples", num(status.coverage.history) + " stored (" + num(status.coverage.detailed) + " fresh detail writes add one each, 304s add none)"]);
    if (num(status.coverage.min_price) !== null) {
      grid.push(["price range", status.coverage.min_price_money + " .. " + status.coverage.max_price_money + " (" + num(status.coverage.min_price) + " .. " + num(status.coverage.max_price) + " copper)"]);
    }
    if (num(status.coverage.avg_price) !== null) {
      grid.push(["average price", status.coverage.avg_price_money + " (floors " + num(Math.floor(status.coverage.avg_price)) + " copper: money has no fraction of a copper)"]);
    }
    grid.push(["list crawl", fmt_state(status.list)]);
    grid.push(["detail crawl", fmt_state(status.detail)]);
    grid.push(["icon copies", fmt_state(status.icons)]);
    grid.push(["description copies", fmt_state(status.tooltip)]);
    var html = "";
    for (var i = 0; i < grid.length; i = i + 1) {
      html = html + "<span>" + esc(grid[i][0]) + "</span><b>" + esc(grid[i][1]) + "</b>";
    }
    document.getElementById("status-grid").innerHTML = html;
    var seen_fields = grid.length;
    set_note(document.getElementById("status-note"),
      "db chosen by " + status.db.source + " — " + seen_fields + " fields read from " + status.db.path
      + ", and nothing here touches the network", false);
    if (!sync_busy) {
      set_note(document.getElementById("sync-note"), sync_idle_note(), false);
    }
  } catch (problem) {
    show_error(problem);
  }
}

function show_error(problem) {
  set_note(document.getElementById("status-note"),
    problem.message + (problem.retry_after ? " (retry after " + problem.retry_after + "s)" : ""), true);
}

function sync_idle_note() {
  return "idle — a stopped or cancelled crawl resumes where it left off";
}

// ---- search card -----------------------------------------------------------
async function runSearch() {
  var text = document.getElementById("search-text").value;
  var quality = document.getElementById("search-quality").value;
  var sort = document.getElementById("search-sort").value;
  var priced = document.getElementById("search-priced").checked;
  var where = document.getElementById("search-where").value;
  var argv = ["search"];
  if (text !== "") { argv.push(text); }
  if (quality !== "") { argv.push("--quality", quality); }
  argv.push("--where", where);
  argv.push("--sort", sort);
  if (priced) { argv.push("--priced"); }
  argv.push("--icons");
  argv.push("--limit", "40");
  try {
    var found = await cli_ok(argv);
    last_hits = found.hits;
    await refreshWatched();
    var rows = "";
    for (var i = 0; i < found.hits.length; i = i + 1) {
      rows = rows + hit_row(found.hits[i]);
    }
    document.querySelector("#hits tbody").innerHTML = rows;
    var shown = found.hits.length;
    var note = "showing " + shown + " of " + num(found.total) + " — details of " + num(found.total) + " items cost one request each, and the sync stage caches them; the price column shows the game's OWN money words (hover: the exact copper, the number the sorts and the scripts read), the icon column shows the DB's OWN copy where the icons stage wrote one (\u25c7 means no bytes: never fetched, or checked as gone upstream \u2014 the hover says which, and nothing is hotlinked) \u2014 each row's OWN NAME is its window opener (click it like the Recipes tab's names open theirs): it opens that item's window OVER this tab (the window reads the SAME door a `cargo run -- item ID --cached` line takes, ZERO requests; its `Close this window` button closes it and this tab stays where it was)";
    if (found.total === 0) { note = "no item matches — the search runs against the local DB only"; }
    // v0.9.9 (ADR 0020): the live-sort knob reorders rows by the LIVE min buyout, but the
    // price CELL stays the STORED min - the note names which is which beside every hit, so
    // an out-of-looking-order column is never a mystery (money rules ADR 0015 untouched:
    // this sentence carries no numbers at all).
    if (sort === "price-now") {
      note = note + " — this order reads the LIVE min buyout the Sync tab's Price button (or the CLI stage) wrote, one ask per copied record ever; the price column stays the DB's STORED min, and rows with no live price sort last (never refreshed, or checked price-less at ask time — their own stamps keep the two kinds apart)";
    }
    set_note(document.getElementById("search-note"), note, false);
    document.getElementById("btn-search").classList.remove("running");
  } catch (problem) {
    set_note(document.getElementById("search-note"), problem.message, true);
  }
}

// The list icon cell (v0.9.3, ADR 0014): the DB's OWN icon bytes as a data URI, the
// same rule the card has ridden since v0.6.0 - upstream's icon_url rides the row
// shape but is NEVER hotlinked (ADR 0008's rule), so a row with no bytes has nothing
// to draw and shows a placeholder glyph. WHICH no-icon state a row is in is still the
// row's own stamps: the doors send icon_at (copied) and icon_missing_at (checked as
// gone upstream) always, and the base64 payload only when asked with --icons - which
// every list door on this page asks for.
function icon_cell(one) {
  if (one.icon_b64) {
    return '<img class="listicon" src="data:image/jpeg;base64,' + esc(one.icon_b64) + '" alt="' + esc(one.name) + ' icon">';
  }
  var why = "icon never fetched (the icons stage will copy it)";
  if (one.icon_missing_at !== null && one.icon_missing_at !== undefined) {
    why = "icon checked as not there upstream " + when(one.icon_missing_at);
  }
  return '<span class="noicon" title="' + esc(why) + '">\u25c7</span>';
}

function hit_row(hit) {
  var quality = hit.quality || "unknown";
  var link = "";
  if (hit.html_url) {
    link = '<a class="source" href="' + esc(hit.html_url) + '">view</a>';
  }
  var price_cell = money_cell(hit.price_min_money, hit.price_min);
  var watch_label = "watch";
  if (watched.indexOf(hit.id) >= 0) { watch_label = "unwatch"; }
  var toggle = '<button class="rowact" data-id="' + esc(String(hit.id)) + '">' + watch_label + "</button>";
  // v0.15.0 (ADR 0029) drew the opener as a separate `card` chip; v0.16.0
  // (ADR 0030) moved the AFFORDANCE onto the name instead: the NAME cell IS the
  // opener, exactly the shape the recipe rows already rode (ADR 0025 drew their
  // name cell as `<button class="openrecipe">` - "the name cell IS the click
  // target", now over BOTH tables). The class, the id the button carries, the
  // delegated handler's split BY CLASS and the `item ID --cached` door all stay
  // PUT word-for-word - the affordance moved, the verb did not (ADR 0014's ONE
  // code path). The name is never blank where a name is clickable: the recipe
  // cell's `|| spell_id` fallback shape rides here as `|| hit.id` too.
  var name_btn = '<button class="pipbtn" data-id="' + esc(String(hit.id)) + '" type="button">' + name_cell(hit, "name_de", "name", "name_de_state") + "</button>";
  // v0.17.0 (ADR 0031): the icon cell now rides BETWEEN the id and the name -
  // the thead's `col-icon` moved beside it in the SAME commit, the cells and
  // their classes ride PUT word-for-word (the frame's th/td looks are class-
  // keyed, never positional - the census that read 227's header rule before
  // one line moved). The click verb, its button and the `item ID --cached`
  // door underneath ride PUT (ADR 0014's ONE code path: the affordance sits
  // in the SAME namecell, only the columns around it changed order).
  return "<tr>"
    + '<td class="col-id">' + esc(String(hit.id)) + "</td>"
    + '<td class="iconcell">' + icon_cell(hit) + "</td>"
    + '<td class="namecell">' + name_btn + " " + link + " " + toggle + "</td>"
    + '<td class="qualitycell"><span class="chip c-' + esc(quality) + '">' + esc(quality) + "</span></td>"
    + '<td class="pricecell">' + price_cell + "</td>"
    + "</tr>";
}

// ---- recipes card (v0.10.0, ADR 0021) --------------------------------------
// The door answers through cli_ok(["recipes"...]) like every other tab (ADR 0014's
// one-code-path rule). The ROW truth is honest about its OWN source: the job words,
// skill numbers and recipe names come from the FETCHED dataset (the second source
// docs/API.md records, MIT cited); the icons, names and prices beside them come
// THROUGH the item rows this DB owns. The two answers ride SIDE BY SIDE and never
// merge: an unjoined reagent keeps its dataset name and carries a state chip.
async function runRecipes() {
  var profession = document.getElementById("recipes-profession").value;
  // v0.14.0 (ADR 0028): NO bound. The bound lived HERE (a pager select feeding `--limit`
  // N), never in the door: ADR 0022's rule says no `--limit` means the rest, measured -
  // the door answers ALL the fixture's 12 rows and ALL 1 240 of the fetched set, and a
  // bound at or above the matching count answers the SAME bytes, so a cap only HID rows.
  // The tab asks the door's OWN argv, so a `cargo run -- recipes --icons --costs` line
  // shows the same rows AND the same cost column (v0.17.0, ADR 0032: `--costs` here
  // because the tab SHOWS the cost column - ADR 0014's one-code-path rule; the CLI
  // WITHOUT the flag keeps its bytes PUT, the cost column is this tab's ask).
  // v0.18.0 (ADR 0033): `--learned` joins because the tab SHOWS the learned column -
  // the SAME one-code-path rule as `--costs` (a `cargo run -- recipes --learned` line
  // answers the same words the column shows; unasked, the door keeps its bytes PUT).
  var argv = ["recipes", "--icons", "--costs", "--learned"];
  if (profession !== "") { argv.push("--profession", profession); }
  try {
    var found = await cli_ok(argv);
    recipes_shown = found.recipes;
    live_shown = false;
    var rows = "";
    for (var i = 0; i < found.recipes.length; i = i + 1) {
      rows = rows + recipe_row(found.recipes[i]);
    }
    document.querySelector("#recipe-hits tbody").innerHTML = rows;
    var note = "ALL " + num(found.matching) + " recipe rows this filter answers are shown \u2014 the tab asks the door WITHOUT a bound (ADR 0028: the cap lived in the tab, the door never had one; a bound at or above this count would answer the SAME bytes, so a cap only HID rows, and growing it was rejected on that measure): the job words, skill numbers and material LISTS are the FETCHED set's own (the Sync tab\u2019s Recipes button: 8 files, MIT second source, cited here): the API has no professions door and its recipe cards never name a job or materials (measured); icons and money beside the materials are YOUR DB\u2019S OWN \u2014 an item the DB never saw says so beside its dataset name, and an enchanting craft says it has NO crafted item at all; the TOTAL COST column sums the set\u2019s materials \u00d7 their stated counts over YOUR DB\u2019S LIVE price layer (the twin the price refresh writes \u2014 never the stored min, NEVER a second fetch): money answers ONLY a cost every material of the set can price, and an incomplete cost names HOW MANY materials have no live price, words beside the count and NEVER money beside it (ADR 0015/0032); the LEARNED column reads the set\u2019s OWN learned-from bytes \u2014 a TRAINER, an AUTOMATIC learn, or the SCROLL item that teaches the recipe (named BY VALUE: the set\u2019s own name + id) beside what YOUR DB saw of that scroll\u2019s row and the set\u2019s OWN source word (vendor / drop / quest / multiple / unresearched) beside \u2014 and ZERO copper rides this column: this DB owns NO vendor places, and 0 of the 477 copied scroll tooltips name one either (measured read-only), so \u201cwhere to get it\u201d goes exactly as far as the set says (ADR 0033); clicking a row\u2019s recipe name opens that entry\u2019s CARD (the local door, ZERO requests); the Pin button keeps the shown rows\u2019 OWN spell ids on the DB\u2019S OWN meta keys pin_recipe_<spell_id> (the door reads them LOCAL, ZERO requests, ZERO crawl) and the Pinned recipes tab holds ALL of them \u2014 its nameplate appears ONLY while the pinned set answers ids";
    if (found.matching === 0) {
      note = "no recipe rows for this filter \u2014 the set is fetched by the Sync tab\u2019s Recipes button (or the CLI stage), read here ever after";
    }
    if (profession !== "") {
      note = note + " \u2014 filtered to " + profession;
    }
    if (live_shown) {
      note = note + " \u2014 the money IN a cell is the STORED min; the LIVE words beside it are what the AH offered at the LAST price ask (the Sync tab\u2019s price refresh wrote that twin beside the stored copy \u2014 the two ride side by side and NEVER merge, and the live cell\u2019s hover keeps the exact copper)";
    }
    set_note(document.getElementById("recipes-note"), note, false);
    document.getElementById("btn-recipes").classList.remove("running");
  } catch (problem) {
    set_note(document.getElementById("recipes-note"), problem.message, true);
  }
}

function chip_word(text, css) {
  return '<span class="' + css + '">' + esc(text) + "</span>";
}

// v0.11.0 (ADR 0023): the LIVE twin beside a cell's stored money. The words come
// from Rust's ONE money formatter (the join wrote price_now_money), so the UI
// never does copper maths. The rule rides the STAMPS because the two NULLs mean
// different things (ADR 0017's third state vs ADR 0016's never-written):
// * price_now_missing_at set  -> "no auction right now" (looked, nothing offered)
// * price_now_copper present and DIFFERENT from the stored copper -> the live
//   money span, exact live copper in its hover (ADR 0015: hover keeps the number)
// * live equals stored -> NOTHING extra: the cell already answers what the AH
//   offers now, a second identical number would be noise
// * both stamps NULL and no live copper -> "live price not refreshed yet"
// The CALLER guards the fourth state: an item the DB has NO row for gets none of
// these (the door wrote no live fields for it — no live noise, ADR 0016's rule).
function live_cell(now_money, now_copper, stored_copper, at, missing_at) {
  if (missing_at !== null && missing_at !== undefined) {
    live_shown = true;
    return " " + chip_word("no auction right now", "live-missing");
  }
  if (now_money !== null && now_money !== undefined) {
    if (now_copper === stored_copper) { return ""; }
    live_shown = true;
    return ' <span class="live" title="' + esc(num(now_copper) + " copper exact") + '">live ' + esc(now_money) + "</span>";
  }
  live_shown = true;
  return " " + chip_word("live price not refreshed yet", "live-none");
}

function recipe_mats(one) {
  if (!one.reagents || one.reagents.length === 0) {
    return chip_word("the set states no materials for this recipe", "mat-none");
  }
  var out = "";
  for (var i = 0; i < one.reagents.length; i = i + 1) {
    var reagent = one.reagents[i];
    var name = reagent.db_name || reagent.dataset_name || ("item " + String(reagent.item_id));
    var state = "";
    if (reagent.in_db === false) {
      state = " " + chip_word("not in your DB", "mat-not-in-db");
    }
    var live = "";
    if (reagent.in_db !== false) {
      live = live_cell(reagent.price_now_money, reagent.price_now_copper, reagent.price_copper, reagent.price_now_at, reagent.price_now_missing_at);
    }
    out = out + '<span class="mat"><span class="matname">' + esc(name) + (reagent.count ? " \u00d7" + esc(String(reagent.count)) : "") + "</span> " + recipe_icon(reagent.icon_b64, reagent.icon_at, name) + " " + money_cell(reagent.price_money, reagent.price_copper) + live + state + "</span> ";
  }
  return out;
}

function recipe_crafted(one) {
  var label = one.crafted_db_name || one.crafted_dataset_name || ("item " + String(one.crafted_item_id));
  // v0.29.0 (ADR 0044): the crafted cell names an ITEM, so it rides the GERMAN half where
  // this DB holds one (the recipes and pinned doors echo the RESOLVED copy - stamped
  // `name_de` or the user\u2019s override over it); an absent half keeps the english word
  // BESIDE its state chip (never a blank, never an invented translation).
  if (lang === "de" && one.crafted_name_de !== null && one.crafted_name_de !== undefined) {
    label = one.crafted_name_de;
  }
  var state = "";
  if (one.crafted_item_id === null || one.crafted_item_id === undefined) {
    return chip_word("no crafted item \u2014 enchanting craft", "cooked-none");
  }
  if (!one.crafted_db_name) {
    state = " " + chip_word("the DB never saw this id", "cooked-not-in-db");
  } else {
    state = state + live_cell(one.crafted_price_now_money, one.crafted_price_now_copper, one.crafted_price_copper, one.crafted_now_at, one.crafted_now_missing_at);
  }
  if (lang === "de" && (one.crafted_name_de === null || one.crafted_name_de === undefined)) {
    state = state + " " + chip_word(why_of(one.crafted_name_state), "dechip");
  }
  return '<span class="cooked">' + esc(label) + " " + recipe_icon(one.crafted_icon_b64, one.crafted_icon_at, label) + " " + money_cell(one.crafted_price_money, one.crafted_price_copper) + state + "</span>";
}

function recipe_icon(b64, at, label) {
  if (b64) {
    return '<img class="listicon" src="data:image/jpeg;base64,' + esc(b64) + '" alt="' + esc(label) + ' icon">';
  }
  return '<span class="noicon" title="no bytes: never fetched (or checked as gone upstream) \u2014 the icons stage copies the DB\u2019s OWN copy">\u25c7</span>';
}

// v0.17.0 (ADR 0032): ONE cost renderer for the tab's cost COLUMN and the
// card's cost LINE (ADR 0014's rule: a column and a line cannot drift - and
// the Rust side sums BOTH with ONE craft_cost over the SAME joined reagents).
// The door filled the cost fields ONLY under `--costs` (serde skip); this tab
// and this card both ask. `cost_copper` answers ONLY when EVERY material has
// a live price (the DB's live layer, `price_min_now` - never the stored min):
// money_cell then gives the money words + the EXACT copper on hover (ADR
// 0015: money beside every copper number it labels). The three incomplete
// states are COUNTS with words beside them and ZERO money beside them (ADR
// 0015's other half; ADR 0004: never an invented zero - the 136 of 3 778
// materials the fetched catalogue never listed ride as counts, honest).
function cost_cell(one, mats) {
  if (one.cost_copper !== null && one.cost_copper !== undefined) {
    return money_cell(one.cost_money, one.cost_copper);
  }
  if (one.cost_missing === null || one.cost_missing === undefined) {
    return chip_word("the door was not asked for the cost", "costnote");
  }
  if (!mats || mats.length === 0) {
    return chip_word("nothing to cost - the set states no materials", "costnote");
  }
  var missing = one.cost_missing;
  if (missing >= mats.length) {
    return chip_word("no live prices yet - the price refresh must write them", "costnote");
  }
  return chip_word("cost incomplete - " + num(missing) + " of " + num(mats.length) + " materials have no live price", "costnote");
}

// v0.18.0 (ADR 0033): the ONE answer for WHERE a recipe is learned from. The card
// door has read the SAME learned-from bytes since v0.12.0 (ADR 0025); this tab
// column rides the SAME answer fields the door now answers when asked `--learned`
// - no second parse, no second fetch, no new request (ADR 0014's one-code-path
// rule restated at the LEARNED facts, the same shape `cost_cell` keeps for the
// cost). The words are the FETCHED SET's own (its `type` word, the scroll name)
// plus ONE fact this DB owns (whether a LIVE row for the named scroll exists, read
// through the SAME tombstone-guarded reader the crafted join rides). Money NEVER
// rides this column: these are words and ids, no copper anywhere (ADR 0015 has
// nothing to say here - measured: ZERO copper emitted by this cell, in every state).
// The state words, honest (ADR 0004: a gap states its OWN gap, never an invented
// source): the set states NOTHING / a type with no scroll / a scroll this DB never
// saw / this DB has its row - and the set's OWN source word (vendor, drop, quest,
// multiple, unresearched) rides BESIDE, never instead.
function learn_cell(one) {
  if (one.learned_type === null || one.learned_type === undefined) {
    return chip_word("the set states NOTHING about how this recipe is learned", "mat-none");
  }
  if (one.learned_type === "trainer") {
    return chip_word("from a TRAINER - no item to get anywhere", "mat-none");
  }
  if (one.learned_type === "automatic") {
    return chip_word("learned AUTOMATICALLY - the character gets it, no item to find", "mat-none");
  }
  if (one.learned_scroll_id === null || one.learned_scroll_id === undefined) {
    return chip_word("the set states the word " + esc(one.learned_type) + " but names NO scroll", "mat-none");
  }
  var name;
  if (one.learned_scroll_name !== null && one.learned_scroll_name !== undefined) {
    name = '<span class="matname">' + esc(one.learned_scroll_name) + "</span> ";
  } else {
    name = chip_word("the set names the scroll id WITHOUT a name", "mat-none") + " ";
  }
  var seen;
  if (one.learned_scroll_seen === true) {
    seen = chip_word("this DB has the scroll's row", "mat-none");
  } else {
    seen = chip_word("this DB never saw this id - a search may show it, this DB owns no vendor places to name", "mat-none");
  }
  var where;
  if (one.acquisition !== null && one.acquisition !== undefined) {
    where = chip_word("the set calls the source: " + one.acquisition, "mat-none");
  } else {
    where = chip_word("the set states no source word", "mat-none");
  }
  return name + chip_word("id " + num(one.learned_scroll_id), "mat-none") + " " + seen + " " + where;
}

function recipe_row(one) {
  var skill = "";
  if (one.skill_required !== null && one.skill_required !== undefined) {
    skill = chip_word("skill " + String(one.skill_required), "skillchip") + " ";
  }
  var tier = one.skill_tier ? chip_word(one.skill_tier, "tierchip") + " " : "";
  // v0.12.0 (ADR 0025): the name cell IS the click target, and it carries the
  // spell id it belongs to (the same delegated pattern the search hits ride -
  // rows need no per-row listeners). The click fills the card door's id and reads
  // the SAME argv a `cargo run -- recipe N` line takes (ADR 0014's one-code-path
  // rule); the list itself stays a list.
  return "<tr>"
    + '<td class="col-job">' + chip_word(one.profession, "jobchip") + "</td>"
    + '<td class="col-recipe"><button class="openrecipe" data-spell="' + esc(String(one.spell_id)) + '" type="button">' + esc(one.recipe_name || one.spell_id) + "</button></td>"
    + '<td class="col-learned">' + learn_cell(one) + "</td>"
    + '<td class="col-skill">' + skill + tier + "</td>"
    + '<td class="col-mats">' + recipe_mats(one) + "</td>"
    + '<td class="col-cost">' + cost_cell(one, one.reagents) + "</td>"
    + '<td class="col-cooked">' + recipe_crafted(one) + "</td>"
    + "</tr>";
}

// v0.20.0 (ADR 0035): the PINNED set's doors, living where the dead watch-cooked
// affordance lived. `pin add` rides the DB's OWN `meta` keys `pin_recipe_<spell_id>`
// (schema 8 PUT, ZERO schema line, ZERO new table) and names the recipe table's OWN
// namespace: the shown rows ARE recipe rows, so the door's row guard
// (`has_recipe_row`, measured rc 4 at 111 B naming the ONE id the table does not
// hold) can only fire for an id this tab never showed - the rows here come from the
// table itself. The door's batch is ALL-OR-NOTHING (measured: the refusal stored
// NOTHING, `pin list` answered the SAME bytes before and after), so a shown set with
// one impossible id pins NOTHING rather than half of it.
// v0.25.0 (ADR 0040): the pin-the-shown-rows machinery is ONE function for BOTH
// tabs — it takes the ROWS and the NOTE to answer into, so the profit tab's pin
// button rides the SAME path the Recipes tab's rides (a SECOND copy writing ONE
// pinned set is ADR 0035's refusal class: "pinned" would mean two things).
async function pinRows(rows, note) {
  if (rows.length === 0) {
    set_note(note, "read the recipes first: there are no rows to pin", true);
    return;
  }
  var argv = ["pin", "add"];
  var targets = 0;
  for (var i = 0; i < rows.length; i = i + 1) {
    var spell = Number(rows[i].spell_id);
    if (spell <= 0) { continue; }
    if (pinned_ids.indexOf(spell) >= 0) { continue; }
    var again = false;
    for (var k = 2; k < argv.length; k = k + 1) {
      if (argv[k] === String(spell)) { again = true; }
    }
    if (again) { continue; }
    argv.push(String(spell));
    targets = targets + 1;
  }
  if (targets === 0) {
    set_note(note, "nothing new to pin \u2014 every shown recipe row is already pinned", true);
    return;
  }
  try {
    await cli_ok(argv);
    await refresh_pin();
    set_note(note, "pinned " + targets + " of the shown recipes \u2014 the Pinned recipes tab now holds ALL of them (its nameplate appears ONLY while the pinned set answers ids), and the Pinned tab's Unpin button drops exactly these", false);
  } catch (problem) {
    set_note(note, problem.message, true);
  }
}

async function pinRecipes() {
  pinRows(recipes_shown, document.getElementById("recipes-note"));
}

// The PINNED tab's OWN truth, read by the DB's OWN local door: `pin list` answers
// the pinned spell ids in the DB's OWN numeric order (ZERO requests, ZERO crawl -
// the era measured the door at 3 B over an empty set and 11 B over two pins). The
// conditional nameplate AND its card carry ONE class, `pin-off`, written HERE and
// nowhere else: while the pinned set is EMPTY the tab shows NOTHING, so an empty
// pinned tab is never painted (ADR 0034's word: a HALF-dead tab is a LIE). show_tab
// stays PUT: it knows only tab-off/tab-on, so the pin truth is a class its own loop
// never writes (ADR 0029's pip/pip-closed precedent).
function set_pin_visible(there) {
  var plate = document.getElementById("tab-pinned");
  var card = document.getElementById("pinned-card");
  if (there) {
    plate.classList.remove("pin-off");
    card.classList.remove("pin-off");
  } else {
    plate.classList.add("pin-off");
    card.classList.add("pin-off");
    if (active_tab === "pinned") { show_tab("recipes"); }
  }
}

async function refresh_pin() {
  try {
    pinned_ids = await cli_ok(["pin", "list"]);
  } catch (problem) {
    pinned_ids = [];
  }
  set_pin_visible(pinned_ids.length > 0);
}

// The pinned rows ride the SAME door the Recipes tab rides, narrowed by that door's
// OWN bare flag (ADR 0014's one-code-path rule: a click and a `cargo run -- recipes
// --pinned --icons --costs --learned` line answer the SAME rows and the SAME cost
// and learned columns), and the SAME row painter feeds them - the pinned table is
// the recipes table's OWN narrowed set, so its cells, its money and its click are
// ONE code path, not a copy. `matching` answers the NARROWED count beside them
// (ADR 0009's rule; measured: matching 2 over two pins, matching 1 after one drop).
async function runPinned() {
  try {
    var found = await cli_ok(["recipes", "--pinned", "--icons", "--costs", "--learned"]);
    pinned_shown = found.recipes;
    var rows = "";
    for (var i = 0; i < found.recipes.length; i = i + 1) {
      rows = rows + recipe_row(found.recipes[i]);
    }
    document.querySelector("#pinned-hits tbody").innerHTML = rows;
    var note = "ALL " + num(found.matching) + " pinned recipes are shown \u2014 the set rides the DB's OWN `meta` keys `pin_recipe_<spell_id>` (schema 8 PUT, ZERO schema line, the SAME prefixed-key vocabulary the crawler rides for the recipe files' ETags), the door reads them LOCAL with ZERO requests, and `--pinned` narrows the recipe table's OWN rows by a key-equality join over the meta table's PRIMARY KEY; the rows below are the recipes door's OWN rows, so their money cells, their learned words and their clicks are the Recipes tab's, unchanged (a row's recipe name opens that entry's card window over THIS tab)";
    if (found.matching === 0) {
      // unreachable while the tab EXISTS (the tab is conditional on `pin list`
      // answering ids), kept honest for the frame's sake rather than invented.
      note = "nothing pinned \u2014 this tab only exists while the pinned set answers ids";
    }
    set_note(document.getElementById("pinned-note"), note, false);
    document.getElementById("btn-pinned-read").classList.remove("running");
  } catch (problem) {
    set_note(document.getElementById("pinned-note"), problem.message, true);
  }
}

// Un-pin: the shown pinned rows' OWN ids, one batched `pin drop`, like the tab's
// read. The door's idempotent truth rides (measured: an un-pinned id removes ZERO
// rows and answers rc 0), so asking twice cannot store a lie; the set is re-read
// from the DB after the call, never remembered here, and when the set goes EMPTY
// the tab hides it OWN nameplate and walks the view back to the Recipes tab.
async function unpinShown() {
  var argv = ["pin", "drop"];
  var targets = 0;
  for (var i = 0; i < pinned_shown.length; i = i + 1) {
    var spell = Number(pinned_shown[i].spell_id);
    if (spell <= 0) { continue; }
    var again = false;
    for (var k = 2; k < argv.length; k = k + 1) {
      if (argv[k] === String(spell)) { again = true; }
    }
    if (again) { continue; }
    argv.push(String(spell));
    targets = targets + 1;
  }
  if (targets === 0) {
    set_note(document.getElementById("pinned-note"), "nothing shown to un-pin \u2014 read the pinned set first", true);
    return;
  }
  try {
    await cli_ok(argv);
    await refresh_pin();
    set_note(document.getElementById("pinned-note"), "un-pinned " + targets + " recipes \u2014 the pinned set now answers what `pin list` says" + (pinned_ids.length === 0 ? " (the Pinned tab's nameplate is gone: the set answers NO id)" : ""), false);
  } catch (problem) {
    set_note(document.getElementById("pinned-note"), problem.message, true);
  }
}
// ---- the recipe card (v0.12.0, ADR 0025) ------------------------------------
// ONE door answers this panel: `recipe SPELL_ID` - LOCAL, ZERO requests - so the
// click on a recipe row and a `cargo run -- recipe 132` line are ONE code path
// (ADR 0014's rule). The card shows the entry as the GAME shows it, composed from
// TWO sources that never merge: the fetched set's OWN words (job, name, the skill
// band it states) and the DB's OWN cells, reached BY VALUE through the ids the set
// states - the SCROLL that teaches it comes from the set's own learned-from bytes
// (measured census, ADR 0025: 804 of 1 240 real entries name a scroll item, 413
// state the `trainer` word, 23 the `automatic` word, and 8 NULLs state nothing at
// all), the crafted item and the materials through their ids. The cell machinery
// RIDES the row helpers above (recipe_icon / money_cell / live_cell / recipe_mats
// / chip_word), so a card cell cannot say something different from a list row.
// Money keeps ADR 0015's contract (words beside EVERY copper, never beside a
// count), and every gap names ITSELF (ADR 0004's no-invented-answers rule).
// The click hands the door its id directly (the row's name button carries it);
// typing an id into the field answers the same way. Both land in the SAME argv.
// v0.25.0 (ADR 0040): the profit tab's SHOWN rows (the SAME `pin add` machinery the
// Recipes tab's pin button rides — `pinRows(profit_shown, profit-note)` — the pin
// affordance is ONE path for BOTH tabs, never a per-tab copy writing ONE set).
var profit_shown = [];

// v0.22.0 (ADR 0037): the PROFIT row painter. It does NOT re-derive a single number:
// cost/sell/profit copper + money words ALL arrive from the ONE door (the door rides the
// SAME craft_cost tally the Recipes tab's TOTAL COST column shares, ADR 0032, and the
// crafted live twin the price stage already wrote, ADR 0017/0023). Money cells ride the
// frame's OWN money_cell (money in the cell, exact copper in the hover — ADR 0015's rule
// kept); the name cell is the SAME `openrecipe` button shape carrying the row's OWN spell
// id (one delegated handler, a profit row's name opens that entry's CARD window OVER
// this tab — ADR 0014/0029 kept, never a second opener).
// v0.23.0 (ADR 0038): the recipe's OWN skill rides the SAME name cell, right BESIDE the
// name — the door ALREADY answers `skill_required` (the fetched recipe table's column,
// ZERO new answer, ZERO Rust line) and the chip rides the frame's OWN chip_word +
// `.skillchip` machinery, the SAME guard and word shape the Recipes tab's painter uses
// (ADR 0031's rule kept: a list row owns its look in ONE place, ZERO new CSS rule). The
// guard stays honest for the NULLable column (measured TODAY on the user's file: 0 of
// 1 240 rows NULL — every ranked row answers a skill); the number is the row's OWN
// profession's skill scale, not one global scale (a Blacksmithing row shows Blacksmithing
// skill, a Tailoring row Tailoring's — "the tailoring skill needed" reads per job).
// v0.24.0 (ADR 0039): the FEE column — the door's OWN fee_copper + fee_money ride money_cell
// (money beside its OWN copper, exact copper in the hover — the ask's "how much money the 5%
// cut is" answered by DATA, never re-derived in the painter); profit cells are NET of the fee
// because the DOOR says so (the painter NEVER recomputes — one code path, ADR 0014).
function profit_row(one) {
  if (one.item_id !== undefined && one.item_id !== null && (one.spell_id === undefined || one.spell_id === null)) {
    // v0.27.0 (ADR 0042) + v0.28.0 (ADR 0043): the FISHING row shape rides the OWN FIVE-COLUMN
    // family table (`fish-hits`, SAME section) — the MATERIALS-COST column does NOT EXIST for
    // caught rows (the WORD placeholder cell died: an absent column IS the truth — the ask named
    // it "makes no sense there", and the door NEVER had a cost field: ZERO Rust moved); the zone
    // chip (stated local fact via fish-zone SET, or the honest word — the DB's copies state NO
    // zone, measured 21/21, the app NEVER fabricates one, ADR 0025's class); the name cell rides
    // the frame's OWN `pipbtn data-id` opener (v0.16.0's shape — the ITEM card, `item ID --cached`,
    // ZERO new affordance); sell/fee/profit ride money_cell byte-shape (fee = sell*5/100 INTEGER,
    // profit = the NET, ADR 0017/0039 UNMOVED).
    var zone_chip = (one.zone === null || one.zone === undefined)
      ? chip_word("zone not stated \u2014 state it: fish-zone SET ID \"where you cast\"", "jobchip")
      : chip_word(one.zone, "jobchip");
    return "<tr>"
      + '<td class="col-zone">' + zone_chip + "</td>"
      + '<td class="col-recipe"><button class="pipbtn" data-id="' + esc(String(one.item_id)) + '" type="button">' + name_cell(one, "name_de", "name", "name_de_state") + "</button></td>"
      + '<td class="col-cooked">' + name_cell(one, "name_de", "name", "name_de_state") + " " + recipe_icon(one.icon_b64, one.icon_at, one.name || "\u2014") + " " + money_cell(one.sell_money, one.sell_copper) + "</td>"
      + '<td class="col-fee">' + money_cell(one.fee_money, one.fee_copper) + "</td>"
      + '<td class="col-profit">' + money_cell(one.profit_money, one.profit_copper) + "</td>"
      + "</tr>";
  }
  var skill = "";
  if (one.skill_required !== null && one.skill_required !== undefined) {
    skill = " " + chip_word("skill " + String(one.skill_required), "skillchip");
  }
  return "<tr>"
    + '<td class="col-job">' + chip_word(one.profession, "jobchip") + "</td>"
    + '<td class="col-recipe"><button class="openrecipe" data-spell="' + esc(String(one.spell_id)) + '" type="button">' + esc(one.recipe_name || one.spell_id) + "</button>" + skill + "</td>"
    + '<td class="col-cooked">' + name_cell(one, "crafted_name_de", "crafted_name", "crafted_name_state") + " " + recipe_icon(one.crafted_icon_b64, one.crafted_icon_at, one.crafted_name || "\u2014") + " " + money_cell(one.sell_money, one.sell_copper) + "</td>"
    + '<td class="col-fee">' + money_cell(one.fee_money, one.fee_copper) + "</td>"
    + '<td class="col-cost">' + money_cell(one.cost_money, one.cost_copper) + "</td>"
    + '<td class="col-profit">' + money_cell(one.profit_money, one.profit_copper) + "</td>"
    + "</tr>";
}

// THE CRAFT-PROFIT tab's read (v0.22.0, ADR 0037): the door needs a job word, so the
// guard rides HERE (no job chosen: the note says so and ZERO requests and ZERO door
// calls happen — ADR 0004's no-invented-answers half for the UI: an unasked door is
// not asked from air). The answer is the door's OWN ranked JSON; the note counts EVERY
// skip by name (the SIX `skipped` keys) so an empty table is a TRUTH about the job,
// never a silent zero. The tab asks WITHOUT a bound (ADR 0028: the bound rides the
// shell; the WHOLE ranked answer is shown and `shown` says so beside it).
async function runCraftProfit() {
  try {
    document.getElementById("btn-profit-read").classList.add("running");
    var word = document.getElementById("profit-profession").value;
    if (word === "") {
      set_note(document.getElementById("profit-note"), "choose a job first \u2014 the door answers ONE job word at a time (`craft-profit Blacksmithing`; `craft-profit First Aid` keeps its space on the whole-tail rule ADR 0009 set for live-search) \u2014 or pick `all jobs`: the door then answers `craft-profit --all` ACROSS the eight jobs and EVERY ranked row names its OWN job chip, so nothing mixes silently (measured today: 333 profitable rows sit across EIGHT jobs on the user's file, a census said so); ZERO requests are spent while no option is chosen", true);
      // v0.28.0 (ADR 0043): the section answers TWO family shapes — the guard CLEARS BOTH
      // tbodies (a stale FISH answer never launders under a CRAFT question and back:
      // whichever table the NEXT read does not fill stays EMPTY, ADR 0010's clean-state law
      // re-rid at the family splice)
      document.querySelector("#profit-hits tbody").innerHTML = "";
      document.querySelector("#fish-hits tbody").innerHTML = "";
      document.getElementById("btn-profit-read").classList.remove("running");
      return;
    }
    // v0.25.0 (ADR 0040): the tab ASKS icons (its rows are recipe rows, the cooked cell
    // shows the crafted item's OWN bytes) and `all jobs` rides the door's bare `--all`
    // (ONE argv shape, ADR 0014: a click and a `cargo run -- craft-profit --all` line).
    // v0.27.0 (ADR 0042): `fishing` rides the door's OWN verb — a click and a
    // `cargo run -- fish --icons` line stay ONE code path (ADR 0014 re-rid).
    var argv = word === "ALL" ? ["craft-profit", "--all", "--icons"] : word === "FISH" ? ["fish", "--icons"] : ["craft-profit", word, "--icons"];
    var found = await cli_ok(argv);
    profit_shown = found.rows;
    var rows = "";
    for (var i = 0; i < found.rows.length; i = i + 1) {
      rows = rows + profit_row(found.rows[i]);
    }
    // v0.28.0 (ADR 0043): the ANSWER paints into its family's OWN table — a FISH read fills
    // `fish-hits` (FIVE columns, NO materials-cost column: caught rows have NO materials, an
    // absent column IS the truth) and CLEARS the craft table; a CRAFT read fills `profit-hits`
    // (SIX columns, materials beside their money) and CLEARS the fish table. ONE section, TWO
    // shapes, and NO table ever carries the OTHER family's rows (the note says WHICH law rode
    // either way — the reader never has to guess which table answered)
    if (word === "FISH") {
      document.querySelector("#fish-hits tbody").innerHTML = rows;
      document.querySelector("#profit-hits tbody").innerHTML = "";
    } else {
      document.querySelector("#profit-hits tbody").innerHTML = rows;
      document.querySelector("#fish-hits tbody").innerHTML = "";
    }
    var sk = found.skipped;
    var note = "";
    if (word === "FISH") {
      // v0.27.0 (ADR 0042): the FISH note counts EVERY state by name (ADR 0039's counter
      // class re-rid) and names the zone law HONESTLY: the DB's OWN copies state no zone
      // (measured: all 21 raw copies fetched, ZERO zone words), upstream's FOUR doors never
      // did either — a zone is a LOCAL stated fact (fish-zone SET), never a fabricated claim
      note = "the FISHING stack answers `matching " + num(found.matching) + "` rows: the RAW naming law (`Raw \u2026`) UNION\u2019d with every row a `fish-zone` fact NAMES (a stated fact WIDENS the set honestly \u2014 no `Raw` prefix is REQUIRED for a stated fish); " + num(found.listed) + " carry a live sell and are RANKED by the NET you GET (sell \u2212 the AH\u2019s 5% cut \u2014 the FISHING table has NO cost column at ALL: caught rows have NO materials, and an absent column IS the truth (ADR 0043; the door NEVER priced a cost, ZERO money launders a zero)); " + num(sk.no_live_sell) + " wait for the Sync tab\u2019s Price button (the live twin is the price stage\u2019s OWN once-per-copied-record EVER, ADR 0017 \u2014 this tab only READS). ZONES: " + num(found.zones.stated) + " name WHERE you cast (LOCAL stated facts \u2014 the DB\u2019s OWN copies state NO zone anywhere (measured: every raw copy fetched, ZERO zone words), upstream\u2019s FOUR doors never did, and the app NEVER fabricates one: ADR 0025\u2019s word), " + num(found.zones.missing) + " answer the honest chip word; " + num(sk.zone_orphan) + " stated facts name NO row (orphans, counted by name \u2014 never laundered into a row from air)";
    } else {
    note = "ranked by profit DESC, spell id ASC on a tie (the recipe table answers DISTINCT spell ids, measured 1 240 rows / 1 240 ids, so a tie-break can never hide a row): the job answers `matching " + num(found.matching) + "` recipe rows \u2014 " + num(found.profitable) + " of them cost LESS than the live sell and ALL of them are shown (`shown " + num(found.shown) + "`; the tab asks WITHOUT a bound, ADR 0028's rule kept: a tab that bounds silently is a lie); money rides beside EVERY copper with the exact copper in the hover (ADR 0015/0032), and NOTHING was fetched at click: cost is the ONE craft_cost tally the Recipes tab's TOTAL COST column shares, sell is the crafted row's OWN live twin the price stage wrote once per copied record EVER (ADR 0017) \u2014 the Sync tab\u2019s Price button refreshes that layer and this tab only READS it";
    note = note + " \u2014 the rest of the job cannot answer a profit and the counts say WHY, never a silent zero: " + num(sk.cost_incomplete) + " carry an INCOMPLETE material cost (some material has no live price — money answers ONLY a cost the WHOLE set of materials can price), " + num(sk.no_crafted_item) + " name NO crafted item (the set states an enchant as a slot effect, never an item in a bag), " + num(sk.crafted_no_auction) + " were checked and the AH offered NOTHING at the last ask, " + num(sk.crafted_not_fetched) + " never met the price stage (the TWO NULLs ride the stamps apart, ADR 0006's rule), " + num(sk.sell_below_cost) + " answer a sell that LOSES against the cost (the ask's OWN cut: materials must cost LESS), and " + num(sk.sell_equal_cost) + " answer a sell EXACTLY equal to it (\u201cless than\u201d refused by the ask's own words, counted honestly)" + " \u2014 and the 5% AUCTION HOUSE CUT is HONORED throughout: every sale you POST loses the game's 5% (fee = sell * 5 / 100 INTEGER copper, its OWN cell beside its OWN money words, exact copper in the hover), profit answers the NET you ACTUALLY GET (sell \u2212 fee \u2212 cost \u2014 the ask's \u201creflective of real sales conditions\u201d), and " + num(sk.fee_killed) + " rows that looked profitable on the RAW sell DIED exactly by the cut \u2014 they are NOT listed, the 5% is NEVER silent (the sets stay a PARTITION: profitable + fee_killed + the equal + the losing + the THREE skip halves = matching)";
    }
    set_note(document.getElementById("profit-note"), note, false);
    document.getElementById("btn-profit-read").classList.remove("running");
  } catch (problem) {
    set_note(document.getElementById("profit-note"), problem.message, true);
    document.getElementById("btn-profit-read").classList.remove("running");
  }
}

async function runRecipeCard(from_click) {
  // v0.15.0 (ADR 0029): the card window is OPENED, not switched to - it floats
  // over the tab the click came from (ADR 0018's tab machinery never sees it:
  // the section carries no data-tab any more, its nameplate died).
  open_pip("recipe-card");
  var field = document.getElementById("recipe-card-id");
  var raw = "";
  if (from_click !== undefined && from_click !== "") {
    raw = from_click;
    field.value = from_click;
  } else {
    raw = field.value.trim();
  }
  if (raw === "") {
    set_note(document.getElementById("recipe-card-note"), "type a spell id first \u2014 the Recipes tab\u2019s rows name theirs, and clicking a row\u2019s recipe name fills it for you", true);
    return;
  }
  try {
    // v0.17.0 (ADR 0032): the card ASKS --costs so its cost line has an answer -
    // the SAME flag the tab rides; a `cargo run -- recipe N --icons --costs` line
    // answers the SAME bytes (ADR 0014's one-code-path rule, restated at the card).
    var found = await cli_ok(["recipe", raw, "--icons", "--costs"]);
    live_shown = false;
    show_recipe_card(found);
    var named = 0;
    var answered = 0;
    if (found.result !== null && found.result !== undefined) {
      named = named + 1;
      if (found.result.in_db === true) { answered = answered + 1; }
    }
    if (found.scroll !== null && found.scroll !== undefined) {
      named = named + 1;
      if (found.scroll.in_db === true) { answered = answered + 1; }
    }
    for (var m = 0; m < found.materials.length; m = m + 1) {
      named = named + 1;
      if (found.materials[m].in_db === true) { answered = answered + 1; }
    }
    var line = "spell id " + String(found.spell_id) + " read LOCALLY, ZERO requests left this door: " + answered + " of " + named + " ids the entry names answered from your DB (the rest say so beside the set\u2019s own words) \u2014 the cells\u2019 name, quality, level, money, icon and tooltip words are YOUR DB\u2019S OWN; the entry\u2019s job, name and skill words are the fetched set\u2019s (source " + (found.source === null || found.source === undefined ? "unstated" : found.source) + ")";
    if (live_shown) {
      line = line + " \u2014 the money IN a cell is the STORED min; the LIVE words beside it are what the AH offered at the LAST price ask (never merged, the exact copper stays in the hover)";
    }
    set_note(document.getElementById("recipe-card-note"), line, false);
  } catch (problem) {
    if (problem.kind === "not-found") {
      set_note(document.getElementById("recipe-card-note"), problem.message + " \u2014 the Recipes tab lists the spell ids this DB does hold", false);
    } else {
      set_note(document.getElementById("recipe-card-note"), problem.message, true);
    }
  }
}

function show_recipe_card(found) {
  var parts = [];
  parts.push('<div class="rcardhead">' + card_head(found) + "</div>");
  parts.push('<div class="rcardlearn">' + learn_line(found) + "</div>");
  if (found.result !== null && found.result !== undefined) {
    parts.push(card_cell(found.result, "crafts"));
  } else {
    parts.push(chip_word("no crafted item \u2014 this craft puts an enchant on a slot", "cooked-none"));
  }
  if (found.scroll !== null && found.scroll !== undefined) {
    parts.push(card_cell(found.scroll, "teaches the spell"));
  }
  parts.push('<div class="rcardmats">' + recipe_mats({ "reagents": found.materials }) + "</div>");
  // v0.17.0 (ADR 0032): the cost line rides the SAME cost_cell the tab's cost
  // COLUMN calls (ONE renderer, ONE craft_cost behind BOTH doors - ADR 0014).
  parts.push('<div class="rcardcost">' + cost_cell(found, found.materials) + "</div>");
  document.getElementById("recipe-card-box").innerHTML = parts.join("");
}

// The entry's own words (the SET's) plus what its learned-from bytes NAMED. Two
// different NULLs ride apart here (ADR 0004/0016's rule again): `learned_type`
// NULL = the set stated nothing, a type word with no `learned_scroll_id` = the
// set stated a WORD that names no item (trainer / automatic, measured 413 / 23
// over the real set). The plain `acquisition` word the list chip read (ADR 0021)
// rides beside the new type word, never instead of it.
function card_head(found) {
  var out = chip_word(found.profession, "jobchip") + " ";
  out = out + '<span class="rcardname">' + esc(found.recipe_name === null || found.recipe_name === undefined ? ("spell " + String(found.spell_id)) : found.recipe_name) + "</span> ";
  out = out + chip_word("spell id " + String(found.spell_id), "learn-word") + " ";
  if (found.skill_required !== null && found.skill_required !== undefined) {
    out = out + chip_word("skill " + String(found.skill_required), "skillchip") + " ";
  }
  if (found.skill_tier !== null && found.skill_tier !== undefined) {
    out = out + chip_word(found.skill_tier, "tierchip") + " ";
  }
  if (found.trivial_low !== null && found.trivial_low !== undefined
      && found.trivial_high !== null && found.trivial_high !== undefined) {
    out = out + chip_word("grey-to-green band " + String(found.trivial_low) + " to " + String(found.trivial_high), "tierchip") + " ";
  }
  if (found.acquisition !== null && found.acquisition !== undefined) {
    out = out + chip_word(found.acquisition, "learn-word") + " ";
  }
  if (found.acquisition_note !== null && found.acquisition_note !== undefined) {
    out = out + '<span class="mat-none">' + esc(found.acquisition_note) + "</span> ";
  }
  if (found.source !== null && found.source !== undefined) {
    out = out + '<span class="mat-none">set source: ' + esc(found.source) + "</span>";
  }
  return out;
}

function learn_line(found) {
  if (found.learned_type === null || found.learned_type === undefined) {
    return chip_word("the set states NOTHING about how this recipe is learned", "learn-none");
  }
  var out = chip_word("learned by: " + found.learned_type, "learn-word") + " ";
  if (found.learned_scroll_id === null || found.learned_scroll_id === undefined) {
    out = out + chip_word("the set states the word alone \u2014 no scroll item exists for this kind of learning", "learn-none");
    return out;
  }
  out = out + chip_word("the set states the scroll BY VALUE (item id " + String(found.learned_scroll_id) + ")", "learn-word") + " ";
  if (found.learned_scroll_name !== null && found.learned_scroll_name !== undefined) {
    out = out + '<span class="matname">' + esc(found.learned_scroll_name) + "</span>";
  }
  return out;
}

// One cell: the DB's OWN words for one id the set named. `in_db` false keeps the
// tombstone rule honest (a row the user buried is NOT a row the card shows - ADR
// 0010's rule, and the door's own SELECT carries the same guard). The tooltip
// block is the record's OWN copy, printed as TEXT: upstream's markup never reaches
// the page (ADR 0012's readable twin is what renders).
function card_cell(cell, verb) {
  var name = cell.db_name || cell.dataset_name || ("item " + String(cell.item_id));
  var out = '<div class="rcell"><span class="rcellname">' + esc(verb) + " \u2014 " + esc(name);
  if (cell.db_name !== null && cell.db_name !== undefined && cell.dataset_name !== null && cell.dataset_name !== undefined && cell.db_name !== cell.dataset_name) {
    out = out + " (the set calls it " + esc(cell.dataset_name);
  }
  out = out + "</span> ";
  if (cell.in_db !== true) {
    out = out + chip_word("the DB never saw this id alive", "cooked-not-in-db");
    return out + "</div>";
  }
  if (cell.db_name !== null && cell.db_name !== undefined && cell.dataset_name !== null && cell.dataset_name !== undefined && cell.db_name !== cell.dataset_name) {
    out = out + ") ";
  }
  if (cell.quality !== null && cell.quality !== undefined) {
    out = out + chip_word(cell.quality, "chip c-" + esc(cell.quality)) + " ";
  }
  out = out + recipe_icon(cell.icon_b64, cell.icon_at, name) + " ";
  if (cell.item_level !== null && cell.item_level !== undefined) {
    out = out + chip_word("item level " + String(cell.item_level), "skillchip") + " ";
  }
  if (cell.required_level !== null && cell.required_level !== undefined) {
    out = out + chip_word("requires level " + String(cell.required_level), "skillchip") + " ";
  }
  if (cell.vendor_sell !== null && cell.vendor_sell !== undefined) {
    out = out + "vendor sell " + money_cell(cell.vendor_sell_money, cell.vendor_sell) + " ";
  }
  out = out + "min " + money_cell(cell.price_money, cell.price_copper) + " " + live_cell(cell.price_now_money, cell.price_now_copper, cell.price_copper, cell.price_now_at, cell.price_now_missing_at) + " ";
  if (cell.tooltip_text !== null && cell.tooltip_text !== undefined) {
    out = out + '<div class="rcopy"><span class="rcopyhead">the game\u2019s own words \u2014 this record\u2019s copied tooltip (copied ' + when(cell.tooltip_at) + ")</span><span>" + esc(cell.tooltip_text) + "</span></div>";
  } else if (cell.tooltip_missing_at !== null && cell.tooltip_missing_at !== undefined) {
    out = out + '<span class="mat-none">this record was checked as having NO description upstream (' + when(cell.tooltip_missing_at) + ")</span>";
  } else {
    out = out + '<span class="mat-none">no copy yet \u2014 the Descriptions stage asks this record once</span>';
  }
  return out + "</div>";
}

// ---- liveness while one chunk is in flight --------------------------------
// A chunk is seconds (pacing at 2/s) or minutes (a Retry-After wait on a 429),
// and the await for it is exactly where the page could look dead. It does not:
// once a second the status card re-reads the DB (coverage grows per page in
// list and per item in detail) and the sync note carries the chunk's elapsed
// time. Honest about position: sync_state only moves at chunk ends (finish()
// in src/sync.rs), so we print elapsed seconds, not a mid-chunk cursor. The
// polls are also the launch audit's witness that the webview runs during a
// crawl - the Rust log interleaves status verbs between the chunk verbs.
var tick_started = 0;
var tick_label = "";

function tick_body() {
  var secs = Math.round((Date.now() - tick_started) / 1000);
  refreshStatus();
  set_note(document.getElementById("sync-note"),
    tick_label + ", chunk in flight " + secs + "s — cancel applies at the chunk end", false);
}

function start_tick(label) {
  tick_started = Date.now();
  tick_label = label;
  return setInterval(tick_body, 1000);
}

async function runSync(stage) {
  if (sync_busy) {
    set_note(document.getElementById("sync-note"), "a crawl is already running — cancel it first", true);
    return "already-running";
  }
  sync_busy = true;
  cancel_requested = false;
  // v0.29.0 (ADR 0044): the NAMES stage's chunk is the name host's OWN batch ceiling (50
  // ids per ask, measured `limits.batch: 50` in its manifest), so ONE press is ONE batch —
  // the frame's OWN chunk law ("a press spends a bounded amount of the wire, Cancel stops at
  // the chunk end") kept for the third host.
  var chunk = stage === "list" ? 10 : (stage === "names" ? 50 : 25);
  var seen = 0;
  var tick = 0;
  var outcome = "failed";
  try {
    while (true) {
      set_note(document.getElementById("sync-note"),
        "running " + stage + ": " + seen + " requests spent, chunks of " + chunk + " — cancel stops at the next chunk", false);
      document.getElementById("btn-cancel").classList.add("running");
      tick = start_tick("running " + stage + ": " + seen + " requests spent, chunks of " + chunk);
      var report = await cli_ok(["sync", "--stage", stage, "--budget", String(chunk)]);
      clearInterval(tick);
      seen = seen + report.requests;
      if (report.complete) {
        // v0.9.8 (ADR 0019): the completion note names the stage's OWN third state
        // count when there is one - generic words that fit every stage without
        // guessing its meaning (detail: gone upstream; icons/tooltip: the FILE/copy
        // 404; price: the AH offers nothing now - checked once, never asked again,
        // ADR 0006's pattern all the way). Stages whose report carries no such
        // field stay byte-identical: the clause rides ONLY when missing > 0.
        var third_state = (report.missing !== null && report.missing !== undefined && report.missing > 0)
          ? ", " + num(report.missing) + " answered the stage's own third state (checked once, never asked again)"
          : "";
        set_note(document.getElementById("sync-note"),
          stage + " stage complete: " + num(report.items) + " seen, " + num(report.written) + " written, " + num(report.unchanged) + " reused" + third_state, false);
        outcome = "complete";
        break;
      }
      if (report.requests === 0) {
        set_note(document.getElementById("sync-note"),
          "the crawl made no progress this chunk — stopping so we do not burn the API", true);
        outcome = "stalled";
        break;
      }
      if (cancel_requested) {
        set_note(document.getElementById("sync-note"),
          "cancelled: " + num(report.items) + " seen so far — the next run resumes from here", false);
        outcome = "cancelled";
        break;
      }
    }
  } catch (problem) {
    if (tick !== 0) { clearInterval(tick); }
    var extra = problem.retry_after ? " (the API asked to wait " + problem.retry_after + "s; a later chunk will retry)" : "";
    set_note(document.getElementById("sync-note"), problem.message + extra, true);
  }
  document.getElementById("btn-cancel").classList.remove("running");
  sync_busy = false;
  await refreshStatus();
  return outcome;
}

function requestCancel() {
  cancel_requested = true;
  if (!sync_busy) {
    set_note(document.getElementById("sync-note"),
      "cancel asked for while idle — the next chunk loop stops before it starts", false);
  }
}

// ---- pull-all: finish the catalogue in one click --------------------------------
// One flow, two stages: walk the list to the end, then fetch a detail record for
// every item that never had one. Honest only with the pending rule in step ("all
// info" = every item has a detail record; NULL price on a fetched item simply
// means not on the AH, docs/DATABASE.md). Cancel semantics: the stage in flight
// stops at its chunk end and the flow does not jump ahead - the next click
// resumes the list from sync_state, and the pending queue recomputes what
// details remain. After a complete pull there is nothing pending: later syncs
// only revalidate (AH prices are live data, so re-checks still make sense).
async function runPullAll() {
  set_note(document.getElementById("sync-note"),
    "pull-all: list stage to the end (~193 pages, minutes at 2/s), then details for everything never fetched (~19k records, hours at 2/s), then the icon FILES of every record that answered (one request each, checked once, never asked again), then the DESCRIPTION copy of every answered record (the tooltip door, one request each, ≈ 2.7 h at the measured pace) — Cancel stops at the next chunk boundary; nothing is hotlinked, the DB gets the bytes", false);
  var list_out = await runSync("list");
  if (list_out === "cancelled") {
    set_note(document.getElementById("sync-note"),
      "pull-all stopped by Cancel in the list stage: the next click resumes the list where it stopped; details wait until the walk has passed the cursor", false);
    return;
  }
  if (list_out !== "complete") { return; }
  var detail_out = await runSync("detail");
  if (detail_out === "cancelled") {
    set_note(document.getElementById("sync-note"),
      "pull-all stopped by Cancel in the detail stage: later clicks resume the pending queue; icons wait until the records are in", false);
    return;
  }
  if (detail_out !== "complete") { return; }
  var icons_out = await runSync("icons");
  if (icons_out === "cancelled") {
    set_note(document.getElementById("sync-note"),
      "pull-all stopped by Cancel in the icon stage: the next click resumes the icon queue; descriptions wait until the icons are in", false);
    return;
  }
  if (icons_out !== "complete") { return; }
  var tooltip_out = await runSync("tooltip");
  if (tooltip_out === "complete") {
    set_note(document.getElementById("sync-note"),
      "descriptions copied for everything that answered (and checked once where the tooltip answered 404)", false);
    await pull_all_summary();
  }
}

async function pull_all_summary() {
  try {
    var st = await cli_ok(["status"]);
    set_note(document.getElementById("sync-note"),
      "nothing left to pull: " + num(st.items) + " items stored, " + num(st.coverage.detailed) + " with details (" + num(st.coverage.priced) + " of them priced — the rest are simply not on the AH)"
      + (num(st.coverage.missing) > 0 ? ", and " + num(st.coverage.missing) + " the walk listed are checked as gone upstream" : "")
      + ", " + num(st.coverage.icons) + " icons copied into the DB (" + num(st.coverage.icon_missing) + " icon files checked as gone)"
      + ", and " + num(st.coverage.tooltips) + " description copies stored (" + num(st.coverage.tooltip_missing) + " tooltips answered 404, " + num(st.coverage.history) + " price samples stored)"
      + "; future syncs only revalidate stored ETags, and prices stay live", false);
  } catch (problem) {
    show_error(problem);
  }
}

// ---- watch list ------------------------------------------------------------
// The toggle inside a hit row is the whole point of the watch list: mark what is
// worth hunting, then let the sync stage fetch exactly those details.
async function refreshWatched() {
  try {
    watched = await cli_ok(["watch", "list"]);
  } catch (problem) {
    watched = [];
  }
}

async function toggle_watch(button) {
  var id = Number(button.dataset.id);
  var already = watched.indexOf(id) >= 0;
  var verb = "add";
  if (already) { verb = "drop"; }
  try {
    await cli_ok(["watch", verb, String(id)]);
    if (already) {
      watched.splice(watched.indexOf(id), 1);
    } else {
      watched.push(id);
    }
    button.textContent = already ? "watch" : "unwatch";
  } catch (problem) {
    set_note(document.getElementById("search-note"), problem.message, true);
  }
}

async function watchHits() {
  if (last_hits.length === 0) {
    set_note(document.getElementById("search-note"), "search first: there are no hits to watch", true);
    return;
  }
  var argv = ["watch", "add"];
  for (var i = 0; i < last_hits.length; i = i + 1) {
    argv.push(String(last_hits[i].id));
  }
  try {
    await cli_ok(argv);
    await refreshWatched();
    set_note(document.getElementById("search-note"), "watching " + last_hits.length + " of the shown hits — the Details: watch list button fetches their records", false);
  } catch (problem) {
    set_note(document.getElementById("search-note"), problem.message, true);
  }
}

// ---- targeted detail sync --------------------------------------------------
// Explicit ids are chunked by the UI, not by the engine: each call carries its own
// slice, so Cancel between slices cannot re-visit the ids the last slice already
// fetched, and one slice stays far below the 120-request burst.
async function runTargeted(ids, label) {
  if (sync_busy) {
    set_note(document.getElementById("sync-note"), "a crawl is already running — cancel it first", true);
    return;
  }
  if (ids.length === 0) {
    set_note(document.getElementById("sync-note"), "no targets: " + label, true);
    return;
  }
  sync_busy = true;
  cancel_requested = false;
  var slice = 20;
  var done = 0;
  var written = 0;
  var reused = 0;
  var tick = 0;
  try {
    while (done < ids.length) {
      var chunk = ids.slice(done, done + slice);
      set_note(document.getElementById("sync-note"),
        "targeted details (" + label + "): " + done + " of " + ids.length + " visited, chunks of " + slice, false);
      document.getElementById("btn-cancel").classList.add("running");
      tick = start_tick("targeted details (" + label + "): " + done + " of " + ids.length + " visited, chunks of " + slice);
      var report = await cli_ok(["sync", "--stage", "detail", "--ids", chunk.join(",")]);
      clearInterval(tick);
      written = written + report.written;
      reused = reused + report.unchanged;
      done = done + chunk.length;
      if (report.requests === 0) {
        set_note(document.getElementById("sync-note"), "the API made no request this chunk — stopping so we do not hammer it", true);
        break;
      }
      if (cancel_requested) {
        set_note(document.getElementById("sync-note"),
          "cancelled: " + done + " of " + ids.length + " targets visited — the rest stay untouched", false);
        break;
      }
    }
    if (done >= ids.length) {
      set_note(document.getElementById("sync-note"),
        label + " done: " + done + " targets visited, " + written + " fetched, " + reused + " reused by ETag", false);
    }
  } catch (problem) {
    if (tick !== 0) { clearInterval(tick); }
    set_note(document.getElementById("sync-note"), problem.message, true);
  }
  document.getElementById("btn-cancel").classList.remove("running");
  sync_busy = false;
  await refreshStatus();
}

async function runWatchDetails() {
  var ids = await cli_ok(["watch", "list"]);
  await runTargeted(ids, "watch list");
}

async function runHitsDetails() {
  var ids = [];
  for (var i = 0; i < last_hits.length; i = i + 1) {
    ids.push(last_hits[i].id);
  }
  await runTargeted(ids, "shown hits");
}

// ---- item card -------------------------------------------------------------
// v0.15.0 (ADR 0029): the row click's half of the delegated handler. The button
// carries the item id (ADR 0025's delegated pattern, now riding the search
// table too); the window's OWN field is what runCard reads, so filling it keeps
// ONE door and ONE reader - a click and a `cargo run -- item ID --cached` line
// stay the SAME code path (ADR 0014), and the window floats over the tab.
async function runCard_from_row(row_btn) {
  document.getElementById("card-id").value = row_btn.dataset.id;
  await runCard(false);
}

async function runCard(live) {
  // v0.15.0 (ADR 0029): the item card is a WINDOW now, not a tab - the first
  // thing any reach does is float it over the tab that is already visible
  // (open_pip/close_pip hold a window's visibility ALONE: its nameplate and
  // data-tab died, so show_tab's ONE truth never touches it).
  open_pip("item-card");
  var raw = document.getElementById("card-id").value.trim();
  if (raw === "") {
    set_note(document.getElementById("card-note"), "type an item id first", true);
    return;
  }
  var argv = ["item", raw];
  if (!live) { argv.push("--cached"); }
  try {
    var found = await cli_ok(argv);
    render_card(found);
    var fetched = found.detail_synced_at;
    var line = "";
    if (found.manual_at !== null && found.manual_at !== undefined) {
      line = "the DB created this row on " + when(found.manual_at) + " (reserved id block, ADR 0010): its own columns answer the card, and no request went out even on Re-check online, because upstream has no such id";
    } else if (found.cached) {
      line = "read from the DB only, no request sent; that record was fetched " + when(fetched);
    } else {
      line = "answered HTTP " + found.status + ", reused " + (found.reused ? "from the stored copy" : "a fresh copy") + " — " + when(fetched);
    }
    if (found.icon_b64) {
      line = line + " — icon copied into the DB " + when(found.icon_at);
    } else if (found.icon_missing_at !== null && found.icon_missing_at !== undefined) {
      line = line + " — icon checked as not there upstream " + when(found.icon_missing_at);
    } else if (fetched !== null && fetched !== undefined) {
      line = line + " — icon not fetched yet (the icons stage will copy it)";
    }
    if (lang === "de" && (found.name_de === null || found.name_de === undefined)) {
      line = line + " \u2014 and NO German half for this row: " + why_of(found.name_de_state);
    }
    if (found.manual_at === null || found.manual_at === undefined) {
      if (found.tooltip_html) {
        line = line + ", and the description copy is stored (copied " + when(found.tooltip_at) + ")";
      } else if (found.tooltip_missing_at !== null && found.tooltip_missing_at !== undefined) {
        line = line + ", and the tooltip answered 404 for this record — checked as having no description upstream, never asked again";
      } else if (fetched !== null && fetched !== undefined) {
        line = line + ", and no description copy yet (the tooltip stage will ask once)";
      }
    }
    // v0.9.6 (ADR 0017): the live row's sentence, in the user's own words. The
    // refresh stage is CLI-side (the panel has no button for it, gui.rs verified)
    // - the card shows what the stage wrote WHEN the CLI ran it, and says so.
    if (found.price_min_now !== null && found.price_min_now !== undefined) {
      line = line + " — live min buyout refreshed by sync --stage price through the tooltip door (it carries a live AH price); it can differ from the stored min above, which ages with the copy";
    } else if (found.tooltip_at !== null && found.tooltip_at !== undefined) {
      line = line + " — no live price yet: the Sync tab's Price button (or the CLI stage) asks this copied record once (it may also CHECK the record as price-less — the door's own third state, the DB's stamps keep that apart)";
    }
    if (found.history && found.history.length > 1) {
      line = line + ", and the price has " + found.history.length + " samples (trend drawn on the card, each bar's hover carries that sample's money)";
    } else if (found.history && found.history.length === 1) {
      line = line + ", and one price sample so far — a later fresh write adds the next point";
    }
    set_note(document.getElementById("card-note"), line, false);
  } catch (problem) {
    if (problem.kind === "not-found") {
      set_note(document.getElementById("card-note"),
        problem.message + " — 'Re-check online' fetches and stores it", false);
    } else if (problem.message.indexOf("tombstoned") >= 0) {
      set_note(document.getElementById("card-note"),
        problem.message + " — 'Bring it back' in the write panel restores it", false);
    } else {
      set_note(document.getElementById("card-note"), problem.message, true);
    }
  }
}

function when(stamp) {
  if (stamp === null || stamp === undefined) { return "never"; }
  return new Date(Number(stamp) * 1000).toLocaleString();
}

function render_card(found) {
  var item = found.item;
  // The fields the USER stated (ADR 0010): the card carries the stored override
  // ARRAY, so the mark comes from the DB's own record, not from what the UI typed.
  var said = {};
  if (found.manual_overrides) {
    for (var o = 0; o < found.manual_overrides.length; o = o + 1) {
      said[String(found.manual_overrides[o].field)] = found.manual_overrides[o].at;
    }
  }
  var rows = [];
  rows.push(["id", String(item.id), ""]);
  rows.push(["name", item.name, "name"]);
  // v0.29.0 (ADR 0044): the GERMAN half rides as its OWN row where this DB holds one (a
  // stamped `name_de` copy or the user\u2019s `trans_de_` override over it - the card door
  // echoes BOTH halves plus the state word, so the english row above keeps its meaning:
  // `name` is the DB\u2019s OWN copy, NEVER renamed by the switch).
  if (found.name_de !== null && found.name_de !== undefined) {
    rows.push(["german name", found.name_de, ""]);
  }
  rows.push(["quality", item.quality, "quality"]);
  rows.push(["item level", item.item_level, "item_level"]);
  rows.push(["requires level", item.required_level, "required_level"]);
  rows.push(["type", item.item_type, "item_type"]);
  rows.push(["subtype", item.item_subtype, "item_subtype"]);
  rows.push(["slot", item.slot, ""]);
  // v0.9.4 (ADR 0015): the money words ride these THREE rows as a 4th element -
  // they come from Rust beside the very numbers printed here, and the row shows
  // money with the exact copper in the hover. `available` gets NO money: it counts
  // auctions (measured, row 25 answers `available 12` for 12 offers of 15 000
  // copper), and money never rides a count.
  rows.push(["min price", item.price ? item.price.min : null, "", found.price_min_money]);
  rows.push(["market price", item.price ? item.price.market : null, "", found.price_market_money]);
  rows.push(["available", item.price ? item.price.available : null, ""]);
  rows.push(["vendor sell", item.vendor_sell, "vendor_sell", found.vendor_sell_money]);
  // v0.9.6 (ADR 0017): the LIVE observation beside the AGED stored rows above.
  // price_min_now is what sync --stage price saw when it re-asked the tooltip
  // door (the door carries a live Auction House price - docs/API.md measures
  // fields.price and upstream's own developers page says tooltips cache ~5 min
  // "because they carry a live Auction House price"); the stored min above is
  // what the copy said when the detail crawl fetched it. The two DIFFER,
  // measured on the mech run: stored row 25 kept min 17190 while the live row
  // read 16190 - money_cell rides the live copper like every other money row
  // (hover: the exact copper, ADR 0015). A NULL here means "never refreshed OR
  // the door answered that the AH offers NOTHING right now" (measured third
  // state, live id 200): the card door does not split those two yet - its
  // stamps pair does, on disk - so money_cell's muted "no price" plus the
  // note's sentence are the honest reading, and the row label says which
  // stage fills it. SINCE v0.9.8 (ADR 0019) the door is named: the Sync tab now
  // has a Price button, and it sends the SAME argv the CLI takes (ADR 0014: a
  // click and a cargo line are ONE code path), so the value arrives from either
  // - the row still shows WHAT THE STAGE SAW AT ITS ASK TIME and ages after.
  // gui.rs alone still builds the Rust shell, draws no card, reads no column
  // (verified; unchanged since v0.9.7) - the button lives webview-side.
  rows.push(["live min buyout", found.price_min_now, "", found.price_min_now_money]);
  if (item.weapon) {
    rows.push(["damage", item.weapon.damage_min + "-" + item.weapon.damage_max, ""]);
    rows.push(["dps / speed", item.weapon.dps + " / " + item.weapon.speed, ""]);
  }
  if (item.flavor) { rows.push(["flavour", item.flavor, "flavor"]); }
  // stats is the ONE previously-unshaped field the live catalogue has ever filled
  // (docs/API.md measures: across 47 answered records stats carried values while
  // sockets/socket_bonus/classes/effects came back empty on every single one) -
  // so it renders as name/value pairs, and those others get an honest RAW row
  // only when they actually carry something. Inventing a nicer shape for never-
  // measured fields is not our call to make; printing what came back is.
  if (item.stats && item.stats.length > 0) {
    var stat_text = [];
    for (var s = 0; s < item.stats.length; s = s + 1) {
      var one = item.stats[s];
      stat_text.push(String(one.name) + " " + String(one.value));
    }
    rows.push(["stats", stat_text.join(" \u00b7 "), ""]);
  }
  if (item.socket_bonus) { rows.push(["socket bonus", String(item.socket_bonus), ""]); }
  if (item.sockets && item.sockets.length > 0) { rows.push(["sockets", JSON.stringify(item.sockets), ""]); }
  if (item.classes && item.classes.length > 0) { rows.push(["classes", JSON.stringify(item.classes), ""]); }
  if (item.effects && item.effects.length > 0) { rows.push(["effects", JSON.stringify(item.effects), ""]); }
  var html = "";
  for (var i = 0; i < rows.length; i = i + 1) {
    var value = rows[i][1];
    if (value === null || value === undefined) { value = ""; }
    // esc() again, always: these are API texts. The RAW rows (sockets/classes/
    // effects) print the JSON exactly as it came back - still escaped, because
    // API text is markup-neutral by rule, not by hope.
    var mark = "";
    var key = String(rows[i][2]);
    if (said[key] !== undefined) {
      mark = " <i>the user said this on " + esc(when(said[key])) + "</i>";
    }
    // A money row (the 4th element) shows the game's words and keeps the copper in
    // the hover; every other row prints its value as before. money_cell escapes
    // both parts, so the money text from Rust lands as text, not as markup.
    var body = esc(String(value));
    if (rows[i].length > 3) { body = money_cell(rows[i][3], rows[i][1]); }
    html = html + '<div class="cardrow"><span>' + esc(rows[i][0]) + "</span><b>" + body + mark + "</b></div>";
  }
  // A row the user MADE (ADR 0010): the DB's own columns answer its card, and the
  // card says so - the fields only an upstream record can state read empty above.
  if (found.manual_at !== null && found.manual_at !== undefined) {
    html = html + '<div class="cardrow"><span>made by the user</span><b>the DB created this row on ' + esc(when(found.manual_at)) + ", in the reserved id block: no upstream record of it exists, and no crawl will ask for one</b></div>";
  }
  // The local icon copy (v0.6.0): bytes travel in the verb JSON as base64 (b64_text
  // on the Rust side), and a data URI is how offline browsing keeps icons - the card
  // NEVER hotlinks icon_url (docs/API.md grounds both hosts serving image/jpeg; the
  // data URI says so). No copy, no img tag: three states, one row each.
  if (found.icon_b64) {
    html = html + '<div class="cardrow"><span>icon (local copy)</span><b><img class="iconimg" src="data:image/jpeg;base64,' + found.icon_b64 + '" alt="item icon"></b></div>';
  } else if (found.icon_missing_at !== null && found.icon_missing_at !== undefined) {
    html = html + '<div class="cardrow"><span>icon</span><b>no icon upstream (checked ' + esc(when(found.icon_missing_at)) + ")</b></div>";
  }
  // The READABLE twin (v0.9.0, ADR 0012): derived plain text of the copy, hotlink
  // img tags dropped - a card CAN render it (the measured upstream markup hotlinks
  // render.worldofwarcraft.com and thewowdb.com/assets pixels, which is exactly
  // what never happens). Escaped like everything from a DB column anyway. A row
  // migrated from a schema-4 DB has the copy but no twin yet: honest gap below.
  if (found.tooltip_text) {
    html = html + '<div class="cardrow"><span>description (readable copy)</span><b>' + esc(String(found.tooltip_text)) + "</b></div>";
  }
  // The description copy (v0.8.0, ADR 0010): upstream's own markup, printed as
  // TEXT and escaped - pasting it as markup would let an upstream body write the
  // card. Three states, one row each, like the icon's.
  if (found.tooltip_html) {
    html = html + '<div class="cardrow"><span>description (upstream\u2019s own copy)</span><b>' + esc(String(found.tooltip_html)) + (said["tooltip_html"] !== undefined ? " <i>the user said this on " + esc(when(said["tooltip_html"])) + "</i>" : "") + "</b></div>";
  } else if (found.tooltip_missing_at !== null && found.tooltip_missing_at !== undefined) {
    html = html + '<div class="cardrow"><span>description</span><b>none upstream (the tooltip answered 404, checked ' + esc(when(found.tooltip_missing_at)) + ", never asked again)</b></div>";
  } else if (found.manual_at === null || found.manual_at === undefined) {
    html = html + '<div class="cardrow"><span>description</span><b>not copied yet — the tooltip stage fetches it once per record that answered</b></div>';
  }
  // The price trend: one bar per sample, oldest first (history_of reads newest-40
  // reversed). Heights are a percentage of the window's max price_min; a one-sample
  // window shows one bar: the sample EXISTS, the trend just has no slope yet. v0.9.4
  // (ADR 0015): a bar carries the sample's money plus its exact copper in the hover
  // - money reaches EVERY copper number, and the samples' money came along in the
  // same fragments Rust filled (PriceSample.price_min_money).
  if (found.history && found.history.length > 0) {
    var maxp = 1;
    for (var h = 0; h < found.history.length; h = h + 1) {
      var point = found.history[h];
      if (point.price_min !== null && point.price_min > maxp) { maxp = point.price_min; }
    }
    var bars = "";
    for (var g = 0; g < found.history.length; g = g + 1) {
      var sample = found.history[g];
      if (sample.price_min === null) { continue; }
      var pct = Math.max(8, Math.round(100 * sample.price_min / maxp));
      bars = bars + '<div class="trendcol" title="' + esc(String(sample.price_min_money) + " \u00b7 " + num(sample.price_min) + " copper") + '" style="height:' + pct + '%"></div>';
    }
    html = html + '<div class="cardrow"><span>price trend</span><b><div class="trendbox">' + bars + "</div></b></div>";
  }
  document.getElementById("card-box").innerHTML = html;
}

// ---- the DB's own writes (v0.8.0, ADR 0010) ---------------------------------
// Four verbs, no network: each button sends ONE argv in the exact shape the headless
// CLI takes, so a click and a `cargo run --` line share the code path down to the
// message (docs/DECISIONS/0004): a bad ask answers usage(2), a row that is not there
// answers database(4), and both land here as the same words the CLI prints. set-item
// states ONE field per ask through db.rs's whitelist; add-item takes NO id - the
// reserved block's next free slot is the DB's to choose, so a new item cannot collide
// with a future forever record (measured max upstream id: 288 340, block at 900 000
// 000). Hide it is the tombstone: the row keeps its stamps and its bytes, which is
// why Bring it back restores everything. Every write refreshes the status grid, so
// the manual-layer counts move on the same breath the user wrote them.
async function runEdit() {
  var note = document.getElementById("edit-note");
  var raw = document.getElementById("edit-id").value.trim();
  var field = document.getElementById("edit-field").value;
  var value = document.getElementById("edit-value").value;
  if (raw === "") {
    set_note(note, "type an item id first (only rows the DB already has can be edited)", true);
    return;
  }
  if (field === "") {
    set_note(note, "pick the field the user states: name, quality, item level, requires level, type, subtype, flavour, vendor sell, description copy", true);
    return;
  }
  if (value === "") {
    set_note(note, "an edit states a value; to hide a row use Hide it", true);
    return;
  }
  try {
    var answer = await cli_ok(["set-item", raw, field + "=" + value]);
    set_note(note,
      "the DB says: item " + answer.id + "'s " + answer.field + " is now " + answer.value + " (stated " + when(answer.edited_at) + ") — the crawl keeps refreshing the fields it owns, this one survives the next write of the row, and the card marks it", false);
    await refreshStatus();
  } catch (problem) {
    set_note(note, problem.message, true);
  }
}

async function runCreate() {
  var note = document.getElementById("edit-note");
  var name = document.getElementById("new-name").value.trim();
  if (name === "") {
    set_note(note, "a new item needs a name: the DB refuses to create a row without one", true);
    return;
  }
  var argv = ["add-item", "name=" + name];
  // one pair per argv element, so a value holding spaces stays ONE word
  var quality = document.getElementById("new-quality").value;
  if (quality !== "") { argv.push("quality=" + quality); }
  var type = document.getElementById("new-type").value.trim();
  if (type !== "") { argv.push("item_type=" + type); }
  var level = document.getElementById("new-level").value.trim();
  if (level !== "") { argv.push("item_level=" + level); }
  var req = document.getElementById("new-req").value.trim();
  if (req !== "") { argv.push("required_level=" + req); }
  var sell = document.getElementById("new-sell").value.trim();
  if (sell !== "") { argv.push("vendor_sell=" + sell); }
  try {
    var answer = await cli_ok(argv);
    var made = [];
    for (var i = 0; i < answer.fields.length; i = i + 1) {
      made.push(String(answer.fields[i]));
    }
    set_note(note,
      "made as item " + answer.id + " (the reserved block's next free slot, stamped manual_at " + when(answer.manual_at) + "): it wears " + made.join(", ") + " as the user's own overrides from birth, so even a future forever record cannot take it — and no crawl will ever ask upstream for this id", false);
    await refreshStatus();
  } catch (problem) {
    set_note(note, problem.message, true);
  }
}

async function runHide() {
  var note = document.getElementById("edit-note");
  var raw = document.getElementById("edit-id").value.trim();
  if (raw === "") {
    set_note(note, "type an item id first", true);
    return;
  }
  try {
    var answer = await cli_ok(["delete-item", raw]);
    set_note(note,
      "hidden: item " + answer.deleted[0] + " is tombstoned (stamped " + when(answer.at) + ") — search, stats, the crawl's queues and both card doors refuse it, and its icon bytes, price samples and overrides stay in the DB until Bring it back puts them to work again", false);
    await refreshStatus();
  } catch (problem) {
    set_note(note, problem.message, true);
  }
}

async function runUnhide() {
  var note = document.getElementById("edit-note");
  var raw = document.getElementById("edit-id").value.trim();
  if (raw === "") {
    set_note(note, "type an item id first", true);
    return;
  }
  try {
    var answer = await cli_ok(["undelete-item", raw]);
    set_note(note,
      "back: item " + answer.restored[0] + " answers again — the tombstone only hid it, so the name, the icon copy, the samples and the user's overrides all came back", false);
    await refreshStatus();
  } catch (problem) {
    set_note(note, problem.message, true);
  }
}

// ---- the twin refresh (v0.9.2, ADR 0013) ------------------------------------
// ONE ask refreshes EVERY copy in the DB, and the verb makes ZERO requests: the
// twin is derived from the copy the DB already holds, so this panel re-derives
// instead of re-fetching. Tombstones and manual rows ride (ADR 0012's rule: the
// twin always matches what the DB SAYS). A refreshed DB answers 0 rewritten.
async function runTwinRefresh() {
  var note = document.getElementById("twin-note");
  try {
    var answer = await cli_ok(["refresh-twins"]);
    set_note(note,
      "reworded: " + answer.rewritten + " of " + answer.copies + " copies got their twin re-derived from the copy they already hold (" +
      answer.unchanged + " already matched, " + answer.filled + " had no twin at birth and got one now) — ZERO requests left here, " +
      "nothing was re-fetched, and the card's words row plus the description search read what it wrote", false);
    await refreshStatus();
  } catch (problem) {
    set_note(note, problem.message, true);
  }
}

// ---- price analytics -------------------------------------------------------
async function runStats() {
  try {
    var found = await cli_ok(["stats", "--icons", "--limit", "6"]);
    var byq = found.by_quality;
    var biggest = 1;
    for (var i = 0; i < byq.length; i = i + 1) {
      if (byq[i].items > biggest) { biggest = byq[i].items; }
    }
    var bars = "";
    for (var j = 0; j < byq.length; j = j + 1) {
      var row = byq[j];
      var label = row.quality || "unknown";
      var pct = Math.round(100 * row.items / biggest);
      var avg = money_cell(row.avg_price_money, row.avg_price);
      bars = bars + '<div class="barrow"><span class="chip c-' + esc(label) + '">' + esc(label) + "</span>"
        + '<div class="bar c-' + esc(label) + '" style="width:' + pct + '%"></div>'
        + "<b>" + num(row.items) + " items · " + num(row.priced) + " priced · avg " + (row.avg_price_money === null ? "no price" : avg) + "</b></div>";
    }
    document.getElementById("stats-bars").innerHTML = bars;
    document.querySelector("#stats-cheap tbody").innerHTML = extreme_rows(found.cheapest);
    document.querySelector("#stats-rich tbody").innerHTML = extreme_rows(found.priciest);
    var cov = found.coverage;
    set_note(document.getElementById("stats-note"),
      "one read answered " + num(cov.items) + " items, " + num(cov.priced) + " priced, " + num(cov.detailed) + " with details; the price spread is "
      + (num(cov.min_price) === null ? "unknown" : cov.min_price_money + " .. " + cov.max_price_money + " (" + num(cov.min_price) + " .. " + num(cov.max_price) + " copper)")
      + " — the icon column is the DB's own copy where the icons stage wrote one (\u25c7: no bytes)", false);
    document.getElementById("btn-stats").classList.remove("running");
  } catch (problem) {
    set_note(document.getElementById("stats-note"), problem.message, true);
  }
}

function extreme_rows(rows) {
  var html = "";
  for (var i = 0; i < rows.length; i = i + 1) {
    var one = rows[i];
    var quality = one.quality || "unknown";
    html = html + '<tr><td class="namecell">' + name_cell(one, "name_de", "name", "name_de_state") + '<span class="chip c-' + esc(quality) + '">' + esc(quality) + "</span></td>"
      + '<td class="iconcell">' + icon_cell(one) + "</td>"
      + '<td class="pricecell">' + money_cell(one.price_min_money, one.price_min) + "</td></tr>";
  }
  return html;
}


// v0.29.0 (ADR 0044): THE SETTINGS tab's TWO local facts, ONE code path each (ADR 0014):
// the READ rides `lang get` + `translate list` (BOTH local doors, ZERO requests at click —
// the German NAMES are stamped copies this DB already owns; the ONLY thing that ever asks
// the name host is `sync --stage names`, in 50-id batches, ONCE PER RECORD EVER because
// the copy DRAINS the queue: that is the ask's own "do not overwhelm the API" half, and
// the note below shows the census PROOF of it, said so). The note counts EVERY state by
// NAME (ADR 0039's counter class re-rid): stamped German copies / english fallbacks (the
// source named NO German half for that record — a NAMED state, never laundered as a
// translation) / checked-gone (the corpus holds no record for the id, asked ONCE per
// crawl) / never-asked rows, the user's stated overrides, the orphans among them — and
// the app's OWN word surface (authored pairs vs the UN-authored labels, a NAMED gap,
// never a guessed word).
async function runSettingsRead() {
  try {
    document.getElementById("btn-settings-read").classList.add("running");
    var setting = await cli_ok(["lang", "get"]);
    var listed = await cli_ok(["translate", "list"]);
    // The label census: how many static words the page owns already carry an authored
    // German half, and how many do NOT (the gap is counted, never laundered silently).
    var nodes = document.querySelectorAll("h2, button, th, option");
    var authored = 0;
    var walker = 0;
    while (walker < nodes.length) {
      var raw = nodes[walker].textContent.trim();
      if (t_of(raw) !== null || en_of(raw) !== null) { authored = authored + 1; }
      walker = walker + 1;
    }
    var names = setting.names;
    var lang_word = setting.language === null || setting.language === undefined ? "not stated (the english words ride, said so by `stated false`)" : setting.language;
    var note = "UI LANGUAGE: " + lang_word + " \u2014 the setting rides ONE meta key of THIS DB (`lang get|set en|de`), persisted and read at paint time; the switch maps `lang set X` to the door a `cargo run -- lang set X` line would take (ADR 0014), and refuses anything the app has NO authored words for (measured: `lang set fr` answers a usage refusal naming the unauthored code, rc 2). ITEM NAMES: the DB holds " + num(names.de_copies) + " STAMPED German copies, " + num(names.fallback) + " where the source fell BACK to english (a NAMED state \u2014 the app never calls that half a translation), " + num(names.gone) + " ids the name corpus has NO record for (checked-gone, asked ONCE per crawl, NEVER again), " + num(names.never) + " never asked yet \u2014 the Sync tab's stage copies them, 50 per batch, ONCE PER RECORD EVER: a SECOND run pays ZERO asks for anything above, and `lang get` proves it by counting the whole set as a PARTITION \u2014 " + num(names.de_copies + names.fallback + names.gone + names.never + names.unaskable) + " LIVE rows this DB holds, plus " + num(names.unaskable) + " row(s) this DB MADE ITSELF (a USER-MADE row: upstream has no such id, so the name stage will NEVER ask about them) \u2014 FIVE states over the live rows, a PARTITION, never an overlap). NAMES THE USER STATED: " + num(listed.stated) + " overrides ride `trans_de_<id>` OVER the fetched copy (merge-last, ADR 0035\u2019s law), " + num(listed.orphan) + " of them name NO row (orphans counted by name, never laundered into a row from air). APP WORDS: " + num(authored) + " of " + num(nodes.length) + " static labels carry an authored German half, " + num(nodes.length - authored) + " keep ENGLISH (a NAMED gap \u2014 the app AUTHORS its own words in both languages, it NEVER machine-translates, and a German PROFESSION word would be a claim about the GAME, not an app label: said so rather than laundered). SURFACES that ride the German half: the search hits, the analytics extremes, the fishing rows and the profit rows\u2019 crafted cell, and the item card\u2019s `german name` row; SURFACES that keep ENGLISH today, said so: the reagent cells (the recipe door echoes their english halves ONLY \u2014 a German reagent cell would need the door to grow, recorded as a gap, not invented), the recipe-name cells (spell rows name themselves, no item id to look up) and the analytics row labels (card keys painted from the answer, outside the static label surface)";
    set_note(document.getElementById("settings-note"), note, false);
    document.getElementById("btn-settings-read").classList.remove("running");
  } catch (problem) {
    set_note(document.getElementById("settings-note"), problem.message, true);
    document.getElementById("btn-settings-read").classList.remove("running");
  }
}

// The APPLY half: `lang set X` where X rides the select (ONE argv shape, ADR 0014), then
// the label surface re-paints and the tables that ALREADY hold their answer re-paint
// their name cells from the STORED door data \u2014 a local re-paint, ZERO door calls and
// ZERO requests, so no read silently repeats work (a row table whose answer is not held
// in memory keeps its words until its tab\u2019s next read, said so in the note).
async function runSettingsApply() {
  try {
    document.getElementById("btn-settings-apply").classList.add("running");
    var word = document.getElementById("ui-language").value;
    var answered = await cli_ok(["lang", "set", word]);
    lang = answered.language === null || answered.language === undefined ? lang : answered.language;
    apply_words();
    // re-paint the name cells of the tables that hold their answer in memory (DOM only)
    var rows = "";
    for (var i = 0; i < last_hits.length; i = i + 1) { rows = rows + hit_row(last_hits[i]); }
    if (last_hits.length > 0) { document.querySelector("#hits tbody").innerHTML = rows; }
    rows = "";
    for (var j = 0; j < profit_shown.length; j = j + 1) { rows = rows + profit_row(profit_shown[j]); }
    if (profit_shown.length > 0) {
      if (profit_shown[0].item_id !== undefined && profit_shown[0].item_id !== null) {
        document.querySelector("#fish-hits tbody").innerHTML = rows;
        document.querySelector("#profit-hits tbody").innerHTML = "";
      } else {
        document.querySelector("#profit-hits tbody").innerHTML = rows;
        document.querySelector("#fish-hits tbody").innerHTML = "";
      }
    }
    set_note(document.getElementById("settings-note"), "the setting is STATED to the door: `lang get` now answers language " + String(answered.language) + " (the word the select carried), and the label surface AND the tables whose answer the app still holds in memory (search hits, the profit/fish family) re-painted WITHOUT one door call and WITHOUT one request; every OTHER surface takes the new language at its NEXT read (the analytics rows, a card, a tab that was not read yet) \u2014 said so rather than re-running reads nobody asked for. Press Read the setting to see the census ride the new state", false);
    document.getElementById("btn-settings-apply").classList.remove("running");
  } catch (problem) {
    set_note(document.getElementById("settings-note"), problem.message, true);
    document.getElementById("btn-settings-apply").classList.remove("running");
  }
}

// ---- wiring ----------------------------------------------------------------
document.getElementById("btn-refresh").addEventListener("click", function () { refreshStatus(); });
document.getElementById("btn-search").addEventListener("click", function () { runSearch(); });
document.getElementById("btn-watch-hits").addEventListener("click", function () { watchHits(); });
document.getElementById("btn-list").addEventListener("click", function () { runSync("list"); });
document.getElementById("btn-pull").addEventListener("click", function () { runPullAll(); });
document.getElementById("btn-detail-watch").addEventListener("click", function () { runWatchDetails(); });
document.getElementById("btn-detail-hits").addEventListener("click", function () { runHitsDetails(); });
// v0.9.8 (ADR 0019): the three stage buttons the CLI used to own - SAME runSync
// loop, SAME cli_ok(["sync","--stage",...]) argv; chunking, cancel at the chunk
// end and resume from sync_state ride for free (ADR 0014: one code path).
document.getElementById("btn-icons").addEventListener("click", function () { runSync("icons"); });
document.getElementById("btn-tooltip").addEventListener("click", function () { runSync("tooltip"); });
document.getElementById("btn-price").addEventListener("click", function () { runSync("price"); });
// v0.10.0 (ADR 0021): the Recipes tab's listeners. btn-recipes-fetch rides the
// SAME runSync(stage) loop as every other stage button (ADR 0019's shape kept for
// the second source); the recipes stage is deliberately NOT chained into runPullAll
// - the chain's contract is "the catalogue is complete" over the API's doors, and
// the recipe set is a fetched dataset on ANOTHER host (recorded, ADR 0021 - not
// silently added). v0.20.0 (ADR 0035): btn-recipes-watch DIED with its button, its
// function and the census sentence that named it - all in THIS commit (ADR 0034's
// rule: a feature dies ALL AT ONCE, a nameplate over an absent function is a LIE).
// btn-recipes-pin aims the DB's OWN `pin add` door at the shown rows' SPELL ids.
// The `watch` VERB and its table stay PUT: the Writes tab's btn-watch-hits still
// rides them, and the two doors name TWO namespaces (item ids there, spell ids
// here - ADR 0021/0025's measured 651 lands of which only 20 are Recipe rows).
document.getElementById("btn-recipes").addEventListener("click", function () { runRecipes(); });
document.getElementById("btn-recipes-fetch").addEventListener("click", function () { runSync("recipes"); });
// v0.29.0 (ADR 0044): the NAMES stage rides the SAME runSync(stage) loop as every other
// stage button (ADR 0019's shape kept for the third host) — the ONLY reach in the app that
// asks the name host, bounded by the SAME chunk law, and the copy it writes DRAINS the
// queue, so a second press asks the NEXT 50 rows and never the ones already stamped.
document.getElementById("btn-sync-names").addEventListener("click", function () { runSync("names"); });
document.getElementById("btn-recipes-pin").addEventListener("click", function () { pinRecipes(); });
document.getElementById("btn-recipe-card").addEventListener("click", function () { runRecipeCard(); });
// v0.15.0 (ADR 0029): the recipe window's OWN closer.
document.getElementById("btn-recipe-card-close").addEventListener("click", function () { close_pip("recipe-card"); });
// v0.20.0 (ADR 0035): the Pinned tab's listeners. btn-pinned-read rides the SAME
// recipes door the Recipes tab rides, narrowed by its OWN bare flag (`recipes
// --pinned --icons --costs --learned` - ZERO new wire field); btn-pinned-unpin
// rides `pin drop` over the shown rows' ids (the door's idempotent truth: an
// un-pinned id removes ZERO rows and answers rc 0). The pinned table's rows ride
// the delegated handler below, so a PINNED row's name opens the SAME recipe
// window as any other row's (ADR 0029's window over the tab its click came from).
document.getElementById("btn-pinned-read").addEventListener("click", function () { runPinned(); });
document.getElementById("btn-pinned-unpin").addEventListener("click", function () { unpinShown(); });

// v0.12.0 (ADR 0025): ONE delegated handler over the recipe hits table - the row's
// name button carries the spell id it belongs to (the same delegated pattern the
// search hits and the tab strip ride, so a 100-row page plants no closures). The
// click fills the card door's id, reads the SAME argv a `cargo run -- recipe N`
// line takes (ADR 0014), and - v0.15.0 (ADR 0029) - lands the card WINDOW
// floating OVER this very tab: no nameplate, no tab switch, the list stays
// visible under the window. Anything else inside the table answers nothing.
document.getElementById("recipe-hits").addEventListener("click", function (event) {
  var node = event.target;
  if (node.dataset.spell !== undefined) { runRecipeCard(node.dataset.spell); }
});
// v0.20.0 (ADR 0035): the PINNED table rides the SAME delegated handler shape with
// the SAME class and the SAME landing (a row's recipe name carries its own spell
// id, and the click fills the card door's id - ADR 0014's one-code-path rule): the
// PINNED rows are the recipes door's OWN rows, so their openers are the SAME
// opener, never a copy of it. Anything else inside the table answers nothing.
document.getElementById("pinned-hits").addEventListener("click", function (event) {
  var node = event.target;
  if (node.dataset.spell !== undefined) { runRecipeCard(node.dataset.spell); }
});
// v0.22.0 (ADR 0037): the PROFIT tab's read button lands the SAME cli_ok door the
// cargo line takes (`craft-profit NAME` — a click and a `cargo run --` line stay
// ONE code path, ADR 0014).
document.getElementById("btn-profit-read").addEventListener("click", function () { runCraftProfit(); });
// v0.25.0 (ADR 0040): the PROFIT tab's pin button rides the SAME pinRows machinery the
// Recipes tab's rides (the door's OWN `pin add` argv over the SHOWN rows' spell ids —
// ONE pinned set, ONE writer, ADR 0035's namespace kept; profit rows ARE recipe rows).
// v0.27.0 (ADR 0042): a FISHING answer guards BEFORE the machinery — fish rows carry
// item ids, NOT spell ids: the PIN namespace is recipes (ADR 0035), and a second pinned
// set is EXACTLY what that ADR refuses; the guard SAYS SO instead of pinning nothing
// quietly (a silent zero is the frame's refusal class).
document.getElementById("btn-profit-pin").addEventListener("click", function () {
  if (profit_shown.length > 0 && profit_shown[0].item_id !== undefined && profit_shown[0].item_id !== null) {
    set_note(document.getElementById("profit-note"), "the PIN rides the DB\u2019s spell-id namespace (ADR 0035): FISHING rows are NOT recipes \u2014 their name cells open the ITEM card, and a pinned-fish set would be a SECOND namespace exactly what that ADR refuses (said so at ADR 0042); to profit AND pin, read a job", true);
    return;
  }
  pinRows(profit_shown, document.getElementById("profit-note"));
});
// v0.22.0 (ADR 0037): the PROFIT table rides the SAME delegated handler shape with the
// SAME class and the SAME landing as the recipes and pinned tables (a row's recipe
// name carries its OWN spell id; the click fills the card door's id and the card
// window floats OVER this tab — ADR 0029's word kept for a THIRD table, never a
// second opener). v0.27.0 (ADR 0042): FISHING rows rode the SEARCH list's OWN opener
// CLASS inside this table. v0.28.0 (ADR 0043) split the FAMILY SHAPES: the fish rows
// LEFT this table for their OWN `fish-hits` (their opener half follows them — the
// listener below), so this table now answers ONLY the CRAFT family's openers and the
// openrecipe half rides PUT word-for-word. Anything else inside the table answers
// nothing.
document.getElementById("profit-hits").addEventListener("click", function (event) {
  var node = event.target;
  if (node.dataset.spell !== undefined) { runRecipeCard(node.dataset.spell); }
});
// v0.28.0 (ADR 0043): the FISHING table rides the SAME delegated shape as a SIBLING table —
// the fish name cell carries the frame's OWN `pipbtn data-id`, and the click lands the SAME
// `runCard_from_row` the search rows and the profit table already rode (ONE item-card
// machinery, ADR 0014; ZERO new opener, ZERO new closer, ADR 0020's closure class kept).
// The handler does NOT grow onto profit-hits again: the family split moved the fish rows to
// their OWN table, so each table answers ONLY its OWN family's openers. Anything else inside
// the fish table answers nothing.
document.getElementById("fish-hits").addEventListener("click", function (event) {
  var node = event.target;
  if (node.dataset.id !== undefined && node.classList.contains("pipbtn")) { runCard_from_row(node); }
});
document.getElementById("btn-card-db").addEventListener("click", function () { runCard(false); });
document.getElementById("btn-card-live").addEventListener("click", function () { runCard(true); });
// v0.15.0 (ADR 0029): the window's OWN closer - the only thing that hides a
// window back where it was born. The tab underneath is never touched.
document.getElementById("btn-card-close").addEventListener("click", function () { close_pip("item-card"); });
document.getElementById("btn-stats").addEventListener("click", function () { runStats(); });
document.getElementById("btn-edit").addEventListener("click", function () { runEdit(); });
document.getElementById("btn-create").addEventListener("click", function () { runCreate(); });
document.getElementById("btn-delete").addEventListener("click", function () { runHide(); });
document.getElementById("btn-undelete").addEventListener("click", function () { runUnhide(); });
document.getElementById("btn-twin-refresh").addEventListener("click", function () { runTwinRefresh(); });
// v0.29.0 (ADR 0044): the SETTINGS tab's TWO buttons ride the frame's OWN direct-listener
// shape (they carry no id and open no window): READ answers `lang get` + `translate list`
// (LOCAL doors, ZERO requests) and APPLY answers `lang set X` for the word the select
// carries (ADR 0014: a click and a `cargo run -- lang set de` line are ONE code path).
document.getElementById("btn-settings-read").addEventListener("click", function () { runSettingsRead(); });
document.getElementById("btn-settings-apply").addEventListener("click", function () { runSettingsApply(); });

// One delegated handler for the whole hits table: BOTH halves of a row ride it
// (v0.15.0, ADR 0029) - the watch toggle AND the window opener carry the SAME
// item id, and the class says which half the click takes: the opener fills the
// window's field and lands on runCard (the `item ID --cached` door - the window
// answers offline, ZERO requests, like its door), the toggle keeps watch.
// v0.16.0 (ADR 0030): the opener's half is the row's NAME cell button now - the
// split BY CLASS and everything it lands on stayed PUT word-for-word.
// Anything else inside the table answers nothing.
document.getElementById("hits").addEventListener("click", function (event) {
  var node = event.target;
  if (node.dataset.id !== undefined) {
    if (node.classList.contains("pipbtn")) { runCard_from_row(node); }
    else { toggle_watch(node); }
  }
});

// The tab strip rides the same delegated pattern: the button carries its tab's
// name, the strip itself answers nothing.
document.getElementById("tabs").addEventListener("click", function (event) {
  var node = event.target;
  if (node.dataset.tab !== undefined) { tab_click(node); }
});



// The cards are never empty: at startup the app reads its own DB (status, the watch
// list, the analytics) so the first paint already shows what exists. Those are verb
// calls, which is what makes boot() the witness of the launch audit: the Rust side
// logs every verb that reaches it.
async function boot() {
  // the painted default is overview (static classes in index.html); this call
  // re-asserts it from the ONE truth here and is the boot witness that the
  // tab code ran to the end (a throw above it would leave the first paint,
  // which the static classes already got right)
  show_tab(active_tab);
  // v0.29.0 (ADR 0044): the LANGUAGE setting rides THIS DB and boot reads it through
  // its OWN door (`lang get`, a LOCAL read, ZERO requests, the same argv a `cargo run
  // -- lang get` line takes - ADR 0014) so the FIRST paint already carries the stated
  // language; unset answers `null` + `stated false` and the english words ride, said
  // so (the app NEVER guesses a language from air).
  try {
    var setting = await cli_ok(["lang", "get"]);
    if (setting.language === "de" || setting.language === "en") { lang = setting.language; }
  } catch (bad) {
    set_note(document.getElementById("settings-note"), bad.message, true);
  }
  await refreshStatus();
  await refreshWatched();
  // v0.20.0 (ADR 0035): the CONDITIONAL Pinned nameplate's ONE truth, read by the
  // DB's OWN local door (`pin list`: ZERO requests, ZERO crawl - the launch audit
  // sees this ONE extra local verb beside the watch list, and the Rust side logs
  // it). An empty pinned set therefore never paints a tab holding NOTHING.
  await refresh_pin();
  await runStats();
  // A second status read after the analytics: it keeps the status card honest, and in
  // the launch audit it is the witness that runStats' rendering code ran to the end -
  // a JS throw after the awaited verb would leave only one `status` log line.
  await refreshStatus();
  // v0.29.0 (ADR 0044): the label surface re-paints LAST so every static word the page
  // owns already carries the stated language by the time boot's witnesses are logged
  // (a LOCAL swap over the app's OWN vocabulary - ZERO door calls, ZERO requests).
  apply_words();
}

boot();
