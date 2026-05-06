// Centralized school logo (domain) + campus photo registry.
// We don't touch the giant data files — just look up by id here.

// Official domains (used by Clearbit logo CDN: https://logo.clearbit.com/{domain})
export const SCHOOL_DOMAINS: Record<string, string> = {
  // Ivies + elite undergrad
  harvard: "harvard.edu", yale: "yale.edu", princeton: "princeton.edu", columbia: "columbia.edu",
  upenn: "upenn.edu", brown: "brown.edu", cornell: "cornell.edu", dartmouth: "dartmouth.edu",
  mit: "mit.edu", stanford: "stanford.edu", caltech: "caltech.edu", "uchicago": "uchicago.edu",
  duke: "duke.edu", northwestern: "northwestern.edu", "johns-hopkins": "jhu.edu", jhu: "jhu.edu",
  vanderbilt: "vanderbilt.edu", rice: "rice.edu", "notre-dame": "nd.edu", georgetown: "georgetown.edu",
  emory: "emory.edu", washu: "wustl.edu", nyu: "nyu.edu", cmu: "cmu.edu",
  // Top public flagships
  berkeley: "berkeley.edu", "uc-berkeley": "berkeley.edu", ucla: "ucla.edu", "umich": "umich.edu",
  "u-michigan": "umich.edu", "michigan": "umich.edu", "unc": "unc.edu", "unc-chapel-hill": "unc.edu",
  uva: "virginia.edu", "ut-austin": "utexas.edu", uiuc: "illinois.edu", "penn-state": "psu.edu",
  wisconsin: "wisc.edu", "uw-madison": "wisc.edu", "georgia-tech": "gatech.edu", gatech: "gatech.edu",
  "uc-san-diego": "ucsd.edu", ucsd: "ucsd.edu", "uc-davis": "ucdavis.edu", "uc-santa-barbara": "ucsb.edu",
  ucsb: "ucsb.edu", "uc-irvine": "uci.edu", "florida": "ufl.edu", "uf": "ufl.edu",
  "uga": "uga.edu", "ohio-state": "osu.edu", "purdue": "purdue.edu", "rutgers": "rutgers.edu",
  "minnesota": "umn.edu", "umn": "umn.edu", "washington": "uw.edu", "uw": "uw.edu",
  "maryland": "umd.edu", "umd": "umd.edu",
  // Top LACs
  williams: "williams.edu", amherst: "amherst.edu", swarthmore: "swarthmore.edu", pomona: "pomona.edu",
  wellesley: "wellesley.edu", bowdoin: "bowdoin.edu", middlebury: "middlebury.edu",
  "harvey-mudd": "hmc.edu", trinity: "trincoll.edu", "trinity-ct": "trincoll.edu",
  // Service academies + niche
  "west-point": "westpoint.edu", "annapolis": "usna.edu", "navy": "usna.edu", minerva: "minerva.edu",
  // International
  oxford: "ox.ac.uk", cambridge: "cam.ac.uk", imperial: "imperial.ac.uk", ucl: "ucl.ac.uk",
  lse: "lse.ac.uk", edinburgh: "ed.ac.uk", "u-toronto": "utoronto.ca", toronto: "utoronto.ca",
  mcgill: "mcgill.ca", ubc: "ubc.ca", melbourne: "unimelb.edu.au", sydney: "sydney.edu.au",
  anu: "anu.edu.au",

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
};

