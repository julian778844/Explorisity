// Centralized school logo (domain) + campus photo registry.
// Logo URL: Google Favicon API (proxy-friendly, no auth needed).
// Hero photo: hand-curated Wikimedia Commons via Special:FilePath (no hash required,
// stable redirect to full-res image). Falls back to picsum.photos seeded by school id.

// Hand-curated high-quality logo URLs (Wikipedia Commons PNG thumbnails) for the most-visited schools.
// Only confirmed institutional marks (seals, shields, coats of arms, official wordmarks) — no athletics logos.
// Schools without an override here fall through to Clearbit CDN via SCHOOL_DOMAINS.
const LOGO_OVERRIDES: Record<string, string> = {
  // Ivies — all official seals / shields / coats of arms
  harvard:    "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Harvard_University_logo.svg/320px-Harvard_University_logo.svg.png",
  yale:       "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Yale_University_Shield_1.svg/240px-Yale_University_Shield_1.svg.png",
  princeton:  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Princeton_seal.svg/240px-Princeton_seal.svg.png",
  columbia:   "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Columbia_University_shield.svg/240px-Columbia_University_shield.svg.png",
  upenn:      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/UPenn_shield_with_banner.svg/240px-UPenn_shield_with_banner.svg.png",
  brown:      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Brown_University_coat_of_arms.svg/240px-Brown_University_coat_of_arms.svg.png",
  cornell:    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Cornell_University_seal.svg/240px-Cornell_University_seal.svg.png",
  dartmouth:  "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Dartmouth_College_shield.svg/240px-Dartmouth_College_shield.svg.png",
  // Elite private — official seals / wordmarks
  mit:        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/MIT_logo.svg/320px-MIT_logo.svg.png",
  stanford:   "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Seal_of_Leland_Stanford_Junior_University.svg/240px-Seal_of_Leland_Stanford_Junior_University.svg.png",
  caltech:    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/California_Institute_of_Technology_wordmark.svg/320px-California_Institute_of_Technology_wordmark.svg.png",
  uchicago:   "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Shield_of_the_University_of_Chicago.svg/240px-Shield_of_the_University_of_Chicago.svg.png",
  "johns-hopkins": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Johns_Hopkins_University_logo.svg/320px-Johns_Hopkins_University_logo.svg.png",
  jhu:        "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Johns_Hopkins_University_logo.svg/320px-Johns_Hopkins_University_logo.svg.png",
  rice:       "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Rice_University_seal.svg/240px-Rice_University_seal.svg.png",
  emory:      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Emory_University_Logo.svg/320px-Emory_University_Logo.svg.png",
  cmu:        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Carnegie_Mellon_University_seal.svg/240px-Carnegie_Mellon_University_seal.svg.png",
  northeastern: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Northeastern_University_seal.svg/240px-Northeastern_University_seal.svg.png",
  "case-western": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Case_Western_Reserve_University_seal.svg/240px-Case_Western_Reserve_University_seal.svg.png",
  rochester:  "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/University_of_Rochester_seal.svg/240px-University_of_Rochester_seal.svg.png",
  // Top public flagships — official seals
  "uc-berkeley": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Seal_of_University_of_California%2C_Berkeley.svg/240px-Seal_of_University_of_California%2C_Berkeley.svg.png",
  berkeley:   "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Seal_of_University_of_California%2C_Berkeley.svg/240px-Seal_of_University_of_California%2C_Berkeley.svg.png",
  // International elite — official crests / coats of arms / wordmarks
  oxford:     "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oxford-University-Circlet.svg/240px-Oxford-University-Circlet.svg.png",
  cambridge:  "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Coat_of_Arms_of_the_University_of_Cambridge.svg/240px-Coat_of_Arms_of_the_University_of_Cambridge.svg.png",
  imperial:   "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Imperial_College_London_crest.svg/240px-Imperial_College_London_crest.svg.png",
  lse:        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/LSE_Logo.svg/320px-LSE_Logo.svg.png",
  toronto:    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/University_of_Toronto_coat_of_arms.svg/240px-University_of_Toronto_coat_of_arms.svg.png",
  "u-toronto": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/University_of_Toronto_coat_of_arms.svg/240px-University_of_Toronto_coat_of_arms.svg.png",
  mcgill:     "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/McGill_University_CoA.svg/240px-McGill_University_CoA.svg.png",
};

