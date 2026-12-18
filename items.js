/*
  Catalogue data. This is the only file that changes when stock changes.

  category: one of the ids in the categories list below (drives the filter buttons)
  status:  "available" | "reserved" | "sold"
  price:   asking price in shekels
  paid:    what the piece cost new (shown as a small note, delete the line to hide it)
  images:  one or more files inside /images, first one is the main photo.
           An empty list [] shows the "photo on request" tile
  link:    where it was bought. kind "listing" = live product page, "store" = shop homepage

  statusSheet: link to the published "Site status" tab of the Google Sheet (CSV). When it is set,
           the Status column in the sheet decides what shows as available, reserved or sold,
           and the status lines below are only the fallback if the sheet can't be reached.
*/
window.CATALOGUE = {
  whatsapp: "972548644606",
  statusSheet: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRFz9wOPT9-KMXoAlkM-xjfEQzjaji2pmiw25tcOF1jV4xBorEca9_ZHwPjhNYN4wXdB0gGIq1QkDPS/pub?gid=771001&single=true&output=csv",
  categories: [
    { id: "living", en: "Living room", he: "סלון" },
    { id: "dining", en: "Dining and kitchen", he: "פינת אוכל ומטבח" },
    { id: "bedroom", en: "Bedroom and office", he: "חדר שינה ומשרד" },
    { id: "appliances", en: "Appliances and TV", he: "מוצרי חשמל" },
    { id: "lighting", en: "Lighting", he: "תאורה" },
    { id: "outdoor", en: "Balcony", he: "מרפסת" },
    { id: "bath", en: "Bathroom and laundry", he: "אמבטיה וכביסה" },
    { id: "kitchenware", en: "Kitchenware", he: "כלי מטבח" },
    { id: "decor", en: "Decor and textiles", he: "עיצוב וטקסטיל" },
    { id: "sport", en: "Sport and wellness", he: "ספורט ובריאות" },
    { id: "home", en: "Tools and home essentials", he: "כלים וציוד לבית" }
  ],
  items: [
    {
      id: "coffee-table-bonny",
      category: "living",
      status: "available",
      price: 200,
      paid: 348,
      images: ["images/coffee-table-bonny.jpg", "images/coffee-table-bonny-room.jpg"],
      store: { en: "Ubject", he: "Ubject" },
      link: { kind: "store", url: "https://ubject.co.il/" },
      title: { en: "BONNY low coffee table, mustard", he: "שולחן קפה נמוך BONNY, חרדל" },
      size: { en: "70 cm across, 36 cm high", he: "קוטר 70 ס\"מ, גובה 36 ס\"מ" },
      desc: {
        en: "BONNY low table in mustard from Ubject. Round, 70 cm across and 36 cm high, made of durable PVC, so it works in the living room or out on the balcony. Light, easy to move and wipes clean with a damp cloth.",
        he: "שולחן נמוך BONNY בגוון חרדל מבית Ubject. שולחן עגול בקוטר 70 ס\"מ ובגובה 36 ס\"מ, עשוי PVC עמיד ומתאים לסלון או למרפסת. קל להזזה ומתנקה בקלות במטלית לחה."
      }
    },
    {
      id: "couch",
      category: "living",
      status: "available",
      price: 1500,
      paid: 3500,
      images: ["images/couch.jpg"],
      store: null,
      link: null,
      title: { en: "L-shaped couch, grey", he: "ספה פינתית, אפור" },
      size: { en: "280 x 180 cm", he: "280x180 ס\"מ" },
      desc: {
        en: "L-shaped couch in grey fabric, 280 x 180 cm, with the chaise on the left as you face it. Wood-trim base on black legs. Back cushions and scatter cushions included. The striped cushions, the print and the coffee table in the photo are sold separately.",
        he: "ספה פינתית בבד אפור, 280x180 ס\"מ, עם שזלונג בצד שמאל כשעומדים מולה. בסיס בגימור עץ על רגליים שחורות. כולל כריות גב וכריות נוי. הכריות המפוספסות, ההדפס ושולחן הקפה שבתמונה נמכרים בנפרד."
      }
    },
    {
      id: "tv-stand-park",
      category: "living",
      status: "available",
      price: 1500,
      paid: 2225,
      images: ["images/tv-stand-park.jpg"],
      store: { en: "Kaza", he: "קאזה" },
      link: { kind: "listing", url: "https://www.kaza.co.il/product/%d7%9e%d7%96%d7%a0%d7%95%d7%9f-tv-%d7%a4%d7%90%d7%a8%d7%a7-160-%d7%a1%d7%9e/" },
      title: { en: "Park TV stand", he: "מזנון טלוויזיה פארק" },
      size: { en: "160 wide, 45 deep, 57 cm high", he: "רוחב 160, עומק 45, גובה 57 ס\"מ" },
      desc: {
        en: "Park TV stand from Kaza, 160 cm wide, 45 cm deep and 57 cm high. Oak-look fronts with a dark grey body, an open shelf for devices, closed storage and black metal legs.",
        he: "מזנון טלוויזיה פארק מבית קאזה, רוחב 160 ס\"מ, עומק 45 ס\"מ וגובה 57 ס\"מ. חזיתות במראה אלון עם גוף אפור כהה, מדף פתוח למכשירים, אחסון סגור ורגלי מתכת שחורות."
      }
    },
    {
      id: "bookshelf-fluo",
      category: "living",
      status: "available",
      price: 1500,
      paid: 2225,
      images: ["images/bookshelf-fluo.jpg"],
      store: { en: "Kaza", he: "קאזה" },
      link: { kind: "listing", url: "https://www.kaza.co.il/product/%d7%a1%d7%a4%d7%a8%d7%99%d7%94-%d7%a4%d7%9c%d7%95%d7%90%d7%95-80-%d7%a1%d7%9e/" },
      title: { en: "Fluo standing bookshelf", he: "ספרייה עומדת פלואו" },
      size: { en: "80 wide, 35 deep, 200 cm high", he: "רוחב 80, עומק 35, גובה 200 ס\"מ" },
      desc: {
        en: "Fluo standing bookshelf from Kaza, 80 cm wide, 35 cm deep and 200 cm high. Open black metal frame with staggered shelves in natural oak. Light, airy look that works as a bookcase or a room divider.",
        he: "ספרייה עומדת פלואו מבית קאזה, רוחב 80 ס\"מ, עומק 35 ס\"מ וגובה 200 ס\"מ. מסגרת מתכת שחורה פתוחה עם מדפים בגוון אלון טבעי. מראה קליל ואוורירי, מתאימה כספרייה או כמחיצה בחלל."
      }
    },
    {
      id: "armchair-united-seats",
      category: "living",
      status: "available",
      price: 500,
      images: ["images/armchair-united-seats.jpg"],
      store: { en: "United Seats", he: "יונייטד סיטס" },
      link: { kind: "store", url: "https://united-seats.com/" },
      title: { en: "Upholstered armchair, grey-green", he: "כורסה מרופדת, אפור-ירוק" },
      size: { en: "Rounded armchair on black metal legs", he: "כורסה מעוגלת על רגלי מתכת שחורות" },
      desc: {
        en: "Rounded armchair from United Seats in a textured grey-green fabric, on slim black metal legs. Compact and comfortable, good for a bedroom corner, a reading spot or as a desk chair.",
        he: "כורסה מעוגלת מבית יונייטד סיטס בבד מרקם בגוון אפור-ירוק, על רגלי מתכת שחורות ודקות. קומפקטית ונוחה, מתאימה לפינת חדר שינה, לפינת קריאה או ככיסא לשולחן עבודה."
      }
    },
    {
      id: "tray-table-gladom",
      category: "living",
      status: "available",
      price: 25,
      images: ["images/tray-table-gladom.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "listing", url: "https://www.ikea.com/ie/en/p/gladom-tray-table-black-50411990" },
      title: { en: "GLADOM tray side table, black", he: "שולחן צד עם מגש GLADOM, שחור" },
      size: { en: "45 cm across, 53 cm high", he: "קוטר 45 ס\"מ, גובה 53 ס\"מ" },
      desc: {
        en: "IKEA GLADOM side table in black steel, 45 cm across and 53 cm high. The round tray top lifts off for serving. Light and easy to move, good as a bedside or plant table.",
        he: "שולחן צד GLADOM מאיקאה מפלדה שחורה, קוטר 45 ס\"מ וגובה 53 ס\"מ. המגש העגול העליון נשלף ומשמש להגשה. קל ונוח להזזה, מתאים כשולחן צד למיטה או לעציץ."
      }
    },
    {
      id: "sofa-buddy",
      category: "living",
      status: "available",
      price: 1500,
      paid: 2990,
      images: ["images/sofa-buddy.jpg"],
      store: { en: "Dr. Gav", he: "ד\"ר גב" },
      link: { kind: "listing", url: "https://www.dr-gav.co.il/sleep/beds/sofa-beds/0e338bc5" },
      title: { en: "Buddy sofa bed, grey", he: "ספת אירוח BUDDY, אפור" },
      size: { en: "Three seats, opens into a guest bed", he: "שלושה מושבים, נפתחת למיטת אירוח" },
      desc: {
        en: "Buddy guest sofa from Dr. Gav in grey fabric with matte black metal legs. A three-seat sofa that folds down into a bed for guests, with sprung seats and two pull-out support legs for the bed position. Good for a study, a guest room or a small living room.",
        he: "ספת אירוח BUDDY של ד\"ר גב בבד אפור עם רגלי מתכת בשחור מט. ספה תלת-מושבית שנפתחת למיטה לאורחים, עם מושבי קפיצים ושתי רגלי תמיכה נשלפות למצב מיטה. מתאימה לחדר עבודה, לחדר אירוח או לסלון קטן."
      }
    },
    {
      id: "trolley-cube",
      category: "living",
      status: "available",
      price: 450,
      paid: 900,
      images: ["images/trolley-cube.jpg"],
      store: { en: "Yonti Tokyo", he: "Yonti Tokyo" },
      link: { kind: "listing", url: "https://yontitokyo.co.il/collections/%D7%A2%D7%92%D7%9C%D7%95%D7%AA-%D7%9E%D7%A9%D7%A7%D7%90%D7%95%D7%AA/products/%D7%A9%D7%95%D7%9C%D7%97%D7%9F-%D7%A6%D7%93-%D7%A0%D7%99%D7%99%D7%93-wack" },
      title: { en: "Chrome and black cube trolley", he: "עגלת קובייה בכרום ושחור" },
      size: { en: "Two levels, on wheels", he: "שני מפלסים, על גלגלים" },
      desc: {
        en: "Two-level cube trolley on wheels from Yonti Tokyo, with a chrome frame and black shelves. Works as a bar cart or a side table.",
        he: "עגלת קובייה בשני מפלסים על גלגלים מבית Yonti Tokyo, עם שלד כרום ומדפים שחורים. מתאימה כעגלת בר או כשולחן צד."
      }
    },
    {
      id: "pedestal-green",
      category: "living",
      status: "available",
      price: 250,
      images: ["images/pedestal-green.jpg"],
      store: null,
      link: null,
      title: { en: "Green tiled pedestal table", he: "שולחן עמוד בחיפוי אריחים ירוקים" },
      size: { en: "Glossy green tiles, white grout", he: "אריחים ירוקים מבריקים, רובה לבנה" },
      desc: {
        en: "Tall pedestal table covered in glossy dark green tiles with white grout. Works as a plant stand or an entry table. The plant in the photo is not included.",
        he: "שולחן עמוד גבוה בחיפוי אריחים מבריקים בירוק כהה עם רובה לבנה. מתאים כמעמד לעציץ או כשולחן כניסה. העציץ שבתמונה אינו כלול."
      }
    },
    {
      id: "corner-shelf",
      category: "living",
      status: "available",
      price: 20,
      images: ["images/corner-shelf.jpg"],
      store: null,
      link: null,
      title: { en: "Black corner shelf stand", he: "מעמד מדפים פינתי שחור" },
      size: { en: "Two tiers, metal", he: "שתי קומות, מתכת" },
      desc: {
        en: "Two-tier corner stand in matte black metal.",
        he: "מעמד פינתי בשתי קומות ממתכת בשחור מט."
      }
    },
    {
      id: "table-mariedamm",
      category: "dining",
      status: "available",
      price: 500,
      paid: 995,
      images: ["images/table-mariedamm.jpg", "images/dining-set-home.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "listing", url: "https://www.ikea.com/ie/en/p/mariedamm-table-black-marble-effect-70492645/" },
      title: { en: "MARIEDAMM round dining table", he: "שולחן אוכל עגול MARIEDAMM" },
      size: { en: "105 cm across, 75 cm high", he: "קוטר 105 ס\"מ, גובה 75 ס\"מ" },
      desc: {
        en: "IKEA MARIEDAMM round dining table, 105 cm across and 75 cm high. Black marble-effect top on a sturdy black powder-coated steel base with crossed legs. Seats up to four and fits well in small spaces.",
        he: "שולחן אוכל עגול MARIEDAMM מאיקאה, קוטר 105 ס\"מ וגובה 75 ס\"מ. פלטה במראה שיש שחור על בסיס פלדה שחור ויציב עם רגליים מוצלבות. מתאים לישיבה של עד ארבעה ומשתלב היטב בחללים קטנים."
      }
    },
    {
      id: "chairs-modo",
      category: "dining",
      status: "available",
      price: 2000,
      paid: 3164,
      images: ["images/chairs-modo.jpg", "images/dining-set-home.jpg"],
      store: { en: "Sheepy", he: "Sheepy" },
      link: { kind: "listing", url: "https://sheepyby.com/product/%D7%9B%D7%99%D7%A1%D7%90-brook/?attribute_pa_wood-color=matte-black" },
      title: { en: "4 Modo dining chairs, matte black", he: "4 כיסאות אוכל Modo, שחור מט" },
      size: { en: "Set of 4, seat height 47 cm", he: "סט של 4, גובה מושב 47 ס\"מ" },
      desc: {
        en: "Set of four Modo dining chairs from Sheepy in matte black, made in Israel. Slim oven-painted metal legs, an oak veneer seat and a natural rattan backrest in a veneer frame. Each chair is 43 cm wide and 45 cm deep, with a 47 cm seat height and 84 cm to the top of the backrest. Sold as a set of four.",
        he: "סט של ארבעה כיסאות פינת אוכל Modo מבית Sheepy בגוון שחור מט, תוצרת ישראל. רגלי מתכת דקות צבועות בתנור, מושב פורניר אלון ומשענת ראטן טבעי במסגרת פורניר. רוחב 43 ס\"מ, עומק 45 ס\"מ, גובה מושב 47 ס\"מ וגובה משענת 84 ס\"מ. נמכרים כסט של ארבעה."
      }
    },
    {
      id: "kitchen-island-vadholma",
      category: "dining",
      status: "available",
      price: 1000,
      paid: 3395,
      images: ["images/kitchen-island-vadholma.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "listing", url: "https://www.ikea.com/nl/en/p/vadholma-kitchen-island-black-oak-20359154/" },
      title: { en: "VADHOLMA kitchen island", he: "אי למטבח VADHOLMA" },
      size: { en: "126 x 79 cm, 90 cm high", he: "126x79 ס\"מ, גובה 90 ס\"מ" },
      desc: {
        en: "IKEA VADHOLMA kitchen island in black with a thick oak butcher-block top, 126 x 79 cm and 90 cm high. Open shelves underneath for storage and room to sit along one side. The bar stools in the photo are sold separately.",
        he: "אי למטבח VADHOLMA מאיקאה בשחור עם משטח בוצ'ר עבה מעץ אלון, 126x79 ס\"מ וגובה 90 ס\"מ. מדפים פתוחים מתחת לאחסון ומקום ישיבה לאורך צד אחד. כיסאות הבר שבתמונה נמכרים בנפרד."
      }
    },
    {
      id: "bar-stools",
      category: "dining",
      status: "available",
      price: 400,
      images: ["images/bar-stools.jpg"],
      store: { en: "Kaza", he: "קאזה" },
      link: { kind: "store", url: "https://www.kaza.co.il/" },
      title: { en: "2 bar stools, matte black", he: "2 כיסאות בר, שחור מט" },
      size: { en: "Set of 2", he: "סט של 2" },
      desc: {
        en: "Pair of matte black bar stools from Kaza with a curved backrest and a footrest. The right height for a kitchen island.",
        he: "זוג כיסאות בר בשחור מט מבית קאזה עם משענת גב מעוגלת ומשענת רגליים. בגובה שמתאים לאי מטבח."
      }
    },
    {
      id: "desk-keisar",
      category: "bedroom",
      status: "available",
      price: 1000,
      paid: 2199,
      images: ["images/desk-keisar.jpg"],
      store: { en: "HTZone", he: "HTZone" },
      link: { kind: "listing", url: "https://www.htzone.co.il/item/92710/%D7%A9%D7%95%D7%9C%D7%97%D7%9F-%D7%97%D7%A9%D7%9E%D7%9C%D7%99-%D7%97%D7%93-%D7%9E%D7%A0%D7%95%D7%A2%D7%99---%D7%93%D7%92%D7%9D-%D7%A1%D7%99%D7%A0%D7%92%D7%9C-%D7%9E%D7%91%D7%99%D7%AA-KEISAR-%D7%A7%D7%99%D7%A1%D7%A8/" },
      title: { en: "Keisar electric standing desk", he: "שולחן עמידה חשמלי קיסר" },
      size: { en: "Height adjusts 65 to 130 cm", he: "גובה מתכוונן 65 עד 130 ס\"מ" },
      desc: {
        en: "Keisar electric sit-stand desk (single motor) from HTZone. Height adjusts from 65 to 130 cm at the push of a button, with four memory presets, a digital height display and a USB charging port. Sturdy metal legs, carries up to 70 kg. Oak-look top on a white frame, as in the photo. The monitor and lamp in the photo are sold separately.",
        he: "שולחן עמידה חשמלי חד מנועי של קיסר (KEISAR), נרכש ב-HTZone. גובה מתכוונן בלחיצת כפתור מ-65 עד 130 ס\"מ, עם ארבעה זיכרונות גובה, צג דיגיטלי ושקע USB להטענה. רגלי מתכת יציבות, נושא עד 70 ק\"ג. פלטה במראה אלון על שלד לבן, כמו בתמונה. המסך והמנורה שבתמונה נמכרים בנפרד."
      }
    },
    {
      id: "bed-frame-organic",
      category: "bedroom",
      status: "available",
      price: 500,
      paid: 979,
      images: ["images/bed-frame-organic.jpg", "images/bedroom-bed.jpg"],
      store: { en: "Organic Bed", he: "Organic Bed" },
      link: { kind: "listing", url: "https://organicbed.co.il/product/%D7%91%D7%A1%D7%99%D7%A1-%D7%9E%D7%99%D7%98%D7%94-%D7%A2%D7%9D-%D7%9E%D7%A1%D7%92%D7%A8%D7%AA-%D7%A7%D7%93%D7%9E%D7%99%D7%AA-%D7%95%D7%9E%D7%A9%D7%A2%D7%A0%D7%AA-%D7%92%D7%91-%D7%A0%D7%9E%D7%95%D7%9B/" },
      title: { en: "Pine bed frame, 160 x 190", he: "בסיס מיטה מעץ אורן, 160x190" },
      size: { en: "For a 160 x 190 cm mattress, 26 cm high", he: "למזרן 160x190 ס\"מ, גובה 26 ס\"מ" },
      desc: {
        en: "Bed base from Organic Bed in 100% natural solid pine, for a 160 x 190 cm mattress. Low profile at 26 cm high, with a front frame that keeps the mattress in place and a low headboard, 80 cm high.",
        he: "בסיס מיטה מבית Organic Bed מעץ אורן מלא 100% טבעי, למזרן 160x190 ס\"מ. בסיס נמוך בגובה 26 ס\"מ, עם מסגרת קדמית שמחזיקה את המזרן במקום ומשענת גב נמוכה בגובה 80 ס\"מ."
      }
    },
    {
      id: "mattress-cool-master",
      category: "bedroom",
      status: "available",
      price: 3500,
      paid: 5390,
      images: ["images/mattress-cool-master.jpg", "images/bedroom-bed.jpg"],
      store: { en: "Dr. Gav", he: "ד\"ר גב" },
      link: { kind: "listing", url: "https://www.dr-gav.co.il/0328daa4" },
      title: { en: "The Cool Master mattress, 160 x 190", he: "מזרן THE COOL MASTER, 160x190" },
      size: { en: "160 x 190 cm, 30 cm thick, barely used", he: "160x190 ס\"מ, עובי 30 ס\"מ, כמעט לא בשימוש" },
      desc: {
        en: "Barely used, bought in September. Dr. Gav The Cool Master double mattress, 160 x 190 cm and 30 cm thick. Pocket springs with seven comfort zones, a Eurotop layer of gel latex and cooling visco foam, and an anti-allergenic cover with a cooling effect. Medium firmness.",
        he: "כמעט לא בשימוש, נקנה בספטמבר. מזרן זוגי THE COOL MASTER של ד\"ר גב, 160x190 ס\"מ ובעובי 30 ס\"מ. מערכת קפיצים מבודדים עם 7 אזורי נוחות, שכבת יורוטופ מלטקס ג'ל וויסקו COOL, ובד עליון אנטי אלרגני עם אפקט קירור. דרגת קושי בינונית."
      }
    },
    {
      id: "nightstands",
      category: "bedroom",
      status: "available",
      price: 200,
      images: ["images/nightstands.jpg", "images/bedroom-nightstands.jpg"],
      store: null,
      link: null,
      title: { en: "2 nightstands, oak and white", he: "2 שידות לילה, אלון ולבן" },
      size: { en: "Set of 2", he: "סט של 2" },
      desc: {
        en: "Pair of oak nightstands, each with two white drawers and tapered wooden legs.",
        he: "זוג שידות לילה מעץ אלון, בכל אחת שתי מגירות לבנות ורגלי עץ מחודדות."
      }
    },
    {
      id: "office-chair",
      category: "bedroom",
      status: "available",
      price: 200,
      images: ["images/office-chair.jpg"],
      store: { en: "Waxman", he: "וקסמן" },
      link: null,
      title: { en: "Mesh office chair, black", he: "כיסא משרדי עם גב רשת, שחור" },
      size: { en: "Mesh back, on wheels", he: "גב רשת, על גלגלים" },
      desc: {
        en: "Office chair with a mesh back, padded seat, adjustable armrests and a chrome base on wheels. Bought at Waxman.",
        he: "כיסא משרדי עם גב רשת, מושב מרופד, ידיות מתכווננות ובסיס כרום על גלגלים. נקנה בווקסמן."
      }
    },
    {
      id: "drawers-white",
      category: "bedroom",
      status: "available",
      price: 150,
      images: ["images/drawers-white.jpg"],
      store: null,
      link: null,
      title: { en: "White 3-drawer unit", he: "יחידת 3 מגירות לבנה" },
      size: { en: "Three drawers", he: "שלוש מגירות" },
      desc: {
        en: "Compact white drawer unit with three deep drawers and cut-out handles. Fits beside a desk.",
        he: "יחידת מגירות לבנה וקומפקטית עם שלוש מגירות עמוקות וידיות שקועות. מתאימה לצד שולחן עבודה."
      }
    },
    {
      id: "dishwasher-luxor",
      category: "appliances",
      status: "available",
      price: 350,
      paid: 944,
      images: ["images/dishwasher-luxor.jpg"],
      store: null,
      link: null,
      title: { en: "Luxor countertop dishwasher", he: "מדיח כלים שולחני Luxor" },
      size: { en: "6 place settings, 8 litres per wash", he: "6 מערכות כלים, 8 ליטר להדחה" },
      desc: {
        en: "Luxor Premium DW-6 countertop dishwasher. Holds six place settings and uses about 8 litres of water per wash. It sits on the counter, so it suits a small kitchen or a rental with no built-in dishwasher. Stainless steel interior with a cutlery basket.",
        he: "מדיח כלים שולחני Luxor Premium DW-6. מתאים לשש מערכות כלים וצורך כ-8 ליטר מים להדחה. מונח על השיש, ולכן מתאים למטבח קטן או לדירה שכורה ללא מדיח מובנה. פנים נירוסטה עם סל לסכו\"ם."
      }
    },
    {
      id: "toaster-oven-sauter",
      category: "appliances",
      status: "available",
      price: 300,
      paid: 649,
      images: ["images/toaster-oven-sauter.jpg"],
      store: { en: "Sauter", he: "סאוטר" },
      link: { kind: "listing", url: "https://sauter.co.il/product/%D7%98%D7%95%D7%A1%D7%98%D7%A8-%D7%90%D7%95%D7%91%D7%9F-36-%D7%9C-%D7%93%D7%99%D7%92%D7%99%D7%98%D7%9C%D7%99-%D7%93%D7%92%D7%9D-toc360/" },
      title: { en: "Sauter digital toaster oven", he: "טוסטר אובן דיגיטלי Sauter" },
      size: { en: "36 litres", he: "36 ליטר" },
      desc: {
        en: "Sauter TOC360 digital toaster oven in black, 36 litres. Digital display, three control dials and two racks. A proper oven for a kitchen without a built-in one.",
        he: "טוסטר אובן דיגיטלי Sauter TOC360 בצבע שחור, 36 ליטר. צג דיגיטלי, שלושה כפתורי שליטה ושתי רשתות. תנור של ממש למטבח בלי תנור בנוי."
      }
    },
    {
      id: "tv-samsung",
      category: "appliances",
      status: "available",
      price: 350,
      images: ["images/tv-samsung.jpg"],
      store: null,
      link: null,
      title: { en: "Samsung 43-inch TV", he: "טלוויזיה Samsung 43 אינץ'" },
      size: { en: "43 inch, wall mount included", he: "43 אינץ', כולל מתקן תלייה" },
      desc: {
        en: "Samsung 43-inch flat-screen TV, currently mounted on the wall. The wall mount is included.",
        he: "טלוויזיה שטוחה Samsung בגודל 43 אינץ', כרגע תלויה על הקיר. מתקן התלייה לקיר כלול."
      }
    },
    {
      id: "nespresso-essenza-mini",
      category: "appliances",
      status: "available",
      price: 300,
      images: ["images/nespresso-essenza-mini.jpg"],
      store: { en: "Nespresso", he: "נספרסו" },
      link: { kind: "listing", url: "https://www.nespresso.com/il/en/orders/machines/original/essenza-mini-black" },
      title: { en: "Nespresso Essenza Mini, black", he: "מכונת קפה Nespresso Essenza Mini, שחור" },
      size: { en: "8.4 wide, 33 high, 20.4 cm deep", he: "רוחב 8.4, גובה 33, עומק 20.4 ס\"מ" },
      desc: {
        en: "Nespresso Essenza Mini (C30) in black, the smallest Nespresso machine, for Original capsules. Makes espresso and lungo, heats up in 25 seconds and switches itself off after 9 minutes. 0.6 litre water tank.",
        he: "מכונת קפה Nespresso Essenza Mini (C30) בשחור, המכונה הקטנה ביותר של נספרסו, לקפסולות Original. מכינה אספרסו ולונגו, מתחממת ב-25 שניות ונכבית אוטומטית אחרי 9 דקות. מיכל מים של 0.6 ליטר."
      }
    },
    {
      id: "grill-ninja-eg203",
      category: "appliances",
      status: "available",
      price: 300,
      paid: 713,
      images: ["images/grill-ninja-eg203.jpg"],
      store: { en: "Ninja", he: "נינג'ה" },
      link: { kind: "listing", url: "https://www.bug.co.il/brand/ninja/eg203" },
      title: { en: "Ninja Foodi electric grill", he: "גריל חשמלי Ninja Foodi" },
      size: { en: "Model EG203, 6 cooking programs", he: "דגם EG203, 6 תוכניות בישול" },
      desc: {
        en: "Ninja Foodi electric grill, model EG203 (second generation). Indoor grilling with smoke-reducing technology and precise temperature control, six cooking programs and four grill levels.",
        he: "גריל חשמלי Ninja Foodi דגם EG203 דור 2. צלייה בתוך הבית עם טכנולוגיה למזעור עשן ובקרת טמפרטורה מדויקת, 6 תוכניות בישול ו-4 דרגות צלייה."
      }
    },
    {
      id: "blender-nutri-ninja",
      category: "appliances",
      status: "available",
      price: 250,
      paid: 549,
      images: ["images/blender-nutri-ninja.jpg"],
      store: { en: "Ninja", he: "נינג'ה" },
      link: { kind: "listing", url: "https://www.bug.co.il/brand/ninja/auto/iq/bn503" },
      title: { en: "Nutri Ninja Auto-iQ blender", he: "בלנדר Nutri Ninja Auto-iQ" },
      size: { en: "1000 W", he: "1000W" },
      desc: {
        en: "Nutri Ninja Auto-iQ blender, 1000 W, strong enough to crush ice and frozen fruit. Two Auto-iQ programs run at one touch. Good for shakes and smoothies, spreads and sauces.",
        he: "בלנדר Nutri Ninja Auto-iQ בהספק 1000W, חזק מספיק לריסוק קרח ופירות קפואים. שתי תוכניות Auto-iQ בלחיצה אחת. מתאים לשייקים, ממרחים ורטבים."
      }
    },
    {
      id: "fridge-electra",
      category: "appliances",
      status: "available",
      price: 1200,
      images: ["images/fridge-electra.jpg", "images/fridge-electra-open.jpg"],
      store: { en: "Electra", he: "אלקטרה" },
      link: null,
      title: { en: "Electra fridge with top freezer, black glass", he: "מקרר Electra עם מקפיא עליון, זכוכית שחורה" },
      size: { en: "Top freezer, No Frost", he: "מקפיא עליון, No Frost" },
      desc: {
        en: "No Frost fridge with a top freezer, black glass doors and a touch display on the door.",
        he: "מקרר No Frost עם מקפיא עליון, דלתות זכוכית שחורה ותצוגת מגע על הדלת."
      }
    },
    {
      id: "monitor-dell",
      category: "appliances",
      status: "available",
      price: 500,
      images: ["images/monitor-dell.jpg"],
      store: { en: "Dell", he: "Dell" },
      link: { kind: "listing", url: "https://ksp.co.il/web/item/309322" },
      title: { en: "Dell 24-inch monitor with USB-C", he: "מסך Dell 24 אינץ' עם USB-C" },
      size: { en: "24 inch, USB-C charging", he: "24 אינץ', טעינת USB-C" },
      desc: {
        en: "Dell 24-inch monitor with USB-C charging, slim bezels and a height-adjustable stand.",
        he: "מסך Dell בגודל 24 אינץ' עם טעינת USB-C, מסגרת דקה ומעמד מתכוונן לגובה."
      }
    },
    {
      id: "hob-normande",
      category: "appliances",
      status: "available",
      price: 150,
      images: ["images/hob-normande.jpg"],
      store: { en: "Normande", he: "נורמנדה" },
      link: null,
      title: { en: "Normande double countertop hob", he: "כיריים שולחניות כפולות Normande" },
      size: { en: "Two cooking zones", he: "שני אזורי בישול" },
      desc: {
        en: "Two-zone countertop hob in black glass with touch controls. Plugs into a regular socket.",
        he: "כיריים שולחניות עם שני אזורי בישול, זכוכית שחורה ופקדי מגע. מתחברות לשקע רגיל."
      }
    },
    {
      id: "vacuum-xiaomi",
      category: "appliances",
      status: "available",
      price: 150,
      images: ["images/vacuum-xiaomi.jpg"],
      store: { en: "Xiaomi", he: "שיאומי" },
      link: null,
      title: { en: "Xiaomi cordless stick vacuum", he: "שואב אבק אלחוטי Xiaomi" },
      size: { en: "Cordless, with wall dock", he: "אלחוטי, עם מתקן לקיר" },
      desc: {
        en: "Cordless stick vacuum with a wall dock. Used, in good working order.",
        he: "שואב אבק אלחוטי עם מתקן תלייה לקיר. משומש, במצב עבודה טוב."
      }
    },
    {
      id: "heater-westin",
      category: "appliances",
      status: "available",
      price: 150,
      images: ["images/heater-westin.jpg"],
      store: { en: "Home Center", he: "הום סנטר" },
      link: null,
      title: { en: "Westin tower heater", he: "מפזר חום עמוד Westin" },
      size: { en: "Tower heater, touch controls", he: "מפזר חום עמוד, פקדי מגע" },
      desc: {
        en: "Westin ceramic tower heater with touch controls. Compact and quick to warm a room. Bought at Home Center.",
        he: "מפזר חום קרמי Westin בצורת עמוד עם פקדי מגע. קומפקטי ומחמם חדר במהירות. נקנה בהום סנטר."
      }
    },
    {
      id: "sodastream",
      category: "appliances",
      status: "available",
      price: 100,
      images: ["images/sodastream.jpg"],
      store: { en: "SodaStream", he: "סודהסטרים" },
      link: null,
      title: { en: "SodaStream sparkling water maker, black", he: "מכשיר סודה SodaStream, שחור" },
      size: { en: "With bottle and gas cylinder", he: "כולל בקבוק ובלון גז" },
      desc: {
        en: "Black SodaStream sparkling water maker. Works without electricity. Comes with a bottle and a partly used gas cylinder.",
        he: "מכשיר סודה SodaStream בצבע שחור. עובד ללא חשמל. כולל בקבוק ובלון גז בשימוש חלקי."
      }
    },
    {
      id: "microwave-electra",
      category: "appliances",
      status: "available",
      price: 100,
      images: ["images/microwave-electra.jpg"],
      store: { en: "Electra", he: "אלקטרה" },
      link: null,
      title: { en: "Electra microwave", he: "מיקרוגל Electra" },
      size: { en: "Two dials", he: "שני כפתורים" },
      desc: {
        en: "Compact microwave with two mechanical dials for power and time.",
        he: "מיקרוגל קומפקטי עם שני כפתורים מכניים לעוצמה ולזמן."
      }
    },
    {
      id: "kettle-kitchenchef",
      category: "appliances",
      status: "available",
      price: 50,
      images: ["images/kettle-kitchenchef.jpg"],
      store: { en: "KitchenChef", he: "KitchenChef" },
      link: null,
      title: { en: "KitchenChef glass kettle, 1.8 L", he: "קומקום זכוכית KitchenChef, 1.8 ליטר" },
      size: { en: "1.8 litres", he: "1.8 ליטר" },
      desc: {
        en: "Electric kettle in glass and stainless steel, 1.8 litres.",
        he: "קומקום חשמלי מזכוכית ונירוסטה, 1.8 ליטר."
      }
    },
    {
      id: "steam-iron",
      category: "appliances",
      status: "available",
      price: 50,
      images: ["images/steam-iron.jpg"],
      store: null,
      link: null,
      title: { en: "Russell Hobbs steam iron", he: "מגהץ אדים Russell Hobbs" },
      size: { en: "Steam, spray and steam boost", he: "אדים, התזה ומכת אדים" },
      desc: {
        en: "Steam iron with a water spray and a steam boost.",
        he: "מגהץ אדים עם התזת מים ומכת אדים."
      }
    },
    {
      id: "sensibo-sky",
      category: "appliances",
      status: "available",
      price: 200,
      images: ["images/sensibo-sky.jpg"],
      store: { en: "Sensibo", he: "Sensibo" },
      link: null,
      title: { en: "2 Sensibo Sky smart AC controllers", he: "2 בקרי מזגן חכמים Sensibo Sky" },
      size: { en: "Set of 2, with cables and plugs", he: "סט של 2, עם כבלים ומטענים" },
      desc: {
        en: "Two Sensibo Sky smart AC controllers, one dark grey and one white, each with its USB cable and wall plug. Turns any air conditioner with a remote into a smart one: control it from your phone, set schedules and use voice assistants.",
        he: "שני בקרי מזגן חכמים Sensibo Sky, אחד אפור כהה ואחד לבן, כל אחד עם כבל USB ומטען לקיר. הופך כל מזגן עם שלט למזגן חכם: שליטה מהטלפון, תזמונים ועוזרות קוליות."
      }
    },
    {
      id: "lamp-meshi",
      category: "lighting",
      status: "available",
      price: 150,
      paid: 363.5,
      images: ["images/lamp-meshi.jpg"],
      store: { en: "Machsanei Teura", he: "מחסני תאורה" },
      link: { kind: "store", url: "https://www.lighting.co.il/" },
      title: { en: "Meshi floor lamp", he: "מנורת עמידה משי" },
      size: { en: "Three globe lights", he: "שלושה גופי תאורה" },
      desc: {
        en: "Meshi floor lamp from Machsanei Teura: a slim gold-tone stem with three round globe lights. Gives a warm glow in a living room or a reading corner.",
        he: "מנורת עמידה משי ממחסני תאורה: מוט דק בגוון זהב עם שלושה גופי תאורה עגולים. נותנת אור חמים לסלון או לפינת קריאה."
      }
    },
    {
      id: "lamp-fado",
      category: "lighting",
      status: "available",
      price: 50,
      images: ["images/lamp-fado.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "FADO glass globe table lamp", he: "מנורת שולחן כדור זכוכית FADO" },
      size: { en: "25 cm glass globe", he: "כדור זכוכית בקוטר 25 ס\"מ" },
      desc: {
        en: "IKEA FADO table lamp, 25 cm: a globe of grey-tinted clear glass on a black base. Gives soft, cosy mood lighting on a shelf or a sideboard.",
        he: "מנורת שולחן FADO מאיקאה, 25 ס\"מ: כדור זכוכית שקופה בגוון אפור על בסיס שחור. נותנת תאורת אווירה רכה ונעימה על מדף או שידה."
      }
    },
    {
      id: "bedside-lamps",
      category: "lighting",
      status: "available",
      price: 200,
      images: ["images/bedside-lamps.jpg", "images/bedroom-nightstands.jpg"],
      store: null,
      link: null,
      title: { en: "2 bedside lamps, black and brass", he: "2 מנורות לילה, שחור ופליז" },
      size: { en: "Set of 2", he: "סט של 2" },
      desc: {
        en: "Pair of adjustable table lamps with a matte black shade, brass details and a white marble base.",
        he: "זוג מנורות שולחן מתכווננות עם אהיל שחור מט, פרטי פליז ובסיס שיש לבן."
      }
    },
    {
      id: "floor-lamp-dome",
      category: "lighting",
      status: "available",
      price: 150,
      images: ["images/floor-lamp-dome.jpg"],
      store: { en: "Machsanei Teura", he: "מחסני תאורה" },
      link: { kind: "store", url: "https://www.lighting.co.il/" },
      title: { en: "Brass floor lamp with black dome shade", he: "מנורת עמידה בגוון פליז עם אהיל כיפה שחור" },
      size: { en: "Floor lamp", he: "מנורת עמידה" },
      desc: {
        en: "Slim floor lamp in a brushed brass finish with a matte black dome shade. Gives a warm, downward light. Bought at Machsanei Teura.",
        he: "מנורת עמידה דקה בגימור פליז מוברש עם אהיל כיפה בשחור מט. נותנת אור חם כלפי מטה. נקנה במחסני תאורה."
      }
    },
    {
      id: "lamp-mushroom",
      category: "lighting",
      status: "available",
      price: 100,
      images: ["images/lamp-mushroom.jpg"],
      store: { en: "Machsanei Teura", he: "מחסני תאורה" },
      link: { kind: "store", url: "https://www.lighting.co.il/" },
      title: { en: "Brass table lamp with black dome shade", he: "מנורת שולחן בגוון פליז עם אהיל כיפה שחור" },
      size: { en: "Table lamp, pull-chain switch", he: "מנורת שולחן, מתג שרשרת" },
      desc: {
        en: "Small table lamp with a brushed brass base, a matte black dome shade and a pull-chain switch. Bought at Machsanei Teura.",
        he: "מנורת שולחן קטנה עם בסיס פליז מוברש, אהיל כיפה בשחור מט ומתג שרשרת. נקנה במחסני תאורה."
      }
    },
    {
      id: "garden-set-tarno",
      category: "outdoor",
      status: "available",
      price: 150,
      paid: 395,
      images: ["images/garden-set-tarno.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "listing", url: "https://www.ikea.com/il/he/p/taernoe-table-2-chairs-outdoor-black-light-brown-stained-s69898415/" },
      title: { en: "TÄRNÖ balcony table and 2 chairs", he: "שולחן ושני כיסאות למרפסת TÄRNÖ" },
      size: { en: "Table and 2 chairs, all fold flat", he: "שולחן ושני כיסאות, הכול מתקפל" },
      desc: {
        en: "IKEA TÄRNÖ outdoor set: one table and two chairs in black steel with light brown stained acacia wood. Everything folds flat, so it is ideal for a balcony or a small garden corner.",
        he: "סט TÄRNÖ מאיקאה למרפסת או לגינה: שולחן ושני כיסאות מפלדה שחורה ועץ שיטה בגוון חום בהיר. הכול מתקפל ונשמר בקלות, מושלם למרפסת או לפינה קטנה בגינה."
      }
    },
    {
      id: "outdoor-sofa-set",
      category: "outdoor",
      status: "available",
      price: 500,
      images: ["images/outdoor-sofa-set.jpg"],
      store: null,
      link: null,
      title: { en: "Outdoor corner sofa with 2 tables", he: "ספה פינתית למרפסת עם 2 שולחנות" },
      size: { en: "Sofa, cushions and 2 tables", he: "ספה, כריות ו-2 שולחנות" },
      desc: {
        en: "L-shaped outdoor sofa with a dark grey frame and light grey seat and back cushions. Comes with two matching slatted tables, one low and one tall, that nest together.",
        he: "ספה פינתית למרפסת עם שלד אפור כהה וכריות מושב וגב באפור בהיר. כולל שני שולחנות תואמים, נמוך וגבוה, שנכנסים אחד מתחת לשני."
      }
    },
    {
      id: "patio-umbrella",
      category: "outdoor",
      status: "available",
      price: 150,
      images: ["images/patio-umbrella.jpg"],
      store: { en: "Ace", he: "אייס" },
      link: null,
      title: { en: "Patio umbrella with base", he: "שמשייה למרפסת עם בסיס" },
      size: { en: "Base included", he: "כולל בסיס" },
      desc: {
        en: "Dark grey patio umbrella with a crank handle. Weighted base included. Bought at Ace.",
        he: "שמשייה אפורה כהה למרפסת עם ידית פתיחה. כולל בסיס כבד. נקנה באייס."
      }
    },
    {
      id: "shelf-bamboo",
      category: "bath",
      status: "available",
      price: 100,
      images: ["images/shelf-bamboo.jpg"],
      store: null,
      link: null,
      title: { en: "Bamboo shelf unit", he: "כוננית במבוק" },
      size: { en: "4 shelves", he: "4 מדפים" },
      desc: {
        en: "Narrow shelf unit with a bamboo frame and four white slatted shelves. Works well in a bathroom for towels and toiletries, or anywhere that needs slim storage.",
        he: "כוננית צרה עם מסגרת במבוק וארבעה מדפי שלבים לבנים. מתאימה לחדר אמבטיה למגבות ולמוצרי טיפוח, או לכל מקום שצריך בו אחסון צר."
      }
    },
    {
      id: "bath-cabinet",
      category: "bath",
      status: "available",
      price: 150,
      images: ["images/bath-cabinet.jpg", "images/bath-cabinet-open.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Tall bathroom cabinet with mirror door", he: "ארון אמבטיה גבוה עם דלת מראה" },
      size: { en: "Mirror door, shelves inside", he: "דלת מראה, מדפים בפנים" },
      desc: {
        en: "Slim white high cabinet with a full-length mirror door and shelves inside. Contents not included. Bought at IKEA.",
        he: "ארון גבוה וצר בלבן עם דלת מראה לכל הגובה ומדפים בפנים. התכולה אינה כלולה. נקנה באיקאה."
      }
    },
    {
      id: "laundry-basket",
      category: "bath",
      status: "available",
      price: 50,
      images: ["images/laundry-basket.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "BRANÄS rattan laundry basket with lid", he: "סל כביסה מראטן עם מכסה BRANÄS" },
      size: { en: "Lid and fabric liner", he: "מכסה ובטנת בד" },
      desc: {
        en: "IKEA BRANÄS laundry basket in woven rattan with a lid and a removable fabric liner.",
        he: "סל כביסה BRANÄS מאיקאה, קלוע מראטן, עם מכסה ובטנת בד נשלפת."
      }
    },
    {
      id: "drying-rack",
      category: "bath",
      status: "available",
      price: 20,
      images: ["images/drying-rack.jpg"],
      store: null,
      link: null,
      title: { en: "Folding drying rack, white", he: "מתקן ייבוש כביסה מתקפל, לבן" },
      size: { en: "Folds flat", he: "מתקפל" },
      desc: {
        en: "Lightweight white drying rack that folds flat for storage.",
        he: "מתקן ייבוש לבן וקל שמתקפל לאחסון שטוח."
      }
    },
    {
      id: "toilet-roll-stand",
      category: "bath",
      status: "available",
      price: 20,
      images: ["images/toilet-roll-stand.jpg"],
      store: null,
      link: null,
      title: { en: "Freestanding toilet roll holder, chrome", he: "מעמד עומד לנייר טואלט, כרום" },
      size: { en: "Freestanding, chrome", he: "עומד, כרום" },
      desc: {
        en: "Freestanding toilet roll holder in chrome with a weighted round base. No drilling needed.",
        he: "מעמד עומד לנייר טואלט מכרום עם בסיס עגול וכבד. ללא צורך בקידוח."
      }
    },
    {
      id: "pots-soltam",
      category: "kitchenware",
      status: "available",
      price: 150,
      images: ["images/pots-soltam.jpg"],
      store: { en: "Soltam", he: "סולתם" },
      link: null,
      title: { en: "2 Soltam pots with glass lids", he: "2 סירי Soltam עם מכסי זכוכית" },
      size: { en: "2 pots with lids", he: "2 סירים עם מכסים" },
      desc: {
        en: "Large and medium pot with a non-stick coating, stainless steel handles and glass lids.",
        he: "סיר גדול וסיר בינוני עם ציפוי נון-סטיק, ידיות נירוסטה ומכסי זכוכית."
      }
    },
    {
      id: "dinner-set",
      category: "kitchenware",
      status: "available",
      price: 150,
      images: ["images/dinner-set.jpg"],
      store: { en: "Fox Home", he: "פוקס הום" },
      link: null,
      title: { en: "Dinnerware set for 4, 12 pieces", he: "סט כלי אוכל ל-4 סועדים, 12 חלקים" },
      size: { en: "12 pieces", he: "12 חלקים" },
      desc: {
        en: "Four dinner plates, four side plates and four bowls in matte speckled cream stoneware. Bought at Fox Home.",
        he: "ארבע צלחות עיקריות, ארבע צלחות קטנות וארבע קערות מקרמיקה בגוון שמנת מט מנוקד. נקנה בפוקס הום."
      }
    },
    {
      id: "cutlery",
      category: "kitchenware",
      status: "available",
      price: 100,
      images: ["images/cutlery.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Stainless steel cutlery set", he: "סט סכו\"ם מנירוסטה" },
      size: { en: "Knives, forks, spoons, teaspoons and steak knives", he: "סכינים, מזלגות, כפות, כפיות וסכיני סטייק" },
      desc: {
        en: "Knives, forks, tablespoons and teaspoons in a matching modern design, plus steak knives with black handles. Bought at IKEA.",
        he: "סכינים, מזלגות, כפות וכפיות בעיצוב מודרני תואם, ובנוסף סכיני סטייק עם ידית שחורה. נקנה באיקאה."
      }
    },
    {
      id: "knives-soltam",
      category: "kitchenware",
      status: "available",
      price: 100,
      images: ["images/knives-soltam.jpg"],
      store: { en: "Soltam", he: "סולתם" },
      link: null,
      title: { en: "3 Soltam kitchen knives", he: "3 סכיני מטבח Soltam" },
      size: { en: "3 knives", he: "3 סכינים" },
      desc: {
        en: "Santoku, utility knife and paring knife in German steel, each made from one piece of steel with a textured handle. The magnetic strip in the photo is not included.",
        he: "סכין סנטוקו, סכין עזר וסכין קילוף מפלדה גרמנית, כל אחת מיקשה אחת עם ידית מחוספסת. הפס המגנטי שבתמונה אינו כלול."
      }
    },
    {
      id: "pans-soltam",
      category: "kitchenware",
      status: "available",
      price: 100,
      images: ["images/pans-soltam.jpg"],
      store: { en: "Soltam", he: "סולתם" },
      link: null,
      title: { en: "2 Soltam non-stick frying pans", he: "2 מחבתות נון-סטיק Soltam" },
      size: { en: "2 pans", he: "2 מחבתות" },
      desc: {
        en: "Two frying pans, large and medium, with a granite-look non-stick coating and stainless steel handles.",
        he: "שתי מחבתות, גדולה ובינונית, עם ציפוי נון-סטיק במראה גרניט וידיות נירוסטה."
      }
    },
    {
      id: "utensils-soltam",
      category: "kitchenware",
      status: "available",
      price: 60,
      images: ["images/utensils-soltam.jpg"],
      store: { en: "Soltam", he: "סולתם" },
      link: null,
      title: { en: "4 Soltam stainless steel utensils", he: "4 כלי בישול והגשה מנירוסטה Soltam" },
      size: { en: "4 pieces", he: "4 חלקים" },
      desc: {
        en: "Slotted spoon, slotted turner, serving spoon and ladle, all in stainless steel with a hanging loop.",
        he: "כף מחוררת, כף הפיכה מחוררת, כף הגשה ומצקת, כולם מנירוסטה עם חור לתלייה."
      }
    },
    {
      id: "wine-glasses",
      category: "kitchenware",
      status: "available",
      price: 50,
      images: ["images/wine-glasses.jpg"],
      store: { en: "Fox Home", he: "פוקס הום" },
      link: null,
      title: { en: "6 wine glasses", he: "6 כוסות יין" },
      size: { en: "Set of 6", he: "סט של 6" },
      desc: {
        en: "Set of six large stemmed wine glasses in clear glass. Bought at Fox Home.",
        he: "סט של שש כוסות יין גדולות על רגל, מזכוכית שקופה. נקנה בפוקס הום."
      }
    },
    {
      id: "glass-mugs",
      category: "kitchenware",
      status: "available",
      price: 50,
      images: ["images/glass-mugs.jpg"],
      store: { en: "Fox Home", he: "פוקס הום" },
      link: null,
      title: { en: "6 glass mugs", he: "6 ספלי זכוכית" },
      size: { en: "Set of 6", he: "סט של 6" },
      desc: {
        en: "Set of six clear glass mugs with a handle, for tea or coffee. Bought at Fox Home.",
        he: "סט של שישה ספלי זכוכית שקופים עם ידית, לתה או לקפה. נקנה בפוקס הום."
      }
    },
    {
      id: "cups-white",
      category: "kitchenware",
      status: "available",
      price: 50,
      images: ["images/cups-white.jpg"],
      store: null,
      link: null,
      title: { en: "2 ceramic cups, white", he: "2 כוסות קרמיקה, לבן" },
      size: { en: "Set of 2", he: "סט של 2" },
      desc: {
        en: "Pair of handle-free stoneware cups with a speckled white glaze and a raw clay base.",
        he: "זוג כוסות קרמיקה ללא ידית בזיגוג לבן מנוקד עם תחתית חשופה."
      }
    },
    {
      id: "cups-mint",
      category: "kitchenware",
      status: "available",
      price: 50,
      images: ["images/cups-mint.jpg"],
      store: null,
      link: null,
      title: { en: "2 ceramic cups, mint", he: "2 כוסות קרמיקה, מנטה" },
      size: { en: "Set of 2", he: "סט של 2" },
      desc: {
        en: "Pair of handle-free stoneware cups with a pale mint glaze and a raw clay base.",
        he: "זוג כוסות קרמיקה ללא ידית בזיגוג מנטה בהיר עם תחתית חשופה."
      }
    },
    {
      id: "glasses-whisky",
      category: "kitchenware",
      status: "available",
      price: 50,
      images: ["images/glasses-whisky.jpg"],
      store: null,
      link: null,
      title: { en: "2 whisky glasses", he: "2 כוסות ויסקי" },
      size: { en: "Set of 2", he: "סט של 2" },
      desc: {
        en: "Pair of heavy glass tumblers with a faceted design.",
        he: "זוג כוסות ויסקי כבדות מזכוכית בעיצוב מצולע."
      }
    },
    {
      id: "kitchen-tools",
      category: "kitchenware",
      status: "available",
      price: 50,
      images: ["images/kitchen-tools.jpg"],
      store: null,
      link: null,
      title: { en: "Kitchen tools bundle, 9 pieces", he: "חבילת כלי מטבח, 9 חלקים" },
      size: { en: "9 pieces", he: "9 חלקים" },
      desc: {
        en: "Tongs, garlic press, milk frother, can opener, corkscrew, potato masher, peeler, silicone spatula and lemon squeezer.",
        he: "מלקחיים, כותש שום, מקציף חלב, פותחן קופסאות, חולץ פקקים, מועך פירה, קולפן, מרית סיליקון ומסחטת לימון."
      }
    },
    {
      id: "baking-dishes",
      category: "kitchenware",
      status: "available",
      price: 50,
      images: ["images/baking-dishes.jpg"],
      store: { en: "Golf & Co", he: "גולף אנד קו" },
      link: null,
      title: { en: "2 white ceramic baking dishes", he: "2 תבניות אפייה מקרמיקה לבנה" },
      size: { en: "2 dishes", he: "2 תבניות" },
      desc: {
        en: "Two rectangular oven dishes with handles, large and medium, that stack. Bought at Golf & Co.",
        he: "שתי תבניות מלבניות לתנור עם ידיות, גדולה ובינונית, שנכנסות זו בזו. נקנה בגולף אנד קו."
      }
    },
    {
      id: "bowls-small",
      category: "kitchenware",
      status: "available",
      price: 50,
      images: ["images/bowls-small.jpg"],
      store: null,
      link: null,
      title: { en: "4 small ceramic bowls", he: "4 קערות קרמיקה קטנות" },
      size: { en: "Set of 4", he: "סט של 4" },
      desc: {
        en: "Four small stoneware bowls, each with a different glaze in green, black, grey and brown tones.",
        he: "ארבע קערות קרמיקה קטנות, כל אחת בזיגוג אחר בגווני ירוק, שחור, אפור וחום."
      }
    },
    {
      id: "boards-soltam",
      category: "kitchenware",
      status: "available",
      price: 40,
      images: ["images/boards-soltam.jpg"],
      store: { en: "Soltam", he: "סולתם" },
      link: null,
      title: { en: "2 Soltam bamboo cutting boards", he: "2 קרשי חיתוך מבמבוק Soltam" },
      size: { en: "2 boards", he: "2 קרשים" },
      desc: {
        en: "Two bamboo cutting boards, large and medium.",
        he: "שני קרשי חיתוך מבמבוק, גדול ובינוני."
      }
    },
    {
      id: "glass-tumblers",
      category: "kitchenware",
      status: "available",
      price: 40,
      images: ["images/glass-tumblers.jpg"],
      store: { en: "Fox Home", he: "פוקס הום" },
      link: null,
      title: { en: "6 glass tumblers", he: "6 כוסות זכוכית" },
      size: { en: "Set of 6", he: "סט של 6" },
      desc: {
        en: "Set of six thin clear glass tumblers for water or wine. Bought at Fox Home.",
        he: "סט של שש כוסות זכוכית דקות ושקופות למים או ליין. נקנה בפוקס הום."
      }
    },
    {
      id: "colander",
      category: "kitchenware",
      status: "available",
      price: 25,
      images: ["images/colander.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Cream enamel colander", he: "מסננת אמייל בצבע שמנת" },
      size: { en: "Enamel, on a foot", he: "אמייל, על רגל" },
      desc: {
        en: "Footed enamel colander in cream with a dark rim and two handles. Bought at IKEA.",
        he: "מסננת אמייל על רגל, בצבע שמנת עם שוליים כהים ושתי ידיות. נקנה באיקאה."
      }
    },
    {
      id: "pan-granite",
      category: "kitchenware",
      status: "available",
      price: 25,
      images: ["images/pan-granite.jpg"],
      store: null,
      link: null,
      title: { en: "Granite-coated frying pan", he: "מחבת בציפוי גרניט" },
      size: { en: "Non-stick", he: "נון-סטיק" },
      desc: {
        en: "Grey non-stick frying pan with a stone-look coating and a black handle.",
        he: "מחבת נון-סטיק אפורה בציפוי במראה אבן עם ידית שחורה."
      }
    },
    {
      id: "bowls-nesting",
      category: "kitchenware",
      status: "available",
      price: 25,
      images: ["images/bowls-nesting.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "5 nesting mixing bowls with lids", he: "5 קערות ערבוב עם מכסים" },
      size: { en: "5 bowls, 5 lids", he: "5 קערות, 5 מכסים" },
      desc: {
        en: "Set of five nesting bowls with matching lids in grey, cream, mint, taupe and yellow. Bought at IKEA.",
        he: "סט של חמש קערות שנכנסות זו בזו, עם מכסים תואמים, באפור, שמנת, מנטה, חום-אפור וצהוב. נקנה באיקאה."
      }
    },
    {
      id: "bowl-green",
      category: "kitchenware",
      status: "available",
      price: 25,
      images: ["images/bowl-green.jpg"],
      store: { en: "H&M Home", he: "H&M Home" },
      link: null,
      title: { en: "Green ceramic serving bowl", he: "קערת הגשה מקרמיקה ירוקה" },
      size: { en: "Ceramic, speckled glaze", he: "קרמיקה, זיגוג מנומר" },
      desc: {
        en: "Large serving bowl with a sea green speckled glaze and a dark rim. Bought at H&M Home.",
        he: "קערת הגשה גדולה בזיגוג ירוק-ים מנומר עם שפה כהה. נקנה ב-H&M Home."
      }
    },
    {
      id: "bowl-white-oval",
      category: "kitchenware",
      status: "available",
      price: 25,
      images: ["images/bowl-white-oval.jpg"],
      store: null,
      link: null,
      title: { en: "White oval serving bowl", he: "קערת הגשה אובלית לבנה" },
      size: { en: "Glossy white", he: "לבן מבריק" },
      desc: {
        en: "Wide, shallow bowl in glossy white with an organic oval shape.",
        he: "קערה רחבה ורדודה בלבן מבריק, בצורה אובלית אורגנית."
      }
    },
    {
      id: "platter-oval",
      category: "kitchenware",
      status: "available",
      price: 25,
      images: ["images/platter-oval.jpg"],
      store: null,
      link: null,
      title: { en: "Oval ceramic serving platter", he: "מגש הגשה אובלי מקרמיקה" },
      size: { en: "Stoneware, speckled glaze", he: "קרמיקה, זיגוג מנוקד" },
      desc: {
        en: "Long oval stoneware platter with a speckled cream and sand glaze.",
        he: "מגש קרמיקה אובלי וארוך בזיגוג מנוקד בגווני שמנת וחול."
      }
    },
    {
      id: "bowl-steel-deep",
      category: "kitchenware",
      status: "available",
      price: 20,
      images: ["images/bowl-steel-deep.jpg"],
      store: null,
      link: null,
      title: { en: "Deep stainless steel mixing bowl", he: "קערת ערבוב עמוקה מנירוסטה" },
      size: { en: "Stainless steel", he: "נירוסטה" },
      desc: {
        en: "Deep mixing bowl in stainless steel.",
        he: "קערת ערבוב עמוקה מנירוסטה."
      }
    },
    {
      id: "bowl-steel-wide",
      category: "kitchenware",
      status: "available",
      price: 20,
      images: ["images/bowl-steel-wide.jpg"],
      store: null,
      link: null,
      title: { en: "Wide stainless steel bowl", he: "קערת נירוסטה רחבה" },
      size: { en: "Stainless steel", he: "נירוסטה" },
      desc: {
        en: "Wide stainless steel bowl for mixing or serving.",
        he: "קערת נירוסטה רחבה לערבוב או להגשה."
      }
    },
    {
      id: "tray-round-hammered",
      category: "kitchenware",
      status: "available",
      price: 100,
      images: ["images/tray-round-hammered.jpg"],
      store: null,
      link: null,
      title: { en: "Round hammered metal tray", he: "מגש עגול ממתכת מרוקעת" },
      size: { en: "Round, hammered finish", he: "עגול, גימור מרוקע" },
      desc: {
        en: "Round serving tray in polished metal with a hammered finish and a raised rim. Works for drinks or as a centrepiece.",
        he: "מגש הגשה עגול ממתכת מבריקה בגימור מרוקע עם שפה מוגבהת. מתאים למשקאות או כמרכז שולחן."
      }
    },
    {
      id: "jar-nespresso",
      category: "kitchenware",
      status: "available",
      price: 50,
      images: ["images/jar-nespresso.jpg"],
      store: { en: "Nespresso", he: "נספרסו" },
      link: { kind: "listing", url: "https://www.nespresso.com/il/he/orders/accessories/original/capsules-dispenser-lume-collection" },
      title: { en: "Nespresso LUME capsule dispenser", he: "מתקן קפסולות LUME של נספרסו" },
      size: { en: "Glass with steel lid", he: "זכוכית עם מכסה נירוסטה" },
      desc: {
        en: "Nespresso LUME capsule dispenser: a rounded clear glass jar with a brushed steel dome lid and a red loop handle. Also works for sugar or sweets.",
        he: "מתקן קפסולות LUME של נספרסו: צנצנת זכוכית מעוגלת עם מכסה כיפה מנירוסטה מוברשת ולולאה אדומה. מתאים גם לסוכר או לממתקים."
      }
    },
    {
      id: "tray-steel-small",
      category: "kitchenware",
      status: "available",
      price: 50,
      images: ["images/tray-steel-small.jpg"],
      store: null,
      link: null,
      title: { en: "Small brushed metal tray", he: "מגש קטן ממתכת מוברשת" },
      size: { en: "Rectangular, with handles", he: "מלבני, עם ידיות" },
      desc: {
        en: "Small rectangular tray in brushed metal with two side handles. Shows light scratches from use.",
        he: "מגש מלבני קטן ממתכת מוברשת עם שתי ידיות צד. יש שריטות קלות משימוש."
      }
    },
    {
      id: "cocktail-shaker",
      category: "kitchenware",
      status: "available",
      price: 40,
      images: ["images/cocktail-shaker.jpg"],
      store: null,
      link: null,
      title: { en: "Cocktail shaker with jigger", he: "שייקר לקוקטיילים עם מדיד" },
      size: { en: "Shaker and jigger", he: "שייקר ומדיד" },
      desc: {
        en: "Three-piece stainless steel cocktail shaker with a built-in strainer and cap, plus a double-sided jigger.",
        he: "שייקר קוקטיילים מנירוסטה בשלושה חלקים עם מסננת מובנית ומכסה, ובנוסף מדיד דו-צדדי (ג'יגר)."
      }
    },
    {
      id: "moka-pot",
      category: "kitchenware",
      status: "available",
      price: 30,
      images: ["images/moka-pot.jpg"],
      store: null,
      link: null,
      title: { en: "Aluminium moka pot", he: "מקינטה מאלומיניום" },
      size: { en: "Aluminium, for the stovetop", he: "אלומיניום, לכיריים" },
      desc: {
        en: "Classic aluminium stovetop moka pot with a black handle. Used, with marks on the outside.",
        he: "מקינטה קלאסית מאלומיניום לכיריים עם ידית שחורה. משומשת, עם סימני שימוש בצד החיצוני."
      }
    },
    {
      id: "glasses-ribbed",
      category: "kitchenware",
      status: "available",
      price: 30,
      images: ["images/glasses-ribbed.jpg"],
      store: null,
      link: null,
      title: { en: "2 low ribbed glasses", he: "2 כוסות זכוכית נמוכות מצולעות" },
      size: { en: "Set of 2", he: "סט של 2" },
      desc: {
        en: "Pair of low, wide glasses with a ribbed pattern. For water, whisky or dessert.",
        he: "זוג כוסות זכוכית נמוכות ורחבות עם דוגמת פסים. למים, לוויסקי או לקינוח."
      }
    },
    {
      id: "plate-blue",
      category: "kitchenware",
      status: "available",
      price: 25,
      images: ["images/plate-blue.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Blue glazed serving plate", he: "צלחת הגשה בזיגוג כחול" },
      size: { en: "Rounded rectangle", he: "מלבן מעוגל" },
      desc: {
        en: "Rounded rectangular stoneware plate with a deep blue speckled glaze and a dark brown rim. Bought at IKEA.",
        he: "צלחת קרמיקה מלבנית עם פינות מעוגלות, בזיגוג כחול עמוק מנוקד ושפה בגוון חום כהה. נקנתה באיקאה."
      }
    },
    {
      id: "plate-white",
      category: "kitchenware",
      status: "available",
      price: 25,
      images: ["images/plate-white.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "White glazed serving plate", he: "צלחת הגשה בזיגוג לבן" },
      size: { en: "Rounded rectangle", he: "מלבן מעוגל" },
      desc: {
        en: "Rounded rectangular stoneware plate with a matte off-white glaze and a dark rim. Bought at IKEA.",
        he: "צלחת קרמיקה מלבנית עם פינות מעוגלות, בזיגוג לבן שבור מט ושפה כהה. נקנתה באיקאה."
      }
    },
    {
      id: "baking-dish-blue",
      category: "kitchenware",
      status: "available",
      price: 25,
      images: ["images/baking-dish-blue.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Blue ceramic baking dish", he: "תבנית קרמיקה כחולה לתנור" },
      size: { en: "Rectangular, ceramic", he: "מלבנית, קרמיקה" },
      desc: {
        en: "Rectangular ceramic oven dish with rounded corners in a glossy blue glaze. Bought at IKEA.",
        he: "תבנית קרמיקה מלבנית לתנור עם פינות מעוגלות, בזיגוג כחול מבריק. נקנתה באיקאה."
      }
    },
    {
      id: "dish-glass-oven",
      category: "kitchenware",
      status: "available",
      price: 25,
      images: ["images/dish-glass-oven.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Glass oven dish", he: "תבנית זכוכית לתנור" },
      size: { en: "Rectangular, glass", he: "מלבנית, זכוכית" },
      desc: {
        en: "Rectangular oven dish in heat-resistant glass. Bought at IKEA.",
        he: "תבנית מלבנית לתנור מזכוכית עמידה בחום. נקנתה באיקאה."
      }
    },
    {
      id: "french-press",
      category: "kitchenware",
      status: "available",
      price: 20,
      images: ["images/french-press.jpg"],
      store: null,
      link: null,
      title: { en: "Glass French press", he: "פרנץ' פרס מזכוכית" },
      size: { en: "Glass and chrome", he: "זכוכית וכרום" },
      desc: {
        en: "French press coffee maker in glass with a chrome frame, a chrome lid and plunger, and a black handle.",
        he: "פרנץ' פרס להכנת קפה מזכוכית עם מסגרת כרום, מכסה ובוכנה מכרום וידית שחורה."
      }
    },
    {
      id: "jar-square-bamboo",
      category: "kitchenware",
      status: "available",
      price: 15,
      images: ["images/jar-square-bamboo.jpg"],
      store: null,
      link: null,
      title: { en: "Square glass jar with bamboo lid", he: "צנצנת זכוכית מרובעת עם מכסה במבוק" },
      size: { en: "3 available, price is per jar", he: "3 יחידות, המחיר לצנצנת" },
      desc: {
        en: "Tall square storage jar in clear glass with a bamboo lid. Good for pasta, rice or flour. Three available, sold individually.",
        he: "צנצנת אחסון גבוהה ומרובעת מזכוכית שקופה עם מכסה במבוק. מתאימה לפסטה, לאורז או לקמח. שלוש צנצנות, נמכרות בנפרד."
      }
    },
    {
      id: "jar-round-bamboo",
      category: "kitchenware",
      status: "available",
      price: 15,
      images: ["images/jar-round-bamboo.jpg"],
      store: null,
      link: null,
      title: { en: "Round glass jar with bamboo lid", he: "צנצנת זכוכית עגולה עם מכסה במבוק" },
      size: { en: "4 available, price is per jar", he: "4 יחידות, המחיר לצנצנת" },
      desc: {
        en: "Round storage jar in clear glass with a bamboo lid. Four available, sold individually.",
        he: "צנצנת אחסון עגולה מזכוכית שקופה עם מכסה במבוק. ארבע צנצנות, נמכרות בנפרד."
      }
    },
    {
      id: "container-glass",
      category: "kitchenware",
      status: "available",
      price: 15,
      images: ["images/container-glass.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Glass food container with lid", he: "קופסת אחסון מזכוכית עם מכסה" },
      size: { en: "3 available, price is per container", he: "3 יחידות, המחיר לקופסה" },
      desc: {
        en: "Rectangular glass food container with a snap-lock lid and a seal. Three available, sold individually. Bought at IKEA.",
        he: "קופסת אחסון מלבנית מזכוכית עם מכסה נעילה ואטם. שלוש קופסאות, נמכרות בנפרד. נקנו באיקאה."
      }
    },
    {
      id: "carafe-glass",
      category: "kitchenware",
      status: "available",
      price: 15,
      images: ["images/carafe-glass.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Glass carafe", he: "קנקן זכוכית" },
      size: { en: "3 available, price is per carafe", he: "3 יחידות, המחיר לקנקן" },
      desc: {
        en: "Clear glass carafe for water, juice or wine. Three available, sold individually, and two of them come with a stopper. Bought at IKEA.",
        he: "קנקן זכוכית שקוף למים, למיץ או ליין. שלושה קנקנים, נמכרים בנפרד, לשניים מהם יש פקק. נקנו באיקאה."
      }
    },
    {
      id: "bowl-glass",
      category: "kitchenware",
      status: "available",
      price: 15,
      images: ["images/bowl-glass.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Large glass bowl", he: "קערת זכוכית גדולה" },
      size: { en: "Clear glass", he: "זכוכית שקופה" },
      desc: {
        en: "Wide clear glass bowl for salad, mixing or serving. Bought at IKEA.",
        he: "קערת זכוכית שקופה ורחבה לסלט, לערבוב או להגשה. נקנתה באיקאה."
      }
    },
    {
      id: "container-plastic",
      category: "kitchenware",
      status: "available",
      price: 5,
      images: ["images/container-plastic.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Plastic food container with lid", he: "קופסת אחסון מפלסטיק עם מכסה" },
      size: { en: "3 available, price is per container", he: "3 יחידות, המחיר לקופסה" },
      desc: {
        en: "Square plastic food container with a snap-lock lid and a seal. Three available, sold individually. Bought at IKEA.",
        he: "קופסת אחסון מרובעת מפלסטיק עם מכסה נעילה ואטם. שלוש קופסאות, נמכרות בנפרד. נקנו באיקאה."
      }
    },
    {
      id: "rug-madrid",
      category: "decor",
      status: "available",
      price: 750,
      paid: 1192,
      images: ["images/rug-madrid.jpg"],
      store: { en: "Carpet Shop", he: "השטיח האדום" },
      link: { kind: "listing", url: "https://www.carpetshop.co.il/products/madrid-16-grey-dark-blue" },
      title: { en: "Madrid rug, grey and dark blue", he: "שטיח מדריד, אפור וכחול כהה" },
      size: { en: "160 x 230 cm", he: "160x230 ס\"מ" },
      desc: {
        en: "Madrid 16 rug in grey and dark blue from Carpet Shop (HaShatiach HaAdom), 160 x 230 cm. Modern abstract pattern in soft monochrome tones, woven at two pile heights for a textured, 3D look. Soft underfoot, easy to clean and pet friendly.",
        he: "שטיח מדריד 16 בגווני אפור וכחול כהה מרשת השטיח האדום, 160x230 ס\"מ. דוגמה אבסטרקטית מודרנית בגוונים מונוכרומטיים, באריגה בשני גבהים שיוצרת טקסטורה תלת ממדית. רך ונעים למגע, קל לניקוי ומתאים לבעלי חיים."
      }
    },
    {
      id: "art-abstract",
      category: "decor",
      status: "available",
      price: 250,
      images: ["images/art-abstract.jpg"],
      store: { en: "Trausi and Tosh", he: "טראוזי וטוש" },
      link: { kind: "store", url: "https://trausiandtosh.com/" },
      title: { en: "Large framed abstract print", he: "הדפס אבסטרקטי גדול ממוסגר" },
      size: { en: "Thin black frame", he: "מסגרת שחורה דקה" },
      desc: {
        en: "Large abstract print with green, blue and sand shapes on a white background, in a thin black frame. Bought at Trausi and Tosh.",
        he: "הדפס אבסטרקטי גדול עם צורות בירוק, כחול וחול על רקע לבן, במסגרת שחורה דקה. נקנה בטראוזי וטוש."
      }
    },
    {
      id: "print-beach",
      category: "decor",
      status: "available",
      price: 200,
      images: ["images/print-beach.jpg"],
      store: { en: "Trausi and Tosh", he: "טראוזי וטוש" },
      link: { kind: "store", url: "https://trausiandtosh.com/" },
      title: { en: "Framed beach umbrellas print", he: "הדפס ממוסגר של חוף עם שמשיות" },
      size: { en: "Walnut-colour frame, white mat", he: "מסגרת בגוון אגוז, פספרטו לבן" },
      desc: {
        en: "Aerial photo of a beach dotted with colourful umbrellas. Framed in a walnut-colour wood frame with a white mat. Bought at Trausi and Tosh.",
        he: "צילום אווירי של חוף מלא שמשיות צבעוניות. ממוסגר במסגרת עץ בגוון אגוז עם פספרטו לבן. נקנה בטראוזי וטוש."
      }
    },
    {
      id: "rug-striped",
      category: "decor",
      status: "available",
      price: 200,
      images: ["images/rug-striped.jpg"],
      store: null,
      link: null,
      title: { en: "Striped flat-woven rug, black and white", he: "שטיח ארוג עם פסים, שחור ולבן" },
      size: { en: "Flat-woven", he: "אריגה שטוחה" },
      desc: {
        en: "Flat-woven rug with a black and off-white stripe pattern.",
        he: "שטיח באריגה שטוחה עם דוגמת פסים בשחור ובלבן שבור."
      }
    },
    {
      id: "rug-small",
      category: "decor",
      status: "available",
      price: 100,
      images: ["images/rug-small.jpg"],
      store: null,
      link: null,
      title: { en: "Small Berber-style rug, cream and grey", he: "שטיח קטן בסגנון ברברי, שמנת ואפור" },
      size: { en: "High pile, with tassels", he: "שיער גבוה, עם גדילים" },
      desc: {
        en: "Soft high-pile rug in cream with a grey diamond pattern and braided tassels at both ends.",
        he: "שטיח רך עם שיער גבוה בצבע שמנת, דוגמת מעוינים אפורה וגדילים קלועים בשני הקצוות."
      }
    },
    {
      id: "prints-bedroom",
      category: "decor",
      status: "available",
      price: 100,
      images: ["images/prints-bedroom.jpg"],
      store: null,
      link: null,
      title: { en: "Set of 3 framed abstract prints", he: "סט 3 הדפסים אבסטרקטיים ממוסגרים" },
      size: { en: "Set of 3, black frames", he: "סט של 3, מסגרות שחורות" },
      desc: {
        en: "Three matching watercolour-style prints with blue and ochre shapes, in black frames.",
        he: "שלושה הדפסים תואמים בסגנון צבעי מים עם צורות בכחול ובאוקר, במסגרות שחורות."
      }
    },
    {
      id: "cushions-grey",
      category: "decor",
      status: "available",
      price: 50,
      images: ["images/cushions-grey.jpg"],
      store: { en: "Fox Home", he: "פוקס הום" },
      link: null,
      title: { en: "2 grey striped cushions with fringe", he: "2 כריות נוי אפורות עם פסים ופרנזים" },
      size: { en: "Set of 2", he: "סט של 2" },
      desc: {
        en: "Pair of woven cushions in light grey with cream stripes and fringed edges. Bought at Fox Home.",
        he: "זוג כריות ארוגות באפור בהיר עם פסים בצבע שמנת ושוליים עם פרנזים. נקנה בפוקס הום."
      }
    },
    {
      id: "cushions-striped",
      category: "decor",
      status: "available",
      price: 50,
      images: ["images/cushions-striped.jpg"],
      store: { en: "Fox Home", he: "פוקס הום" },
      link: null,
      title: { en: "2 striped cushions, cream, mustard and grey", he: "2 כריות נוי עם פסים, שמנת, חרדל ואפור" },
      size: { en: "Set of 2", he: "סט של 2" },
      desc: {
        en: "Pair of woven cotton cushions in cream with mustard and grey stripes. Bought at Fox Home.",
        he: "זוג כריות כותנה ארוגות בצבע שמנת עם פסים בחרדל ובאפור. נקנה בפוקס הום."
      }
    },
    {
      id: "vase-white",
      category: "decor",
      status: "available",
      price: 25,
      images: ["images/vase-white.jpg"],
      store: { en: "H&M Home", he: "H&M Home" },
      link: null,
      title: { en: "White sculptural vase", he: "אגרטל פיסולי לבן" },
      size: { en: "Matte ceramic", he: "קרמיקה מט" },
      desc: {
        en: "Matte white ceramic vase with a rough, sandy texture and an asymmetric stacked shape. Bought at H&M Home.",
        he: "אגרטל קרמיקה לבן מט במרקם מחוספס ובצורה א-סימטרית. נקנה ב-H&M Home."
      }
    },
    {
      id: "vase-green-twist",
      category: "decor",
      status: "available",
      price: 25,
      images: ["images/vase-green-twist.jpg"],
      store: { en: "H&M Home", he: "H&M Home" },
      link: null,
      title: { en: "Green twisted vase", he: "אגרטל ירוק מסולסל" },
      size: { en: "Ribbed, twisted shape", he: "צורה מסולסלת ומצולעת" },
      desc: {
        en: "Sage green vase with a ribbed, twisted shape and a bronze shimmer. Bought at H&M Home.",
        he: "אגרטל בירוק מרווה בצורה מסולסלת ומצולעת עם ברק בגוון ברונזה. נקנה ב-H&M Home."
      }
    },
    {
      id: "vase-red",
      category: "decor",
      status: "available",
      price: 25,
      images: ["images/vase-red.jpg"],
      store: null,
      link: null,
      title: { en: "Small red glazed vase", he: "אגרטל קטן בזיגוג אדום" },
      size: { en: "Small, glazed ceramic", he: "קטן, קרמיקה מזוגגת" },
      desc: {
        en: "Small ceramic vase with a red and brown speckled glaze and an hourglass shape.",
        he: "אגרטל קרמיקה קטן בזיגוג אדום-חום מנומר ובצורת שעון חול."
      }
    },
    {
      id: "vase-smoked-glass",
      category: "decor",
      status: "available",
      price: 25,
      images: ["images/vase-smoked-glass.jpg"],
      store: null,
      link: null,
      title: { en: "Smoked glass vase", he: "אגרטל זכוכית מעושנת" },
      size: { en: "Glass", he: "זכוכית" },
      desc: {
        en: "Wide vase in grey smoked glass with a flared neck.",
        he: "אגרטל רחב מזכוכית אפורה מעושנת עם צוואר מתרחב."
      }
    },
    {
      id: "vase-black",
      category: "decor",
      status: "available",
      price: 25,
      images: ["images/vase-black.jpg"],
      store: null,
      link: null,
      title: { en: "Black sculptural vase", he: "אגרטל פיסולי שחור" },
      size: { en: "Matte ceramic", he: "קרמיקה מט" },
      desc: {
        en: "Matte black ceramic vase with a faceted, crumpled shape.",
        he: "אגרטל קרמיקה שחור מט בצורה מצולעת ומקומטת."
      }
    },
    {
      id: "vase-brown-ribbed",
      category: "decor",
      status: "available",
      price: 30,
      images: ["images/vase-brown-ribbed.jpg"],
      store: null,
      link: null,
      title: { en: "Brown ribbed ceramic vase", he: "אגרטל קרמיקה חום מצולע" },
      size: { en: "Glossy brown glaze", he: "זיגוג חום מבריק" },
      desc: {
        en: "Ceramic vase with a ribbed, stepped shape and a glossy dark brown glaze.",
        he: "אגרטל קרמיקה בצורה מדורגת ומצולעת, בזיגוג חום כהה מבריק."
      }
    },
    {
      id: "vase-glass-clear",
      category: "decor",
      status: "available",
      price: 20,
      images: ["images/vase-glass-clear.jpg"],
      store: null,
      link: null,
      title: { en: "Clear glass vase", he: "אגרטל זכוכית שקוף" },
      size: { en: "Clear glass", he: "זכוכית שקופה" },
      desc: {
        en: "Clear glass vase with a wide, rounded base that narrows towards the top.",
        he: "אגרטל זכוכית שקוף עם בסיס רחב ומעוגל שהולך וצר כלפי מעלה."
      }
    },
    {
      id: "pots-speckled",
      category: "decor",
      status: "available",
      price: 20,
      images: ["images/pots-speckled.jpg"],
      store: null,
      link: null,
      title: { en: "2 small ceramic plant pots, speckled white", he: "2 עציצי קרמיקה קטנים, לבן מנוקד" },
      size: { en: "Set of 2", he: "סט של 2" },
      desc: {
        en: "Pair of small ceramic plant pots with a rounded shape and a matte speckled white glaze.",
        he: "זוג עציצי קרמיקה קטנים בצורה מעוגלת ובזיגוג לבן מט מנוקד."
      }
    },
    {
      id: "coasters-marble",
      category: "decor",
      status: "available",
      price: 50,
      images: ["images/coasters-marble.jpg", "images/coasters-marble-open.jpg"],
      store: null,
      link: null,
      title: { en: "4 marble coasters with holder", he: "4 תחתיות שיש עם מעמד" },
      size: { en: "Set of 4 with holder", he: "סט של 4 עם מעמד" },
      desc: {
        en: "Set of four round marble coasters in a matching marble holder, in grey and blush tones.",
        he: "סט של ארבע תחתיות עגולות משיש במעמד שיש תואם, בגווני אפור וורדרד."
      }
    },
    {
      id: "bottles-glass",
      category: "decor",
      status: "available",
      price: 20,
      images: ["images/bottles-glass.jpg", "images/bottles-glass-tall.jpg", "images/bottles-glass-large.jpg", "images/bottles-glass-yellow.jpg"],
      store: null,
      link: null,
      title: { en: "3 glass bottle vases", he: "3 אגרטלי בקבוק מזכוכית" },
      size: { en: "Set of 3", he: "סט של 3" },
      desc: {
        en: "Set of three glass bottle vases in different shapes: a tall clear bottle, a large apothecary-style bottle with a smoky tint and a square bottle with a yellow tint.",
        he: "סט של שלושה אגרטלי בקבוק מזכוכית בצורות שונות: בקבוק שקוף וגבוה, בקבוק גדול בסגנון בית מרקחת בגוון מעושן ובקבוק מרובע בגוון צהבהב."
      }
    },
    {
      id: "throw-waffle-cream",
      category: "decor",
      status: "available",
      price: 40,
      images: ["images/throw-waffle-cream.jpg"],
      store: { en: "Fox Home", he: "פוקס הום" },
      link: null,
      title: { en: "Cream waffle-weave throw blanket", he: "שמיכת טלוויזיה בצבע שמנת באריגת וופל" },
      size: { en: "Waffle weave, cream", he: "אריגת וופל, שמנת" },
      desc: {
        en: "Soft throw blanket in cream with a chunky waffle weave. Good for the couch or the end of the bed. Bought at Fox Home.",
        he: "שמיכת טלוויזיה רכה בצבע שמנת באריגת וופל עבה. מתאימה לספה או לקצה המיטה. נקנתה בפוקס הום."
      }
    },
    {
      id: "throw-striped-fringe",
      category: "decor",
      status: "available",
      price: 40,
      images: ["images/throw-striped-fringe.jpg"],
      store: { en: "Castro Home", he: "קסטרו הום" },
      link: null,
      title: { en: "Striped throw with fringe, charcoal and white", he: "שמיכת טלוויזיה מפוספסת עם פרנזים, אפור כהה ולבן" },
      size: { en: "Woven, with fringe", he: "ארוגה, עם פרנזים" },
      desc: {
        en: "Lightweight woven throw with wide charcoal and off-white stripes and a tasselled fringe at both ends. Bought at Castro Home.",
        he: "שמיכת טלוויזיה ארוגה וקלילה עם פסים רחבים באפור כהה ולבן שבור ופרנזים בשני הקצוות. נקנתה בקסטרו הום."
      }
    },
    {
      id: "throw-knit-taupe",
      category: "decor",
      status: "available",
      price: 40,
      images: ["images/throw-knit-taupe.jpg"],
      store: { en: "Zara Home", he: "זארה הום" },
      link: null,
      title: { en: "Chunky knit throw blanket, taupe", he: "שמיכת טלוויזיה סרוגה עבה, אפור-בז'" },
      size: { en: "Chunky knit, taupe", he: "סריגה עבה, אפור-בז'" },
      desc: {
        en: "Heavy chunky knit throw blanket in taupe, a warm grey-beige. Bought at Zara Home.",
        he: "שמיכת טלוויזיה סרוגה, עבה וכבדה, בגוון אפור-בז' חם. נקנתה בזארה הום."
      }
    },
    {
      id: "massage-gun",
      category: "sport",
      status: "available",
      price: 100,
      images: ["images/massage-gun.jpg"],
      store: null,
      link: null,
      title: { en: "Massage gun with 4 heads", he: "אקדח עיסוי עם 4 ראשים" },
      size: { en: "4 heads, USB charging", he: "4 ראשים, טעינת USB" },
      desc: {
        en: "B Patent professional massage gun with four massage heads, 32 intensity levels and a digital touch display. Comes with a USB charging cable and the original box.",
        he: "אקדח עיסוי מקצועי של B Patent עם ארבעה ראשי עיסוי, 32 דרגות עוצמה וצג מגע דיגיטלי. כולל כבל טעינה USB ואריזה מקורית."
      }
    },
    {
      id: "resistance-band",
      category: "sport",
      status: "available",
      price: 20,
      images: ["images/resistance-band.jpg"],
      store: null,
      link: null,
      title: { en: "Resistance band with handles", he: "גומיית התנגדות עם ידיות" },
      size: { en: "With foam handles", he: "עם ידיות ספוג" },
      desc: {
        en: "Resistance tube with padded foam handles for strength and mobility training at home.",
        he: "גומיית התנגדות עם ידיות ספוג מרופדות לאימוני כוח ותנועתיות בבית."
      }
    },
    {
      id: "ab-wheel",
      category: "sport",
      status: "available",
      price: 20,
      images: ["images/ab-wheel.jpg"],
      store: null,
      link: null,
      title: { en: "Ab wheel roller", he: "גלגל בטן" },
      size: { en: "Double wheel", he: "גלגל כפול" },
      desc: {
        en: "Double-wheel ab roller with foam grips for core training.",
        he: "גלגל בטן כפול עם ידיות ספוג לאימוני ליבה."
      }
    },
    {
      id: "scale-hume",
      category: "sport",
      status: "available",
      price: 250,
      images: ["images/scale-hume.jpg"],
      store: { en: "Hume Health", he: "Hume Health" },
      link: null,
      title: { en: "Hume Body Pod smart scale", he: "משקל חכם Hume Body Pod" },
      size: { en: "Works with the Hume Health app", he: "עובד עם אפליקציית Hume Health" },
      desc: {
        en: "Hume Body Pod smart body composition scale in black glass. Foot sensors plus a pull-out handle with hand sensors give a full-body reading: weight, body fat, muscle mass and more, tracked in the Hume Health app.",
        he: "משקל חכם Hume Body Pod למדידת הרכב גוף, מזכוכית שחורה. חיישני רגליים וידית נשלפת עם חיישני ידיים למדידה של כל הגוף: משקל, אחוז שומן, מסת שריר ועוד, עם מעקב באפליקציית Hume Health."
      }
    },
    {
      id: "safe-yale",
      category: "home",
      status: "available",
      price: 350,
      images: ["images/safe-yale.jpg"],
      store: null,
      link: null,
      title: { en: "Yale electronic safe", he: "כספת אלקטרונית Yale" },
      size: { en: "Digital keypad", he: "לוח מקשים דיגיטלי" },
      desc: {
        en: "Yale electronic safe in black with a digital keypad and a turn handle. A compact size for home use.",
        he: "כספת אלקטרונית של Yale בשחור עם לוח מקשים דיגיטלי וידית סיבוב. בגודל קומפקטי לשימוש ביתי."
      }
    },
    {
      id: "emergency-kit",
      category: "home",
      status: "available",
      price: 150,
      images: ["images/emergency-kit.jpg"],
      store: null,
      link: null,
      title: { en: "Home emergency kit", he: "ערכת חירום לבית" },
      size: { en: "First aid, lights, radio and more", he: "עזרה ראשונה, תאורה, רדיו ועוד" },
      desc: {
        en: "Home emergency kit: first aid bag, B Power car jump starter in a case, Gold Line rechargeable emergency light, two more LED emergency lights, an FM/AM/SW radio, two foldable water containers and emergency blankets. Great to keep in the mamad (safe room).",
        he: "ערכת חירום לבית: תיק עזרה ראשונה, ערכת התנעה לרכב B Power במזוודה, תאורת חירום נטענת Gold Line, שתי תאורות חירום LED נוספות, רדיו FM/AM/SW, שני מיכלי מים מתקפלים ושמיכות חירום. מושלם לממ\"ד."
      }
    },
    {
      id: "power-strips",
      category: "home",
      status: "available",
      price: 30,
      images: ["images/power-strips.jpg"],
      store: null,
      link: null,
      title: { en: "Power strips and adapters bundle", he: "חבילת מפצלים ומאריכים" },
      size: { en: "8 pieces, Israeli sockets", he: "8 חלקים, שקע ישראלי" },
      desc: {
        en: "Bundle for Israeli sockets: two 6-socket power strips, one long extension cord, four double adapters and one plug-in mechanical timer.",
        he: "חבילה לשקע ישראלי: שני מפצלים עם 6 שקעים, כבל מאריך ארוך אחד, ארבעה מפצלים כפולים וטיימר מכני אחד לשקע."
      }
    },
    {
      id: "tool-kit",
      category: "home",
      status: "available",
      price: 25,
      images: ["images/tool-kit.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Compact tool kit in a case", he: "ערכת כלים קומפקטית בקופסה" },
      size: { en: "Hammer, wrench, pliers, screwdriver", he: "פטיש, מפתח שוודי, פלייר, מברג" },
      desc: {
        en: "Compact tool kit in a case: claw hammer, adjustable wrench, combination pliers and a screwdriver with interchangeable bits. Bought at IKEA.",
        he: "ערכת כלים קומפקטית בקופסה: פטיש, מפתח שוודי, פלייר ומברג עם ביטים מתחלפים. נקנתה באיקאה."
      }
    },
    {
      id: "screws-box",
      category: "home",
      status: "available",
      price: 10,
      images: ["images/screws-box.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Box of assorted screws and wall plugs", he: "קופסת ברגים ודיבלים מעורבים" },
      size: { en: "Screws and wall plugs", he: "ברגים ודיבלים" },
      desc: {
        en: "Organiser box with assorted wood screws in several lengths and plastic wall plugs. Bought at IKEA.",
        he: "קופסה מחולקת עם ברגים לעץ במגוון אורכים ודיבלים מפלסטיק. נקנתה באיקאה."
      }
    },
    {
      id: "hangers-wood",
      category: "home",
      status: "available",
      price: 1,
      images: ["images/hangers-wood.jpg"],
      store: { en: "IKEA", he: "איקאה" },
      link: { kind: "store", url: "https://www.ikea.com/il/he/" },
      title: { en: "Wooden clothes hangers", he: "קולבי עץ" },
      size: { en: "75 available, price is per hanger", he: "75 יחידות, המחיר לקולב" },
      desc: {
        en: "Wooden clothes hangers with a trouser bar and notches for straps. 75 available at ₪1 each, take as many as you like. Bought at IKEA.",
        he: "קולבי עץ עם מוט למכנסיים ושקעים לכתפיות. 75 קולבים, 1 ש\"ח לקולב, קחו כמה שתרצו. נקנו באיקאה."
      }
    }
  ]
};