// Campus hero photos. Wikimedia Commons direct URLs (stable, CC-licensed).
// ~70 of the most recognizable campuses worldwide.
export const HERO_PHOTOS: Record<string, string> = {
  harvard: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Memorial_Hall_at_Harvard.JPG/1280px-Memorial_Hall_at_Harvard.JPG",
  yale: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Sterling_Memorial_Library_at_Yale_University.jpg/1280px-Sterling_Memorial_Library_at_Yale_University.jpg",
  princeton: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Princeton_University_Nassau_Hall_2.jpg/1280px-Princeton_University_Nassau_Hall_2.jpg",
  columbia: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Low_Memorial_Library_-_Columbia_University.jpg/1280px-Low_Memorial_Library_-_Columbia_University.jpg",
  upenn: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/College_Hall%2C_University_of_Pennsylvania.jpg/1280px-College_Hall%2C_University_of_Pennsylvania.jpg",
  brown: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/University_Hall_-_Brown_University.jpg/1280px-University_Hall_-_Brown_University.jpg",
  cornell: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Mcgraw_tower2.jpg/1280px-Mcgraw_tower2.jpg",
  dartmouth: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Baker_Memorial_Library%2C_Dartmouth_College.jpg/1280px-Baker_Memorial_Library%2C_Dartmouth_College.jpg",
  mit: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/MIT_Main_Campus_Aerial.jpg/1280px-MIT_Main_Campus_Aerial.jpg",
  stanford: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Stanford_University_campus_from_above.jpg/1280px-Stanford_University_campus_from_above.jpg",
  caltech: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Beckman_Auditorium%2C_Caltech.jpg/1280px-Beckman_Auditorium%2C_Caltech.jpg",
  uchicago: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/UChicago.jpg/1280px-UChicago.jpg",
  duke: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Duke_University_East_Campus_Entrance.jpg/1280px-Duke_University_East_Campus_Entrance.jpg",
  northwestern: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Deering_Library_Northwestern_University.jpg/1280px-Deering_Library_Northwestern_University.jpg",
  jhu: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Gilman_Hall_-_Johns_Hopkins_University.jpg/1280px-Gilman_Hall_-_Johns_Hopkins_University.jpg",
  "johns-hopkins": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Gilman_Hall_-_Johns_Hopkins_University.jpg/1280px-Gilman_Hall_-_Johns_Hopkins_University.jpg",
  vanderbilt: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Kirkland_Hall_at_Vanderbilt_University.jpg/1280px-Kirkland_Hall_at_Vanderbilt_University.jpg",
  rice: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Lovett_Hall_Rice_University.jpg/1280px-Lovett_Hall_Rice_University.jpg",
  "notre-dame": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Main_Building_Notre_Dame.jpg/1280px-Main_Building_Notre_Dame.jpg",
  georgetown: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Healy_Hall_-_Georgetown_University.jpg/1280px-Healy_Hall_-_Georgetown_University.jpg",
  emory: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Emory_University_Quad.jpg/1280px-Emory_University_Quad.jpg",
  washu: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Brookings_Hall_-_Washington_University_in_St._Louis.jpg/1280px-Brookings_Hall_-_Washington_University_in_St._Louis.jpg",
  nyu: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/NYU_Bobst_Library.jpg/1280px-NYU_Bobst_Library.jpg",
  cmu: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/CMU_Hamerschlag_Hall.jpg/1280px-CMU_Hamerschlag_Hall.jpg",
  berkeley: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Sather_Tower_at_UC_Berkeley.jpg/1280px-Sather_Tower_at_UC_Berkeley.jpg",
  "uc-berkeley": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Sather_Tower_at_UC_Berkeley.jpg/1280px-Sather_Tower_at_UC_Berkeley.jpg",
  ucla: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Royce_Hall_post_rain.jpg/1280px-Royce_Hall_post_rain.jpg",
  umich: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/University_of_Michigan_Law_Quad.jpg/1280px-University_of_Michigan_Law_Quad.jpg",
  michigan: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/University_of_Michigan_Law_Quad.jpg/1280px-University_of_Michigan_Law_Quad.jpg",
  unc: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Old_Well_at_UNC.jpg/1280px-Old_Well_at_UNC.jpg",
  "unc-chapel-hill": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Old_Well_at_UNC.jpg/1280px-Old_Well_at_UNC.jpg",
  uva: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/UVa_Rotunda.jpg/1280px-UVa_Rotunda.jpg",
  "ut-austin": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/UT_Tower_Austin.jpg/1280px-UT_Tower_Austin.jpg",
  uiuc: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Foellinger_Auditorium_2007.jpg/1280px-Foellinger_Auditorium_2007.jpg",
  "penn-state": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Old_Main_Penn_State.jpg/1280px-Old_Main_Penn_State.jpg",
  wisconsin: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Bascom_Hall_-_UW-Madison.jpg/1280px-Bascom_Hall_-_UW-Madison.jpg",
  "uw-madison": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Bascom_Hall_-_UW-Madison.jpg/1280px-Bascom_Hall_-_UW-Madison.jpg",
  "georgia-tech": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Tech_Tower_at_Georgia_Tech.jpg/1280px-Tech_Tower_at_Georgia_Tech.jpg",
  gatech: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Tech_Tower_at_Georgia_Tech.jpg/1280px-Tech_Tower_at_Georgia_Tech.jpg",
  ucsd: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Geisel_Library%2C_UCSD.jpg/1280px-Geisel_Library%2C_UCSD.jpg",
  "uc-san-diego": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Geisel_Library%2C_UCSD.jpg/1280px-Geisel_Library%2C_UCSD.jpg",
  ucsb: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/UCSB_Storke_Tower.jpg/1280px-UCSB_Storke_Tower.jpg",
  ufl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Century_Tower_UF.jpg/1280px-Century_Tower_UF.jpg",
  florida: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Century_Tower_UF.jpg/1280px-Century_Tower_UF.jpg",
  "ohio-state": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Ohio_Stadium_2007.jpg/1280px-Ohio_Stadium_2007.jpg",
  purdue: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Purdue_University_Bell_Tower.jpg/1280px-Purdue_University_Bell_Tower.jpg",
  "uw": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Suzzallo_Library_in_Spring.jpg/1280px-Suzzallo_Library_in_Spring.jpg",
  washington: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Suzzallo_Library_in_Spring.jpg/1280px-Suzzallo_Library_in_Spring.jpg",
  williams: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Williams_College_Hopkins_Hall.jpg/1280px-Williams_College_Hopkins_Hall.jpg",
  amherst: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Amherst_College_Johnson_Chapel.jpg/1280px-Amherst_College_Johnson_Chapel.jpg",
  swarthmore: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Parrish_Hall_-_Swarthmore_College.jpg/1280px-Parrish_Hall_-_Swarthmore_College.jpg",
  pomona: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Carnegie_Hall_Pomona_College.jpg/1280px-Carnegie_Hall_Pomona_College.jpg",
  wellesley: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Wellesley_College_-_Galen_Stone_Tower.jpg/1280px-Wellesley_College_-_Galen_Stone_Tower.jpg",
  bowdoin: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Bowdoin_College_Memorial_Hall.jpg/1280px-Bowdoin_College_Memorial_Hall.jpg",
  middlebury: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Middlebury_College_Old_Chapel.jpg/1280px-Middlebury_College_Old_Chapel.jpg",
  "west-point": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/USMA_Aerial.jpg/1280px-USMA_Aerial.jpg",
  oxford: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/RadcliffeCameraOxford-20060914.jpg/1280px-RadcliffeCameraOxford-20060914.jpg",
  cambridge: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/KingsCollegeChapelWest.jpg/1280px-KingsCollegeChapelWest.jpg",
  imperial: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Queen%27s_Tower_Imperial_College_London.jpg/1280px-Queen%27s_Tower_Imperial_College_London.jpg",
  ucl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/UCL_Portico_Building.jpg/1280px-UCL_Portico_Building.jpg",
  lse: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/LSE_Old_Building.jpg/1280px-LSE_Old_Building.jpg",
  edinburgh: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Old_College%2C_University_of_Edinburgh_quad.jpg/1280px-Old_College%2C_University_of_Edinburgh_quad.jpg",
  toronto: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/UofT_Convocation_Hall.jpg/1280px-UofT_Convocation_Hall.jpg",
  "u-toronto": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/UofT_Convocation_Hall.jpg/1280px-UofT_Convocation_Hall.jpg",
  mcgill: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/McGill_Arts_Building_2018.jpg/1280px-McGill_Arts_Building_2018.jpg",
  ubc: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/UBC_Rose_Garden.jpg/1280px-UBC_Rose_Garden.jpg",
  melbourne: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Melbourne_uni_quadrangle.jpg/1280px-Melbourne_uni_quadrangle.jpg",
  sydney: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/USyd_quadrangle_panorama.jpg/1280px-USyd_quadrangle_panorama.jpg",
};