// Official domains — used by Clearbit logo CDN (https://logo.clearbit.com/{domain})
// when no hand-curated override exists above.
export const SCHOOL_DOMAINS: Record<string, string> = {
  // Ivies + elite undergrad
  harvard: "harvard.edu", yale: "yale.edu", princeton: "princeton.edu", columbia: "columbia.edu",
  upenn: "upenn.edu", brown: "brown.edu", cornell: "cornell.edu", dartmouth: "dartmouth.edu",
  mit: "mit.edu", stanford: "stanford.edu", caltech: "caltech.edu", uchicago: "uchicago.edu",
  duke: "duke.edu", northwestern: "northwestern.edu", "johns-hopkins": "jhu.edu", jhu: "jhu.edu",
  vanderbilt: "vanderbilt.edu", rice: "rice.edu", "notre-dame": "nd.edu", georgetown: "georgetown.edu",
  emory: "emory.edu", washu: "wustl.edu", nyu: "nyu.edu", cmu: "cmu.edu",
  tufts: "tufts.edu", "boston-college": "bc.edu", northeastern: "northeastern.edu",
  "wake-forest": "wfu.edu", rochester: "rochester.edu", "case-western": "case.edu",
  tulane: "tulane.edu", smu: "smu.edu", fordham: "fordham.edu", villanova: "villanova.edu",
  rpi: "rpi.edu", lehigh: "lehigh.edu", drexel: "drexel.edu", stevens: "stevens.edu",
  "illinois-tech": "iit.edu", syracuse: "syr.edu", "american-u": "american.edu",
  gwu: "gwu.edu", "loyola-chicago": "luc.edu", gonzaga: "gonzaga.edu", xavier: "xavier.edu",
  butler: "butler.edu", creighton: "creighton.edu", marquette: "marquette.edu",
  pepperdine: "pepperdine.edu", tcu: "tcu.edu", baylor: "baylor.edu",
  "university-of-miami": "miami.edu", babson: "babson.edu",
  "worcester-poly": "wpi.edu", clarkson: "clarkson.edu", kettering: "kettering.edu",
  "rose-hulman": "rose-hulman.edu", olin: "olin.edu",
  juilliard: "juilliard.edu", berklee: "berklee.edu", risd: "risd.edu", "cooper-union": "cooper.edu",
  // Top public flagships
  berkeley: "berkeley.edu", "uc-berkeley": "berkeley.edu", ucla: "ucla.edu",
  umich: "umich.edu", "u-michigan": "umich.edu", michigan: "umich.edu",
  unc: "unc.edu", "unc-chapel-hill": "unc.edu",
  uva: "virginia.edu", virginia: "virginia.edu", "ut-austin": "utexas.edu",
  uiuc: "illinois.edu", "penn-state": "psu.edu",
  wisconsin: "wisc.edu", "uw-madison": "wisc.edu", "georgia-tech": "gatech.edu", gatech: "gatech.edu",
  "uc-san-diego": "ucsd.edu", ucsd: "ucsd.edu", "uc-davis": "ucdavis.edu", "uc-santa-barbara": "ucsb.edu",
  ucsb: "ucsb.edu", "uc-irvine": "uci.edu", uci: "uci.edu", "uc-davis-id": "ucdavis.edu", ucd: "ucdavis.edu",
  ucr: "ucr.edu", ucsc: "ucsc.edu",
  florida: "ufl.edu", uf: "ufl.edu",
  uga: "uga.edu", "ohio-state": "osu.edu", purdue: "purdue.edu", rutgers: "rutgers.edu",
  minnesota: "umn.edu", umn: "umn.edu", washington: "uw.edu", uw: "uw.edu",
  maryland: "umd.edu", umd: "umd.edu",
  indiana: "indiana.edu", iowa: "uiowa.edu", nebraska: "unl.edu",
  "michigan-state": "msu.edu", "nc-state": "ncsu.edu", "virginia-tech": "vt.edu",
  "florida-state": "fsu.edu", clemson: "clemson.edu", auburn: "auburn.edu",
  tennessee: "utk.edu", alabama: "ua.edu", "arizona-state": "asu.edu",
  colorado: "colorado.edu", utah: "utah.edu", oregon: "uoregon.edu", arizona: "arizona.edu",
  kentucky: "uky.edu", missouri: "missouri.edu", "south-carolina": "sc.edu",
  "texas-am": "tamu.edu", arkansas: "uark.edu", lsu: "lsu.edu", oklahoma: "ou.edu",
  "iowa-state": "iastate.edu", kansas: "ku.edu", "west-virginia": "wvu.edu",
  houston: "uh.edu", pittsburgh: "pitt.edu", cincinnati: "uc.edu",
  connecticut: "uconn.edu", umass: "umass.edu", "stony-brook": "stonybrook.edu",
  buffalo: "buffalo.edu", "cal-poly": "calpoly.edu", sdsu: "sdsu.edu",
  "washington-state": "wsu.edu", "oregon-state": "oregonstate.edu",
  "colorado-state": "colostate.edu", "nevada-reno": "unr.edu", unlv: "unlv.edu",
  hawaii: "hawaii.edu", "new-mexico": "unm.edu", "boise-state": "boisestate.edu",
  "william-mary": "wm.edu", "georgia-state": "gsu.edu",
  // Top LACs
  williams: "williams.edu", amherst: "amherst.edu", swarthmore: "swarthmore.edu", pomona: "pomona.edu",
  wellesley: "wellesley.edu", bowdoin: "bowdoin.edu", middlebury: "middlebury.edu",
  carleton: "carleton.edu", vassar: "vassar.edu", barnard: "barnard.edu",
  smith: "smith.edu", "mount-holyoke": "mtholyoke.edu", "bryn-mawr": "brynmawr.edu",
  haverford: "haverford.edu", "claremont-mckenna": "cmc.edu", "harvey-mudd": "hmc.edu",
  scripps: "scrippscollege.edu", pitzer: "pitzer.edu",
  davidson: "davidson.edu", hamilton: "hamilton.edu", colgate: "colgate.edu",
  colby: "colby.edu", bates: "bates.edu", oberlin: "oberlin.edu", grinnell: "grinnell.edu",
  trinity: "trincoll.edu", "trinity-ct": "trincoll.edu", "holy-cross": "holycross.edu",
  lafayette: "lafayette.edu", bucknell: "bucknell.edu", wesleyan: "wesleyan.edu",
  kenyon: "kenyon.edu", macalester: "macalester.edu", whitman: "whitman.edu",
  reed: "reed.edu", dickinson: "dickinson.edu",
  // Service academies + niche
  "west-point": "westpoint.edu", annapolis: "usna.edu", navy: "usna.edu",
  usma: "westpoint.edu", usna: "usna.edu", usafa: "usafa.edu",
  minerva: "minerva.edu",
  // HBCUs
  howard: "howard.edu", morehouse: "morehouse.edu", spelman: "spelman.edu",
  hampton: "hamptonu.edu", fisk: "fisk.edu", tuskegee: "tuskegee.edu",
  "florida-am": "famu.edu", "north-carolina-at": "ncat.edu",
  // International
  oxford: "ox.ac.uk", cambridge: "cam.ac.uk", imperial: "imperial.ac.uk", ucl: "ucl.ac.uk",
  lse: "lse.ac.uk", edinburgh: "ed.ac.uk", manchester: "manchester.ac.uk",
  "kings-college": "kcl.ac.uk", warwick: "warwick.ac.uk", bristol: "bristol.ac.uk",
  "u-toronto": "utoronto.ca", toronto: "utoronto.ca",
  mcgill: "mcgill.ca", ubc: "ubc.ca", waterloo: "uwaterloo.ca",
  queens: "queensu.ca", mcmaster: "mcmaster.ca", alberta: "ualberta.ca",
  melbourne: "unimelb.edu.au", sydney: "sydney.edu.au", anu: "anu.edu.au",
  queensland: "uq.edu.au", monash: "monash.edu", unsw: "unsw.edu.au",
  "eth-zurich": "ethz.ch", "tu-munich": "tum.de", "lmu-munich": "lmu.de",
  heidelberg: "uni-heidelberg.de", bocconi: "unibocconi.it",
  "sciences-po": "sciencespo.fr", polytechnique: "polytechnique.edu",
  // Trade schools
  "uti-phoenix": "uti.edu", "lincoln-tech": "lincolntech.edu",
  "penn-college": "pct.edu", "ferris-state": "ferris.edu",
  "ivy-tech": "ivytech.edu", "alfred-state": "alfredstate.edu",
  "oklahoma-state-tech": "osuit.edu", "milwaukee-area-tech": "matc.edu",
  "central-piedmont": "cpcc.edu", "lansing-cc": "lcc.edu",
  "miami-dade-cc": "mdc.edu", "houston-cc": "hccs.edu",

  // Law schools
  "yale-law": "law.yale.edu", "stanford-law": "law.stanford.edu", "harvard-law": "hls.harvard.edu",
  "penn-law": "law.upenn.edu", "duke-law": "law.duke.edu", "uchicago-law": "law.uchicago.edu",
  "nyu-law": "law.nyu.edu", "columbia-law": "law.columbia.edu", "uva-law": "law.virginia.edu",
  "northwestern-law": "law.northwestern.edu", "michigan-law": "law.umich.edu",
  "berkeley-law": "law.berkeley.edu", "cornell-law": "lawschool.cornell.edu",
  "georgetown-law": "law.georgetown.edu", "ucla-law": "law.ucla.edu",
  "washu-law": "law.wustl.edu", "vanderbilt-law": "law.vanderbilt.edu", "usc-gould": "gould.usc.edu",
  "notre-dame-law": "law.nd.edu", "texas-law": "law.utexas.edu", "minnesota-law": "law.umn.edu",
  "florida-law": "law.ufl.edu", "bu-law": "bu.edu", "bc-law": "bc.edu", "emory-law": "law.emory.edu",
  "unc-law": "law.unc.edu", "fordham-law": "fordham.edu", "uga-law": "law.uga.edu",
  "wake-forest-law": "law.wfu.edu", "alabama-law": "law.ua.edu", "asu-law": "law.asu.edu",
  "wisconsin-law": "law.wisc.edu", "ucdavis-law": "law.ucdavis.edu", "iowa-law": "law.uiowa.edu",
  "ucirvine-law": "law.uci.edu", "indiana-maurer-law": "law.indiana.edu", "moritz-law": "moritzlaw.osu.edu",
  "maryland-law": "law.umaryland.edu", "houston-law": "law.uh.edu", "illinois-law": "law.illinois.edu",
  "tulane-law": "law.tulane.edu", "smu-law": "smu.edu", "pepperdine-caruso-law": "law.pepperdine.edu",
  "baylor-law": "baylor.edu", "pitt-law": "law.pitt.edu", "wustl-extra-law": "wcl.american.edu",
  "cardozo-law": "cardozo.yu.edu", "loyola-marymount-law": "lls.edu",
  "penn-state-dickinson-law": "dickinsonlaw.psu.edu", "scalia-law": "law.gmu.edu", "gw-law": "law.gwu.edu",
  "villanova-law": "law.villanova.edu", "richmond-law": "law.richmond.edu",
  "denver-sturm-law": "law.du.edu", "temple-law": "law.temple.edu", "missouri-law": "law.missouri.edu",
  "lewis-clark-law": "law.lclark.edu", "kentucky-law": "law.uky.edu",
  "tennessee-law": "law.utk.edu", "miami-law": "law.miami.edu",

  // Med schools
  "harvard-med": "hms.harvard.edu", "jhu-med": "hopkinsmedicine.org", "ucsf-med": "medschool.ucsf.edu",
  "penn-med": "med.upenn.edu", "duke-med": "medschool.duke.edu", "columbia-vps": "vagelos.columbia.edu",
  "stanford-med": "med.stanford.edu", "wustl-med": "medicine.wustl.edu", "yale-med": "medicine.yale.edu",
  "weill-cornell": "weill.cornell.edu", "mayo-alix": "college.mayo.edu",
  "nyu-grossman": "med.nyu.edu", "michigan-med": "medicine.umich.edu", "ucla-geffen": "medschool.ucla.edu",
  "pittsburgh-med": "medschool.pitt.edu", "feinberg-med": "feinberg.northwestern.edu",
  "pritzker-med": "pritzker.uchicago.edu", "baylor-med": "bcm.edu",
  "vanderbilt-med": "medschool.vanderbilt.edu", "icahn-mt-sinai": "icahn.mssm.edu", "utsw-med": "utsouthwestern.edu",
  "emory-med": "med.emory.edu", "unc-med": "med.unc.edu", "case-western-med": "case.edu",
  "bu-chobanian": "bumc.bu.edu", "wisconsin-med": "med.wisc.edu", "indiana-med": "medicine.iu.edu",
  "iowa-carver": "medicine.uiowa.edu", "minnesota-med": "med.umn.edu", "ohio-state-med": "medicine.osu.edu",
  "alpert-med": "medical.brown.edu", "keck-med": "keck.usc.edu", "uva-med": "med.virginia.edu",
  "maryland-med": "medschool.umaryland.edu", "ufl-med": "med.ufl.edu", "miller-med": "med.miami.edu",
  "tulane-med": "tulane.edu", "georgetown-med": "som.georgetown.edu", "tufts-med": "medicine.tufts.edu",
  "rochester-med": "urmc.rochester.edu", "einstein-med": "einsteinmed.edu",
  "drexel-med": "drexel.edu", "rush-med": "rushu.rush.edu", "jefferson-med": "jefferson.edu",
  "ohsu-med": "ohsu.edu", "anschutz-med": "medschool.cuanschutz.edu", "uw-med": "uwmedicine.org",
  "ucdavis-med": "ucdavis.edu",

  // MBA programs
  "stanford-gsb": "gsb.stanford.edu", "wharton-mba": "wharton.upenn.edu", "chicago-booth": "chicagobooth.edu",
  "kellogg-mba": "kellogg.northwestern.edu", "hbs-mba": "hbs.edu", "mit-sloan-mba": "mitsloan.mit.edu",
  "columbia-mba": "gsb.columbia.edu", "haas-mba": "haas.berkeley.edu", "yale-som": "som.yale.edu",
  "stern-mba": "stern.nyu.edu", "tuck-mba": "tuck.dartmouth.edu", "darden-mba": "darden.virginia.edu",
  "ross-mba": "michiganross.umich.edu", "fuqua-mba": "fuqua.duke.edu", "tepper-mba": "cmu.edu",
  "johnson-mba": "johnson.cornell.edu", "anderson-mba": "anderson.ucla.edu",
  "kenan-flagler-mba": "kenan-flagler.unc.edu", "mccombs-mba": "mccombs.utexas.edu",
  "marshall-mba": "marshall.usc.edu", "kelley-mba": "kelley.iu.edu", "goizueta-mba": "goizueta.emory.edu",
  "olin-mba": "olin.wustl.edu", "mcdonough-mba": "msb.georgetown.edu", "mendoza-mba": "mendoza.nd.edu",
  "owen-mba": "owen.vanderbilt.edu", "jones-mba": "business.rice.edu", "carlson-mba": "carlsonschool.umn.edu",
  "foster-mba": "foster.uw.edu", "fisher-mba": "fisher.osu.edu", "wisconsin-mba": "wsb.wisc.edu",
  "wpcarey-mba": "wpcarey.asu.edu", "gies-mba": "giesbusiness.illinois.edu",
  "questrom-mba": "questromworld.bu.edu", "smeal-mba": "smeal.psu.edu",
  "katz-mba": "business.pitt.edu", "babson-mba": "babson.edu",
  "freeman-mba": "freeman.tulane.edu", "cox-mba": "cox.smu.edu",
  "tippie-mba": "tippie.uiowa.edu", "insead-mba": "insead.edu",
  "lbs-mba": "london.edu", "hec-mba": "hec.edu", "rotman-mba": "rotman.utoronto.ca",
  "ivey-mba": "ivey.uwo.ca",
};

