/*
  Catalogue data. This is the only file that changes when stock changes.

  category: one of the ids in the categories list below (drives the filter buttons)
  status:  "available" | "reserved" | "sold"
  price:   asking price in shekels
  paid:    what the piece cost new (shown as a small note, delete the line to hide it)
  images:  one or more files inside /images, first one is the main photo.
           An empty list [] shows the "photo on request" tile
  link:    where it was bought. kind "listing" = live product page, "store" = shop homepage
*/
window.CATALOGUE = {
  whatsapp: "972548644606",
  categories: [
    { id: "living", en: "Living room", he: "סלון" },
    { id: "dining", en: "Dining and kitchen", he: "פינת אוכל ומטבח" },
    { id: "bedroom", en: "Bedroom and office", he: "חדר שינה ומשרד" },
    { id: "appliances", en: "Appliances and TV", he: "מוצרי חשמל" },
    { id: "lighting", en: "Lighting", he: "תאורה" },
    { id: "outdoor", en: "Balcony and bath", he: "מרפסת ואמבטיה" }
  ],
  items: [
    {
      id: "rug-madrid",
      category: "living",
      status: "available",
      price: 500,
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
      id: "table-mariedamm",
      category: "dining",
      status: "available",
      price: 500,
      paid: 995,
      images: ["images/table-mariedamm.jpg"],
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
      id: "chairs-modo",
      category: "dining",
      status: "available",
      price: 2000,
      paid: 3164,
      images: ["images/chairs-modo.jpg"],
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
        en: "L-shaped couch in grey fabric, 280 x 180 cm, with the chaise on the left as you face it. Wood-trim base on black legs. Back cushions and scatter cushions included.",
        he: "ספה פינתית בבד אפור, 280x180 ס\"מ, עם שזלונג בצד שמאל כשעומדים מולה. בסיס בגימור עץ על רגליים שחורות. כולל כריות גב וכריות נוי."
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
        en: "Keisar electric sit-stand desk (single motor) from HTZone. Height adjusts from 65 to 130 cm at the push of a button, with four memory presets, a digital height display and a USB charging port. Sturdy metal legs, carries up to 70 kg.",
        he: "שולחן עמידה חשמלי חד מנועי של קיסר (KEISAR), נרכש ב-HTZone. גובה מתכוונן בלחיצת כפתור מ-65 עד 130 ס\"מ, עם ארבעה זיכרונות גובה, צג דיגיטלי ושקע USB להטענה. רגלי מתכת יציבות, נושא עד 70 ק\"ג."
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
        en: "IKEA VADHOLMA kitchen island in black with a thick oak butcher-block top, 126 x 79 cm and 90 cm high. Open shelves underneath for storage and room to sit along one side. The bar stools in the photo are not included.",
        he: "אי למטבח VADHOLMA מאיקאה בשחור עם משטח בוצ'ר עבה מעץ אלון, 126x79 ס\"מ וגובה 90 ס\"מ. מדפים פתוחים מתחת לאחסון ומקום ישיבה לאורך צד אחד. כיסאות הבר שבתמונה אינם כלולים."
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
      title: { en: "Samsung TV", he: "טלוויזיה Samsung" },
      size: { en: "Screen size and model on request", he: "גודל מסך ודגם לפי בקשה" },
      desc: {
        en: "Samsung flat-screen TV, currently mounted on the wall. Ask for the screen size and model.",
        he: "טלוויזיה שטוחה של Samsung, כרגע תלויה על הקיר. גודל המסך והדגם לפי בקשה."
      }
    },
    {
      id: "shelf-bamboo",
      category: "outdoor",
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
      id: "nespresso-essenza-mini",
      category: "appliances",
      status: "available",
      price: 300,
      images: ["images/nespresso-essenza-mini.jpg"],
      store: { en: "Nespresso", he: "נספרסו" },
      link: { kind: "listing", url: "https://www.nespresso.com/il/he/orders/machines/original/essenza-mini-white-c30" },
      title: { en: "Nespresso Essenza Mini, white", he: "מכונת קפה Nespresso Essenza Mini, לבן" },
      size: { en: "8.4 wide, 33 high, 20.4 cm deep", he: "רוחב 8.4, גובה 33, עומק 20.4 ס\"מ" },
      desc: {
        en: "Nespresso Essenza Mini (C30) in white, the smallest Nespresso machine, for Original capsules. Makes espresso and lungo, heats up in 25 seconds and switches itself off after 9 minutes. 0.6 litre water tank.",
        he: "מכונת קפה Nespresso Essenza Mini (C30) בלבן, המכונה הקטנה ביותר של נספרסו, לקפסולות Original. מכינה אספרסו ולונגו, מתחממת ב-25 שניות ונכבית אוטומטית אחרי 9 דקות. מיכל מים של 0.6 ליטר."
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
      id: "bed-frame-organic",
      category: "bedroom",
      status: "available",
      price: 500,
      paid: 979,
      images: ["images/bed-frame-organic.jpg"],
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
      images: ["images/mattress-cool-master.jpg"],
      store: { en: "Dr. Gav", he: "ד\"ר גב" },
      link: { kind: "listing", url: "https://www.dr-gav.co.il/0328daa4" },
      title: { en: "The Cool Master mattress, 160 x 190", he: "מזרן THE COOL MASTER, 160x190" },
      size: { en: "160 x 190 cm, 30 cm thick, barely used", he: "160x190 ס\"מ, עובי 30 ס\"מ, כמעט לא בשימוש" },
      desc: {
        en: "Barely used, bought in September. Dr. Gav The Cool Master double mattress, 160 x 190 cm and 30 cm thick. Pocket springs with seven comfort zones, a Eurotop layer of gel latex and cooling visco foam, and an anti-allergenic cover with a cooling effect. Medium firmness.",
        he: "כמעט לא בשימוש, נקנה בספטמבר. מזרן זוגי THE COOL MASTER של ד\"ר גב, 160x190 ס\"מ ובעובי 30 ס\"מ. מערכת קפיצים מבודדים עם 7 אזורי נוחות, שכבת יורוטופ מלטקס ג'ל וויסקו COOL, ובד עליון אנטי אלרגני עם אפקט קירור. דרגת קושי בינונית."
      }
    }
  ]
};