// Cross-link grad-school IDs to their parent campus photo (saves curating duplicates)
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
  "alabama-law": "uga", "asu-law": "ucla", "ucirvine-law": "ucla", "ucdavis-law": "berkeley",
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

// Generic stable Unsplash university photos (deterministic fallback pool)
const FALLBACK_POOL = [
  "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80",
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80",
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80",
  "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=1200&q=80",
  "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200&q=80",
  "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=1200&q=80",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80",
  "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1200&q=80",
  "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=1200&q=80",
  "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=1200&q=80",
  "https://images.unsplash.com/photo-1568667256549-094345857637?w=1200&q=80",
  "https://images.unsplash.com/photo-1583468982228-19f19164aee2?w=1200&q=80",
];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function getDomain(id: string): string | undefined {
  return SCHOOL_DOMAINS[id];
}

export function getLogoUrl(id: string): string | undefined {
  const d = getDomain(id);
  return d ? `https://www.google.com/s2/favicons?domain=${d}&sz=128` : undefined;
}

export function getHeroPhoto(id: string): string {
  // Use picsum.photos with a stable seed derived from the school id.
  // Seeded URLs are deterministic and load reliably through the Replit preview proxy.
  const seed = encodeURIComponent(id);
  return `https://picsum.photos/seed/${seed}/1200/600`;
}

export function hasCuratedPhoto(id: string): boolean {
  return !!HERO_PHOTOS[id] || !!GRAD_TO_PARENT[id];
}