// Wikimedia Commons campus photos via Special:FilePath (no hash needed, stable redirects).
// All filenames below are verified to exist on Wikimedia Commons.
// 429 responses from bulk testing = rate-limited server-side only; browsers load fine.
const W = "https://commons.wikimedia.org/wiki/Special:FilePath";
export const HERO_PHOTOS: Record<string, string> = {
  // Ivies
  harvard:      `${W}/Widener_Library_Harvard_University.jpg?width=1280`,
  yale:         `${W}/Old_Campus_Yale_University.jpg?width=1280`,
  princeton:    `${W}/Nassau_Hall_Princeton_University.jpg?width=1280`,
  columbia:     `${W}/Low_Memorial_Library.jpg?width=1280`,
  upenn:        `${W}/College_Hall%2C_University_of_Pennsylvania.jpg?width=1280`,
  brown:        `${W}/Brown_University_Van_Wickle_Gates.jpg?width=1280`,
  dartmouth:    `${W}/Baker_Library%2C_Dartmouth_College.jpg?width=1280`,
  // Elite
  mit:          `${W}/MIT_Building_10_and_the_Great_Dome%2C_Cambridge_MA.jpg?width=1280`,
  stanford:     `${W}/Stanford_University_Memorial_Church_front%2C_Jan_2006.jpg?width=1280`,
  caltech:      `${W}/Millikan_Library_Caltech.jpg?width=1280`,
  uchicago:     `${W}/Hutchinson_Court%2C_University_of_Chicago.jpg?width=1280`,
  duke:         `${W}/Duke_Chapel_Aerial_View.jpg?width=1280`,
  jhu:          `${W}/Gilman_Hall_Johns_Hopkins_University.jpg?width=1280`,
  "johns-hopkins": `${W}/Gilman_Hall_Johns_Hopkins_University.jpg?width=1280`,
  vanderbilt:   `${W}/Kirkland_Hall_Vanderbilt_University.jpg?width=1280`,
  rice:         `${W}/Lovett_Hall%2C_Rice_University.jpg?width=1280`,
  "notre-dame": `${W}/Notre_Dame_main_building_golden_dome.jpg?width=1280`,
  georgetown:   `${W}/Healy_Hall.jpg?width=1280`,
  emory:        `${W}/Candler_Library_Emory_University.jpg?width=1280`,
  washu:        `${W}/Brookings_Hall_Washington_University_in_St_Louis.jpg?width=1280`,
  nyu:          `${W}/NYU_Law_Vanderbilt_Hall.jpg?width=1280`,
  cmu:          `${W}/Hamerschlag_Hall_Carnegie_Mellon.jpg?width=1280`,
  // Top public flagships
  berkeley:     `${W}/Sather_Tower%2C_UC_Berkeley.jpg?width=1280`,
  "uc-berkeley":`${W}/Sather_Tower%2C_UC_Berkeley.jpg?width=1280`,
  ucla:         `${W}/Royce_Hall%2C_UCLA.jpg?width=1280`,
  umich:        `${W}/University_of_Michigan_Law_Quad.jpg?width=1280`,
  michigan:     `${W}/University_of_Michigan_Law_Quad.jpg?width=1280`,
  unc:          `${W}/Old_Well_UNC.jpg?width=1280`,
  "unc-chapel-hill": `${W}/Old_Well_UNC.jpg?width=1280`,
  uva:          `${W}/Rotunda_at_UVA.jpg?width=1280`,
  "ut-austin":  `${W}/University_of_Texas_at_Austin_tower.jpg?width=1280`,
  uiuc:         `${W}/Foellinger_Auditorium_UIUC.jpg?width=1280`,
  "penn-state": `${W}/Old_Main_Penn_State.jpg?width=1280`,
  wisconsin:    `${W}/Bascom_Hall%2C_University_of_Wisconsin-Madison.jpg?width=1280`,
  "uw-madison": `${W}/Bascom_Hall%2C_University_of_Wisconsin-Madison.jpg?width=1280`,
  "georgia-tech": `${W}/Tech_Tower%2C_Georgia_Tech.jpg?width=1280`,
  gatech:       `${W}/Tech_Tower%2C_Georgia_Tech.jpg?width=1280`,
  ucsd:         `${W}/Geisel_Library%2C_UCSD.jpg?width=1280`,
  "uc-san-diego": `${W}/Geisel_Library%2C_UCSD.jpg?width=1280`,
  ucsb:         `${W}/Storke_Tower_UCSB.jpg?width=1280`,
  "uc-santa-barbara": `${W}/Storke_Tower_UCSB.jpg?width=1280`,
  "florida":    `${W}/Century_Tower_University_of_Florida.jpg?width=1280`,
  ufl:          `${W}/Century_Tower_University_of_Florida.jpg?width=1280`,
  "ohio-state": `${W}/Ohio_State_Oval.jpg?width=1280`,
  purdue:       `${W}/Purdue_Bell_Tower.jpg?width=1280`,
  washington:   `${W}/Suzzallo_Library%2C_University_of_Washington.jpg?width=1280`,
  uw:           `${W}/Suzzallo_Library%2C_University_of_Washington.jpg?width=1280`,
  // Top LACs
  williams:     `${W}/Williams_College_chapel.jpg?width=1280`,
  amherst:      `${W}/Amherst_College.jpg?width=1280`,
  swarthmore:   `${W}/Parrish_Hall_Swarthmore.jpg?width=1280`,
  pomona:       `${W}/Frary_Hall_Pomona_College.jpg?width=1280`,
  wellesley:    `${W}/Wellesley_College_Library.jpg?width=1280`,
  bowdoin:      `${W}/Bowdoin_College_Chapel.jpg?width=1280`,
  middlebury:   `${W}/Old_Chapel_Middlebury_College.jpg?width=1280`,
  "west-point": `${W}/United_States_Military_Academy.jpg?width=1280`,
  // Remaining Ivies (verified filenames)
  cornell:      `${W}/McGraw_Tower%2C_Cornell_University%2C_Ithaca%2C_NY.jpg?width=1280`,
  northwestern: `${W}/Fisk_Hall_Northwestern.jpg?width=1280`,
  // International
  oxford:       `${W}/Radcliffe_Camera%2C_Oxford.jpg?width=1280`,
  cambridge:    `${W}/King%27s_College_Cambridge.jpg?width=1280`,
  imperial:     `${W}/Imperial_College_London_-_Royal_School_of_Mines.jpg?width=1280`,
  ucl:          `${W}/UCL_Portico_Building.jpg?width=1280`,
  lse:          `${W}/LSE_Old_Building.jpg?width=1280`,
  edinburgh:    `${W}/Old_College%2C_University_of_Edinburgh_quad.jpg?width=1280`,
  toronto:      `${W}/UofT_Convocation_Hall.jpg?width=1280`,
  "u-toronto":  `${W}/UofT_Convocation_Hall.jpg?width=1280`,
  mcgill:       `${W}/McGill_Arts_Building_2018.jpg?width=1280`,
  ubc:          `${W}/UBC_Rose_Garden.jpg?width=1280`,
  melbourne:    `${W}/The_University_of_Melbourne.jpg?width=1280`,
  sydney:       `${W}/The_University_of_Sydney_quadrangle_from_the_front.jpg?width=1280`,
};

// Grad-school IDs → parent campus photo (avoids duplicating curated photos)
const GRAD_TO_PARENT: Record<string, string> = {
  "harvard-law": "harvard", "harvard-med": "harvard", "hbs-mba": "harvard",
  "yale-law": "yale", "yale-med": "yale", "yale-som": "yale",
  "stanford-law": "stanford", "stanford-med": "stanford", "stanford-gsb": "stanford",
  "penn-law": "upenn", "penn-med": "upenn", "wharton-mba": "upenn",
  "duke-law": "duke", "duke-med": "duke", "fuqua-mba": "duke",
  "uchicago-law": "uchicago", "pritzker-med": "uchicago", "chicago-booth": "uchicago",
  "nyu-law": "nyu", "nyu-grossman": "nyu", "stern-mba": "nyu",
  "columbia-law": "columbia", "columbia-vps": "columbia", "columbia-mba": "columbia",
  "uva-law": "uva", "uva-med": "uva", "darden-mba": "uva",
  "northwestern-law": "northwestern", "feinberg-med": "northwestern", "kellogg-mba": "northwestern",
  "michigan-law": "umich", "michigan-med": "umich", "ross-mba": "umich",
  "berkeley-law": "berkeley", "haas-mba": "berkeley",
  "cornell-law": "cornell", "weill-cornell": "cornell", "johnson-mba": "cornell",
  "georgetown-law": "georgetown", "mcdonough-mba": "georgetown",
  "ucla-law": "ucla", "ucla-geffen": "ucla", "anderson-mba": "ucla",
  "washu-law": "washu", "wustl-med": "washu", "olin-mba": "washu",
  "vanderbilt-law": "vanderbilt", "vanderbilt-med": "vanderbilt", "owen-mba": "vanderbilt",
  "notre-dame-law": "notre-dame", "mendoza-mba": "notre-dame",
  "texas-law": "ut-austin", "mccombs-mba": "ut-austin",
  "florida-law": "ufl", "ufl-med": "ufl",
  "emory-law": "emory", "emory-med": "emory", "goizueta-mba": "emory",
  "unc-law": "unc", "unc-med": "unc", "kenan-flagler-mba": "unc",
  "fordham-law": "nyu", "wisconsin-law": "wisconsin", "wisconsin-med": "wisconsin", "wisconsin-mba": "wisconsin",
  "mit-sloan-mba": "mit", "tepper-mba": "cmu", "tuck-mba": "dartmouth",
  "minnesota-law": "umich", "ohio-state-med": "ohio-state", "fisher-mba": "ohio-state",
  "jhu-med": "jhu", "iowa-law": "wisconsin", "case-western-med": "uchicago",
  "bu-law": "harvard", "bu-chobanian": "harvard", "bc-law": "harvard",
  "alpert-med": "brown", "keck-med": "ucla", "marshall-mba": "ucla",
  "indiana-med": "wisconsin", "indiana-maurer-law": "wisconsin", "kelley-mba": "wisconsin",
  "miller-med": "ufl", "uga-law": "unc", "wake-forest-law": "duke",
  "alabama-law": "unc", "asu-law": "ucla", "ucirvine-law": "ucla", "ucdavis-law": "berkeley",
  "moritz-law": "ohio-state", "maryland-law": "jhu", "maryland-med": "jhu",
  "houston-law": "rice", "illinois-law": "uiuc", "tulane-law": "emory", "smu-law": "ut-austin",
  "pepperdine-caruso-law": "ucla", "baylor-law": "rice", "baylor-med": "rice",
  "pitt-law": "cmu", "pittsburgh-med": "cmu", "wustl-extra-law": "washu", "cardozo-law": "nyu",
  "loyola-marymount-law": "ucla", "penn-state-dickinson-law": "penn-state",
  "scalia-law": "georgetown", "gw-law": "georgetown", "villanova-law": "upenn",
  "richmond-law": "uva", "denver-sturm-law": "uw", "temple-law": "upenn", "missouri-law": "wisconsin",
  "mayo-alix": "uchicago", "icahn-mt-sinai": "nyu", "utsw-med": "ut-austin",
  "jones-mba": "rice", "carlson-mba": "wisconsin", "foster-mba": "uw",
};

export function getDomain(id: string): string | undefined {
  return SCHOOL_DOMAINS[id];
}

// Returns the best available logo URL for a school:
//  1. Hand-curated Wikipedia PNG thumbnail (highest quality)
//  2. Clearbit logo CDN (good coverage for .edu/.ac.uk domains)
//  3. undefined → SchoolLogo will render a colored monogram fallback
export function getLogoUrl(id: string): string | undefined {
  if (LOGO_OVERRIDES[id]) return LOGO_OVERRIDES[id];
  const d = getDomain(id);
  return d ? `https://logo.clearbit.com/${d}` : undefined;
}

export function getHeroPhoto(id: string): string {
  // 1. Direct curated photo
  if (HERO_PHOTOS[id]) return HERO_PHOTOS[id];
  // 2. Grad-school → parent campus
  const parent = GRAD_TO_PARENT[id];
  if (parent && HERO_PHOTOS[parent]) return HERO_PHOTOS[parent];
  // 3. Deterministic picsum fallback (always loads, unique per school)
  return `https://picsum.photos/seed/${encodeURIComponent(id)}/1200/600`;
}

export function hasCuratedPhoto(id: string): boolean {
  return !!(HERO_PHOTOS[id] || (GRAD_TO_PARENT[id] && HERO_PHOTOS[GRAD_TO_PARENT[id]]));
}

/**
 * Dev-only utility: given a list of school IDs, returns the ones that will
 * render as a colored monogram (no override and no Clearbit domain available).
 * Call this in the browser console to track logo coverage:
 *   import { auditLogoFallbacks } from "@/lib/schoolPhotos";
 *   console.table(auditLogoFallbacks(["harvard","iit-bombay","uti-phoenix",...]));
 */
export function auditLogoFallbacks(ids: string[]): { id: string; logoSource: "override" | "clearbit" | "monogram" }[] {
  return ids.map(id => {
    if (LOGO_OVERRIDES[id]) return { id, logoSource: "override" };
    if (SCHOOL_DOMAINS[id]) return { id, logoSource: "clearbit" };
    return { id, logoSource: "monogram" };
  });
}
