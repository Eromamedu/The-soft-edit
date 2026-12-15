

// // // // The Soft Edit — catalogue data.
// // // // Product images are imported from src/images (image01 - image54).
// // // // Replace any file in src/images with your own photo of the same name to update it.

// // // export type StoreProduct = {
// // //   id: number;
// // //   name: string;
// // //   category: string; // one of COLLECTIONS[].name
// // //   price: number; // Naira
// // //   image: string;
// // //   stock: number;
// // //   tag?: string;
// // //   bestSeller?: boolean;
// // //   frequent?: boolean;
// // //   blurb: string;
// // // };

// // // // ---------------------------------------------------------------
// // // // PRODUCT IMAGES — imported (54 total)
// // // // Put image01.jpg ... image54.jpg inside src/images/
// // // // If your files are .png or .webp, change the extension below.
// // // // ---------------------------------------------------------------
// // // import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// // // import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// // // import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// // // import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// // // import image05 from "../images/IMG-20261115-WA0017.jpg";
// // // import image06 from "../images/IMG-20261115-WA0018.jpg";
// // // import image07 from "../images/IMG-20261115-WA0019.jpg";
// // // import image08 from "../images/IMG-20261115-WA0020.jpg";
// // // import image09 from "../images/IMG-20261115-WA0021.jpg";

// // // import image10 from "../images/IMG-20261115-WA0022.jpg";
// // // import image11 from "../images/IMG-20261115-WA0023.jpg";
// // // import image12 from "../images/IMG-20261115-WA0024.jpg";
// // // import image13 from "../images/IMG-20261115-WA0025.jpg";
// // // import image14 from "../images/IMG-20261115-WA0026.jpg";
// // // import image15 from "../images/IMG-20261115-WA0027.jpg";
// // // import image16 from "../images/IMG-20261115-WA0028.jpg";
// // // import image17 from "../images/IMG-20261115-WA0029.jpg";
// // // import image18 from "../images/IMG-20261115-WA0030.jpg";
// // // import image19 from "../images/IMG-20261115-WA0031.jpg";
// // // import image20 from "../images/IMG-20261115-WA0032.jpg";
// // // import image21 from "../images/IMG-20261115-WA0033.jpg";
// // // import image22 from "../images/IMG-20261115-WA0034.jpg";
// // // import image23 from "../images/IMG-20261115-WA0035.jpg";
// // // import image24 from "../images/IMG-20261115-WA0036.jpg";
// // // import image25 from "../images/IMG-20261115-WA0037.jpg";
// // // import image26 from "../images/IMG-20261115-WA0038.jpg";
// // // import image27 from "../images/IMG-20261115-WA0039.jpg";
// // // import image28 from "../images/IMG-20261115-WA0040.jpg";
// // // import image29 from "../images/IMG-20261115-WA0041.jpg";
// // // import image30 from "../images/IMG-20261115-WA0042.jpg";
// // // import image31 from "../images/IMG-20261115-WA0043.jpg";
// // // import image32 from "../images/IMG-20261115-WA0044.jpg";
// // // import image33 from "../images/IMG-20261115-WA0045.jpg";
// // // import image34 from "../images/IMG-20261115-WA0046.jpg";
// // // import image35 from "../images/IMG-20261115-WA0047.jpg";
// // // import image36 from "../images/IMG-20261115-WA0048.jpg";
// // // import image37 from "../images/IMG-20261115-WA0049.jpg";
// // // import image38 from "../images/IMG-20261115-WA0050.jpg";
// // // import image39 from "../images/IMG-20261115-WA0051.jpg";
// // // import image40 from "../images/IMG-20261115-WA0052.jpg";
// // // import image41 from "../images/IMG-20261115-WA0053.jpg";
// // // import image42 from "../images/IMG-20261115-WA0054.jpg";
// // // import image43 from "../images/IMG-20261115-WA0055.jpg";
// // // import image44 from "../images/IMG-20261115-WA0056.jpg";
// // // import image45 from "../images/IMG-20261115-WA0057.jpg";
// // // import image46 from "../images/IMG-20261115-WA0058.jpg";
// // // import image47 from "../images/IMG-20261115-WA0059.jpg";
// // // import image48 from "../images/IMG-20261115-WA0060.jpg";
// // // import image49 from "../images/IMG-20261115-WA0061.jpg";
// // // import image50 from "../images/IMG-20261115-WA0062.jpg";
// // // import image51 from "../images/IMG-20261115-WA0063.jpg";
// // // import image52 from "../images/IMG-20261115-WA0064.jpg";
// // // import image53 from "../images/IMG-20261115-WA0065.jpg";
// // // import image54 from "../images/IMG-20261115-WA0068.jpg";
// // // import image55 from "../images/books.jpg"
// // // // Same order as the rows below: image01 = first product, image54 = last product.
// // // const PRODUCT_IMAGES: string[] = [
// // //   image01, image02, image03, image04, image05, image06, image07, image08, image09, image10,
// // //   image11, image12, image13, image14, image15, image16, image17, image18, image19, image20,
// // //   image21, image22, image23, image24, image25, image26, image27, image28, image29, image30,
// // //   image31, image32, image33, image34, image35, image36, image37, image38, image39, image40,
// // //   image41, image42, image43, image44, image45, image46, image47, image48, image49, image50,
// // //   image51, image52, image53, image54,image55
// // // ];

// // // // const img = (kw: string, id: number, w = 700, h = 880) =>
// // // //   `https://loremflickr.com/${w}/${h}/${kw}?lock=${id}`;

// // // // Still used for the collection cover images below (not the products).
// // // const img = (kw: string, id: number, w = 700, h = 880) => {
// // //   const photos: Record<string, string[]> = {
// // //     terracotta: [
// // //       "photo-1485955900006-10f4d324d411",
// // //       "photo-1416879595882-3373a0480b5b",
// // //     ],
// // //     ceramic: [
// // //       "photo-1578500494198-246f612d3b3d",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     stone: [
// // //       "photo-1578749556568-bc2c40e68b61",
// // //       "photo-1610701596007-11502861dcfa",
// // //     ],
// // //     rattan: [
// // //       "photo-1594818379496-da1e345b0ded",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     green: [
// // //       "photo-1485955900006-10f4d324d411",
// // //       "photo-1416879595882-3373a0480b5b",
// // //     ],
// // //     succulent: [
// // //       "photo-1501004318641-b39e6451bec6",
// // //       "photo-1485955900006-10f4d324d411",
// // //     ],
// // //     tote: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     handbag: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     mini: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     raffia: [
// // //       "photo-1590874103328-eac38a683ce7",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     clutch: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     canvas: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     arch: [
// // //       "photo-1618221195710-dd6b41faaea6",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     round: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     wall: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     vanity: [
// // //       "photo-1618221195710-dd6b41faaea6",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     cream: [
// // //       "photo-1556228720-195a672e8a03",
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //     ],
// // //     moisturizer: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //     shea: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     night: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     hand: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     sunscreen: [
// // //       "photo-1556228720-195a672e8a03",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     serum: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //     ],
// // //     hyaluronic: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //     vitamin: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     skincare: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     rose: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     candle: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     amber: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     vanilla: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     lavender: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     sandalwood: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     votive: [
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //       "photo-1603006905003-be475563bc59",
// // //     ],
// // //     reed: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     home: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     pampas: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     linen: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     marble: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     botanical: [
// // //       "photo-1497250681960-ef046c08a56e",
// // //       "photo-1485955900006-10f4d324d411",
// // //     ],
// // //     knit: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     pillow: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     velvet: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     silk: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     bath: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     stoneware: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     glazed: [
// // //       "photo-1578749556568-bc2c40e68b61",
// // //       "photo-1490312278390-ab64016e0aa9",
// // //     ],
// // //     gold: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     crystal: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     bamboo: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     jade: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     journal: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1455390582262-044cdead277a",
// // //     ],
// // //     spa: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //   };

// // //   const keyword = kw.split(",")[0].trim().toLowerCase();
// // //   const options = photos[keyword] ?? photos.home;
// // //   const photoId = options[(id - 1) % options.length];

// // //   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// // // };


// // // type Row = [string, string, number, string, number, string?];

// // // const rows: Row[] = [
// // //   // Pots
// // //   ["Polythene bag", "Masks", 5000, "terracotta,plant,pot", 12, "BESTSELLER"],
// // //   ["Stylpro Wavelength Masks", "Pots", 24700, "ceramic,planter", 9],
// // //   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
// // //   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
// // //   ["L'occitane cream", "Cream", 25400, "green,ceramic,vase", 6, "NEW"],
// // //   ["Byoma Hydrating Toner", "Toner", 22500, "succulent,pot", 18],
// // //   // Bags
// // //   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
// // //   ["Ex-callus Exfoliating Socks", "Bags", 22000, "handbag,fashion", 5],
// // //   ["Round-lab Toner", "Bags", 29800, "mini,handbag", 10],
// // //   ["Collagen Jelly Cream", "Bags", 27500, "raffia,bag", 11, "NEW"],
// // //   ["Exfoliating Toner", "Bags", 21500, "clutch,bag", 7],
// // //   ["Foot Cream", "Creams", 12800, "canvas,tote,bag", 20],
// // //   // Mirrors
// // //   ["Fenty Body Wash", "Mirrors", 28000, "arch,mirror,interior", 4, "THE EDIT"],
// // //   ["Dr. Sam's Cleanser", "Mirrors", 36500, "round,mirror,gold", 6],
// // //   ["Naturium Body Wash", "Mirrors", 35000, "wall,mirror,decor", 5],
// // //   ["Rose Toes Footmask", "Mirrors", 11500, "vanity,mirror,makeup", 16],
// // //   ["Cerave Foaming Cleanser", "Mirrors", 42000, "rattan,mirror", 3],
// // //   // Creams
// // //   ["Dove Moisturizing Cream", "Creams", 27500, "face,cream,jar", 5, "BESTSELLER"],
// // //   ["Vitamin C glowing mask", "Creams", 16000, "moisturizer,cream", 9],
// // //   ["The Round lab toner", "Creams", 14500, "shea,butter,skincare", 13],
// // //   ["Lip Mask", "Creams", 19800, "night,cream,skincare", 6],
// // //   ["Velvet Hand Cream", "Creams", 7800, "hand,cream", 22],
// // //   ["Daily Veil SPF 50", "Creams", 15500, "sunscreen,skincare", 10, "NEW"],
// // //   // Serums
// // //   ["The Daily Glow Serum", "Serums", 14000, "serum,dropper", 4, "BESTSELLER"],
// // //   ["Hydra Dew Serum", "Serums", 15200, "hyaluronic,serum", 7],
// // //   ["Vitamin C Radiance Drops", "Serums", 16800, "vitamin,serum", 5],
// // //   ["Overnight Repair Elixir", "Serums", 21000, "skincare,bottle", 3],
// // //   ["Rose Petal Face Mist", "Serums", 9500, "rose,mist,spray", 15],
// // //   // Candles
// // //   ["Amber Dusk Candle", "Candles", 13500, "candle,amber", 14, "BESTSELLER"],
// // //   ["Vanilla Cloud Candle", "Candles", 12500, "vanilla,candle", 17],
// // //   ["Lavender Hour Candle", "Candles", 12800, "lavender,candle", 11],
// // //   ["Sandalwood Glow Candle", "Candles", 14800, "sandalwood,candle", 8],
// // //   ["Mini Votive Trio", "Candles", 8200, "votive,candle", 19],
// // //   ["Reed Diffuser — Soft Linen", "Candles", 16500, "reed,diffuser", 9, "NEW"],
// // //   // Home Decor
// // //   ["Sculpted Ceramic Vase", "Books", 24500, "ceramic,vase", 6, "THE EDIT"],
// // //   ["Dried Pampas Bundle", "Books", 9800, "pampas,grass", 12],
// // //   ["Linen Table Runner", "Books", 11800, "linen,table,runner", 10],
// // //   ["Marble Trinket Tray", "Books", 14200, "marble,tray", 8],
// // //   ["Framed Botanical Print", "Books", 19500, "botanical,print,frame", 7],
// // //   // Throws & Linen
// // //   ["Cloud Knit Throw", "Throws & Linen", 38500, "knit,throw,blanket", 6, "BESTSELLER"],
// // //   ["Pure Linen Pillowcase Pair", "Throws & Linen", 18500, "linen,pillow,bedroom", 12],
// // //   ["Velvet Cushion Cover", "Throws & Linen", 11200, "velvet,cushion", 15],
// // //   ["Silk Sleep Eye Mask", "Throws & Linen", 8800, "silk,sleep,mask", 20, "NEW"],
// // //   ["Waffle Bath Towel Set", "Throws & Linen", 26500, "bath,towel,spa", 9],
// // //   // Tableware
// // //   ["Stoneware Dinner Plate Set", "Tableware", 32500, "stoneware,plates", 7],
// // //   ["Glazed Coffee Mug Duo", "Tableware", 10500, "ceramic,mug,coffee", 16],
// // //   ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
// // //   ["Crystal Tumbler Pair", "Tableware", 13800, "crystal,glass,tumbler", 11],
// // //   ["Ceramic Teapot & Cups", "Tableware", 24800, "teapot,tea,ceramic", 6],
// // //   // Self-care Basics
// // //   ["Bamboo Bath Tray", "Self-care Basics", 19800, "bath,tray,bamboo", 7],
// // //   ["Jade Face Roller", "Self-care Basics", 7800, "jade,roller,skincare", 18],
// // //   ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
// // //   ["Bath Salts — Eucalyptus", "Self-care Basics", 8800, "bath,salts,spa", 14],
// // //   ["Journal & Pen Gift Set", "Self-care Basics", 12500, "journal,notebook,pen", 13, "BESTSELLER"],
// // // ];

// // // const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// // // const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// // // export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
// // //   const id = i + 1;
// // //   return {
// // //     id: 100 + id, // offset so it never clashes with the 4 original demo products
// // //     name: r[0],
// // //     category: r[1],
// // //     price: r[2],
// // //     image: PRODUCT_IMAGES[i], // imported image01 - image54
// // //     stock: r[4],
// // //     tag: r[5],
// // //     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
// // //     frequent: frequentIds.has(id),
// // //     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
// // //   };
// // // });

// // // export const COLLECTIONS = [
// // //   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
// // //   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
// // //   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
// // //   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
// // //   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
// // //   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
// // //   { name: "Books", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
// // //   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
// // //   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
// // //   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// // // ].map((c, i) => ({
// // //   ...c,
// // //   image: img(c.kw, 300 + i, 800, 1000),
// // //   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// // // }));

// // // export const SHOP_BANNERS = [
// // //   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
// // //   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
// // //   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
// // //   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
// // //   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
// // //   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// // // ];

// // // // export const LOVER_VIDEOS = [
// // // //   { id: 1, title: "Morning glow routine", product: "The Daily Glow Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
// // // //   { id: 2, title: "Candle-lit evenings", product: "Amber Dusk Candle", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
// // // //   { id: 3, title: "Styling my corner", product: "Terracotta Bloom Plant Pot", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
// // // //   { id: 4, title: "Out the door with my tote", product: "The Everyday Tote", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
// // // //   { id: 5, title: "Mirror check", product: "Arch Standing Mirror", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
// // // //   { id: 6, title: "Night cream, night ritual", product: "Silk Night Cream", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
// // // //   { id: 7, title: "Sunday throw season", product: "Cloud Knit Throw", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
// // // //   { id: 8, title: "Setting the table", product: "Stoneware Dinner Plate Set", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
// // // //   { id: 9, title: "Bath-night basics", product: "Bath Salts — Eucalyptus", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" },
// // // //   { id: 10, title: "Hydrate and go", product: "Hydra Dew Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
// // // // ];


// // // export type LoverVideo = {
// // //   id: number;
// // //   title: string;
// // //   product: string;
// // //   src: string;
// // //   sourceUrl: string;
// // //   duration: string;
// // //   muted: boolean;
// // //   loop: boolean;
// // //   playsInline: boolean;
// // // };


// // // export const LOVER_VIDEOS: LoverVideo[] = [
// // //   {
// // //     id: 1,
// // //     title: "Your morning glow ritual",
// // //     product: "The Daily Glow Serum",
// // //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// // //     duration: "3 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 2,
// // //     title: "A moment of deep hydration",
// // //     product: "Cloud Nine Moisturiser",
// // //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// // //     duration: "28 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 3,
// // //     title: "The soft skin ritual",
// // //     product: "Soft Focus Face Cream",
// // //     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
// // //     duration: "11 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 4,
// // //     title: "Slow evenings, warm light",
// // //     product: "Amber Dusk Candle",
// // //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// // //     duration: "Product ambience",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 5,
// // //     title: "A little green moment",
// // //     product: "Terracotta Bloom Plant Pot",
// // //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// // //     duration: "Skincare and plant styling",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 6,
// // //     title: "Everyday, carried beautifully",
// // //     product: "The Everyday Tote",
// // //     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
// // //     duration: "13 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 7,
// // //     title: "A softer view of home",
// // //     product: "Arch Standing Mirror",
// // //     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
// // //     duration: "22 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 8,
// // //     title: "Make room for softness",
// // //     product: "Cloud Knit Throw",
// // //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// // //     duration: "28 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 9,
// // //     title: "A bath-night reset",
// // //     product: "Bath Salts — Eucalyptus",
// // //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// // //     duration: "Product ambience",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 10,
// // //     title: "A little ritual, every day",
// // //     product: "Hydra Dew Serum",
// // //     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
// // //     duration: "12 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // // ];

// // // export const MARQUEE_ITEMS = [
// // //   "Pots", "Bags", "Mirrors", "Creams", "Serums", "Candles", "Books",
// // //   "Throws & Linen", "Tableware", "Self-care Basics",
// // // ];

// // // export const QUOTES = [
// // //   "It's literally The Soft Edit. Live beautifully.",
// // //   "Self-care is not selfish. It is how you refill your cup.",
// // //   "Make room for a softer kind of life.",
// // //   "Rest is a ritual, not a reward.",
// // //   "Be gentle with yourself. You are doing beautifully.",
// // //   "Small rituals, big glow.",
// // // ];

// // // export const ngn = (n: number) =>
// // //   new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);

// // // export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");


// // // The Soft Edit — catalogue data.
// // // Product images are imported from src/images (image01 - image55).
// // // Replace any file in src/images with your own photo of the same name to update it.

// // export type StoreProduct = {
// //   id: number;
// //   name: string;
// //   category: string;
// //   price: number;
// //   image: string;
// //   stock: number;
// //   tag?: string;
// //   bestSeller?: boolean;
// //   frequent?: boolean;
// //   blurb: string;
// // };

// // // ---------------------------------------------------------------
// // // PRODUCT IMAGES — imported (55 total)
// // // Put image01.jpg ... image54.jpg and books.jpg inside src/images/
// // // ---------------------------------------------------------------
// // import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// // import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// // import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// // import image05 from "../images/IMG-20261115-WA0017.jpg";
// // import image06 from "../images/IMG-20261115-WA0018.jpg";
// // import image07 from "../images/IMG-20261115-WA0019.jpg";
// // import image08 from "../images/IMG-20261115-WA0020.jpg";
// // // import image09 from "../images/IMG-20261115-WA0021.jpg";

// // import image10 from "../images/IMG-20261115-WA0022.jpg";
// // import image11 from "../images/IMG-20261115-WA0023.jpg";
// // import image12 from "../images/IMG-20261115-WA0024.jpg";
// // // import image13 from "../images/IMG-20261115-WA0025.jpg";
// // import image14 from "../images/IMG-20261115-WA0026.jpg";
// // import image15 from "../images/IMG-20261115-WA0027.jpg";
// // import image16 from "../images/IMG-20261115-WA0028.jpg";
// // import image17 from "../images/IMG-20261115-WA0029.jpg";
// // import image18 from "../images/IMG-20261115-WA0030(1).jpg";
// // import image19 from "../images/IMG-20261115-WA0031.jpg";
// // import image20 from "../images/IMG-20261115-WA0032.jpg";
// // import image21 from "../images/IMG-20261115-WA0033.jpg";
// // import image22 from "../images/IMG-20261115-WA0034.jpg";
// // import image23 from "../images/IMG-20261115-WA0035.jpg";
// // import image24 from "../images/IMG-20261115-WA0036.jpg";
// // import image25 from "../images/IMG-20261115-WA0037.jpg";
// // import image26 from "../images/IMG-20261115-WA0038.jpg";
// // import image27 from "../images/IMG-20261115-WA0039.jpg";
// // import image28 from "../images/IMG-20261115-WA0040.jpg";
// // import image29 from "../images/IMG-20261115-WA0041.jpg";
// // import image30 from "../images/IMG-20261115-WA0042.jpg";
// // import image31 from "../images/IMG-20261115-WA0043.jpg";
// // import image32 from "../images/IMG-20261115-WA0044.jpg";
// // import image33 from "../images/IMG-20261115-WA0045.jpg";
// // import image34 from "../images/IMG-20261115-WA0046.jpg";
// // import image35 from "../images/IMG-20261115-WA0047.jpg";
// // import image36 from "../images/IMG-20261115-WA0048.jpg";
// // import image37 from "../images/IMG-20261115-WA0049.jpg";
// // import image38 from "../images/IMG-20261115-WA0050.jpg";
// // import image39 from "../images/IMG-20261115-WA0051.jpg";
// // import image40 from "../images/IMG-20261115-WA0052.jpg";
// // import image41 from "../images/IMG-20261115-WA0053.jpg";
// // import image42 from "../images/IMG-20261115-WA0054.jpg";
// // import image43 from "../images/IMG-20261115-WA0055.jpg";
// // import image44 from "../images/IMG-20261115-WA0056.jpg";
// // import image45 from "../images/IMG-20261115-WA0057.jpg";
// // import image46 from "../images/IMG-20261115-WA0058.jpg";
// // import image47 from "../images/IMG-20261115-WA0059.jpg";
// // import image48 from "../images/IMG-20261115-WA0060.jpg";
// // import image49 from "../images/IMG-20261115-WA00612.jpg";
// // import image50 from "../images/IMG-20261115-WA0062.jpg";
// // import image51 from "../images/IMG-20261115-WA0063.jpg";
// // // import image52 from "../images/IMG-20261115-WA0064.jpg";
// // import image53 from "../images/IMG-20261115-WA0065.jpg";
// // import image54 from "../images/IMG-20261115-WA0068.jpg";
// // import image55 from "../images/books.jpg";
// // // import image56 from "../images/IMG-20261117-WA0004.jpg";
// // // import image57 from "../images/IMG-20261117-WA0008.jpg";
// // // import image58 from "../images/IMG-20261117-WA0011.jpg";
// // // import image59 from "../images/IMG-20261117-WA0014.jpg";
// // // import image60 from "../images/IMG-20261117-WA0016.jpg";
// // // import image61 from "../images/IMG-20261117-WA0020.jpg";
// // // import image62 from "../images/IMG-20261117-WA0022.jpg";
// // // import image63 from "../images/IMG-20261117-WA0025.jpg";
// // // import image64 from "../images/IMG-20261117-WA0028.jpg";
// // // import image65 from "../images/IMG-20261117-WA0029.jpg";
// // // import image66 from "../images/IMG-20261117-WA0032.jpg";
// // // import image67 from "../images/IMG-20261117-WA0038.jpg";
// // // import image68 from "../images/IMG-20261117-WA0041.jpg";
// // // import image69 from "../images/IMG-20261117-WA0044.jpg";
// // // import image202 from "../images/IMG-20261117-WA0047.jpg";
// // // import image71 from "../images/IMG-20261117-WA0051.jpg";
// // // import image72 from "../images/IMG-20261117-WA0054.jpg";
// // // import image73 from "../images/IMG-20261118-WA0001.jpg";
// // // import image74 from "../images/IMG-20261118-WA0002.jpg";
// // // import image75 from "../images/IMG-20261118-WA0005.jpg";
// // // import image76 from "../images/IMG-20261118-WA0010.jpg";
// // // import image77 from "../images/IMG-20261118-WA0015.jpg";
// // // import image78 from "../images/IMG-20261118-WA0016.jpg";
// // // import image79 from "../images/IMG-20261120-WA0018.jpg";
// // // import image80 from "../images/IMG-20261120-WA0021.jpg";
// // // import image81 from "../images/IMG-20261120-WA0027.jpg";
// // // import image82 from "../images/IMG-20261121-WA0002.jpg";
// // // import image83 from "../images/IMG-20261121-WA0005.jpg";
// // // import image84 from "../images/IMG-20261121-WA0011.jpg";
// // // import image85 from "../images/IMG-20261121-WA0014.jpg";
// // // import image86 from "../images/IMG-20261121-WA0023.jpg";
// // // import image87 from "../images/IMG-20261121-WA0029.jpg";
// // // import image88 from "../images/IMG-20261121-WA0032.jpg";
// // // import image89 from "../images/IMG-20261121-WA0050.jpg";
// // // import image90 from "../images/IMG-20261121-WA0055.jpg";
// // // import image91 from "../images/IMG-20261121-WA0056.jpg";
// // // import image92 from "../images/IMG-20261121-WA0058.jpg";
// // // import image93 from "../images/IMG-20261121-WA0059.jpg";
// // // import image94 from "../images/IMG-20261121-WA0060.jpg";
// // // import image95 from "../images/IMG-20261121-WA0061.jpg";
// // // import image97 from "../images/IMG-20261121-WA0064.jpg";
// // // import image98 from "../images/IMG-20261124-WA0147.jpg";
// // // import image99 from "../images/IMG-20261121-WA0070.jpg";
// // // import image100 from "../images/IMG-20261121-WA0073.jpg";
// // // import image101 from "../images/IMG-20261121-WA0076.jpg";
// // // import image102 from "../images/IMG-20261121-WA0079.jpg";
// // // import image103 from "../images/IMG-20261121-WA0080.jpg";
// // // import image104 from "../images/IMG-20261121-WA0089.jpg";
// // // import image105 from "../images/IMG-20261121-WA0090.jpg";
// // // import image106 from "../images/IMG-20261121-WA0093.jpg";
// // // import image107 from "../images/IMG-20261121-WA0094.jpg";
// // // import image108 from "../images/IMG-20261121-WA0097.jpg";
// // // import image109 from "../images/IMG-20261121-WA0100.jpg";
// // // import image110 from "../images/IMG-20261121-WA0105.jpg";
// // // import image111 from "../images/IMG-20261121-WA0106.jpg";
// // // import image112 from "../images/IMG-20261121-WA0109.jpg";
// // // import image113 from "../images/IMG-20261121-WA0112.jpg";
// // // import image114 from "../images/IMG-20261121-WA0115.jpg";
// // // import image115 from "../images/IMG-20261121-WA0118.jpg";
// // // import image116 from "../images/IMG-20261121-WA0119.jpg";
// // // import image119 from "../images/IMG-20261121-WA0120.jpg";
// // // import image120 from "../images/IMG-20261121-WA0121.jpg";
// // // import image121 from "../images/IMG-20261121-WA0122.jpg";
// // // import image122 from "../images/IMG-20261121-WA0123.jpg";
// // // import image123 from "../images/IMG-20261121-WA0124.jpg";
// // // import image124 from "../images/IMG-20261121-WA0125.jpg";
// // // import image125 from "../images/IMG-20261121-WA0126.jpg";
// // // import image126 from "../images/IMG-20261121-WA0127.jpg";
// // // import image127 from "../images/IMG-20261121-WA0128.jpg";
// // // import image128 from "../images/IMG-20261121-WA0131.jpg";
// // // import image129 from "../images/IMG-20261121-WA0134.jpg";
// // // import image130 from "../images/IMG-20261121-WA0137.jpg";
// // // import image131 from "../images/IMG-20261121-WA0140.jpg";
// // // import image132 from "../images/IMG-20261121-WA0143.jpg";
// // // import image133 from "../images/IMG-20261121-WA0146.jpg";
// // // import image134 from "../images/IMG-20261121-WA0149.jpg";
// // // import image135 from "../images/IMG-20261121-WA0152.jpg";
// // // import image136 from "../images/IMG-20261121-WA0155.jpg";
// // // import image137 from "../images/IMG-20261121-WA0158.jpg";
// // // import image138 from "../images/IMG-20261121-WA0161.jpg";
// // // import image139 from "../images/IMG-20261121-WA0164.jpg";
// // // import image140 from "../images/IMG-20261121-WA0167.jpg";
// // // import image141 from "../images/IMG-20261121-WA0170.jpg";
// // // import image142 from "../images/IMG-20261121-WA0173.jpg";
// // // import image143 from "../images/IMG-20261121-WA0176.jpg";
// // // import image144 from "../images/IMG-20261121-WA0179.jpg";
// // // import image145 from "../images/IMG-20261121-WA0182.jpg";
// // // import image146 from "../images/IMG-20261121-WA0185.jpg";
// // import image147 from "../images/IMG-20261123-WA0026(1).jpg";
// // // import image148 from "../images/IMG-20261123-WA0027.jpg";
// // import image149 from "../images/IMG-20261123-WA0031.jpg";
// // import image150 from "../images/IMG-20261123-WA0038(1).jpg";
// // import image151 from "../images/IMG-20261123-WA0039(1).jpg";
// // import image152 from "../images/IMG-20261123-WA0040(1).jpg";
// // import image153 from "../images/IMG-20261123-WA0041(1).jpg";
// // import image154 from "../images/IMG-20261124-WA0001(1).jpg";
// // // import image155 from "../images/IMG-20261124-WA0002(1).jpg";
// // import image156 from "../images/IMG-20261124-WA0002(1).jpg";
// // import image157 from "../images/IMG-20261124-WA0003(1).jpg";
// // // import image159 from "../images/IMG-20261124-WA0005(1).jpg";
// // import image158 from "../images/IMG-20261124-WA0004(1).jpg";
// // import image160 from "../images/IMG-20261124-WA0006(1).jpg";
// // // import image161 from "../images/IMG-20261124-WA0007(2).jpg";
// // import image301 from "../images/IMG-20261124-WA0007(2).jpg";
// // import image162 from "../images/IMG-20261124-WA0008(1).jpg";
// // import image163 from "../images/IMG-20261124-WA0009(1).jpg";
// // import image164 from "../images/IMG-20261124-WA0010(1).jpg";
// // import image165 from "../images/IMG-20261124-WA0011(1).jpg";
// // import image166 from "../images/IMG-20261124-WA0012(1).jpg";
// // import image167 from "../images/IMG-20261124-WA0013(1).jpg";
// // import image168 from "../images/IMG-20261124-WA0014(1).jpg";
// // import image169 from "../images/IMG-20261124-WA0015(1).jpg";
// // import image170 from "../images/IMG-20261124-WA0016(1).jpg";
// // import image171 from "../images/IMG-20261124-WA0017(1).jpg";
// // import image172 from "../images/IMG-20261124-WA0018(1).jpg";
// // import image173 from "../images/IMG-20261124-WA0019(1).jpg";
// // import image174 from "../images/IMG-20261124-WA0020(1).jpg";
// // import image175 from "../images/IMG-20261124-WA0021(1).jpg";
// // import image176 from "../images/IMG-20261124-WA0022(1).jpg";
// // import image177 from "../images/IMG-20261124-WA0023(1).jpg";
// // import image178 from "../images/IMG-20261124-WA0024(1).jpg";
// // import image179 from "../images/IMG-20261124-WA0025(1).jpg";
// // import image180 from "../images/IMG-20261124-WA0026.jpg";
// // import image181 from "../images/IMG-20261124-WA0027(1).jpg";
// // import image182 from "../images/IMG-20261124-WA0028(1).jpg";
// // import image183 from "../images/IMG-20261124-WA0029(1).jpg";
// // import image184 from "../images/IMG-20261124-WA0030(1).jpg";
// // import image185 from "../images/IMG-20261124-WA0031(1).jpg";
// // // import image186 from "../images/IMG-20261124-WA0032.jpg";
// // // import image187 from "../images/IMG-20261124-WA0033.jpg";
// // // import image188 from "../images/IMG-20261124-WA0034.jpg";
// // // import image189 from "../images/IMG-20261124-WA0035.jpg";
// // // import image190 from "../images/IMG-20261124-WA0036.jpg";
// // // import image191 from "../images/IMG-20261124-WA0037.jpg";
// // // import image192 from "../images/IMG-20261124-WA0038.jpg";
// // // import image193 from "../images/IMG-20261124-WA0039.jpg";
// // // import image194 from "../images/IMG-20261124-WA0040.jpg";
// // // import image195 from "../images/IMG-20261124-WA0041.jpg";
// // // import image196 from "../images/IMG-20261124-WA0042.jpg";
// // // import image197 from "../images/IMG-20261124-WA0043.jpg";
// // // import image198 from "../images/IMG-20261124-WA0044.jpg";
// // // import image199 from "../images/IMG-20261124-WA0045.jpg";
// // // import image200 from "../images/IMG-20261124-WA0046.jpg";
// // // import image201 from "../images/IMG-20261124-WA0047.jpg";
// // import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// // import image203 from "../images/IMG-20261124-WA0149.jpg";
// // import image204 from "../images/IMG-20261124-WA0150.jpg";
// // import image205 from "../images/IMG-20261124-WA0151.jpg";
// // // import image206 from "../images/IMG-20261124-WA0152.jpg";
// // import image207 from "../images/IMG-20261124-WA0153.jpg";
// // import image208 from "../images/IMG-20261124-WA0154.jpg";
// // import image209 from "../images/IMG-20261124-WA0155.jpg";
// // import image210 from "../images/IMG-20261124-WA0156.jpg";
// // import image211 from "../images/IMG-20261124-WA0157.jpg";
// // import image212 from "../images/IMG-20261124-WA0158.jpg";
// // import image213 from "../images/IMG-20261124-WA0159.jpg";
// // import image214 from "../images/IMG-20261124-WA0160.jpg";
// // import image215 from "../images/IMG-20261124-WA0161.jpg";
// // import image216 from "../images/IMG-20261124-WA0162.jpg";
// // import image217 from "../images/IMG-20261124-WA0163.jpg";
// // import image218 from "../images/IMG-20261124-WA0164.jpg";
// // import image219 from "../images/IMG-20261124-WA0165.jpg";
// // import image220 from "../images/IMG-20261124-WA0166.jpg";
// // import image221 from "../images/IMG-20261124-WA0167.jpg";
// // import image222 from "../images/IMG-20261124-WA0168.jpg";
// // import image223 from "../images/IMG-20261124-WA0169.jpg";
// // import image224 from "../images/IMG-20261124-WA0170.jpg";
// // import image225 from "../images/IMG-20261124-WA0171.jpg";
// // import image226 from "../images/IMG-20261124-WA0172.jpg";
// // import image227 from "../images/IMG-20261124-WA0173.jpg";
// // import image228 from "../images/IMG-20261124-WA0174.jpg";
// // import image229 from "../images/IMG-20261124-WA0175.jpg";
// // import image230 from "../images/IMG-20261124-WA0176.jpg";
// // import image231 from "../images/IMG-20261124-WA0177.jpg";
// // import image232 from "../images/IMG-20261124-WA0178.jpg";
// // import image233 from "../images/IMG-20261124-WA0179.jpg";
// // import image234 from "../images/IMG-20261124-WA0180.jpg";
// // import image235 from "../images/IMG-20261124-WA0181.jpg";
// // import image236 from "../images/IMG-20261124-WA0182.jpg";
// // import image237 from "../images/IMG-20261124-WA0183.jpg";
// // import image238 from "../images/IMG-20261124-WA0184.jpg";
// // import image239 from "../images/IMG-20261124-WA0185.jpg";
// // import image240 from "../images/IMG-20261124-WA0186.jpg";
// // import image241 from "../images/IMG-20261124-WA0187.jpg";
// // import image242 from "../images/IMG-20261124-WA0188.jpg";
// // import image243 from "../images/IMG-20261124-WA0189.jpg";
// // import image244 from "../images/IMG-20261124-WA0190.jpg";
// // import image245 from "../images/IMG-20261124-WA0191.jpg";
// // import image246 from "../images/IMG-20261124-WA0192.jpg";
// // import image247 from "../images/IMG-20261124-WA0193.jpg";
// // import image248 from "../images/IMG-20261124-WA0194.jpg";
// // import image249 from "../images/IMG-20261124-WA0195.jpg";
// // import image250 from "../images/IMG-20261124-WA01963.jpg";
// // import image251 from "../images/IMG-20261124-WA0197.jpg";
// // import image252 from "../images/IMG-20261124-WA0198.jpg";
// // import image253 from "../images/IMG-20261124-WA0199.jpg";
// // import image254 from "../images/IMG-20261124-WA0200.jpg";
// // import image255 from "../images/IMG-20261130-WA0063.jpg"
// // import image256 from "../images/IMG-20261130-WA0064.jpg"
// // import image257 from "../images/IMG-20261130-WA0065.jpg"
// // import image258 from "../images/IMG-20261130-WA0066.jpg"
// // import image259 from "../images/IMG-20261130-WA0067.jpg"
// // import image260 from "../images/IMG-20261130-WA0068.jpg"
// // // import image261 from "../images/IMG-20261130-WA0069.jpg"
// // // import image262 from "../images/IMG-20261130-WA0070.jpg"
// // import image263 from "../images/IMG-20261130-WA0071.jpg"
// // import image264 from "../images/IMG-20261130-WA0072.jpg"
// // import image265 from "../images/IMG-20261130-WA0073.jpg"
// // import image266 from "../images/IMG-20261130-WA0074.jpg"
// // import image267 from "../images/IMG-20261130-WA0075.jpg"
// // import image268 from "../images/IMG-20261130-WA0076.jpg"
// // import image269 from "../images/IMG-20261130-WA0077.jpg"
// // import image270 from "../images/IMG-20261130-WA0078.jpg"
// // import image271 from "../images/IMG-20261130-WA0079.jpg"
// // import image272 from "../images/IMG-20261130-WA0080.jpg"
// // import image273 from "../images/IMG-20261130-WA0081.jpg"
// // import image274 from "../images/IMG-20261130-WA0082.jpg"
// // import image275 from "../images/IMG-20261130-WA0083.jpg"
// // import image276 from "../images/IMG-20261130-WA0084.jpg"
// // import image277 from "../images/IMG-20261130-WA0085.jpg"
// // import image278 from "../images/IMG-20261130-WA0086.jpg"
// // import image279 from "../images/IMG-20261130-WA0087.jpg"
// // import image280 from "../images/IMG-20261130-WA0088.jpg"
// // import image281 from "../images/IMG-20261130-WA0089.jpg"
// // import image282 from "../images/IMG-20261130-WA0090.jpg"
// // import image283 from "../images/IMG-20261130-WA0091.jpg"
// // import image284 from "../images/IMG-20261130-WA0092.jpg"
// // import image285 from "../images/IMG-20261130-WA0093.jpg"
// // import image286 from "../images/IMG-20261130-WA0094.jpg"
// // import image287 from "../images/IMG-20261130-WA0095.jpg"
// // import image288 from "../images/IMG-20261130-WA0096.jpg"
// // import image289 from "../images/IMG-20261130-WA0097.jpg"
// // import image290 from "../images/IMG-20261130-WA0098.jpg"
// // import image291 from "../images/IMG-20261130-WA0099.jpg"
// // import image292 from "../images/IMG-20261130-WA0100.jpg"
// // import image293 from "../images/IMG-20261130-WA0101.jpg"
// // import image294 from "../images/IMG-20261130-WA0102.jpg"
// // import image295 from "../images/IMG-20261130-WA0110.jpg"
// // import image296 from "../images/IMG-20261130-WA0111.jpg"
// // import image297 from "../images/IMG-20261130-WA0112.jpg"
// // import image298 from "../images/IMG-20261130-WA0113.jpg"
// // import image299 from "../images/IMG-20261130-WA0114.jpg"
// // import image300 from "../images/IMG-20261130-WA0115.jpg"
// // import image302 from "../images/IMG-20261130-WA0116.jpg"
// // // import image303 from "../images/IMG-20261130-WA0112.jpg"
// // import image304 from "../images/IMG-20261124-WA0047.jpg"
// // import image305 from "../images/IMG-20261130-WA0089.jpg"
// // import image306 from "../images/IMG-20261201-WA0005.jpg"
// // import image307 from "../images/IMG-20261201-WA0007.jpg"
// // import image308 from "../images/IMG-20261201-WA0012.jpg"
// // import image309 from "../images/IMG-20261201-WA0013.jpg"
// // import image310 from "../images/IMG-20261201-WA0016.jpg"
// // import image311 from "../images/IMG-20261201-WA0017.jpg"
// // import image312 from "../images/IMG-20261201-WA0018.jpg"
// // import image313 from "../images/IMG-20261201-WA0019.jpg"
// // import image314 from "../images/IMG-20261201-WA0020.jpg"
// // import image315 from "../images/IMG-20261201-WA0021.jpg"
// // import image316 from "../images/IMG-20261201-WA0022.jpg"
// // import image317 from "../images/IMG-20261201-WA0023.jpg"
// // import image318 from "../images/IMG-20261201-WA0024.jpg"
// // import image319 from "../images/IMG-20261201-WA0026.jpg"
// // import image320 from "../images/IMG-20261201-WA0030.jpg"
// // import image321 from "../images/IMG-20261201-WA0032.jpg"
// // import image322 from "../images/IMG-20261201-WA0034.jpg"
// // import image323 from "../images/IMG-20261201-WA0035.jpg"
// // import image324 from "../images/IMG-20261201-WA0038.jpg"
// // import image325 from "../images/IMG-20261201-WA0041.jpg"
// // import image326 from "../images/IMG-20261201-WA0045.jpg"
// // import image327 from "../images/IMG-20261201-WA0047.jpg"
// // import image328 from "../images/IMG-20261201-WA0048.jpg"
// // import image329 from "../images/IMG-20261201-WA0049.jpg"
// // import image330 from "../images/IMG-20261201-WA0051.jpg"
// // import image331 from "../images/IMG-20261201-WA0052.jpg"
// // import image3311 from "../images/IMG-20261202-WA0003.jpg"
// // import image332 from "../images/IMG-20261202-WA0004.jpg"
// // import image333 from "../images/IMG-20261202-WA0005.jpg"
// // import image334 from "../images/IMG-20261202-WA0007.jpg"
// // import image335 from "../images/IMG-20261202-WA0009.jpg"
// // import image336 from "../images/IMG-20261202-WA0012.jpg"
// // import image337 from "../images/IMG-20261202-WA0014.jpg"
// // import image338 from "../images/IMG-20261202-WA0015.jpg"
// // import image339 from "../images/IMG-20261203-WA0004.jpg"
// // import image340 from "../images/IMG-20261203-WA0005.jpg"
// // import image341 from "../images/IMG-20261203-WA0006.jpg"
// // import image342 from "../images/IMG-20261203-WA0007.jpg"
// // import image343 from "../images/IMG-20261203-WA0008.jpg"
// // import image344 from "../images/IMG-20261203-WA0009.jpg"
// // import image345 from "../images/IMG-20261203-WA0010.jpg"
// // import image346 from "../images/IMG-20261203-WA0011.jpg"
// // import image347 from "../images/IMG-20261203-WA0012.jpg"
// // import image348 from "../images/IMG-20261203-WA0013.jpg"
// // import image349 from "../images/IMG-20261203-WA0014.jpg"
// // import image350 from "../images/IMG-20261203-WA0015.jpg"
// // import image351 from "../images/IMG-20261203-WA0016.jpg"
// // import image352 from "../images/IMG-20261203-WA0017.jpg"
// // import image353 from "../images/IMG-20261203-WA0018.jpg"
// // import image354 from "../images/IMG-20261203-WA0019.jpg"
// // import image355 from "../images/IMG-20261203-WA0020.jpg"
// // import image356 from "../images/IMG-20261203-WA0021.jpg"
// // import image357 from "../images/IMG-20261203-WA0022.jpg"
// // import image358 from "../images/IMG-20261203-WA0023.jpg"
// // import image359 from "../images/IMG-20261204-WA9860.jpg"
// // import image360 from "../images/IMG-20261204-WA6043.jpg"
// // import image361 from "../images/IMG-20261204-WA9938.jpg"
// // import image362 from "../images/IMG-20261204-WA8308.jpg"
// // import image363 from "../images/IMG-20261204-WA8865.jpg"
// // import image364 from "../images/IMG-20261204-WA0069.jpg"
// // import image365 from "../images/IMG-20261204-WA0070(1).jpg"
// // import image366 from "../images/IMG-20261204-WA0073(1).jpg"
// // import image367 from "../images/IMG-20261204-WA0076.jpg"
// // import image368 from "../images/IMG-20261204-WA0077(1).jpg"
// // import image369 from "../images/IMG-20261204-WA0083(1).jpg"
// // import image370 from "../images/IMG-20261204-WA0087.jpg"
// // import image371 from "../images/IMG-20261204-WA0088.jpg"
// // import image372 from "../images/IMG-20261205-WA0075.jpg"
// // import image373 from "../images/IMG-20261205-WA0287.jpg"
// // import image374 from "../images/IMG-20261205-WA0307.jpg"
// // import image375 from "../images/IMG-20261205-WA0817.jpg"
// // import image376 from "../images/IMG-20261205-WA0901.jpg"
// // import image377 from "../images/IMG-20261205-WA0990.jpg"
// // import image378 from "../images/IMG-20261205-WA1090.jpg"
// // import image379 from "../images/IMG-20261205-WA1406.jpg"
// // import image380 from "../images/IMG-20261205-WA1519.jpg"
// // import image381 from "../images/IMG-20261205-WA1523.jpg"
// // import image382 from "../images/IMG-20261205-WA2147.jpg"
// // import image383 from "../images/IMG-20261205-WA2448.jpg"
// // import image384 from "../images/IMG-20261205-WA2571.jpg"
// // import image385 from "../images/IMG-20261205-WA2763.jpg"
// // import image386 from "../images/IMG-20261205-WA2926.jpg"
// // import image387 from "../images/IMG-20261205-WA3008.jpg"
// // import image388 from "../images/IMG-20261205-WA3029.jpg"
// // import image389 from "../images/IMG-20261205-WA3662.jpg"
// // import image390 from "../images/IMG-20261205-WA3770.jpg"
// // import image391 from "../images/IMG-20261205-WA4261.jpg"
// // import image392 from "../images/IMG-20261205-WA4547.jpg"
// // import image393 from "../images/IMG-20261205-WA5229.jpg"
// // import image394 from "../images/IMG-20261205-WA5396.jpg"
// // import image395 from "../images/IMG-20261205-WA5501.jpg"
// // import image396 from "../images/IMG-20261205-WA5703.jpg"
// // import image397 from "../images/IMG-20261205-WA6317.jpg"
// // import image398 from "../images/IMG-20261205-WA6439.jpg"
// // import image399 from "../images/IMG-20261205-WA6916.jpg"
// // import image400 from "../images/IMG-20261205-WA6948.jpg"
// // import image401 from "../images/IMG-20261205-WA6990.jpg"
// // import image402 from "../images/IMG-20261205-WA7284.jpg"
// // import image403 from "../images/IMG-20261205-WA7295.jpg"
// // import image404 from "../images/IMG-20261205-WA7683.jpg"
// // import image405 from "../images/IMG-20261205-WA7870.jpg"
// // import image406 from "../images/IMG-20261205-WA8245.jpg"
// // import image407 from "../images/IMG-20261205-WA8474.jpg"
// // import image408 from "../images/IMG-20261205-WA8526.jpg"
// // import image409 from "../images/IMG-20261205-WA8733.jpg"
// // import image410 from "../images/IMG-20261205-WA9102.jpg"
// // import image411 from "../images/IMG-20261205-WA9350.jpg"
// // import image412 from "../images/IMG-20261205-WA9358.jpg"
// // import image413 from "../images/IMG-20261205-WA4936.jpg"



















// // // import image362 fromm "../images/img-20261204-w"










// // // import image332 from "../images/IMG-20261201-WA0053.jpg"































// // // import image306 from "../images/IMG-20261130-WA0112.jpg"










// // // import image295 from "../images/IMG-20261130-WA0103.jpg"
// // // import image255 from "../images/IMG-20261130-WA0063.jpg"
// // // import image256 from "../images/IMG-20261130-WA0064.jpg"


// // const PRODUCT_IMAGES: string[] = [
// // image3311, image359,image360, image361, image362, image363,
// // image332, image333, image334, image335, image336,
// // image337, image338, image339, image340, image341,
// // image342, image343, image344, image345, image346,
// // image347, image348, image349, image350, image351,
// // image352, image353, image354, image355, image356,
// // image357, image358,  image255, image256,
// // image257, image258, image259, image260, image263, 
// // image264, image265, image266,
// // image267, image268, image269, image270, image271,
// // image272, image273, image274, image275, image276,
// // image277, image278, image279, image280, image281,
// // image282, image283, image284, image285, image286,
// // image287, image288, image289, image290, image291,
// // image292, image293, image294, image295, image296,
// // image297, image298, image299, image300, image302,
// // image304, image305, image306, image307,image308,
// // image309, image310, image311, image312, image313,
// // image314, image315, image316, image317, image318,
// // image319, image320, image321, image322, image323,
// // image324, image325, image326, image327, image328,
// // image329, image330, image331,
// //    image02, image03, image04, image05,
// //   image06, image07, image08, image10,
// //   image11, image12, image14, image15,
// //   image16, image17, image18, image19, image20,
// //   image21, image22, image23, image24, image25,
// //   image26, image27, image28, image29, image30,
// //   image31, image32, image33, image34, image35,
// //   image36, image37, image38, image39, image40,
// //   image41, image42, image43, image44, image45,
// //   image46, image47, image48, image49, image50,
// //   image51,  image53, image54, image55, 
  
// //   // image59,image61, image62, image63, image66, image68,   image75, 
// //   //  image90,   image94, 
// //   // image69, image97, image98, image99, image100,
// //   // image101,image102,image103,image104,image105,
// //   // image106, image108, image109, image110,
// //   // image111, image112, image113, image114, 
// //   image147,
// // // image148, 
// // image149, image150, image151, image152,
// // image153, image154, image156, image157, 
// // image158, image160, image301, image162,
// // image163, image164, image165, image166, image167,
// // image168, image169, image170, image171, image172,
// // image173, image174, image175, image176, image177,
// // image178, image179, image180, image181, image182,
// // image183, image184, image185,
// // // image202,
// // image01, image203, image204, image205, 
// // // image206,
// // image207, image208, image209, image210, image211,
// // image212, image213, image214, image215, image216,
// // image217, image218, image219, image220, image221,
// // image222, image223, image224, image225, image226,
// // image227, image228, image229, image230, image231,
// // image232, image233, image234, image235, image236,
// // image237, image238, image239, image240, image241,
// // image242, image243, image244, image245, image246,
// // image247, image248, image249, image250, image251,
// // image252, 
// // image253, image254,
// // image364, image365, image366, image367, image368,
// //   image369, image370, image371, image372, image373,
// //   image374, image375, image376, image377, image378, 
// //   image379, image380, image381, image382, image383,
// //   image384, image385, image389, image390, image391,
// //   image392, image393, image394, image395, image396,
// //   image397, image398, image399, image400, image401,
// //   image402, image403, image404, image405, image406,
// //   image407, image408, image409, image410, image411, 
// //   image412, image413,image386, image387, image388,

// // // image252, image253, image254,
// // // image01, image203, image204
// //   // image143, image144, image145, image146,
  
// // ];

// // // ---------------------------------------------------------------
// // // COLLECTION COVER IMAGES
// // // ---------------------------------------------------------------
// // const img = (kw: string, id: number, w = 700, h = 880) => {
// //   const photos: Record<string, string[]> = {
// //     terracotta: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     ceramic: [
// //       "photo-1578500494198-246f612d3b3d",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     stone: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1610701596007-11502861dcfa",
// //     ],
// //     rattan: [
// //       "photo-1594818379496-da1e345b0ded",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     green: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     succulent: [
// //       "photo-1501004318641-b39e6451bec6",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     tote: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     handbag: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     mini: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     raffia: [
// //       "photo-1590874103328-eac38a683ce7",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     clutch: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     canvas: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     arch: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     round: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     wall: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     vanity: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     cream: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     moisturizer: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     shea: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     night: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     hand: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     sunscreen: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     serum: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     hyaluronic: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     vitamin: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     skincare: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     rose: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     candle: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     amber: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     vanilla: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     lavender: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     sandalwood: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     votive: [
// //       "photo-1602874801007-bd458bb1b8b6",
// //       "photo-1603006905003-be475563bc59",
// //     ],
// //     reed: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     home: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pampas: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     linen: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     marble: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     botanical: [
// //       "photo-1497250681960-ef046c08a56e",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     knit: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pillow: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     velvet: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     silk: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     bath: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     stoneware: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     glazed: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1490312278390-ab64016e0aa9",
// //     ],
// //     gold: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     crystal: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     bamboo: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     jade: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     journal: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1455390582262-044cdead277a",
// //     ],
// //     spa: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //   };

// //   const keyword = kw.split(",")[0].trim().toLowerCase();
// //   const options = photos[keyword] ?? photos.home;
// //   const photoId = options[(id - 1) % options.length];

// //   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// // };

// // type Row = [string, string, number, string, number, string?];

// // const rows: Row[] = [
// //        ["The Spray bottle  ", "body & bath", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
// //        [" Salt & stone body wash", "Serums", 29000, "journal,notebook,pen", 13, "BESTSELLER"],
// //               [" Byoma hydrating serum", "Serums", 33000, "journal,notebook,pen", 13, "BESTSELLER"],
// //        ["Tatcha the dewy skin cream", "Serums", 130000, "journal,notebook,pen", 13, "BESTSELLER"],
// //               ["Elemis midnight glow ritual", "Serums", 109000, "journal,notebook,pen", 13, "BESTSELLER"],
// //        ["Kiss New York", "Serums", 12800, "journal,notebook,pen", 13, "BESTSELLER"],



// //    [" Egg crate ", "Serums", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Eleganza head massage brush", "Serums", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //    [" Excellent houseware", "Serums", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Ceramic mug coaster ", "Serums", 14280, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Children slippers ", "Serums", 5100, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Sallea strawberry candles", "Serums", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Glass jug ", "Serums", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
// //    [" Plastic bathing brush ", "Serums", 1900, "journal,notebook,pen", 13, "BESTSELLER"],
// //    [" Ice block moulder ", "Serums", 6200, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Storage bowl container- gold handle ", "Serums", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Beverage Tins ", "Serums", 9800, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["W with love drinking cup ", "Serums", 6850, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["8D Eyelashes", "Serums", 3000, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Christmas mug ", "Serums", 3450, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Fancy kit jug ", "Serums", 6850, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Christmas mug ", "Serums", 3450, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Blue mug ", "Serums", 7600, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Sauce plate ", "Serums", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Salad tong ", "Serums", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["The bathing bowl ", "Serums", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Love shaped plate ", "Serums", 7100, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Love shaped plate ", "Serums", 7100, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Makeup mirror", "Serums", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["The golden straw glass ", "Serums", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Hong zhi sheng", "Serums", 3600, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Silicon pot holder", "Serums", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Silicon brush", "Serums", 1820, "journal,notebook,pen", 13, "BESTSELLER"],

// //    ["Eucerin Even Pigment Perfector Dual serum", "Serums", 53200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals kids", "Bath & Body", 9900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Doris oat milk perfume body wash", "Body Wash", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Tila sunscreen", "Sun Care", 35000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["M Ria skin- coconut body", "Self-care Accessories", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
// //    ["Eucerin oil gel", "Face Creams", 16500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin Urea Repair ", "Face Creams", 31500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Auva Azelaic Acid", "Serums", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Laroche Posay  ", "Self-care Accessories", 28450, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Abani body wash- Nutty berries", "Body Wash", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Abani body wash- Vanilla crush", "Body Wash", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Coconut oil", "Wellness & Pantry", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. teal probiotic balm ", "Face Creams", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Niacinamide 10% Body wash", "Body Wash", 17200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Medicube collagen capsule cream", "Face Creams", 24800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Medicube kojic Acid pad", "Masks & Treatments", 24900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Magnesium spray", "Bath & Body", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove oat milk & berry brulee sugar scrub ", "Bath & Body", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals body wash probiotic lemon balm", "Face Creams", 9450, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Abani body lotion", "Body Care", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Restoration body lotion", "Body Care", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove exfoliating body polish- Kiwi seeds & cool aloe scent ", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove exfoliating body scrub- Crushed lavender & coconut milk", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove exfoliating body scrub- Colloidal oat meal & colendula oil", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Vitamin C ", "Wellness & Pantry", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Magnesium spray- Minerals & Essential oils ", "Home Fragrance", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Cerave moisturizing cream", "Face Creams", 19350, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Beauty of Joseon Matte sun stick", "Sun Care", 28500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin Photoaging control sun protection", "Sun Care", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Anua Niacinamide 10 TX4", "Serums", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Beauty of Joseon (Aqua Fresh Rice +B5)", "Self-care Accessories", 18700, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Salicylic acid daily gentle cleanser", "Cleansers", 15200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Double brightening cream", "Face Creams", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Cosrx Low PH gel cleanser", "Cleansers", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove body spray", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove body spray- advanced care", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Propolis light cream ", "Face Creams", 28000 , "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["E45 Creame", "Face Creams", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Relax Relief", "Bath & Body", 9650, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Blended Salt Soak", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teal Blended salt soak- Vitamin Restore", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals pure epsom salt soaking solution", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Shea Sugar Scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Rice Milk & Velvet Acai", "Self-care Accessories", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Probiotics Lemon", " Wellness & Pantry", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kenco caramel latte", "Wellness & Pantry" , 11500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Shea sugar scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Hollister Feelin Chill", "Bath & Body", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove Relaxing body wash", "Bath & Body", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Gordani Gold", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove beauty cream bar", "Bath & Body", 11200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Acivelle Invisible fresh", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Feminelle smoothing shaving gel", "Bath & Body", 16790, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Glacier deodorant", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Bodycology pink vanilla wish", "Bath & Body", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Seba med intimate wash", "Bath & Body", 15000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Activelle invisible fresh", "Bath & Body", 12990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Oriflame feminelle moisturizing cream", "Bath & Body", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove moisturizing cream", "Bath & Body", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Bobycon cherry blossom", "Bath & Body", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Rixos", "Bath & Body", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Aluminium-free deodorant ", "Bath & Body", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove- men care mineral powder", "Bath & Body", 7200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Tila cocoa butter", "Bath & Body", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["M RIA Skin coconut body lotion", "Bath & Body", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Lizara baby lotion", "Bath & Body", 12950, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Seba med- Repair lotion", "Bath & Body", 21000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove advanced care ", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Sebamed - Skin care oil ", "Bath & Body", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dermafactory hair growth tonic", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Tila Cocoa butter", "Bath & Body", 24550, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Seba med- Olive cleansing bar soap", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Tila body wash", "Bath & Body", 19500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Dr Teals Shea sugar scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],

// //   // Pots
// //   ["Stylpro Wavelength Masks", "Masks & Treatments", 247000, "ceramic,planter", 9],
// //   ["Cyro Rubber Mask", "Masks & Treatments", 36900, "stone,pot,plant", 7],
// //   ["Neck and Chest Mask", "Masks & Treatments", 28600, "rattan,basket,plant", 14],
// //   ["L'occitane cream", "Face Creams", 58900, "green,ceramic,vase", 6, "NEW"],
// //   ["Byoma Hydrating Toner", "Toners", 29400, "succulent,pot", 18],

// //   // Bags
// //   ["Aveeno Body Oil", "Bath & Body", 34500, "tote,bag,leather", 8, "BESTSELLER"],
// //   ["Ex-callus Exfoliating Socks", "Bath & Body", 9500, "handbag,fashion", 5],
// //   // ["Round-lab Toner 150ml", "Toners", 39500, "mini,handbag", 10],
// //   ["Medicube Collagen Jelly Cream", "Face Creams", 33000, "raffia,bag", 11, "NEW"],
// //   ["Exfoliating Toner", "Toners", 39000, "clutch,bag", 7],
// //   ["Healthy Foot Cream", "Body Care", 18999, "canvas,tote,bag", 20],

// //   // Mirrors
// //   // ["Fenty Body Wash", "Body Wash", 64000, "arch,mirror,interior", 4, "THE EDIT"],
// //   ["Dr. Sam's Cleanser", "Cleansers", 53500, "round,mirror,gold", 6],
// //   ["Naturium Body Wash", "Body Wash", 48500, "wall,mirror,decor", 5],
// //   ["Rose Toes Footmask", "Masks & Treatments", 20800, "vanity,mirror,makeup", 16],
// //   ["Cerave Foaming Cleanser", "Cleansers", 63900, "rattan,mirror", 3],

// //   // Creams
// //   ["Dove Moisturizing Cream", "Face Creams", 2800, "face,cream,jar", 5, "BESTSELLER"],
// //   ["Vitamin C glowing mask", "Masks & Treatments", 3500, "moisturizer,cream", 9],
// //   ["The Round lab toner 150ml", "Toners", 39500, "shea,butter,skincare", 13],
// //   ["Sakura Lip Mask", "Lip Care", 2500, "night,cream,skincare", 6],
// //   ["Laneige Moisturizer", "Face Creams", 55000, "hand,cream", 22],
// //   ["Collagen Lip Mask", "Lip Care", 2500, "sunscreen,skincare", 10, "NEW"],

// //   // Serum
// //   ["Cudalie Serum", "Serums", 89300, "serum,dropper", 4, "BESTSELLER"],
// //   ["Sakura Eye Mask", "Eye Care", 2500, "hyaluronic,serum", 7],
// //   ["Mint Foot Lotion", "Body Care", 9580, "vitamin,serum", 5],
// //   ["Glycolic Body Wash", "Body Wash", 41000, "skincare,bottle", 3],
// //   ["Rhode Facial Ceramide", "Self-care Accessories", 76600, "rose,mist,spray", 15],

// //   // Candles
// //   ["Milk Hydrating Mask", "Masks & Treatments", 3500, "candle,amber", 14, "BESTSELLER"],
// //   ["Hydrating Socks", "Bath & Body", 13500, "vanilla,candle", 17],
// //   ["Collagen Lip Mask", "Lip Care", 12800, "lavender,candle", 11],
// //   ["Fenty skin toner", "Toners", 79000, "sandalwood,candle", 8],
// //   ["Collagen Eye Mask", "Eye Care", 2500, "votive,candle", 19],
// //   ["Beauty of Joseon (Probiotic) ", "Self-care Accessories", 27000, "reed,diffuser", 9, "NEW"],

// //   // Home Decor
// //   ["Fenty  Beauty Lip gloss", "Lip Care", 35999, "ceramic,vase", 6, "THE EDIT"],
// //   ["Dried Pampas Bundle", "Home Decor", 165000, "pampas,grass", 12],
// //   ["Collagen gel mask", "Masks & Treatments", 25800, "linen,table,runner", 10],
// //   ["Pore pad", "Masks & Treatments", 39000, "marble,tray", 8],
// //   ["Perfume Oil", "Home Fragrance", 6500, "botanical,print,frame", 7],

// //   // Throws & Linen
// //   ["Fenty body wash", "Body Wash", 64000, "knit,throw,blanket", 6, "BESTSELLER"],
// //   ["Sports Armband", "Accessories", 20000, "linen,pillow,bedroom", 12],
// //   ["Keepsake boxes", "Home Decor", 36900, "velvet,cushion", 15],
// //   ["Fenty beauty lig gloss", "Makeup & Beauty Accessories", 35999, "silk,sleep,mask", 20, "NEW"],
// //   ["rhode cream", "Face Creams", 42500, "bath,towel,spa", 9],

// //   // Tableware
// //   ["Biodance Seakelp mask", "Masks & Treatments", 36900, "stoneware,plates", 7],
// //   ["Pro-collagen cleansing balm", "Cleansers", 131794, "ceramic,mug,coffee", 16],
// //     ["Biodance bio-collagen mask", "Masks & Treatments", 36900, "stoneware,plates", 7],
// //   // ["Gold Cutlery Set", "Self-care Accessories", 28800, "gold,cutlery", 5, "THE EDIT"],
// //   ["Round lab toner 100ml", "Toners", 23200, "crystal,glass,tumbler", 11],
// //   ["Rhode lip gloss", "Lip Care", 49000, "teapot,tea,ceramic", 6],

// //   // Self-care Basics
// //   ["Baylis & Harding present boxes", "Accessories", 36900, "bath,tray,bamboo", 7],
// //   ["Thrill seeker glassy gloss", "Makeup & Beauty Accessories", 22500, "jade,roller,skincare", 18],
// //   // ["Silk Scrunchie Set", "Haircare & Accessories", 6200, "silk,scrunchie", 25, "NEW"],
// //   ["Premium Incense cones ", "Self-care Accessories", 7800, "bath,salts,spa", 14],
// //   ["Foot Scrub", "Bath & Body", 1000, "journal,notebook,pen", 13, "BESTSELLER"],

// //   // Books
// //   ["The Soft Edit Journal", "Books & Journals", 14990 , "journal,book", 24, "NEW"],
// //   // ["Hair & body fragrance ", "Home Fragrance", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Whole body deodorant", "Bath & Body", 14900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Hazel Cleanser", "Cleansers", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Mushy cleanser", "Cleansers", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Estrid Razor", "Self-care Accessories", 26500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["L'occitane Hand balm (cream flavour)", "Body Care", 79880, "journal,notebook,pen", 13, "BESTSELLER"],
// //     // ["Rhode Lip treatment", "Lip Care", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //       // ["Exfoliating Facial Towel ", "Bath & Body", 11000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Disposable Bath Towel", "Bath & Body", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// //     // ["Bath Crystals", "Bath & Body", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
// //       // ["Cottonelle", "Self-care Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Soy wax candle", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //     // ["Litbright Scented Candle", "Candles", 15300, "journal, notebook, pen", 13, "BESTSELLER"],
// //   // ["Citronella Outdoor candle ", "Candles", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Citronella Bucket candle ", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],  
// //   // ["Rose & Mysterious oud Scented candle", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Veyes natural aroma(Air Freshener) ", "Home Fragrance", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Flickering flame ", "Self-care Accessories", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Eyelash Adhesive", "Makeup & Beauty Accessories", 900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Home & Styling Collection ", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Coconut, white amber, vanilla, sandalwoos scented candle", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Led Candle", "Candles", 12000, "journal,notebook,pen", 13, "BESTSELLER"], 
// //   // ["Vanilla Caramel Scented candle ", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Grape essential oil ", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //     // ["AB Room spray ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Iced Violet Home Fragrance", "Home Fragrance", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Splenda Fragrance", "Home Fragrance", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Fragrant Disc", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Fenty body wash", "Body Wash", 64000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Double-sided tabletop mirror", "Home Decor", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Press-on nails-12 pieces", "Makeup & Beauty Accessories", 4200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Disposable Bath Towel", "Bath & Body", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Twinings Strawberry & Raspberry Tea ", "Wellness & Pantry", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Finishing Bag", "Makeup & Beauty Accessories", 3900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["8D-Eyelashes(A pair) ", "Makeup & Beauty Accessories",3000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Multi-function hanger with clips ", "Home Decor", 8700, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Loyd Cold Tea ", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Mokate Ice Frappe ", "Wellness & Pantry", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Neck Pillow (Large)", "Accessories", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
// //     // ["Neck Pillow (Large)", "Accessories", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Splenda Zero-calorie sweetener ", "Wellness & Pantry", 26000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["La Dolce Vita Wall art ", "Home Decor", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Macrame wall mirror (big)", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Macrame wall mirror (big)", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Fannest cleaning cloth ", "Home Decor", 4950, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Soap savers ", "Home Decor", 5900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Makeup Remover (Cleansing towlettes) ", "Cleansers", 14366, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Blossomakeup Eyeliner ", "Makeup & Beauty Accessories", 1800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Spa headband & wristband set ", "Haircare & Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Keratin hair care", "Haircare & Accessories", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Eco argan oil ", "Haircare & Accessories", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Eco olive oil ", "Haircare & Accessories", 8000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   [ "Professional hair comb", "Haircare & Accessories", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Conditioner hair cap", "Haircare & Accessories", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Hair-brush", "Haircare & Accessories", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Excellent houseware ", "Self-care Accessories", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Makeup / Pencil Pouch", "Makeup & Beauty Accessories", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Silky Bonnet", "Haircare & Accessories", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Edge cnontrol hair gel", "Haircare & Accessories", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Pimple patches", "Masks & Treatments", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["NuskiBell Bonnet", "Haircare & Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Lock-in setting spray", "Makeup & Beauty Accessories", 14300, "journal,notebook,pen", 13, "BESTSELLER"], 
// //    ["Della vita knot headband ", "Haircare & Accessories", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Travel bottleset ", "Accessories", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Hair comb", "Haircare & Accessories", 6700, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Kingeyes makeup spray", "Makeup & Beauty Accessories", 1580, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Hair Ties", "Haircare & Accessories", 1500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Body scrub ", "Bath & Body", 2200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash", "Body Wash", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["dishie serum", "Serums", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["Polythene bag", "Accessories", 2500, "terracotta,plant,pot", 12, "BESTSELLER"],
// //       ["Grape essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Coconut essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 // ["Mango essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Honey peach essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Green lime oil", "Self-care Accessories", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Spa solace fragrance diffuser", "Home Fragrance", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Room Spray", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Mango peach essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["AB Fragrant Disc", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Miscellaneous", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kuxuan Fragrances - Vanilla Snake", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kuxuan Fragrances - Dream Lavender", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Scented candle (Love)", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Bougie parfume", "Home Fragrance", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Litbright Scented Candle white tea & wild mint", "Candles", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Serenity Candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Splendid Fragrance Diffuser  ", "Home Fragrance", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Serenity soy wax candle patissier  ", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kuxuan Fragrances- English Pearl Freesia", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Scented candles (Rose & Mysterious oud) ", "Candles", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Jewelry box", "Home Decor", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Citronella outdoor candle", "Candles", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Urban Home Fragrance", "Home Fragrance", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Mokate Gold premium coffee", "Wellness & Pantry", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 ["Aroma Di Rogito Scented Candle ( Bestfriend)", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Mokate gold premium coffee 3 in 1", "Wellness & Pantry", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Rose wonderland fragranced diffuser ", "Home Fragrance", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Miscellaneous", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Scented Candle (Let's Misbehave) ", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Miscellaneous", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Loyd Warming Juicy Lemon ", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Miscellaneous", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         [" ", "Miscellaneous", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         [" Calabash candle  ", "Candles", 16900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Miscellaneous", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["AB Fragrant Disc ", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Loyd Plum & cinnamon", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Haute Home Fragrance", "Home Fragrance", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         [" ", "Miscellaneous", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Citronella candle wax 160g ", "Candles", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Room Spray AB (Marshmellow Rose) ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Cute Little Rose", "Home Fragrance", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Citronella candle wax 160g", "Candles", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Room Spray AB (Marshmellow Rose) ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["LED candle", "Candles", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Litbright Candle light Japanese quincel", "Candles", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 ["Aroma Di Rogito Scented Candle (Peace) ", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Cute Little Rose", "Home Fragrance", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 ["Cosmetic Box", "Home Decor", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
// //                         ["Nature EAU NABATI Oil Diffuser", "Home Fragrance", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Cosmetic Box ", "Home Decor", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 ["Baby Seba med boy milk", "Candles", 15000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Seba med moisturising baby lotion", "Candles", 19000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin pigment perfector (daycare)", "Candles", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Seba med cleansing bar (small) ", "Candles", 7800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin pigment perfector (nightcare)", "Candles", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin moisturising body cream", "Candles", 32800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Madagascar centella", "Candles", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["L'occitane en provence shower oil (250ml) ", "Candles", 52500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Journal", "Candles", 15500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- He who promised is faithful", "Candles", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- Power words", "Candles", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Home & styling collection", "Candles", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Majestic pure massage oil", "Candles", 28400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- How teens win", "Candles", 16550, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- 3-minute prayers for brave boys ", "Candles", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin hydra repair", "Candles", 28850, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Sketch book", "Candles", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Bible devotion for girls", "Candles", 14200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- How to win friends and influence people", "Candles", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Washi tape", "Candles", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["3- minute devotion for girls", "Candles", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- Surrounded by liars", "Candles", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The praying woman's devotional", "Candles", 14600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- A Parent's Guide To Youtube ", "Candles", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dishie serum", "Candles", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- Moments with God for men", "Candles", 13600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Biodeance refreshing sea mask", "Candles", 36900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["NLT Premium gift bible", "Candles", 25000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- Venice Italy", "Candles", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Blackberry & bay premium incense sticks", "Candles", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Mushy face & body cleanser", "Candles", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- Surrounded by bad bosses", "Candles", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Flickering flame", "Candles", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- 3-minute prayers for courageous girls", "Candles", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Bible devotion for boys", "Candles", 14200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- Hidden Potentials", "Candles", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- One Minute Devotion For Girls", "Candles", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- Finding  Me", "Candles", 30800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- A Parent's Guide To Pornography", "Candles", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- Surrounded by idiots", "Candles", 18800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Medicube face brush", "Candles", 18930, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Acai berry bath crystals", "Candles", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Activelle Deodorant", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- Raising the complete child", "Candles", 10700, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eyelash Adhesive", "Candles", 900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["The book- Capri Dolce Vita", "Candles", 12200, "journal,notebook,pen", 15, "BESTSELLER"],
// //         ["Veyes Reed Diffuse", "Candles", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Women's devotional bible", "Candles", 29500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Marvis whitening mint", "Candles", 28000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Exfoliating facial towels", "Candles", 11000, "journal,notebook,pen", 13, "BESTSELLER"],

        
       


// //         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],




        
// //         // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],





        










  


  
// //       //  ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],




        










  



            



// // ];

// // const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// // const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// // export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
// //   const id = i + 1;

// //   return {
// //     id: 100 + id,
// //     name: r[0],
// //     category: r[1],
// //     price: r[2],
// //     image: PRODUCT_IMAGES[i],
// //     stock: r[4],
// //     tag: r[5],
// //     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
// //     frequent: frequentIds.has(id),
// //     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
// //   };
// // });

// // export const COLLECTIONS = [
// //   { name: "Accessories", slug: "accessories", kw: "accessories", blurb: "Useful little pieces for everyday living." },
// //   { name: "Bath & Body", slug: "bath-body", kw: "bath,body care", blurb: "Comforting rituals for body, bath and beyond." },
// //   { name: "Body Care", slug: "body-care", kw: "body care,skincare", blurb: "Nourishing care for skin from neck to toe." },
// //   { name: "Body Wash", slug: "body-wash", kw: "body wash", blurb: "A fresh, thoughtful cleanse for every shower." },
// //   { name: "Books & Journals", slug: "books-journals", kw: "book,journal", blurb: "A little inspiration for a softer everyday." },
// //   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
// //   { name: "Cleansers", slug: "cleansers", kw: "skincare,cleanser", blurb: "A fresh start for your daily skincare ritual." },
// //   { name: "Eye Care", slug: "eye-care", kw: "eye care", blurb: "Delicate care for the eye area." },
// //   { name: "Face Creams", slug: "face-creams", kw: "skincare,face cream", blurb: "Everyday comfort and hydration for your face." },
// //   { name: "Haircare & Accessories", slug: "haircare-accessories", kw: "haircare", blurb: "Thoughtful essentials for your hair and styling rituals." },
// //   { name: "Home Decor", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
// //   { name: "Home Fragrance", slug: "home-fragrance", kw: "home fragrance,candle", blurb: "Scented touches for a softer atmosphere." },
// //   { name: "Lip Care", slug: "lip-care", kw: "lip care", blurb: "Comfort and care for your lips." },
// //   { name: "Makeup & Beauty Accessories", slug: "makeup-beauty-accessories", kw: "makeup,beauty", blurb: "Finishing touches for your beauty routine." },
// //   { name: "Masks & Treatments", slug: "masks-treatments", kw: "skincare,face mask", blurb: "Targeted skincare moments for a little extra care." },
// //   { name: "Miscellaneous", slug: "miscellaneous", kw: "self care,beauty", blurb: "A few lovely finds awaiting their perfect routine." },
// //   { name: "Self-care Accessories", slug: "self-care-accessories", kw: "self care,beauty", blurb: "Small essentials for your everyday self-care." },
// //   { name: "Serums", slug: "serums", kw: "skincare,serum", blurb: "Targeted care, thoughtful formulas." },
// //   { name: "Sun Care", slug: "sun-care", kw: "sunscreen", blurb: "Daily protection for skin under the sun." },
// //   { name: "Toners", slug: "toners", kw: "skincare,toner", blurb: "A refreshing step between cleansing and moisturising." },
// //   { name: "Wellness & Pantry", slug: "wellness-pantry", kw: "tea,coffee", blurb: "Little comforts for your daily pause." },
// // ].map((c, i) => ({
// //   ...c,
// //   image: img(c.kw, 300 + i, 800, 1000),
// //   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// // }));

// // export const SHOP_BANNERS = [
// //   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
// //   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
// //   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
// //   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
// //   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
// //   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// // ];

// // // ---------------------------------------------------------------
// // // LOVER VIDEOS
// // // ---------------------------------------------------------------
// // export type LoverVideo = {
// //   id: number;
// //   title: string;
// //   product: string;
// //   src: string;
// //   sourceUrl: string;
// //   duration: string;
// //   muted: boolean;
// //   loop: boolean;
// //   playsInline: boolean;
// // };

// // export const LOVER_VIDEOS: LoverVideo[] = [
// //   {
// //     id: 1,
// //     title: "Your morning glow ritual",
// //     product: "The Daily Glow Serum",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "3 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 2,
// //     title: "A moment of deep hydration",
// //     product: "Cloud Nine Moisturiser",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 3,
// //     title: "The soft skin ritual",
// //     product: "Soft Focus Face Cream",
// //     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
// //     duration: "11 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 4,
// //     title: "Slow evenings, warm light",
// //     product: "Amber Dusk Candle",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 5,
// //     title: "A little green moment",
// //     product: "Terracotta Bloom Plant Pot",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "Skincare and plant styling",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 6,
// //     title: "Everyday, carried beautifully",
// //     product: "The Everyday Tote",
// //     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
// //     duration: "13 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 7,
// //     title: "A softer view of home",
// //     product: "Arch Standing Mirror",
// //     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
// //     duration: "22 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 8,
// //     title: "Make room for softness",
// //     product: "Cloud Knit Throw",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 9,
// //     title: "A bath-night reset",
// //     product: "Bath Salts — Eucalyptus",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 10,
// //     title: "A little ritual, every day",
// //     product: "Hydra Dew Serum",
// //     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
// //     duration: "12 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// // ];

// // export const MARQUEE_ITEMS = [
// //   "Pots",
// //   "Bags",
// //   "Mirrors",
// //   "Creams",
// //   "Serums",
// //   "Candles",
// //   "Books",
// //   "Throws & Linen",
// //   "Tableware",
// //   "Self-care Basics",
// // ];

// // export const QUOTES = [
// //   "It's literally The Soft Edit. Live beautifully.",
// //   "Self-care is not selfish. It is how you refill your cup.",
// //   "Make room for a softer kind of life.",
// //   "Rest is a ritual, not a reward.",
// //   "Be gentle with yourself. You are doing beautifully.",
// //   "Small rituals, big glow.",
// // ];

// // export const ngn = (n: number) =>
// //   new Intl.NumberFormat("en-NG", {
// //     style: "currency",
// //     currency: "NGN",
// //     maximumFractionDigits: 0,
// //   }).format(n);

// // export const slugify = (s: string) =>
// //   s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");



// // // // // The Soft Edit — catalogue data.
// // // // // Product images are imported from src/images (image01 - image54).
// // // // // Replace any file in src/images with your own photo of the same name to update it.

// // // // export type StoreProduct = {
// // // //   id: number;
// // // //   name: string;
// // // //   category: string; // one of COLLECTIONS[].name
// // // //   price: number; // Naira
// // // //   image: string;
// // // //   stock: number;
// // // //   tag?: string;
// // // //   bestSeller?: boolean;
// // // //   frequent?: boolean;
// // // //   blurb: string;
// // // // };

// // // // // ---------------------------------------------------------------
// // // // // PRODUCT IMAGES — imported (54 total)
// // // // // Put image01.jpg ... image54.jpg inside src/images/
// // // // // If your files are .png or .webp, change the extension below.
// // // // // ---------------------------------------------------------------
// // // // import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// // // // import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// // // // import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// // // // import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// // // // import image05 from "../images/IMG-20261115-WA0017.jpg";
// // // // import image06 from "../images/IMG-20261115-WA0018.jpg";
// // // // import image07 from "../images/IMG-20261115-WA0019.jpg";
// // // // import image08 from "../images/IMG-20261115-WA0020.jpg";
// // // // import image09 from "../images/IMG-20261115-WA0021.jpg";

// // // // import image10 from "../images/IMG-20261115-WA0022.jpg";
// // // // import image11 from "../images/IMG-20261115-WA0023.jpg";
// // // // import image12 from "../images/IMG-20261115-WA0024.jpg";
// // // // import image13 from "../images/IMG-20261115-WA0025.jpg";
// // // // import image14 from "../images/IMG-20261115-WA0026.jpg";
// // // // import image15 from "../images/IMG-20261115-WA0027.jpg";
// // // // import image16 from "../images/IMG-20261115-WA0028.jpg";
// // // // import image17 from "../images/IMG-20261115-WA0029.jpg";
// // // // import image18 from "../images/IMG-20261115-WA0030.jpg";
// // // // import image19 from "../images/IMG-20261115-WA0031.jpg";
// // // // import image20 from "../images/IMG-20261115-WA0032.jpg";
// // // // import image21 from "../images/IMG-20261115-WA0033.jpg";
// // // // import image22 from "../images/IMG-20261115-WA0034.jpg";
// // // // import image23 from "../images/IMG-20261115-WA0035.jpg";
// // // // import image24 from "../images/IMG-20261115-WA0036.jpg";
// // // // import image25 from "../images/IMG-20261115-WA0037.jpg";
// // // // import image26 from "../images/IMG-20261115-WA0038.jpg";
// // // // import image27 from "../images/IMG-20261115-WA0039.jpg";
// // // // import image28 from "../images/IMG-20261115-WA0040.jpg";
// // // // import image29 from "../images/IMG-20261115-WA0041.jpg";
// // // // import image30 from "../images/IMG-20261115-WA0042.jpg";
// // // // import image31 from "../images/IMG-20261115-WA0043.jpg";
// // // // import image32 from "../images/IMG-20261115-WA0044.jpg";
// // // // import image33 from "../images/IMG-20261115-WA0045.jpg";
// // // // import image34 from "../images/IMG-20261115-WA0046.jpg";
// // // // import image35 from "../images/IMG-20261115-WA0047.jpg";
// // // // import image36 from "../images/IMG-20261115-WA0048.jpg";
// // // // import image37 from "../images/IMG-20261115-WA0049.jpg";
// // // // import image38 from "../images/IMG-20261115-WA0050.jpg";
// // // // import image39 from "../images/IMG-20261115-WA0051.jpg";
// // // // import image40 from "../images/IMG-20261115-WA0052.jpg";
// // // // import image41 from "../images/IMG-20261115-WA0053.jpg";
// // // // import image42 from "../images/IMG-20261115-WA0054.jpg";
// // // // import image43 from "../images/IMG-20261115-WA0055.jpg";
// // // // import image44 from "../images/IMG-20261115-WA0056.jpg";
// // // // import image45 from "../images/IMG-20261115-WA0057.jpg";
// // // // import image46 from "../images/IMG-20261115-WA0058.jpg";
// // // // import image47 from "../images/IMG-20261115-WA0059.jpg";
// // // // import image48 from "../images/IMG-20261115-WA0060.jpg";
// // // // import image49 from "../images/IMG-20261115-WA0061.jpg";
// // // // import image50 from "../images/IMG-20261115-WA0062.jpg";
// // // // import image51 from "../images/IMG-20261115-WA0063.jpg";
// // // // import image52 from "../images/IMG-20261115-WA0064.jpg";
// // // // import image53 from "../images/IMG-20261115-WA0065.jpg";
// // // // import image54 from "../images/IMG-20261115-WA0068.jpg";
// // // // import image55 from "../images/books.jpg"
// // // // // Same order as the rows below: image01 = first product, image54 = last product.
// // // // const PRODUCT_IMAGES: string[] = [
// // // //   image01, image02, image03, image04, image05, image06, image07, image08, image09, image10,
// // // //   image11, image12, image13, image14, image15, image16, image17, image18, image19, image20,
// // // //   image21, image22, image23, image24, image25, image26, image27, image28, image29, image30,
// // // //   image31, image32, image33, image34, image35, image36, image37, image38, image39, image40,
// // // //   image41, image42, image43, image44, image45, image46, image47, image48, image49, image50,
// // // //   image51, image52, image53, image54,image55
// // // // ];

// // // // // const img = (kw: string, id: number, w = 700, h = 880) =>
// // // // //   `https://loremflickr.com/${w}/${h}/${kw}?lock=${id}`;

// // // // // Still used for the collection cover images below (not the products).
// // // // const img = (kw: string, id: number, w = 700, h = 880) => {
// // // //   const photos: Record<string, string[]> = {
// // // //     terracotta: [
// // // //       "photo-1485955900006-10f4d324d411",
// // // //       "photo-1416879595882-3373a0480b5b",
// // // //     ],
// // // //     ceramic: [
// // // //       "photo-1578500494198-246f612d3b3d",
// // // //       "photo-1578749556568-bc2c40e68b61",
// // // //     ],
// // // //     stone: [
// // // //       "photo-1578749556568-bc2c40e68b61",
// // // //       "photo-1610701596007-11502861dcfa",
// // // //     ],
// // // //     rattan: [
// // // //       "photo-1594818379496-da1e345b0ded",
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //     ],
// // // //     green: [
// // // //       "photo-1485955900006-10f4d324d411",
// // // //       "photo-1416879595882-3373a0480b5b",
// // // //     ],
// // // //     succulent: [
// // // //       "photo-1501004318641-b39e6451bec6",
// // // //       "photo-1485955900006-10f4d324d411",
// // // //     ],
// // // //     tote: [
// // // //       "photo-1544816155-12df9643f363",
// // // //       "photo-1584917865442-de89df76afd3",
// // // //     ],
// // // //     handbag: [
// // // //       "photo-1584917865442-de89df76afd3",
// // // //       "photo-1590874103328-eac38a683ce7",
// // // //     ],
// // // //     mini: [
// // // //       "photo-1584917865442-de89df76afd3",
// // // //       "photo-1590874103328-eac38a683ce7",
// // // //     ],
// // // //     raffia: [
// // // //       "photo-1590874103328-eac38a683ce7",
// // // //       "photo-1584917865442-de89df76afd3",
// // // //     ],
// // // //     clutch: [
// // // //       "photo-1584917865442-de89df76afd3",
// // // //       "photo-1590874103328-eac38a683ce7",
// // // //     ],
// // // //     canvas: [
// // // //       "photo-1544816155-12df9643f363",
// // // //       "photo-1584917865442-de89df76afd3",
// // // //     ],
// // // //     arch: [
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //     ],
// // // //     round: [
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //     ],
// // // //     wall: [
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //     ],
// // // //     vanity: [
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //     ],
// // // //     cream: [
// // // //       "photo-1556228720-195a672e8a03",
// // // //       "photo-1601049541289-9b1b7bbbfe19",
// // // //     ],
// // // //     moisturizer: [
// // // //       "photo-1608248543803-ba4f8c70ae0b",
// // // //       "photo-1556229010-6c3f2c9ca5f8",
// // // //     ],
// // // //     shea: [
// // // //       "photo-1601049541289-9b1b7bbbfe19",
// // // //       "photo-1556228720-195a672e8a03",
// // // //     ],
// // // //     night: [
// // // //       "photo-1556229010-6c3f2c9ca5f8",
// // // //       "photo-1608248543803-ba4f8c70ae0b",
// // // //     ],
// // // //     hand: [
// // // //       "photo-1601049541289-9b1b7bbbfe19",
// // // //       "photo-1556228720-195a672e8a03",
// // // //     ],
// // // //     sunscreen: [
// // // //       "photo-1556228720-195a672e8a03",
// // // //       "photo-1608248543803-ba4f8c70ae0b",
// // // //     ],
// // // //     serum: [
// // // //       "photo-1608248543803-ba4f8c70ae0b",
// // // //       "photo-1601049541289-9b1b7bbbfe19",
// // // //     ],
// // // //     hyaluronic: [
// // // //       "photo-1608248543803-ba4f8c70ae0b",
// // // //       "photo-1556229010-6c3f2c9ca5f8",
// // // //     ],
// // // //     vitamin: [
// // // //       "photo-1556229010-6c3f2c9ca5f8",
// // // //       "photo-1608248543803-ba4f8c70ae0b",
// // // //     ],
// // // //     skincare: [
// // // //       "photo-1601049541289-9b1b7bbbfe19",
// // // //       "photo-1608248543803-ba4f8c70ae0b",
// // // //     ],
// // // //     rose: [
// // // //       "photo-1556229010-6c3f2c9ca5f8",
// // // //       "photo-1608248543803-ba4f8c70ae0b",
// // // //     ],
// // // //     candle: [
// // // //       "photo-1603006905003-be475563bc59",
// // // //       "photo-1602874801007-bd458bb1b8b6",
// // // //     ],
// // // //     amber: [
// // // //       "photo-1603006905003-be475563bc59",
// // // //       "photo-1602874801007-bd458bb1b8b6",
// // // //     ],
// // // //     vanilla: [
// // // //       "photo-1603006905003-be475563bc59",
// // // //       "photo-1602874801007-bd458bb1b8b6",
// // // //     ],
// // // //     lavender: [
// // // //       "photo-1603006905003-be475563bc59",
// // // //       "photo-1602874801007-bd458bb1b8b6",
// // // //     ],
// // // //     sandalwood: [
// // // //       "photo-1603006905003-be475563bc59",
// // // //       "photo-1602874801007-bd458bb1b8b6",
// // // //     ],
// // // //     votive: [
// // // //       "photo-1602874801007-bd458bb1b8b6",
// // // //       "photo-1603006905003-be475563bc59",
// // // //     ],
// // // //     reed: [
// // // //       "photo-1603006905003-be475563bc59",
// // // //       "photo-1602874801007-bd458bb1b8b6",
// // // //     ],
// // // //     home: [
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //     ],
// // // //     pampas: [
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //     ],
// // // //     linen: [
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //     ],
// // // //     marble: [
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //     ],
// // // //     botanical: [
// // // //       "photo-1497250681960-ef046c08a56e",
// // // //       "photo-1485955900006-10f4d324d411",
// // // //     ],
// // // //     knit: [
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //     ],
// // // //     pillow: [
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //     ],
// // // //     velvet: [
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //     ],
// // // //     silk: [
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //       "photo-1618221195710-dd6b41faaea6",
// // // //     ],
// // // //     bath: [
// // // //       "photo-1601049541289-9b1b7bbbfe19",
// // // //       "photo-1556228720-195a672e8a03",
// // // //     ],
// // // //     stoneware: [
// // // //       "photo-1490312278390-ab64016e0aa9",
// // // //       "photo-1578749556568-bc2c40e68b61",
// // // //     ],
// // // //     glazed: [
// // // //       "photo-1578749556568-bc2c40e68b61",
// // // //       "photo-1490312278390-ab64016e0aa9",
// // // //     ],
// // // //     gold: [
// // // //       "photo-1490312278390-ab64016e0aa9",
// // // //       "photo-1578749556568-bc2c40e68b61",
// // // //     ],
// // // //     crystal: [
// // // //       "photo-1490312278390-ab64016e0aa9",
// // // //       "photo-1578749556568-bc2c40e68b61",
// // // //     ],
// // // //     bamboo: [
// // // //       "photo-1601049541289-9b1b7bbbfe19",
// // // //       "photo-1616486338812-3dadae4b4ace",
// // // //     ],
// // // //     jade: [
// // // //       "photo-1556229010-6c3f2c9ca5f8",
// // // //       "photo-1608248543803-ba4f8c70ae0b",
// // // //     ],
// // // //     journal: [
// // // //       "photo-1544816155-12df9643f363",
// // // //       "photo-1455390582262-044cdead277a",
// // // //     ],
// // // //     spa: [
// // // //       "photo-1601049541289-9b1b7bbbfe19",
// // // //       "photo-1556229010-6c3f2c9ca5f8",
// // // //     ],
// // // //   };

// // // //   const keyword = kw.split(",")[0].trim().toLowerCase();
// // // //   const options = photos[keyword] ?? photos.home;
// // // //   const photoId = options[(id - 1) % options.length];

// // // //   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// // // // };


// // // // type Row = [string, string, number, string, number, string?];

// // // // const rows: Row[] = [
// // // //   // Pots
// // // //   ["Polythene bag", "Masks", 5000, "terracotta,plant,pot", 12, "BESTSELLER"],
// // // //   ["Stylpro Wavelength Masks", "Pots", 24700, "ceramic,planter", 9],
// // // //   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
// // // //   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
// // // //   ["L'occitane cream", "Cream", 25400, "green,ceramic,vase", 6, "NEW"],
// // // //   ["Byoma Hydrating Toner", "Toner", 22500, "succulent,pot", 18],
// // // //   // Bags
// // // //   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
// // // //   ["Ex-callus Exfoliating Socks", "Bags", 22000, "handbag,fashion", 5],
// // // //   ["Round-lab Toner", "Bags", 29800, "mini,handbag", 10],
// // // //   ["Collagen Jelly Cream", "Bags", 27500, "raffia,bag", 11, "NEW"],
// // // //   ["Exfoliating Toner", "Bags", 21500, "clutch,bag", 7],
// // // //   ["Foot Cream", "Creams", 12800, "canvas,tote,bag", 20],
// // // //   // Mirrors
// // // //   ["Fenty Body Wash", "Mirrors", 28000, "arch,mirror,interior", 4, "THE EDIT"],
// // // //   ["Dr. Sam's Cleanser", "Mirrors", 36500, "round,mirror,gold", 6],
// // // //   ["Naturium Body Wash", "Mirrors", 35000, "wall,mirror,decor", 5],
// // // //   ["Rose Toes Footmask", "Mirrors", 11500, "vanity,mirror,makeup", 16],
// // // //   ["Cerave Foaming Cleanser", "Mirrors", 42000, "rattan,mirror", 3],
// // // //   // Creams
// // // //   ["Dove Moisturizing Cream", "Creams", 27500, "face,cream,jar", 5, "BESTSELLER"],
// // // //   ["Vitamin C glowing mask", "Creams", 16000, "moisturizer,cream", 9],
// // // //   ["The Round lab toner", "Creams", 14500, "shea,butter,skincare", 13],
// // // //   ["Lip Mask", "Creams", 19800, "night,cream,skincare", 6],
// // // //   ["Velvet Hand Cream", "Creams", 7800, "hand,cream", 22],
// // // //   ["Daily Veil SPF 50", "Creams", 15500, "sunscreen,skincare", 10, "NEW"],
// // // //   // Serums
// // // //   ["The Daily Glow Serum", "Serums", 14000, "serum,dropper", 4, "BESTSELLER"],
// // // //   ["Hydra Dew Serum", "Serums", 15200, "hyaluronic,serum", 7],
// // // //   ["Vitamin C Radiance Drops", "Serums", 16800, "vitamin,serum", 5],
// // // //   ["Overnight Repair Elixir", "Serums", 21000, "skincare,bottle", 3],
// // // //   ["Rose Petal Face Mist", "Serums", 9500, "rose,mist,spray", 15],
// // // //   // Candles
// // // //   ["Amber Dusk Candle", "Candles", 13500, "candle,amber", 14, "BESTSELLER"],
// // // //   ["Vanilla Cloud Candle", "Candles", 12500, "vanilla,candle", 17],
// // // //   ["Lavender Hour Candle", "Candles", 12800, "lavender,candle", 11],
// // // //   ["Sandalwood Glow Candle", "Candles", 14800, "sandalwood,candle", 8],
// // // //   ["Mini Votive Trio", "Candles", 8200, "votive,candle", 19],
// // // //   ["Reed Diffuser — Soft Linen", "Candles", 16500, "reed,diffuser", 9, "NEW"],
// // // //   // Home Decor
// // // //   ["Sculpted Ceramic Vase", "Books", 24500, "ceramic,vase", 6, "THE EDIT"],
// // // //   ["Dried Pampas Bundle", "Books", 9800, "pampas,grass", 12],
// // // //   ["Linen Table Runner", "Books", 11800, "linen,table,runner", 10],
// // // //   ["Marble Trinket Tray", "Books", 14200, "marble,tray", 8],
// // // //   ["Framed Botanical Print", "Books", 19500, "botanical,print,frame", 7],
// // // //   // Throws & Linen
// // // //   ["Cloud Knit Throw", "Throws & Linen", 38500, "knit,throw,blanket", 6, "BESTSELLER"],
// // // //   ["Pure Linen Pillowcase Pair", "Throws & Linen", 18500, "linen,pillow,bedroom", 12],
// // // //   ["Velvet Cushion Cover", "Throws & Linen", 11200, "velvet,cushion", 15],
// // // //   ["Silk Sleep Eye Mask", "Throws & Linen", 8800, "silk,sleep,mask", 20, "NEW"],
// // // //   ["Waffle Bath Towel Set", "Throws & Linen", 26500, "bath,towel,spa", 9],
// // // //   // Tableware
// // // //   ["Stoneware Dinner Plate Set", "Tableware", 32500, "stoneware,plates", 7],
// // // //   ["Glazed Coffee Mug Duo", "Tableware", 10500, "ceramic,mug,coffee", 16],
// // // //   ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
// // // //   ["Crystal Tumbler Pair", "Tableware", 13800, "crystal,glass,tumbler", 11],
// // // //   ["Ceramic Teapot & Cups", "Tableware", 24800, "teapot,tea,ceramic", 6],
// // // //   // Self-care Basics
// // // //   ["Bamboo Bath Tray", "Self-care Basics", 19800, "bath,tray,bamboo", 7],
// // // //   ["Jade Face Roller", "Self-care Basics", 7800, "jade,roller,skincare", 18],
// // // //   ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
// // // //   ["Bath Salts — Eucalyptus", "Self-care Basics", 8800, "bath,salts,spa", 14],
// // // //   ["Journal & Pen Gift Set", "Self-care Basics", 12500, "journal,notebook,pen", 13, "BESTSELLER"],
// // // // ];

// // // // const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// // // // const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// // // // export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
// // // //   const id = i + 1;
// // // //   return {
// // // //     id: 100 + id, // offset so it never clashes with the 4 original demo products
// // // //     name: r[0],
// // // //     category: r[1],
// // // //     price: r[2],
// // // //     image: PRODUCT_IMAGES[i], // imported image01 - image54
// // // //     stock: r[4],
// // // //     tag: r[5],
// // // //     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
// // // //     frequent: frequentIds.has(id),
// // // //     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
// // // //   };
// // // // });

// // // // export const COLLECTIONS = [
// // // //   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
// // // //   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
// // // //   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
// // // //   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
// // // //   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
// // // //   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
// // // //   { name: "Books", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
// // // //   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
// // // //   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
// // // //   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// // // // ].map((c, i) => ({
// // // //   ...c,
// // // //   image: img(c.kw, 300 + i, 800, 1000),
// // // //   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// // // // }));

// // // // export const SHOP_BANNERS = [
// // // //   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
// // // //   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
// // // //   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
// // // //   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
// // // //   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
// // // //   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// // // // ];

// // // // // export const LOVER_VIDEOS = [
// // // // //   { id: 1, title: "Morning glow routine", product: "The Daily Glow Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
// // // // //   { id: 2, title: "Candle-lit evenings", product: "Amber Dusk Candle", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
// // // // //   { id: 3, title: "Styling my corner", product: "Terracotta Bloom Plant Pot", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
// // // // //   { id: 4, title: "Out the door with my tote", product: "The Everyday Tote", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
// // // // //   { id: 5, title: "Mirror check", product: "Arch Standing Mirror", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
// // // // //   { id: 6, title: "Night cream, night ritual", product: "Silk Night Cream", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
// // // // //   { id: 7, title: "Sunday throw season", product: "Cloud Knit Throw", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
// // // // //   { id: 8, title: "Setting the table", product: "Stoneware Dinner Plate Set", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
// // // // //   { id: 9, title: "Bath-night basics", product: "Bath Salts — Eucalyptus", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" },
// // // // //   { id: 10, title: "Hydrate and go", product: "Hydra Dew Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
// // // // // ];


// // // // export type LoverVideo = {
// // // //   id: number;
// // // //   title: string;
// // // //   product: string;
// // // //   src: string;
// // // //   sourceUrl: string;
// // // //   duration: string;
// // // //   muted: boolean;
// // // //   loop: boolean;
// // // //   playsInline: boolean;
// // // // };


// // // // export const LOVER_VIDEOS: LoverVideo[] = [
// // // //   {
// // // //     id: 1,
// // // //     title: "Your morning glow ritual",
// // // //     product: "The Daily Glow Serum",
// // // //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// // // //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// // // //     duration: "3 seconds",
// // // //     muted: true,
// // // //     loop: true,
// // // //     playsInline: true,
// // // //   },
// // // //   {
// // // //     id: 2,
// // // //     title: "A moment of deep hydration",
// // // //     product: "Cloud Nine Moisturiser",
// // // //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// // // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// // // //     duration: "28 seconds",
// // // //     muted: true,
// // // //     loop: true,
// // // //     playsInline: true,
// // // //   },
// // // //   {
// // // //     id: 3,
// // // //     title: "The soft skin ritual",
// // // //     product: "Soft Focus Face Cream",
// // // //     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
// // // //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
// // // //     duration: "11 seconds",
// // // //     muted: true,
// // // //     loop: true,
// // // //     playsInline: true,
// // // //   },
// // // //   {
// // // //     id: 4,
// // // //     title: "Slow evenings, warm light",
// // // //     product: "Amber Dusk Candle",
// // // //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// // // //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// // // //     duration: "Product ambience",
// // // //     muted: true,
// // // //     loop: true,
// // // //     playsInline: true,
// // // //   },
// // // //   {
// // // //     id: 5,
// // // //     title: "A little green moment",
// // // //     product: "Terracotta Bloom Plant Pot",
// // // //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// // // //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// // // //     duration: "Skincare and plant styling",
// // // //     muted: true,
// // // //     loop: true,
// // // //     playsInline: true,
// // // //   },
// // // //   {
// // // //     id: 6,
// // // //     title: "Everyday, carried beautifully",
// // // //     product: "The Everyday Tote",
// // // //     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
// // // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
// // // //     duration: "13 seconds",
// // // //     muted: true,
// // // //     loop: true,
// // // //     playsInline: true,
// // // //   },
// // // //   {
// // // //     id: 7,
// // // //     title: "A softer view of home",
// // // //     product: "Arch Standing Mirror",
// // // //     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
// // // //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
// // // //     duration: "22 seconds",
// // // //     muted: true,
// // // //     loop: true,
// // // //     playsInline: true,
// // // //   },
// // // //   {
// // // //     id: 8,
// // // //     title: "Make room for softness",
// // // //     product: "Cloud Knit Throw",
// // // //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// // // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// // // //     duration: "28 seconds",
// // // //     muted: true,
// // // //     loop: true,
// // // //     playsInline: true,
// // // //   },
// // // //   {
// // // //     id: 9,
// // // //     title: "A bath-night reset",
// // // //     product: "Bath Salts — Eucalyptus",
// // // //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// // // //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// // // //     duration: "Product ambience",
// // // //     muted: true,
// // // //     loop: true,
// // // //     playsInline: true,
// // // //   },
// // // //   {
// // // //     id: 10,
// // // //     title: "A little ritual, every day",
// // // //     product: "Hydra Dew Serum",
// // // //     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
// // // //     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
// // // //     duration: "12 seconds",
// // // //     muted: true,
// // // //     loop: true,
// // // //     playsInline: true,
// // // //   },
// // // // ];

// // // // export const MARQUEE_ITEMS = [
// // // //   "Pots", "Bags", "Mirrors", "Creams", "Serums", "Candles", "Books",
// // // //   "Throws & Linen", "Tableware", "Self-care Basics",
// // // // ];

// // // // export const QUOTES = [
// // // //   "It's literally The Soft Edit. Live beautifully.",
// // // //   "Self-care is not selfish. It is how you refill your cup.",
// // // //   "Make room for a softer kind of life.",
// // // //   "Rest is a ritual, not a reward.",
// // // //   "Be gentle with yourself. You are doing beautifully.",
// // // //   "Small rituals, big glow.",
// // // // ];

// // // // export const ngn = (n: number) =>
// // // //   new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);

// // // // export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");


// // // // The Soft Edit — catalogue data.
// // // // Product images are imported from src/images (image01 - image55).
// // // // Replace any file in src/images with your own photo of the same name to update it.

// // // export type StoreProduct = {
// // //   id: number;
// // //   name: string;
// // //   category: string;
// // //   price: number;
// // //   image: string;
// // //   stock: number;
// // //   tag?: string;
// // //   bestSeller?: boolean;
// // //   frequent?: boolean;
// // //   blurb: string;
// // // };

// // // // ---------------------------------------------------------------
// // // // PRODUCT IMAGES — imported (55 total)
// // // // Put image01.jpg ... image54.jpg and books.jpg inside src/images/
// // // // ---------------------------------------------------------------
// // // import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// // // import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// // // import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// // // import image05 from "../images/IMG-20261115-WA0017.jpg";
// // // import image06 from "../images/IMG-20261115-WA0018.jpg";
// // // import image07 from "../images/IMG-20261115-WA0019.jpg";
// // // import image08 from "../images/IMG-20261115-WA0020.jpg";
// // // import image09 from "../images/IMG-20261115-WA0021.jpg";

// // // import image10 from "../images/IMG-20261115-WA0022.jpg";
// // // import image11 from "../images/IMG-20261115-WA0023.jpg";
// // // import image12 from "../images/IMG-20261115-WA0024.jpg";
// // // import image13 from "../images/IMG-20261115-WA0025.jpg";
// // // import image14 from "../images/IMG-20261115-WA0026.jpg";
// // // import image15 from "../images/IMG-20261115-WA0027.jpg";
// // // import image16 from "../images/IMG-20261115-WA0028.jpg";
// // // import image17 from "../images/IMG-20261115-WA0029.jpg";
// // // import image18 from "../images/IMG-20261115-WA0030(1).jpg";
// // // import image19 from "../images/IMG-20261115-WA0031.jpg";
// // // import image20 from "../images/IMG-20261115-WA0032.jpg";
// // // import image21 from "../images/IMG-20261115-WA0033.jpg";
// // // import image22 from "../images/IMG-20261115-WA0034.jpg";
// // // import image23 from "../images/IMG-20261115-WA0035.jpg";
// // // import image24 from "../images/IMG-20261115-WA0036.jpg";
// // // import image25 from "../images/IMG-20261115-WA0037.jpg";
// // // import image26 from "../images/IMG-20261115-WA0038.jpg";
// // // import image27 from "../images/IMG-20261115-WA0039.jpg";
// // // import image28 from "../images/IMG-20261115-WA0040.jpg";
// // // import image29 from "../images/IMG-20261115-WA0041.jpg";
// // // import image30 from "../images/IMG-20261115-WA0042.jpg";
// // // import image31 from "../images/IMG-20261115-WA0043.jpg";
// // // import image32 from "../images/IMG-20261115-WA0044.jpg";
// // // import image33 from "../images/IMG-20261115-WA0045.jpg";
// // // import image34 from "../images/IMG-20261115-WA0046.jpg";
// // // import image35 from "../images/IMG-20261115-WA0047.jpg";
// // // import image36 from "../images/IMG-20261115-WA0048.jpg";
// // // import image37 from "../images/IMG-20261115-WA0049.jpg";
// // // import image38 from "../images/IMG-20261115-WA0050.jpg";
// // // import image39 from "../images/IMG-20261115-WA0051.jpg";
// // // import image40 from "../images/IMG-20261115-WA0052.jpg";
// // // import image41 from "../images/IMG-20261115-WA0053.jpg";
// // // import image42 from "../images/IMG-20261115-WA0054.jpg";
// // // import image43 from "../images/IMG-20261115-WA0055.jpg";
// // // import image44 from "../images/IMG-20261115-WA0056.jpg";
// // // import image45 from "../images/IMG-20261115-WA0057.jpg";
// // // import image46 from "../images/IMG-20261115-WA0058.jpg";
// // // import image47 from "../images/IMG-20261115-WA0059.jpg";
// // // import image48 from "../images/IMG-20261115-WA0060.jpg";
// // // import image49 from "../images/IMG-20261115-WA0061.jpg";
// // // import image50 from "../images/IMG-20261115-WA0062.jpg";
// // // import image51 from "../images/IMG-20261115-WA0063.jpg";
// // // // import image52 from "../images/IMG-20261115-WA0064.jpg";
// // // import image53 from "../images/IMG-20261115-WA0065.jpg";
// // // import image54 from "../images/IMG-20261115-WA0068.jpg";
// // // import image55 from "../images/books.jpg";
// // // // import image56 from "../images/IMG-20261117-WA0004.jpg";
// // // // import image57 from "../images/IMG-20261117-WA0008.jpg";
// // // // import image58 from "../images/IMG-20261117-WA0011.jpg";
// // // import image59 from "../images/IMG-20261117-WA0014.jpg";
// // // // import image60 from "../images/IMG-20261117-WA0016.jpg";
// // // import image61 from "../images/IMG-20261117-WA0020.jpg";
// // // import image62 from "../images/IMG-20261117-WA0022.jpg";
// // // import image63 from "../images/IMG-20261117-WA0025.jpg";
// // // // import image64 from "../images/IMG-20261117-WA0028.jpg";
// // // // import image65 from "../images/IMG-20261117-WA0029.jpg";
// // // import image66 from "../images/IMG-20261117-WA0032.jpg";
// // // // import image67 from "../images/IMG-20261117-WA0038.jpg";
// // // import image68 from "../images/IMG-20261117-WA0041.jpg";
// // // import image69 from "../images/IMG-20261117-WA0044.jpg";
// // // import image202 from "../images/IMG-20261117-WA0047.jpg";
// // // // import image71 from "../images/IMG-20261117-WA0051.jpg";
// // // // import image72 from "../images/IMG-20261117-WA0054.jpg";
// // // // import image73 from "../images/IMG-20261118-WA0001.jpg";
// // // // import image74 from "../images/IMG-20261118-WA0002.jpg";
// // // import image75 from "../images/IMG-20261118-WA0005.jpg";
// // // // import image76 from "../images/IMG-20261118-WA0010.jpg";
// // // // import image77 from "../images/IMG-20261118-WA0015.jpg";
// // // // import image78 from "../images/IMG-20261118-WA0016.jpg";
// // // // import image79 from "../images/IMG-20261120-WA0018.jpg";
// // // // import image80 from "../images/IMG-20261120-WA0021.jpg";
// // // // import image81 from "../images/IMG-20261120-WA0027.jpg";
// // // // import image82 from "../images/IMG-20261121-WA0002.jpg";
// // // // import image83 from "../images/IMG-20261121-WA0005.jpg";
// // // // import image84 from "../images/IMG-20261121-WA0011.jpg";
// // // // import image85 from "../images/IMG-20261121-WA0014.jpg";
// // // // import image86 from "../images/IMG-20261121-WA0023.jpg";
// // // // import image87 from "../images/IMG-20261121-WA0029.jpg";
// // // // import image88 from "../images/IMG-20261121-WA0032.jpg";
// // // // import image89 from "../images/IMG-20261121-WA0050.jpg";
// // // import image90 from "../images/IMG-20261121-WA0055.jpg";
// // // // import image91 from "../images/IMG-20261121-WA0056.jpg";
// // // // import image92 from "../images/IMG-20261121-WA0058.jpg";
// // // // import image93 from "../images/IMG-20261121-WA0059.jpg";
// // // import image94 from "../images/IMG-20261121-WA0060.jpg";
// // // // import image95 from "../images/IMG-20261121-WA0061.jpg";
// // // import image97 from "../images/IMG-20261121-WA0064.jpg";
// // // import image98 from "../images/IMG-20261124-WA0147.jpg";
// // // import image99 from "../images/IMG-20261121-WA0070.jpg";
// // // import image100 from "../images/IMG-20261121-WA0073.jpg";
// // // import image101 from "../images/IMG-20261121-WA0076.jpg";
// // // import image102 from "../images/IMG-20261121-WA0079.jpg";
// // // import image103 from "../images/IMG-20261121-WA0080.jpg";
// // // import image104 from "../images/IMG-20261121-WA0089.jpg";
// // // import image105 from "../images/IMG-20261121-WA0090.jpg";
// // // import image106 from "../images/IMG-20261121-WA0093.jpg";
// // // // import image107 from "../images/IMG-20261121-WA0094.jpg";
// // // import image108 from "../images/IMG-20261121-WA0097.jpg";
// // // import image109 from "../images/IMG-20261121-WA0100.jpg";
// // // import image110 from "../images/IMG-20261121-WA0105.jpg";
// // // import image111 from "../images/IMG-20261121-WA0106.jpg";
// // // import image112 from "../images/IMG-20261121-WA0109.jpg";
// // // import image113 from "../images/IMG-20261121-WA0112.jpg";
// // // import image114 from "../images/IMG-20261121-WA0115.jpg";
// // // // import image115 from "../images/IMG-20261121-WA0118.jpg";
// // // // import image116 from "../images/IMG-20261121-WA0119.jpg";
// // // // import image119 from "../images/IMG-20261121-WA0120.jpg";
// // // // import image120 from "../images/IMG-20261121-WA0121.jpg";
// // // // import image121 from "../images/IMG-20261121-WA0122.jpg";
// // // // import image122 from "../images/IMG-20261121-WA0123.jpg";
// // // // import image123 from "../images/IMG-20261121-WA0124.jpg";
// // // // import image124 from "../images/IMG-20261121-WA0125.jpg";
// // // // import image125 from "../images/IMG-20261121-WA0126.jpg";
// // // // import image126 from "../images/IMG-20261121-WA0127.jpg";
// // // // import image127 from "../images/IMG-20261121-WA0128.jpg";
// // // // import image128 from "../images/IMG-20261121-WA0131.jpg";
// // // // import image129 from "../images/IMG-20261121-WA0134.jpg";
// // // // import image130 from "../images/IMG-20261121-WA0137.jpg";
// // // import image131 from "../images/IMG-20261121-WA0140.jpg";
// // // // import image132 from "../images/IMG-20261121-WA0143.jpg";
// // // // import image133 from "../images/IMG-20261121-WA0146.jpg";
// // // // import image134 from "../images/IMG-20261121-WA0149.jpg";
// // // // import image135 from "../images/IMG-20261121-WA0152.jpg";
// // // // import image136 from "../images/IMG-20261121-WA0155.jpg";
// // // // import image137 from "../images/IMG-20261121-WA0158.jpg";
// // // // import image138 from "../images/IMG-20261121-WA0161.jpg";
// // // // import image139 from "../images/IMG-20261121-WA0164.jpg";
// // // // import image140 from "../images/IMG-20261121-WA0167.jpg";
// // // // import image141 from "../images/IMG-20261121-WA0170.jpg";
// // // // import image142 from "../images/IMG-20261121-WA0173.jpg";
// // // // import image143 from "../images/IMG-20261121-WA0176.jpg";
// // // // import image144 from "../images/IMG-20261121-WA0179.jpg";
// // // // import image145 from "../images/IMG-20261121-WA0182.jpg";
// // // // import image146 from "../images/IMG-20261121-WA0185.jpg";
// // // import image147 from "../images/IMG-20261123-WA0026(1).jpg";
// // // import image148 from "../images/IMG-20261123-WA0027.jpg";
// // // import image149 from "../images/IMG-20261123-WA0031.jpg";
// // // import image150 from "../images/IMG-20261123-WA0038(1).jpg";
// // // import image151 from "../images/IMG-20261123-WA0039(1).jpg";
// // // import image152 from "../images/IMG-20261123-WA0040(1).jpg";
// // // import image153 from "../images/IMG-20261123-WA0041(1).jpg";
// // // import image154 from "../images/IMG-20261124-WA0001(1).jpg";
// // // // import image155 from "../images/IMG-20261124-WA0002(1).jpg";
// // // import image156 from "../images/IMG-20261124-WA0002(1).jpg";
// // // import image157 from "../images/IMG-20261124-WA0003(1).jpg";
// // // import image159 from "../images/IMG-20261124-WA0005(1).jpg";
// // // import image158 from "../images/IMG-20261124-WA0004(1).jpg";
// // // import image160 from "../images/IMG-20261124-WA0006(1).jpg";
// // // import image161 from "../images/IMG-20261124-WA0007(2).jpg";
// // // import image301 from "../images/IMG-20261124-WA0007(2).jpg";
// // // import image162 from "../images/IMG-20261124-WA0008(1).jpg";
// // // import image163 from "../images/IMG-20261124-WA0009(1).jpg";
// // // import image164 from "../images/IMG-20261124-WA0010(1).jpg";
// // // import image165 from "../images/IMG-20261124-WA0011(1).jpg";
// // // import image166 from "../images/IMG-20261124-WA0012(1).jpg";
// // // import image167 from "../images/IMG-20261124-WA0013(1).jpg";
// // // import image168 from "../images/IMG-20261124-WA0014(1).jpg";
// // // import image169 from "../images/IMG-20261124-WA0015(1).jpg";
// // // import image170 from "../images/IMG-20261124-WA0016(1).jpg";
// // // import image171 from "../images/IMG-20261124-WA0017(1).jpg";
// // // import image172 from "../images/IMG-20261124-WA0018(1).jpg";
// // // import image173 from "../images/IMG-20261124-WA0019(1).jpg";
// // // import image174 from "../images/IMG-20261124-WA0020(1).jpg";
// // // import image175 from "../images/IMG-20261124-WA0021(1).jpg";
// // // import image176 from "../images/IMG-20261124-WA0022(1).jpg";
// // // import image177 from "../images/IMG-20261124-WA0023(1).jpg";
// // // import image178 from "../images/IMG-20261124-WA0024(1).jpg";
// // // import image179 from "../images/IMG-20261124-WA0025(1).jpg";
// // // import image180 from "../images/IMG-20261124-WA0026.jpg";
// // // import image181 from "../images/IMG-20261124-WA0027(1).jpg";
// // // import image182 from "../images/IMG-20261124-WA0028(1).jpg";
// // // import image183 from "../images/IMG-20261124-WA0029(1).jpg";
// // // import image184 from "../images/IMG-20261124-WA0030(1).jpg";
// // // import image185 from "../images/IMG-20261124-WA0031(1).jpg";
// // // // import image186 from "../images/IMG-20261124-WA0032.jpg";
// // // // import image187 from "../images/IMG-20261124-WA0033.jpg";
// // // // import image188 from "../images/IMG-20261124-WA0034.jpg";
// // // // import image189 from "../images/IMG-20261124-WA0035.jpg";
// // // // import image190 from "../images/IMG-20261124-WA0036.jpg";
// // // // import image191 from "../images/IMG-20261124-WA0037.jpg";
// // // // import image192 from "../images/IMG-20261124-WA0038.jpg";
// // // // import image193 from "../images/IMG-20261124-WA0039.jpg";
// // // // import image194 from "../images/IMG-20261124-WA0040.jpg";
// // // // import image195 from "../images/IMG-20261124-WA0041.jpg";
// // // // import image196 from "../images/IMG-20261124-WA0042.jpg";
// // // // import image197 from "../images/IMG-20261124-WA0043.jpg";
// // // // import image198 from "../images/IMG-20261124-WA0044.jpg";
// // // // import image199 from "../images/IMG-20261124-WA0045.jpg";
// // // // import image200 from "../images/IMG-20261124-WA0046.jpg";
// // // // import image201 from "../images/IMG-20261124-WA0047.jpg";
// // // import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// // // import image203 from "../images/IMG-20261124-WA0149.jpg";
// // // import image204 from "../images/IMG-20261124-WA0150.jpg";
// // // import image205 from "../images/IMG-20261124-WA0151.jpg";
// // // // import image206 from "../images/IMG-20261124-WA0152.jpg";
// // // import image207 from "../images/IMG-20261124-WA0153.jpg";
// // // import image208 from "../images/IMG-20261124-WA0154.jpg";
// // // import image209 from "../images/IMG-20261124-WA0155.jpg";
// // // import image210 from "../images/IMG-20261124-WA0156.jpg";
// // // import image211 from "../images/IMG-20261124-WA0157.jpg";
// // // import image212 from "../images/IMG-20261124-WA0158.jpg";
// // // import image213 from "../images/IMG-20261124-WA0159.jpg";
// // // import image214 from "../images/IMG-20261124-WA0160.jpg";
// // // import image215 from "../images/IMG-20261124-WA0161.jpg";
// // // import image216 from "../images/IMG-20261124-WA0162.jpg";
// // // import image217 from "../images/IMG-20261124-WA0163.jpg";
// // // import image218 from "../images/IMG-20261124-WA0164.jpg";
// // // import image219 from "../images/IMG-20261124-WA0165.jpg";
// // // import image220 from "../images/IMG-20261124-WA0166.jpg";
// // // import image221 from "../images/IMG-20261124-WA0167.jpg";
// // // import image222 from "../images/IMG-20261124-WA0168.jpg";
// // // import image223 from "../images/IMG-20261124-WA0169.jpg";
// // // import image224 from "../images/IMG-20261124-WA0170.jpg";
// // // import image225 from "../images/IMG-20261124-WA0171.jpg";
// // // import image226 from "../images/IMG-20261124-WA0172.jpg";
// // // import image227 from "../images/IMG-20261124-WA0173.jpg";
// // // import image228 from "../images/IMG-20261124-WA0174.jpg";
// // // import image229 from "../images/IMG-20261124-WA0175.jpg";
// // // import image230 from "../images/IMG-20261124-WA0176.jpg";
// // // import image231 from "../images/IMG-20261124-WA0177.jpg";
// // // import image232 from "../images/IMG-20261124-WA0178.jpg";
// // // import image233 from "../images/IMG-20261124-WA0179.jpg";
// // // import image234 from "../images/IMG-20261124-WA0180.jpg";
// // // import image235 from "../images/IMG-20261124-WA0181.jpg";
// // // import image236 from "../images/IMG-20261124-WA0182.jpg";
// // // import image237 from "../images/IMG-20261124-WA0183.jpg";
// // // import image238 from "../images/IMG-20261124-WA0184.jpg";
// // // import image239 from "../images/IMG-20261124-WA0185.jpg";
// // // import image240 from "../images/IMG-20261124-WA0186.jpg";
// // // import image241 from "../images/IMG-20261124-WA0187.jpg";
// // // import image242 from "../images/IMG-20261124-WA0188.jpg";
// // // import image243 from "../images/IMG-20261124-WA0189.jpg";
// // // import image244 from "../images/IMG-20261124-WA0190.jpg";
// // // import image245 from "../images/IMG-20261124-WA0191.jpg";
// // // import image246 from "../images/IMG-20261124-WA0192.jpg";
// // // import image247 from "../images/IMG-20261124-WA0193.jpg";
// // // import image248 from "../images/IMG-20261124-WA0194.jpg";
// // // import image249 from "../images/IMG-20261124-WA0195.jpg";
// // // import image250 from "../images/IMG-20261124-WA0196.jpg";
// // // import image251 from "../images/IMG-20261124-WA0197.jpg";
// // // import image252 from "../images/IMG-20261124-WA0198.jpg";
// // // import image253 from "../images/IMG-20261124-WA0199.jpg";
// // // import image254 from "../images/IMG-20261124-WA0200.jpg";
// // // import image255 from "../images/IMG-20261130-WA0063.jpg"
// // // import image256 from "../images/IMG-20261130-WA0064.jpg"
// // // import image257 from "../images/IMG-20261130-WA0065.jpg"
// // // import image258 from "../images/IMG-20261130-WA0066.jpg"
// // // import image259 from "../images/IMG-20261130-WA0067.jpg"
// // // import image260 from "../images/IMG-20261130-WA0068.jpg"
// // // // import image261 from "../images/IMG-20261130-WA0069.jpg"
// // // // import image262 from "../images/IMG-20261130-WA0070.jpg"
// // // import image263 from "../images/IMG-20261130-WA0071.jpg"
// // // import image264 from "../images/IMG-20261130-WA0072.jpg"
// // // import image265 from "../images/IMG-20261130-WA0073.jpg"
// // // import image266 from "../images/IMG-20261130-WA0074.jpg"
// // // import image267 from "../images/IMG-20261130-WA0075.jpg"
// // // import image268 from "../images/IMG-20261130-WA0076.jpg"
// // // import image269 from "../images/IMG-20261130-WA0077.jpg"
// // // import image270 from "../images/IMG-20261130-WA0078.jpg"
// // // import image271 from "../images/IMG-20261130-WA0079.jpg"
// // // import image272 from "../images/IMG-20261130-WA0080.jpg"
// // // import image273 from "../images/IMG-20261130-WA0081.jpg"
// // // import image274 from "../images/IMG-20261130-WA0082.jpg"
// // // import image275 from "../images/IMG-20261130-WA0083.jpg"
// // // import image276 from "../images/IMG-20261130-WA0084.jpg"
// // // import image277 from "../images/IMG-20261130-WA0085.jpg"
// // // import image278 from "../images/IMG-20261130-WA0086.jpg"
// // // import image279 from "../images/IMG-20261130-WA0087.jpg"
// // // import image280 from "../images/IMG-20261130-WA0088.jpg"
// // // import image281 from "../images/IMG-20261130-WA0089.jpg"
// // // import image282 from "../images/IMG-20261130-WA0090.jpg"
// // // import image283 from "../images/IMG-20261130-WA0091.jpg"
// // // import image284 from "../images/IMG-20261130-WA0092.jpg"
// // // import image285 from "../images/IMG-20261130-WA0093.jpg"
// // // import image286 from "../images/IMG-20261130-WA0094.jpg"
// // // import image287 from "../images/IMG-20261130-WA0095.jpg"
// // // import image288 from "../images/IMG-20261130-WA0096.jpg"
// // // import image289 from "../images/IMG-20261130-WA0097.jpg"
// // // import image290 from "../images/IMG-20261130-WA0098.jpg"
// // // import image291 from "../images/IMG-20261130-WA0099.jpg"
// // // import image292 from "../images/IMG-20261130-WA0100.jpg"
// // // import image293 from "../images/IMG-20261130-WA0101.jpg"
// // // import image294 from "../images/IMG-20261130-WA0102.jpg"
// // // import image295 from "../images/IMG-20261130-WA0110.jpg"
// // // import image296 from "../images/IMG-20261130-WA0111.jpg"
// // // import image297 from "../images/IMG-20261130-WA0112.jpg"
// // // import image298 from "../images/IMG-20261130-WA0113.jpg"
// // // import image299 from "../images/IMG-20261130-WA0114.jpg"
// // // import image300 from "../images/IMG-20261130-WA0115.jpg"
// // // import image302 from "../images/IMG-20261130-WA0116.jpg"
// // // // import image303 from "../images/IMG-20261130-WA0112.jpg"
// // // import image304 from "../images/IMG-20261124-WA0047.jpg"
// // // import image305 from "../images/IMG-20261130-WA0089.jpg"
// // // // import image306 from "../images/IMG-20261130-WA0112.jpg"










// // // // import image295 from "../images/IMG-20261130-WA0103.jpg"
// // // // import image255 from "../images/IMG-20261130-WA0063.jpg"
// // // // import image256 from "../images/IMG-20261130-WA0064.jpg"


// // // const PRODUCT_IMAGES: string[] = [
// // //    image02, image03, image04, image05,
// // //   image06, image07, image08, image09, image10,
// // //   image11, image12, image13, image14, image15,
// // //   image16, image17, image18, image19, image20,
// // //   image21, image22, image23, image24, image25,
// // //   image26, image27, image28, image29, image30,
// // //   image31, image32, image33, image34, image35,
// // //   image36, image37, image38, image39, image40,
// // //   image41, image42, image43, image44, image45,
// // //   image46, image47, image48, image49, image50,
// // //   image51,  image53, image54, image55,
// // //   image59,image61, image62, image63, image66, image68,   image75, 
// // //    image90,   image94, 
// // //   image69, image97, image98, image99, image100,
// // //   image101,image102,image103,image104,image105,
// // //   image106, image108, image109, image110,
// // //   image111, image112, image113, image114, 
// // //   image13, 
// // //   image147,
// // // image148, image149, image150, image151, image152,
// // // image153, image154, image156, image157, image159,
// // // image158, image160, image161, image301, image162,
// // // image163, image164, image165, image166, image167,
// // // image168, image169, image170, image171, image172,
// // // image173, image174, image175, image176, image177,
// // // image178, image179, image180, image181, image182,
// // // image183, image184, image185, 
// // // image202,
// // // image01, image203, image204, image205, 
// // // // image206,
// // // image207, image208, image209, image210, image211,
// // // image212, image213, image214, image215, image216,
// // // image217, image218, image219, image220, image221,
// // // image222, image223, image224, image225, image226,
// // // image227, image228, image229, image230, image231,
// // // image232, image233, image234, image235, image236,
// // // image237, image238, image239, image240, image241,
// // // image242, image243, image244, image245, image246,
// // // image247, image248, image249, image250, image251,
// // // image252, image253, image254, image255, image256,
// // // image257, image258, image259, image260, image263, 
// // // image264, image265, image266,
// // // image267, image268, image269, image270, image271,
// // // image272, image273, image274, image275, image276,
// // // image277, image278, image279, image280, image281,
// // // image282, image283, image284, image285, image286,
// // // image287, image288, image289, image290, image291,
// // // image292, image293, image294, image295, image296,
// // // image297, image298, image299, image300, image302,
// // // image304, image305

// // // // image252, image253, image254,
// // // // image01, image203, image204
// // //   // image143, image144, image145, image146,
  
// // // ];

// // // // ---------------------------------------------------------------
// // // // COLLECTION COVER IMAGES
// // // // ---------------------------------------------------------------
// // // const img = (kw: string, id: number, w = 700, h = 880) => {
// // //   const photos: Record<string, string[]> = {
// // //     terracotta: [
// // //       "photo-1485955900006-10f4d324d411",
// // //       "photo-1416879595882-3373a0480b5b",
// // //     ],
// // //     ceramic: [
// // //       "photo-1578500494198-246f612d3b3d",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     stone: [
// // //       "photo-1578749556568-bc2c40e68b61",
// // //       "photo-1610701596007-11502861dcfa",
// // //     ],
// // //     rattan: [
// // //       "photo-1594818379496-da1e345b0ded",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     green: [
// // //       "photo-1485955900006-10f4d324d411",
// // //       "photo-1416879595882-3373a0480b5b",
// // //     ],
// // //     succulent: [
// // //       "photo-1501004318641-b39e6451bec6",
// // //       "photo-1485955900006-10f4d324d411",
// // //     ],
// // //     tote: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     handbag: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     mini: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     raffia: [
// // //       "photo-1590874103328-eac38a683ce7",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     clutch: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     canvas: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     arch: [
// // //       "photo-1618221195710-dd6b41faaea6",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     round: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     wall: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     vanity: [
// // //       "photo-1618221195710-dd6b41faaea6",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     cream: [
// // //       "photo-1556228720-195a672e8a03",
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //     ],
// // //     moisturizer: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //     shea: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     night: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     hand: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     sunscreen: [
// // //       "photo-1556228720-195a672e8a03",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     serum: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //     ],
// // //     hyaluronic: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //     vitamin: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     skincare: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     rose: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     candle: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     amber: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     vanilla: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     lavender: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     sandalwood: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     votive: [
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //       "photo-1603006905003-be475563bc59",
// // //     ],
// // //     reed: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     home: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     pampas: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     linen: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     marble: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     botanical: [
// // //       "photo-1497250681960-ef046c08a56e",
// // //       "photo-1485955900006-10f4d324d411",
// // //     ],
// // //     knit: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     pillow: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     velvet: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     silk: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     bath: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     stoneware: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     glazed: [
// // //       "photo-1578749556568-bc2c40e68b61",
// // //       "photo-1490312278390-ab64016e0aa9",
// // //     ],
// // //     gold: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     crystal: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     bamboo: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     jade: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     journal: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1455390582262-044cdead277a",
// // //     ],
// // //     spa: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //   };

// // //   const keyword = kw.split(",")[0].trim().toLowerCase();
// // //   const options = photos[keyword] ?? photos.home;
// // //   const photoId = options[(id - 1) % options.length];

// // //   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// // // };

// // // type Row = [string, string, number, string, number, string?];

// // // const rows: Row[] = [
// // //   // Pots
// // //   ["Stylpro Wavelength Masks", "Pots", 247000, "ceramic,planter", 9],
// // //   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
// // //   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
// // //   ["L'occitane cream", "Cream", 58900, "green,ceramic,vase", 6, "NEW"],
// // //   ["Byoma Hydrating Toner", "Toner", 29400, "succulent,pot", 18],

// // //   // Bags
// // //   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
// // //   ["Ex-callus Exfoliating Socks", "Bags", 9500, "handbag,fashion", 5],
// // //   ["Round-lab Toner 150ml", "Bags", 39500, "mini,handbag", 10],
// // //   ["Medicube Collagen Jelly Cream", "Bags", 33000, "raffia,bag", 11, "NEW"],
// // //   ["Exfoliating Toner", "Bags", 39000, "clutch,bag", 7],
// // //   ["Healthy Foot Cream", "Creams", 18999, "canvas,tote,bag", 20],

// // //   // Mirrors
// // //   ["Fenty Body Wash", "Mirrors", 64000, "arch,mirror,interior", 4, "THE EDIT"],
// // //   ["Dr. Sam's Cleanser", "Mirrors", 53500, "round,mirror,gold", 6],
// // //   ["Naturium Body Wash", "Mirrors", 48500, "wall,mirror,decor", 5],
// // //   ["Rose Toes Footmask", "Mirrors", 20800, "vanity,mirror,makeup", 16],
// // //   ["Cerave Foaming Cleanser", "Mirrors", 63900, "rattan,mirror", 3],

// // //   // Creams
// // //   ["Dove Moisturizing Cream", "Creams", 2800, "face,cream,jar", 5, "BESTSELLER"],
// // //   ["Vitamin C glowing mask", "Creams", 3500, "moisturizer,cream", 9],
// // //   ["The Round lab toner 100ml", "Creams", 23200, "shea,butter,skincare", 13],
// // //   ["Sakura Lip Mask", "Creams", 2500, "night,cream,skincare", 6],
// // //   ["Laneige Moisturizer", "Creams", 55000, "hand,cream", 22],
// // //   ["Collagen Lip Mask", "Creams", 2500, "sunscreen,skincare", 10, "NEW"],

// // //   // Serum
// // //   ["Cudalie Serum", "Serums", 89300, "serum,dropper", 4, "BESTSELLER"],
// // //   ["Sakura Eye Mask", "Serums", 2500, "hyaluronic,serum", 7],
// // //   ["Mint Foot Lotion", "Serums", 9580, "vitamin,serum", 5],
// // //   ["Glycolic Body Wash", "Serums", 41000, "skincare,bottle", 3],
// // //   ["Rhode Facial Ceramide", "Serums", 76600, "rose,mist,spray", 15],

// // //   // Candles
// // //   ["Milk Hydrating Mask", "Candles", 3500, "candle,amber", 14, "BESTSELLER"],
// // //   ["Hydrating Socks", "Candles", 13500, "vanilla,candle", 17],
// // //   ["Collagen Lip Mask", "Candles", 12800, "lavender,candle", 11],
// // //   ["Fenty skin toner", "Candles", 79000, "sandalwood,candle", 8],
// // //   ["Collagen Eye Mask", "Candles", 2500, "votive,candle", 19],
// // //   ["Beauty of Joseon", "Candles", 27000, "reed,diffuser", 9, "NEW"],

// // //   // Home Decor
// // //   ["Fenty  Beauty Lip gloss", "Home Decor", 35999, "ceramic,vase", 6, "THE EDIT"],
// // //   ["Dried Pampas Bundle", "Home Decor", 165000, "pampas,grass", 12],
// // //   ["Collagen gel mask", "Home Decor", 25800, "linen,table,runner", 10],
// // //   ["Pore pad", "Home Decor", 39000, "marble,tray", 8],
// // //   ["Perfume Oil", "Home Decor", 6500, "botanical,print,frame", 7],

// // //   // Throws & Linen
// // //   ["Fenty body wash", "Throws & Linen", 64000, "knit,throw,blanket", 6, "BESTSELLER"],
// // //   ["Sports Armband", "Throws & Linen", 20000, "linen,pillow,bedroom", 12],
// // //   ["Keepsake boxes", "Throws & Linen", 36900, "velvet,cushion", 15],
// // //   ["Fenty beauty lig gloss", "Throws & Linen", 35999, "silk,sleep,mask", 20, "NEW"],
// // //   ["rhode cream", "Throws & Linen", 42500, "bath,towel,spa", 9],

// // //   // Tableware
// // //   ["Biodance Seakelp mask", "Tableware", 36900, "stoneware,plates", 7],
// // //   ["Pro-collagen cleansing balm", "Tableware", 131794, "ceramic,mug,coffee", 16],
// // //     ["Biodance bio-collagen mask", "Tableware", 36900, "stoneware,plates", 7],
// // //   // ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
// // //   ["Roundlab toner", "Tableware", 36900, "crystal,glass,tumbler", 11],
// // //   ["Rhode lip gloss", "Tableware", 24800, "teapot,tea,ceramic", 6],

// // //   // Self-care Basics
// // //   ["Baylis & Harding present boxes", "Self-care Basics", 36900, "bath,tray,bamboo", 7],
// // //   ["Thrill seeker glassy gloss", "Self-care Basics", 22500, "jade,roller,skincare", 18],
// // //   // ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
// // //   ["Premium Incense cones ", "Self-care Basics", 7800, "bath,salts,spa", 14],
// // //   ["Foot Scrub", "Self-care Basics", 1000, "journal,notebook,pen", 13, "BESTSELLER"],

// // //   // Books
// // //   ["The Soft Edit Journal", "Books", 14990 , "journal,book", 24, "NEW"],
// // //   ["Hair & body fragrance ", "Self-care Basics", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Whole body deodorant", "Self-care Basics", 14900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Hazel Cleanser", "Self-care Basics", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Mushy cleanser", "Self-care Basics", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Estrid Razor", "Self-care Basics", 26500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["L'occitane Hand balm (cream flavour)", "Self-care Basics", 79880, "journal,notebook,pen", 13, "BESTSELLER"],
// // //     ["Rhode Lip treatment", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //       ["Exfoliating Facial Towel ", "Self-care Basics", 11000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Disposable Bath Towel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //     ["Bath Crystals", "Self-care Basics", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
// // //       ["Cottonelle", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Soy wax candle", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //     ["Litbright Scented Candle", "Self-care Basics", 15300, "journal, notebook, pen", 13, "BESTSELLER"],
// // //   ["Citronella Outdoor candle ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Citronella Bucket candle ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],  
// // //   ["Rose & Mysterious oud Scented candle", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Veyes natural aroma(Air Freshener) ", "Self-care Basics", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Flickering flame ", "Self-care Basics", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Eyelash Adhesive", "Self-care Basics", 900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Home & Styling Collection ", "Self-care Basics", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Coconut, white amber, vanilla, sandalwoos scented candle", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Led Candle", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"], 
// // //   ["Vanilla Caramel Scented candle ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Grape essential oil ", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //     ["AB Room spray ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Iced Violet Home Fragrance", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Splenda Fragrance", "Self-care Basics", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Fragrant Disc", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Fenty body wash", "Self-care Basics", 64000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Double-sided tabletop mirror", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Press-on nails-12 pieces", "Self-care Basics", 4200, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Disposable Bath Towel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Twinings Strawberry & Raspberry Tea ", "Self-care Basics", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Finishing Bag", "Self-care Basics", 3900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["8D-Eyelashes(A pair) ", "Self-care Basics",3000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Multi-function hanger with clips ", "Self-care Basics", 8700, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Loyd Cold Tea ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Mokate Ice Frappe ", "Self-care Basics", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Neck Pillow", "Self-care Basics", 7800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //     ["Neck Pillow (Large)", "Self-care Basics", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Splenda Zero-calorie sweetener ", "Self-care Basics", 26000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["La Dolce Vita Wall art ", "Self-care Basics", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Macrame wall mirror (small)", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Macrame wall mirror (big)", "Self-care Basics", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Fannest cleaning cloth ", "Self-care Basics", 4950, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Soap savers ", "Self-care Basics", 5900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Makeup Remover (Cleansing towlettes) ", "Self-care Basics", 14366, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Blossomakeup Eyeliner ", "Self-care Basics", 1800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Spa headband & wristband set ", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Keratin hair care", "Self-care Basics", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Eco argan oil ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Eco olive oil ", "Self-care Basics", 8000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   [ "Professional hair comb", "Self-care Basics", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Conditioner hair cap", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Hair-brush", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Excellent houseware ", "Self-care Basics", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Makeup / Pencil Pouch", "Self-care Basics", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Silky Bonnet", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Edge cnontrol hair gel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Pimple patches", "Self-care Basics", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
// // //     ["NuskiBell Bonnet", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Lock-in setting spray", "Self-care Basics", 14300, "journal,notebook,pen", 13, "BESTSELLER"], 
// // //    ["Della vita knot headband ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Travel bottleset ", "Self-care Basics", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Hair comb", "Self-care Basics", 6700, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Kingeyes makeup spray", "Self-care Basics", 1580, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Hair Ties", "Self-care Basics", 1500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["Body scrub ", "Self-care Basics", 2200, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //   ["dishie serum", "Self-care Basics", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //     ["Polythene bag", "Masks", 2500, "terracotta,plant,pot", 12, "BESTSELLER"],
// // //       ["Grape essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Coconut essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //                 // ["Mango essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Honey peach essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Green lime oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Spa solace fragrance diffuser", "Self-care Basics", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Room Spray", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Mango peach essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["AB Fragrant Disc", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Kuxuan Fragrances - Vanilla Snake", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Kuxuan Fragrances - Dream Lavender", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Aroma Di Rogito Scented candle (Love)", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Bougie parfume", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Litbright Scented Candle white tea & wild mint", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Serenity Candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Splendid Fragrance Diffuser  ", "Self-care Basics", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Serenity soy wax candle patissier  ", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Kuxuan Fragrances- English Pearl Freesia", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Scented candles (Rose & Mysterious oud) ", "Self-care Basics", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Jewelry box", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Citronella outdoor candle", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Urban Home Fragrance", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Mokate Gold premium coffee", "Self-care Basics", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //                 ["Aroma Di Rogito Scented Candle ( Bestfriend)", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Mokate gold premium coffee 3 in 1", "Self-care Basics", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Rose wonderland fragranced diffuser ", "Self-care Basics", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Aroma Di Rogito Scented Candle (Let's Misbehave) ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Loyd Warming Juicy Lemon ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         [" ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         [" Calabash candle  ", "Self-care Basics", 16900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["AB Fragrant Disc ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Loyd Plum & cinnamon", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Haute Home Fragrance", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         [" ", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Citronella candle wax 160g ", "Self-care Basics", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Room Spray AB (Marshmellow Rose) ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Aroma Di Rogito Cute Little Rose", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Citronella candle wax 160g", "Self-care Basics", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Room Spray AB (Marshmellow Rose) ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["LED candle", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Litbright Candle light Japanese quincel", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// // //                 ["Aroma Di Rogito Scented Candle (Peace) ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Aroma Di Rogito Cute Little Rose", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// // //                 ["Cosmetic Box", "Self-care Basics", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
// // //                         ["Nature EAU NABATI Oil Diffuser", "Self-care Basics", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Cosmetic Box ", "Self-care Basics", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Eucerin Even Pigment Perfector Dual serum", "Self-care Basics", 53200, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr. Teals kids", "Self-care Basics", 9900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Doris oat milk perfume body wash", "Self-care Basics", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Tila sunscreen", "Self-care Basics", 35000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["M Ria skin- coconut body", "Self-care Basics", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Eucerin oil gel", "Self-care Basics", 16500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Eucerin Urea Repair ", "Self-care Basics", 31500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Auva Azelaic Acid", "Self-care Basics", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Laroche Posay  ", "Self-care Basics", 28450, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Abani body wash- Nutty berries", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Abani body wash- Vanilla crush", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr. Teals Coconut oil", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr. teal probiotic balm ", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Niacinamide 10% Body wash", "Self-care Basics", 17200, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Medicube collagen capsule cream", "Self-care Basics", 24800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Medicube kojic Acid pad", "Self-care Basics", 24900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr. Teals Magnesium spray", "Self-care Basics", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dove oat milk & berry brulee sugar scrub ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr. Teals body wash probiotic lemon balm", "Self-care Basics", 9450, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Abani body lotion", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr. Teals Restoration body lotion", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dove exfoliating body polish- Kiwi seeds & cool aloe scent ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dove exfoliating body scrub- Crushed lavender & coconut milk", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dove exfoliating body scrub- Colloidal oat meal & colendula oil", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr. Teals Vitamin C ", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr. Teals Magnesium spray- Minerals & Essential oils ", "Self-care Basics", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Cerave moisturizing cream", "Self-care Basics", 19350, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Boj Matte Sun", "Self-care Basics", 28500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Eucerin Photoaging control sun protection", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Anua Niacinamide 10 TX4", "Self-care Basics", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Beauty of Joseon", "Self-care Basics", 27000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Salicylic acid daily gentle cleanser", "Self-care Basics", 15200, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Double brightening cream", "Self-care Basics", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Cosrx Low PH gel cleanser", "Self-care Basics", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dove body spray", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dove body spray- advanced care", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Propolis light cream ", "Self-care Basics", 28000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["E45 Creame", "Self-care Basics", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr Teals Relax Relief", "Self-care Basics", 9650, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr Teals Blended Salt Soak", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr Teal Blended salt soak- Vitamin Restore", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr Teals pure epsom salt soaking solution", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr Teals Shea Sugar Scrub", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Rice Milk & Velvet Acai", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr. Teals Probiotics Lemon", "Self-care Basics", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Kenco salted caramel latte", "Self-care Basics", 11500, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         ["Dr Teals Shea sugar scrub", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],


// // //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// // //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],




        
// // //         // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],





        










  


  
// // //       //  ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],




        










  



            



// // // ];

// // // const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// // // const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// // // export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
// // //   const id = i + 1;

// // //   return {
// // //     id: 100 + id,
// // //     name: r[0],
// // //     category: r[1],
// // //     price: r[2],
// // //     image: PRODUCT_IMAGES[i],
// // //     stock: r[4],
// // //     tag: r[5],
// // //     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
// // //     frequent: frequentIds.has(id),
// // //     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
// // //   };
// // // });

// // // export const COLLECTIONS = [
// // //   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
// // //   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
// // //   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
// // //   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
// // //   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
// // //   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
// // //   { name: "Home Decor", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
// // //   { name: "Books", slug: "books", kw: "journal,book", blurb: "A little inspiration for a softer everyday." },
// // //   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
// // //   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
// // //   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// // // ].map((c, i) => ({
// // //   ...c,
// // //   image: img(c.kw, 300 + i, 800, 1000),
// // //   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// // // }));

// // // export const SHOP_BANNERS = [
// // //   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
// // //   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
// // //   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
// // //   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
// // //   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
// // //   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// // // ];

// // // // ---------------------------------------------------------------
// // // // LOVER VIDEOS
// // // // ---------------------------------------------------------------
// // // export type LoverVideo = {
// // //   id: number;
// // //   title: string;
// // //   product: string;
// // //   src: string;
// // //   sourceUrl: string;
// // //   duration: string;
// // //   muted: boolean;
// // //   loop: boolean;
// // //   playsInline: boolean;
// // // };

// // // export const LOVER_VIDEOS: LoverVideo[] = [
// // //   {
// // //     id: 1,
// // //     title: "Your morning glow ritual",
// // //     product: "The Daily Glow Serum",
// // //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// // //     duration: "3 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 2,
// // //     title: "A moment of deep hydration",
// // //     product: "Cloud Nine Moisturiser",
// // //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// // //     duration: "28 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 3,
// // //     title: "The soft skin ritual",
// // //     product: "Soft Focus Face Cream",
// // //     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
// // //     duration: "11 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 4,
// // //     title: "Slow evenings, warm light",
// // //     product: "Amber Dusk Candle",
// // //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// // //     duration: "Product ambience",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 5,
// // //     title: "A little green moment",
// // //     product: "Terracotta Bloom Plant Pot",
// // //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// // //     duration: "Skincare and plant styling",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 6,
// // //     title: "Everyday, carried beautifully",
// // //     product: "The Everyday Tote",
// // //     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
// // //     duration: "13 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 7,
// // //     title: "A softer view of home",
// // //     product: "Arch Standing Mirror",
// // //     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
// // //     duration: "22 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 8,
// // //     title: "Make room for softness",
// // //     product: "Cloud Knit Throw",
// // //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// // //     duration: "28 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 9,
// // //     title: "A bath-night reset",
// // //     product: "Bath Salts — Eucalyptus",
// // //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// // //     duration: "Product ambience",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 10,
// // //     title: "A little ritual, every day",
// // //     product: "Hydra Dew Serum",
// // //     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
// // //     duration: "12 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // // ];

// // // export const MARQUEE_ITEMS = [
// // //   "Pots",
// // //   "Bags",
// // //   "Mirrors",
// // //   "Creams",
// // //   "Serums",
// // //   "Candles",
// // //   "Books",
// // //   "Throws & Linen",
// // //   "Tableware",
// // //   "Self-care Basics",
// // // ];

// // // export const QUOTES = [
// // //   "It's literally The Soft Edit. Live beautifully.",
// // //   "Self-care is not selfish. It is how you refill your cup.",
// // //   "Make room for a softer kind of life.",
// // //   "Rest is a ritual, not a reward.",
// // //   "Be gentle with yourself. You are doing beautifully.",
// // //   "Small rituals, big glow.",
// // // ];

// // // export const ngn = (n: number) =>
// // //   new Intl.NumberFormat("en-NG", {
// // //     style: "currency",
// // //     currency: "NGN",
// // //     maximumFractionDigits: 0,
// // //   }).format(n);

// // // export const slugify = (s: string) =>
// // //   s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// // // The Soft Edit — catalogue data.
// // // Product images are imported from src/images (image01 - image54).
// // // Replace any file in src/images with your own photo of the same name to update it.

// // export type StoreProduct = {
// //   id: number;
// //   name: string;
// //   category: string; // one of COLLECTIONS[].name
// //   price: number; // Naira
// //   image: string;
// //   stock: number;
// //   tag?: string;
// //   bestSeller?: boolean;
// //   frequent?: boolean;
// //   blurb: string;
// // };

// // // ---------------------------------------------------------------
// // // PRODUCT IMAGES — imported (54 total)
// // // Put image01.jpg ... image54.jpg inside src/images/
// // // If your files are .png or .webp, change the extension below.
// // // ---------------------------------------------------------------
// // import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// // import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// // import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// // import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// // import image05 from "../images/IMG-20261115-WA0017.jpg";
// // import image06 from "../images/IMG-20261115-WA0018.jpg";
// // import image07 from "../images/IMG-20261115-WA0019.jpg";
// // import image08 from "../images/IMG-20261115-WA0020.jpg";
// // import image09 from "../images/IMG-20261115-WA0021.jpg";

// // import image10 from "../images/IMG-20261115-WA0022.jpg";
// // import image11 from "../images/IMG-20261115-WA0023.jpg";
// // import image12 from "../images/IMG-20261115-WA0024.jpg";
// // import image13 from "../images/IMG-20261115-WA0025.jpg";
// // import image14 from "../images/IMG-20261115-WA0026.jpg";
// // import image15 from "../images/IMG-20261115-WA0027.jpg";
// // import image16 from "../images/IMG-20261115-WA0028.jpg";
// // import image17 from "../images/IMG-20261115-WA0029.jpg";
// // import image18 from "../images/IMG-20261115-WA0030.jpg";
// // import image19 from "../images/IMG-20261115-WA0031.jpg";
// // import image20 from "../images/IMG-20261115-WA0032.jpg";
// // import image21 from "../images/IMG-20261115-WA0033.jpg";
// // import image22 from "../images/IMG-20261115-WA0034.jpg";
// // import image23 from "../images/IMG-20261115-WA0035.jpg";
// // import image24 from "../images/IMG-20261115-WA0036.jpg";
// // import image25 from "../images/IMG-20261115-WA0037.jpg";
// // import image26 from "../images/IMG-20261115-WA0038.jpg";
// // import image27 from "../images/IMG-20261115-WA0039.jpg";
// // import image28 from "../images/IMG-20261115-WA0040.jpg";
// // import image29 from "../images/IMG-20261115-WA0041.jpg";
// // import image30 from "../images/IMG-20261115-WA0042.jpg";
// // import image31 from "../images/IMG-20261115-WA0043.jpg";
// // import image32 from "../images/IMG-20261115-WA0044.jpg";
// // import image33 from "../images/IMG-20261115-WA0045.jpg";
// // import image34 from "../images/IMG-20261115-WA0046.jpg";
// // import image35 from "../images/IMG-20261115-WA0047.jpg";
// // import image36 from "../images/IMG-20261115-WA0048.jpg";
// // import image37 from "../images/IMG-20261115-WA0049.jpg";
// // import image38 from "../images/IMG-20261115-WA0050.jpg";
// // import image39 from "../images/IMG-20261115-WA0051.jpg";
// // import image40 from "../images/IMG-20261115-WA0052.jpg";
// // import image41 from "../images/IMG-20261115-WA0053.jpg";
// // import image42 from "../images/IMG-20261115-WA0054.jpg";
// // import image43 from "../images/IMG-20261115-WA0055.jpg";
// // import image44 from "../images/IMG-20261115-WA0056.jpg";
// // import image45 from "../images/IMG-20261115-WA0057.jpg";
// // import image46 from "../images/IMG-20261115-WA0058.jpg";
// // import image47 from "../images/IMG-20261115-WA0059.jpg";
// // import image48 from "../images/IMG-20261115-WA0060.jpg";
// // import image49 from "../images/IMG-20261115-WA0061.jpg";
// // import image50 from "../images/IMG-20261115-WA0062.jpg";
// // import image51 from "../images/IMG-20261115-WA0063.jpg";
// // import image52 from "../images/IMG-20261115-WA0064.jpg";
// // import image53 from "../images/IMG-20261115-WA0065.jpg";
// // import image54 from "../images/IMG-20261115-WA0068.jpg";
// // import image55 from "../images/books.jpg"
// // // Same order as the rows below: image01 = first product, image54 = last product.
// // const PRODUCT_IMAGES: string[] = [
// //   image01, image02, image03, image04, image05, image06, image07, image08, image09, image10,
// //   image11, image12, image13, image14, image15, image16, image17, image18, image19, image20,
// //   image21, image22, image23, image24, image25, image26, image27, image28, image29, image30,
// //   image31, image32, image33, image34, image35, image36, image37, image38, image39, image40,
// //   image41, image42, image43, image44, image45, image46, image47, image48, image49, image50,
// //   image51, image52, image53, image54,image55
// // ];

// // // const img = (kw: string, id: number, w = 700, h = 880) =>
// // //   `https://loremflickr.com/${w}/${h}/${kw}?lock=${id}`;

// // // Still used for the collection cover images below (not the products).
// // const img = (kw: string, id: number, w = 700, h = 880) => {
// //   const photos: Record<string, string[]> = {
// //     terracotta: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     ceramic: [
// //       "photo-1578500494198-246f612d3b3d",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     stone: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1610701596007-11502861dcfa",
// //     ],
// //     rattan: [
// //       "photo-1594818379496-da1e345b0ded",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     green: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     succulent: [
// //       "photo-1501004318641-b39e6451bec6",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     tote: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     handbag: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     mini: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     raffia: [
// //       "photo-1590874103328-eac38a683ce7",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     clutch: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     canvas: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     arch: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     round: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     wall: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     vanity: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     cream: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     moisturizer: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     shea: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     night: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     hand: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     sunscreen: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     serum: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     hyaluronic: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     vitamin: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     skincare: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     rose: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     candle: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     amber: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     vanilla: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     lavender: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     sandalwood: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     votive: [
// //       "photo-1602874801007-bd458bb1b8b6",
// //       "photo-1603006905003-be475563bc59",
// //     ],
// //     reed: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     home: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pampas: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     linen: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     marble: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     botanical: [
// //       "photo-1497250681960-ef046c08a56e",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     knit: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pillow: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     velvet: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     silk: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     bath: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     stoneware: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     glazed: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1490312278390-ab64016e0aa9",
// //     ],
// //     gold: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     crystal: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     bamboo: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     jade: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     journal: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1455390582262-044cdead277a",
// //     ],
// //     spa: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //   };

// //   const keyword = kw.split(",")[0].trim().toLowerCase();
// //   const options = photos[keyword] ?? photos.home;
// //   const photoId = options[(id - 1) % options.length];

// //   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// // };


// // type Row = [string, string, number, string, number, string?];

// // const rows: Row[] = [
// //   // Pots
// //   ["Polythene bag", "Masks", 5000, "terracotta,plant,pot", 12, "BESTSELLER"],
// //   ["Stylpro Wavelength Masks", "Pots", 24700, "ceramic,planter", 9],
// //   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
// //   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
// //   ["L'occitane cream", "Cream", 25400, "green,ceramic,vase", 6, "NEW"],
// //   ["Byoma Hydrating Toner", "Toner", 22500, "succulent,pot", 18],
// //   // Bags
// //   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
// //   ["Ex-callus Exfoliating Socks", "Bags", 22000, "handbag,fashion", 5],
// //   ["Round-lab Toner", "Bags", 29800, "mini,handbag", 10],
// //   ["Collagen Jelly Cream", "Bags", 27500, "raffia,bag", 11, "NEW"],
// //   ["Exfoliating Toner", "Bags", 21500, "clutch,bag", 7],
// //   ["Foot Cream", "Creams", 12800, "canvas,tote,bag", 20],
// //   // Mirrors
// //   ["Fenty Body Wash", "Mirrors", 28000, "arch,mirror,interior", 4, "THE EDIT"],
// //   ["Dr. Sam's Cleanser", "Mirrors", 36500, "round,mirror,gold", 6],
// //   ["Naturium Body Wash", "Mirrors", 35000, "wall,mirror,decor", 5],
// //   ["Rose Toes Footmask", "Mirrors", 11500, "vanity,mirror,makeup", 16],
// //   ["Cerave Foaming Cleanser", "Mirrors", 42000, "rattan,mirror", 3],
// //   // Creams
// //   ["Dove Moisturizing Cream", "Creams", 27500, "face,cream,jar", 5, "BESTSELLER"],
// //   ["Vitamin C glowing mask", "Creams", 16000, "moisturizer,cream", 9],
// //   ["The Round lab toner", "Creams", 14500, "shea,butter,skincare", 13],
// //   ["Lip Mask", "Creams", 19800, "night,cream,skincare", 6],
// //   ["Velvet Hand Cream", "Creams", 7800, "hand,cream", 22],
// //   ["Daily Veil SPF 50", "Creams", 15500, "sunscreen,skincare", 10, "NEW"],
// //   // Serums
// //   ["The Daily Glow Serum", "Serums", 14000, "serum,dropper", 4, "BESTSELLER"],
// //   ["Hydra Dew Serum", "Serums", 15200, "hyaluronic,serum", 7],
// //   ["Vitamin C Radiance Drops", "Serums", 16800, "vitamin,serum", 5],
// //   ["Overnight Repair Elixir", "Serums", 21000, "skincare,bottle", 3],
// //   ["Rose Petal Face Mist", "Serums", 9500, "rose,mist,spray", 15],
// //   // Candles
// //   ["Amber Dusk Candle", "Candles", 13500, "candle,amber", 14, "BESTSELLER"],
// //   ["Vanilla Cloud Candle", "Candles", 12500, "vanilla,candle", 17],
// //   ["Lavender Hour Candle", "Candles", 12800, "lavender,candle", 11],
// //   ["Sandalwood Glow Candle", "Candles", 14800, "sandalwood,candle", 8],
// //   ["Mini Votive Trio", "Candles", 8200, "votive,candle", 19],
// //   ["Reed Diffuser — Soft Linen", "Candles", 16500, "reed,diffuser", 9, "NEW"],
// //   // Home Decor
// //   ["Sculpted Ceramic Vase", "Books", 24500, "ceramic,vase", 6, "THE EDIT"],
// //   ["Dried Pampas Bundle", "Books", 9800, "pampas,grass", 12],
// //   ["Linen Table Runner", "Books", 11800, "linen,table,runner", 10],
// //   ["Marble Trinket Tray", "Books", 14200, "marble,tray", 8],
// //   ["Framed Botanical Print", "Books", 19500, "botanical,print,frame", 7],
// //   // Throws & Linen
// //   ["Cloud Knit Throw", "Throws & Linen", 38500, "knit,throw,blanket", 6, "BESTSELLER"],
// //   ["Pure Linen Pillowcase Pair", "Throws & Linen", 18500, "linen,pillow,bedroom", 12],
// //   ["Velvet Cushion Cover", "Throws & Linen", 11200, "velvet,cushion", 15],
// //   ["Silk Sleep Eye Mask", "Throws & Linen", 8800, "silk,sleep,mask", 20, "NEW"],
// //   ["Waffle Bath Towel Set", "Throws & Linen", 26500, "bath,towel,spa", 9],
// //   // Tableware
// //   ["Stoneware Dinner Plate Set", "Tableware", 32500, "stoneware,plates", 7],
// //   ["Glazed Coffee Mug Duo", "Tableware", 10500, "ceramic,mug,coffee", 16],
// //   ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
// //   ["Crystal Tumbler Pair", "Tableware", 13800, "crystal,glass,tumbler", 11],
// //   ["Ceramic Teapot & Cups", "Tableware", 24800, "teapot,tea,ceramic", 6],
// //   // Self-care Basics
// //   ["Bamboo Bath Tray", "Self-care Basics", 19800, "bath,tray,bamboo", 7],
// //   ["Jade Face Roller", "Self-care Basics", 7800, "jade,roller,skincare", 18],
// //   ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
// //   ["Bath Salts — Eucalyptus", "Self-care Basics", 8800, "bath,salts,spa", 14],
// //   ["Journal & Pen Gift Set", "Self-care Basics", 12500, "journal,notebook,pen", 13, "BESTSELLER"],
// // ];

// // const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// // const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// // export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
// //   const id = i + 1;
// //   return {
// //     id: 100 + id, // offset so it never clashes with the 4 original demo products
// //     name: r[0],
// //     category: r[1],
// //     price: r[2],
// //     image: PRODUCT_IMAGES[i], // imported image01 - image54
// //     stock: r[4],
// //     tag: r[5],
// //     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
// //     frequent: frequentIds.has(id),
// //     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
// //   };
// // });

// // export const COLLECTIONS = [
// //   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
// //   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
// //   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
// //   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
// //   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
// //   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
// //   { name: "Books", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
// //   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
// //   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
// //   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// // ].map((c, i) => ({
// //   ...c,
// //   image: img(c.kw, 300 + i, 800, 1000),
// //   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// // }));

// // export const SHOP_BANNERS = [
// //   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
// //   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
// //   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
// //   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
// //   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
// //   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// // ];

// // // export const LOVER_VIDEOS = [
// // //   { id: 1, title: "Morning glow routine", product: "The Daily Glow Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
// // //   { id: 2, title: "Candle-lit evenings", product: "Amber Dusk Candle", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
// // //   { id: 3, title: "Styling my corner", product: "Terracotta Bloom Plant Pot", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
// // //   { id: 4, title: "Out the door with my tote", product: "The Everyday Tote", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
// // //   { id: 5, title: "Mirror check", product: "Arch Standing Mirror", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
// // //   { id: 6, title: "Night cream, night ritual", product: "Silk Night Cream", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
// // //   { id: 7, title: "Sunday throw season", product: "Cloud Knit Throw", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
// // //   { id: 8, title: "Setting the table", product: "Stoneware Dinner Plate Set", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
// // //   { id: 9, title: "Bath-night basics", product: "Bath Salts — Eucalyptus", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" },
// // //   { id: 10, title: "Hydrate and go", product: "Hydra Dew Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
// // // ];


// // export type LoverVideo = {
// //   id: number;
// //   title: string;
// //   product: string;
// //   src: string;
// //   sourceUrl: string;
// //   duration: string;
// //   muted: boolean;
// //   loop: boolean;
// //   playsInline: boolean;
// // };


// // export const LOVER_VIDEOS: LoverVideo[] = [
// //   {
// //     id: 1,
// //     title: "Your morning glow ritual",
// //     product: "The Daily Glow Serum",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "3 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 2,
// //     title: "A moment of deep hydration",
// //     product: "Cloud Nine Moisturiser",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 3,
// //     title: "The soft skin ritual",
// //     product: "Soft Focus Face Cream",
// //     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
// //     duration: "11 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 4,
// //     title: "Slow evenings, warm light",
// //     product: "Amber Dusk Candle",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 5,
// //     title: "A little green moment",
// //     product: "Terracotta Bloom Plant Pot",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "Skincare and plant styling",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 6,
// //     title: "Everyday, carried beautifully",
// //     product: "The Everyday Tote",
// //     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
// //     duration: "13 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 7,
// //     title: "A softer view of home",
// //     product: "Arch Standing Mirror",
// //     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
// //     duration: "22 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 8,
// //     title: "Make room for softness",
// //     product: "Cloud Knit Throw",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 9,
// //     title: "A bath-night reset",
// //     product: "Bath Salts — Eucalyptus",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 10,
// //     title: "A little ritual, every day",
// //     product: "Hydra Dew Serum",
// //     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
// //     duration: "12 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// // ];

// // export const MARQUEE_ITEMS = [
// //   "Pots", "Bags", "Mirrors", "Creams", "Serums", "Candles", "Books",
// //   "Throws & Linen", "Tableware", "Self-care Basics",
// // ];

// // export const QUOTES = [
// //   "It's literally The Soft Edit. Live beautifully.",
// //   "Self-care is not selfish. It is how you refill your cup.",
// //   "Make room for a softer kind of life.",
// //   "Rest is a ritual, not a reward.",
// //   "Be gentle with yourself. You are doing beautifully.",
// //   "Small rituals, big glow.",
// // ];

// // export const ngn = (n: number) =>
// //   new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);

// // export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");


// // The Soft Edit — catalogue data.
// // Product images are imported from src/images (image01 - image55).
// // Replace any file in src/images with your own photo of the same name to update it.

// export type StoreProduct = {
//   id: number;
//   name: string;
//   category: string;
//   price: number;
//   image: string;
//   stock: number;
//   tag?: string;
//   bestSeller?: boolean;
//   frequent?: boolean;
//   blurb: string;
// };

// // ---------------------------------------------------------------
// // PRODUCT IMAGES — imported (55 total)
// // Put image01.jpg ... image54.jpg and books.jpg inside src/images/
// // ---------------------------------------------------------------
// import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// import image05 from "../images/IMG-20261115-WA0017.jpg";
// import image06 from "../images/IMG-20261115-WA0018.jpg";
// import image07 from "../images/IMG-20261115-WA0019.jpg";
// import image08 from "../images/IMG-20261115-WA0020.jpg";
// // import image09 from "../images/IMG-20261115-WA0021.jpg";

// import image10 from "../images/IMG-20261115-WA0022.jpg";
// import image11 from "../images/IMG-20261115-WA0023.jpg";
// import image12 from "../images/IMG-20261115-WA0024.jpg";
// // import image13 from "../images/IMG-20261115-WA0025.jpg";
// import image14 from "../images/IMG-20261115-WA0026.jpg";
// import image15 from "../images/IMG-20261115-WA0027.jpg";
// import image16 from "../images/IMG-20261115-WA0028.jpg";
// import image17 from "../images/IMG-20261115-WA0029.jpg";
// import image18 from "../images/IMG-20261115-WA0030(1).jpg";
// import image19 from "../images/IMG-20261115-WA0031.jpg";
// import image20 from "../images/IMG-20261115-WA0032.jpg";
// import image21 from "../images/IMG-20261115-WA0033.jpg";
// import image22 from "../images/IMG-20261115-WA0034.jpg";
// import image23 from "../images/IMG-20261115-WA0035.jpg";
// import image24 from "../images/IMG-20261115-WA0036.jpg";
// import image25 from "../images/IMG-20261115-WA0037.jpg";
// import image26 from "../images/IMG-20261115-WA0038.jpg";
// import image27 from "../images/IMG-20261115-WA0039.jpg";
// import image28 from "../images/IMG-20261115-WA0040.jpg";
// import image29 from "../images/IMG-20261115-WA0041.jpg";
// import image30 from "../images/IMG-20261115-WA0042.jpg";
// import image31 from "../images/IMG-20261115-WA0043.jpg";
// import image32 from "../images/IMG-20261115-WA0044.jpg";
// import image33 from "../images/IMG-20261115-WA0045.jpg";
// import image34 from "../images/IMG-20261115-WA0046.jpg";
// import image35 from "../images/IMG-20261115-WA0047.jpg";
// import image36 from "../images/IMG-20261115-WA0048.jpg";
// import image37 from "../images/IMG-20261115-WA0049.jpg";
// import image38 from "../images/IMG-20261115-WA0050.jpg";
// import image39 from "../images/IMG-20261115-WA0051.jpg";
// import image40 from "../images/IMG-20261115-WA0052.jpg";
// import image41 from "../images/IMG-20261115-WA0053.jpg";
// import image42 from "../images/IMG-20261115-WA0054.jpg";
// import image43 from "../images/IMG-20261115-WA0055.jpg";
// import image44 from "../images/IMG-20261115-WA0056.jpg";
// import image45 from "../images/IMG-20261115-WA0057.jpg";
// import image46 from "../images/IMG-20261115-WA0058.jpg";
// import image47 from "../images/IMG-20261115-WA0059.jpg";
// import image48 from "../images/IMG-20261115-WA0060.jpg";
// import image49 from "../images/IMG-20261115-WA00612.jpg";
// import image50 from "../images/IMG-20261115-WA0062.jpg";
// import image51 from "../images/IMG-20261115-WA0063.jpg";
// // import image52 from "../images/IMG-20261115-WA0064.jpg";
// import image53 from "../images/IMG-20261115-WA0065.jpg";
// import image54 from "../images/IMG-20261115-WA0068.jpg";
// import image55 from "../images/books.jpg";
// // import image56 from "../images/IMG-20261117-WA0004.jpg";
// // import image57 from "../images/IMG-20261117-WA0008.jpg";
// // import image58 from "../images/IMG-20261117-WA0011.jpg";
// // import image59 from "../images/IMG-20261117-WA0014.jpg";
// // import image60 from "../images/IMG-20261117-WA0016.jpg";
// // import image61 from "../images/IMG-20261117-WA0020.jpg";
// // import image62 from "../images/IMG-20261117-WA0022.jpg";
// // import image63 from "../images/IMG-20261117-WA0025.jpg";
// // import image64 from "../images/IMG-20261117-WA0028.jpg";
// // import image65 from "../images/IMG-20261117-WA0029.jpg";
// // import image66 from "../images/IMG-20261117-WA0032.jpg";
// // import image67 from "../images/IMG-20261117-WA0038.jpg";
// // import image68 from "../images/IMG-20261117-WA0041.jpg";
// // import image69 from "../images/IMG-20261117-WA0044.jpg";
// // import image202 from "../images/IMG-20261117-WA0047.jpg";
// // import image71 from "../images/IMG-20261117-WA0051.jpg";
// // import image72 from "../images/IMG-20261117-WA0054.jpg";
// // import image73 from "../images/IMG-20261118-WA0001.jpg";
// // import image74 from "../images/IMG-20261118-WA0002.jpg";
// // import image75 from "../images/IMG-20261118-WA0005.jpg";
// // import image76 from "../images/IMG-20261118-WA0010.jpg";
// // import image77 from "../images/IMG-20261118-WA0015.jpg";
// // import image78 from "../images/IMG-20261118-WA0016.jpg";
// // import image79 from "../images/IMG-20261120-WA0018.jpg";
// // import image80 from "../images/IMG-20261120-WA0021.jpg";
// // import image81 from "../images/IMG-20261120-WA0027.jpg";
// // import image82 from "../images/IMG-20261121-WA0002.jpg";
// // import image83 from "../images/IMG-20261121-WA0005.jpg";
// // import image84 from "../images/IMG-20261121-WA0011.jpg";
// // import image85 from "../images/IMG-20261121-WA0014.jpg";
// // import image86 from "../images/IMG-20261121-WA0023.jpg";
// // import image87 from "../images/IMG-20261121-WA0029.jpg";
// // import image88 from "../images/IMG-20261121-WA0032.jpg";
// // import image89 from "../images/IMG-20261121-WA0050.jpg";
// // import image90 from "../images/IMG-20261121-WA0055.jpg";
// // import image91 from "../images/IMG-20261121-WA0056.jpg";
// // import image92 from "../images/IMG-20261121-WA0058.jpg";
// // import image93 from "../images/IMG-20261121-WA0059.jpg";
// // import image94 from "../images/IMG-20261121-WA0060.jpg";
// // import image95 from "../images/IMG-20261121-WA0061.jpg";
// // import image97 from "../images/IMG-20261121-WA0064.jpg";
// // import image98 from "../images/IMG-20261124-WA0147.jpg";
// // import image99 from "../images/IMG-20261121-WA0070.jpg";
// // import image100 from "../images/IMG-20261121-WA0073.jpg";
// // import image101 from "../images/IMG-20261121-WA0076.jpg";
// // import image102 from "../images/IMG-20261121-WA0079.jpg";
// // import image103 from "../images/IMG-20261121-WA0080.jpg";
// // import image104 from "../images/IMG-20261121-WA0089.jpg";
// // import image105 from "../images/IMG-20261121-WA0090.jpg";
// // import image106 from "../images/IMG-20261121-WA0093.jpg";
// // import image107 from "../images/IMG-20261121-WA0094.jpg";
// // import image108 from "../images/IMG-20261121-WA0097.jpg";
// // import image109 from "../images/IMG-20261121-WA0100.jpg";
// // import image110 from "../images/IMG-20261121-WA0105.jpg";
// // import image111 from "../images/IMG-20261121-WA0106.jpg";
// // import image112 from "../images/IMG-20261121-WA0109.jpg";
// // import image113 from "../images/IMG-20261121-WA0112.jpg";
// // import image114 from "../images/IMG-20261121-WA0115.jpg";
// // import image115 from "../images/IMG-20261121-WA0118.jpg";
// // import image116 from "../images/IMG-20261121-WA0119.jpg";
// // import image119 from "../images/IMG-20261121-WA0120.jpg";
// // import image120 from "../images/IMG-20261121-WA0121.jpg";
// // import image121 from "../images/IMG-20261121-WA0122.jpg";
// // import image122 from "../images/IMG-20261121-WA0123.jpg";
// // import image123 from "../images/IMG-20261121-WA0124.jpg";
// // import image124 from "../images/IMG-20261121-WA0125.jpg";
// // import image125 from "../images/IMG-20261121-WA0126.jpg";
// // import image126 from "../images/IMG-20261121-WA0127.jpg";
// // import image127 from "../images/IMG-20261121-WA0128.jpg";
// // import image128 from "../images/IMG-20261121-WA0131.jpg";
// // import image129 from "../images/IMG-20261121-WA0134.jpg";
// // import image130 from "../images/IMG-20261121-WA0137.jpg";
// // import image131 from "../images/IMG-20261121-WA0140.jpg";
// // import image132 from "../images/IMG-20261121-WA0143.jpg";
// // import image133 from "../images/IMG-20261121-WA0146.jpg";
// // import image134 from "../images/IMG-20261121-WA0149.jpg";
// // import image135 from "../images/IMG-20261121-WA0152.jpg";
// // import image136 from "../images/IMG-20261121-WA0155.jpg";
// // import image137 from "../images/IMG-20261121-WA0158.jpg";
// // import image138 from "../images/IMG-20261121-WA0161.jpg";
// // import image139 from "../images/IMG-20261121-WA0164.jpg";
// // import image140 from "../images/IMG-20261121-WA0167.jpg";
// // import image141 from "../images/IMG-20261121-WA0170.jpg";
// // import image142 from "../images/IMG-20261121-WA0173.jpg";
// // import image143 from "../images/IMG-20261121-WA0176.jpg";
// // import image144 from "../images/IMG-20261121-WA0179.jpg";
// // import image145 from "../images/IMG-20261121-WA0182.jpg";
// // import image146 from "../images/IMG-20261121-WA0185.jpg";
// import image147 from "../images/IMG-20261123-WA0026(1).jpg";
// // import image148 from "../images/IMG-20261123-WA0027.jpg";
// import image149 from "../images/IMG-20261123-WA0031.jpg";
// import image150 from "../images/IMG-20261123-WA0038(1).jpg";
// import image151 from "../images/IMG-20261123-WA0039(1).jpg";
// import image152 from "../images/IMG-20261123-WA0040(1).jpg";
// import image153 from "../images/IMG-20261123-WA0041(1).jpg";
// import image154 from "../images/IMG-20261124-WA0001(1).jpg";
// // import image155 from "../images/IMG-20261124-WA0002(1).jpg";
// import image156 from "../images/IMG-20261124-WA0002(1).jpg";
// import image157 from "../images/IMG-20261124-WA0003(1).jpg";
// // import image159 from "../images/IMG-20261124-WA0005(1).jpg";
// import image158 from "../images/IMG-20261124-WA0004(1).jpg";
// import image160 from "../images/IMG-20261124-WA0006(1).jpg";
// // import image161 from "../images/IMG-20261124-WA0007(2).jpg";
// import image301 from "../images/IMG-20261124-WA0007(2).jpg";
// import image162 from "../images/IMG-20261124-WA0008(1).jpg";
// import image163 from "../images/IMG-20261124-WA0009(1).jpg";
// import image164 from "../images/IMG-20261124-WA0010(1).jpg";
// import image165 from "../images/IMG-20261124-WA0011(1).jpg";
// import image166 from "../images/IMG-20261124-WA0012(1).jpg";
// import image167 from "../images/IMG-20261124-WA0013(1).jpg";
// import image168 from "../images/IMG-20261124-WA0014(1).jpg";
// import image169 from "../images/IMG-20261124-WA0015(1).jpg";
// import image170 from "../images/IMG-20261124-WA0016(1).jpg";
// import image171 from "../images/IMG-20261124-WA0017(1).jpg";
// import image172 from "../images/IMG-20261124-WA0018(1).jpg";
// import image173 from "../images/IMG-20261124-WA0019(1).jpg";
// import image174 from "../images/IMG-20261124-WA0020(1).jpg";
// import image175 from "../images/IMG-20261124-WA0021(1).jpg";
// import image176 from "../images/IMG-20261124-WA0022(1).jpg";
// import image177 from "../images/IMG-20261124-WA0023(1).jpg";
// import image178 from "../images/IMG-20261124-WA0024(1).jpg";
// import image179 from "../images/IMG-20261124-WA0025(1).jpg";
// import image180 from "../images/IMG-20261124-WA0026.jpg";
// import image181 from "../images/IMG-20261124-WA0027(1).jpg";
// import image182 from "../images/IMG-20261124-WA0028(1).jpg";
// import image183 from "../images/IMG-20261124-WA0029(1).jpg";
// import image184 from "../images/IMG-20261124-WA0030(1).jpg";
// import image185 from "../images/IMG-20261124-WA0031(1).jpg";
// // import image186 from "../images/IMG-20261124-WA0032.jpg";
// // import image187 from "../images/IMG-20261124-WA0033.jpg";
// // import image188 from "../images/IMG-20261124-WA0034.jpg";
// // import image189 from "../images/IMG-20261124-WA0035.jpg";
// // import image190 from "../images/IMG-20261124-WA0036.jpg";
// // import image191 from "../images/IMG-20261124-WA0037.jpg";
// // import image192 from "../images/IMG-20261124-WA0038.jpg";
// // import image193 from "../images/IMG-20261124-WA0039.jpg";
// // import image194 from "../images/IMG-20261124-WA0040.jpg";
// // import image195 from "../images/IMG-20261124-WA0041.jpg";
// // import image196 from "../images/IMG-20261124-WA0042.jpg";
// // import image197 from "../images/IMG-20261124-WA0043.jpg";
// // import image198 from "../images/IMG-20261124-WA0044.jpg";
// // import image199 from "../images/IMG-20261124-WA0045.jpg";
// // import image200 from "../images/IMG-20261124-WA0046.jpg";
// // import image201 from "../images/IMG-20261124-WA0047.jpg";
// import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// import image203 from "../images/IMG-20261124-WA0149.jpg";
// import image204 from "../images/IMG-20261124-WA0150.jpg";
// import image205 from "../images/IMG-20261124-WA0151.jpg";
// // import image206 from "../images/IMG-20261124-WA0152.jpg";
// import image207 from "../images/IMG-20261124-WA0153.jpg";
// import image208 from "../images/IMG-20261124-WA0154.jpg";
// import image209 from "../images/IMG-20261124-WA0155.jpg";
// import image210 from "../images/IMG-20261124-WA0156.jpg";
// import image211 from "../images/IMG-20261124-WA0157.jpg";
// import image212 from "../images/IMG-20261124-WA0158.jpg";
// import image213 from "../images/IMG-20261124-WA0159.jpg";
// import image214 from "../images/IMG-20261124-WA0160.jpg";
// import image215 from "../images/IMG-20261124-WA0161.jpg";
// import image216 from "../images/IMG-20261124-WA0162.jpg";
// import image217 from "../images/IMG-20261124-WA0163.jpg";
// import image218 from "../images/IMG-20261124-WA0164.jpg";
// import image219 from "../images/IMG-20261124-WA0165.jpg";
// import image220 from "../images/IMG-20261124-WA0166.jpg";
// import image221 from "../images/IMG-20261124-WA0167.jpg";
// import image222 from "../images/IMG-20261124-WA0168.jpg";
// import image223 from "../images/IMG-20261124-WA0169.jpg";
// import image224 from "../images/IMG-20261124-WA0170.jpg";
// import image225 from "../images/IMG-20261124-WA0171.jpg";
// import image226 from "../images/IMG-20261124-WA0172.jpg";
// import image227 from "../images/IMG-20261124-WA0173.jpg";
// import image228 from "../images/IMG-20261124-WA0174.jpg";
// import image229 from "../images/IMG-20261124-WA0175.jpg";
// import image230 from "../images/IMG-20261124-WA0176.jpg";
// import image231 from "../images/IMG-20261124-WA0177.jpg";
// import image232 from "../images/IMG-20261124-WA0178.jpg";
// import image233 from "../images/IMG-20261124-WA0179.jpg";
// import image234 from "../images/IMG-20261124-WA0180.jpg";
// import image235 from "../images/IMG-20261124-WA0181.jpg";
// import image236 from "../images/IMG-20261124-WA0182.jpg";
// import image237 from "../images/IMG-20261124-WA0183.jpg";
// import image238 from "../images/IMG-20261124-WA0184.jpg";
// import image239 from "../images/IMG-20261124-WA0185.jpg";
// import image240 from "../images/IMG-20261124-WA0186.jpg";
// import image241 from "../images/IMG-20261124-WA0187.jpg";
// import image242 from "../images/IMG-20261124-WA0188.jpg";
// import image243 from "../images/IMG-20261124-WA0189.jpg";
// import image244 from "../images/IMG-20261124-WA0190.jpg";
// import image245 from "../images/IMG-20261124-WA0191.jpg";
// import image246 from "../images/IMG-20261124-WA0192.jpg";
// import image247 from "../images/IMG-20261124-WA0193.jpg";
// import image248 from "../images/IMG-20261124-WA0194.jpg";
// import image249 from "../images/IMG-20261124-WA0195.jpg";
// import image250 from "../images/IMG-20261124-WA01963.jpg";
// import image251 from "../images/IMG-20261124-WA0197.jpg";
// import image252 from "../images/IMG-20261124-WA0198.jpg";
// import image253 from "../images/IMG-20261124-WA0199.jpg";
// import image254 from "../images/IMG-20261124-WA0200.jpg";
// import image255 from "../images/IMG-20261130-WA0063.jpg"
// import image256 from "../images/IMG-20261130-WA0064.jpg"
// import image257 from "../images/IMG-20261130-WA0065.jpg"
// import image258 from "../images/IMG-20261130-WA0066.jpg"
// import image259 from "../images/IMG-20261130-WA0067.jpg"
// import image260 from "../images/IMG-20261130-WA0068.jpg"
// // import image261 from "../images/IMG-20261130-WA0069.jpg"
// // import image262 from "../images/IMG-20261130-WA0070.jpg"
// import image263 from "../images/IMG-20261130-WA0071.jpg"
// import image264 from "../images/IMG-20261130-WA0072.jpg"
// import image265 from "../images/IMG-20261130-WA0073.jpg"
// import image266 from "../images/IMG-20261130-WA0074.jpg"
// import image267 from "../images/IMG-20261130-WA0075.jpg"
// import image268 from "../images/IMG-20261130-WA0076.jpg"
// import image269 from "../images/IMG-20261130-WA0077.jpg"
// import image270 from "../images/IMG-20261130-WA0078.jpg"
// import image271 from "../images/IMG-20261130-WA0079.jpg"
// import image272 from "../images/IMG-20261130-WA0080.jpg"
// import image273 from "../images/IMG-20261130-WA0081.jpg"
// import image274 from "../images/IMG-20261130-WA0082.jpg"
// import image275 from "../images/IMG-20261130-WA0083.jpg"
// import image276 from "../images/IMG-20261130-WA0084.jpg"
// import image277 from "../images/IMG-20261130-WA0085.jpg"
// import image278 from "../images/IMG-20261130-WA0086.jpg"
// import image279 from "../images/IMG-20261130-WA0087.jpg"
// import image280 from "../images/IMG-20261130-WA0088.jpg"
// import image281 from "../images/IMG-20261130-WA0089.jpg"
// import image282 from "../images/IMG-20261130-WA0090.jpg"
// import image283 from "../images/IMG-20261130-WA0091.jpg"
// import image284 from "../images/IMG-20261130-WA0092.jpg"
// import image285 from "../images/IMG-20261130-WA0093.jpg"
// import image286 from "../images/IMG-20261130-WA0094.jpg"
// import image287 from "../images/IMG-20261130-WA0095.jpg"
// import image288 from "../images/IMG-20261130-WA0096.jpg"
// import image289 from "../images/IMG-20261130-WA0097.jpg"
// import image290 from "../images/IMG-20261130-WA0098.jpg"
// import image291 from "../images/IMG-20261130-WA0099.jpg"
// import image292 from "../images/IMG-20261130-WA0100.jpg"
// import image293 from "../images/IMG-20261130-WA0101.jpg"
// import image294 from "../images/IMG-20261130-WA0102.jpg"
// import image295 from "../images/IMG-20261130-WA0110.jpg"
// import image296 from "../images/IMG-20261130-WA0111.jpg"
// import image297 from "../images/IMG-20261130-WA0112.jpg"
// import image298 from "../images/IMG-20261130-WA0113.jpg"
// import image299 from "../images/IMG-20261130-WA0114.jpg"
// import image300 from "../images/IMG-20261130-WA0115.jpg"
// import image302 from "../images/IMG-20261130-WA0116.jpg"
// // import image303 from "../images/IMG-20261130-WA0112.jpg"
// import image304 from "../images/IMG-20261124-WA0047.jpg"
// import image305 from "../images/IMG-20261130-WA0089.jpg"
// import image306 from "../images/IMG-20261201-WA0005.jpg"
// import image307 from "../images/IMG-20261201-WA0007.jpg"
// import image308 from "../images/IMG-20261201-WA0012.jpg"
// import image309 from "../images/IMG-20261201-WA0013.jpg"
// import image310 from "../images/IMG-20261201-WA0016.jpg"
// import image311 from "../images/IMG-20261201-WA0017.jpg"
// import image312 from "../images/IMG-20261201-WA0018.jpg"
// import image313 from "../images/IMG-20261201-WA0019.jpg"
// import image314 from "../images/IMG-20261201-WA0020.jpg"
// import image315 from "../images/IMG-20261201-WA0021.jpg"
// import image316 from "../images/IMG-20261201-WA0022.jpg"
// import image317 from "../images/IMG-20261201-WA0023.jpg"
// import image318 from "../images/IMG-20261201-WA0024.jpg"
// import image319 from "../images/IMG-20261201-WA0026.jpg"
// import image320 from "../images/IMG-20261201-WA0030.jpg"
// import image321 from "../images/IMG-20261201-WA0032.jpg"
// import image322 from "../images/IMG-20261201-WA0034.jpg"
// import image323 from "../images/IMG-20261201-WA0035.jpg"
// import image324 from "../images/IMG-20261201-WA0038.jpg"
// import image325 from "../images/IMG-20261201-WA0041.jpg"
// import image326 from "../images/IMG-20261201-WA0045.jpg"
// import image327 from "../images/IMG-20261201-WA0047.jpg"
// import image328 from "../images/IMG-20261201-WA0048.jpg"
// import image329 from "../images/IMG-20261201-WA0049.jpg"
// import image330 from "../images/IMG-20261201-WA0051.jpg"
// import image331 from "../images/IMG-20261201-WA0052.jpg"
// import image3311 from "../images/IMG-20261202-WA0003.jpg"
// import image332 from "../images/IMG-20261202-WA0004.jpg"
// import image333 from "../images/IMG-20261202-WA0005.jpg"
// import image334 from "../images/IMG-20261202-WA0007.jpg"
// import image335 from "../images/IMG-20261202-WA0009.jpg"
// import image336 from "../images/IMG-20261202-WA0012.jpg"
// import image337 from "../images/IMG-20261202-WA0014.jpg"
// import image338 from "../images/IMG-20261202-WA0015.jpg"
// import image339 from "../images/IMG-20261203-WA0004.jpg"
// import image340 from "../images/IMG-20261203-WA0005.jpg"
// import image341 from "../images/IMG-20261203-WA0006.jpg"
// import image342 from "../images/IMG-20261203-WA0007.jpg"
// import image343 from "../images/IMG-20261203-WA0008.jpg"
// import image344 from "../images/IMG-20261203-WA0009.jpg"
// import image345 from "../images/IMG-20261203-WA0010.jpg"
// import image346 from "../images/IMG-20261203-WA0011.jpg"
// import image347 from "../images/IMG-20261203-WA0012.jpg"
// import image348 from "../images/IMG-20261203-WA0013.jpg"
// import image349 from "../images/IMG-20261203-WA0014.jpg"
// import image350 from "../images/IMG-20261203-WA0015.jpg"
// import image351 from "../images/IMG-20261203-WA0016.jpg"
// import image352 from "../images/IMG-20261203-WA0017.jpg"
// import image353 from "../images/IMG-20261203-WA0018.jpg"
// import image354 from "../images/IMG-20261203-WA0019.jpg"
// import image355 from "../images/IMG-20261203-WA0020.jpg"
// import image356 from "../images/IMG-20261203-WA0021.jpg"
// import image357 from "../images/IMG-20261203-WA0022.jpg"
// import image358 from "../images/IMG-20261203-WA0023.jpg"
// import image359 from "../images/IMG-20261204-WA9860.jpg"
// import image360 from "../images/IMG-20261204-WA6043.jpg"
// import image361 from "../images/IMG-20261204-WA9938.jpg"
// import image362 from "../images/IMG-20261204-WA8308.jpg"
// import image363 from "../images/IMG-20261204-WA8865.jpg"
// import image364 from "../images/IMG-20261204-WA0069.jpg"
// import image365 from "../images/IMG-20261204-WA0070(1).jpg"
// import image366 from "../images/IMG-20261204-WA0073(1).jpg"
// import image367 from "../images/IMG-20261204-WA0076.jpg"
// import image368 from "../images/IMG-20261204-WA0077(1).jpg"
// import image369 from "../images/IMG-20261204-WA0083(1).jpg"
// import image370 from "../images/IMG-20261204-WA0087.jpg"
// import image371 from "../images/IMG-20261204-WA0088.jpg"
// import image372 from "../images/IMG-20261205-WA0075.jpg"
// import image373 from "../images/IMG-20261205-WA0287.jpg"
// import image374 from "../images/IMG-20261205-WA0307.jpg"
// import image375 from "../images/IMG-20261205-WA0817.jpg"
// import image376 from "../images/IMG-20261205-WA0901.jpg"
// import image377 from "../images/IMG-20261205-WA0990.jpg"
// import image378 from "../images/IMG-20261205-WA1090.jpg"
// import image379 from "../images/IMG-20261205-WA1406.jpg"
// import image380 from "../images/IMG-20261205-WA1519.jpg"
// import image381 from "../images/IMG-20261205-WA1523.jpg"
// import image382 from "../images/IMG-20261205-WA2147.jpg"
// import image383 from "../images/IMG-20261205-WA2448.jpg"
// import image384 from "../images/IMG-20261205-WA2571.jpg"
// import image385 from "../images/IMG-20261205-WA2763.jpg"
// import image386 from "../images/IMG-20261205-WA2926.jpg"
// import image387 from "../images/IMG-20261205-WA3008.jpg"
// import image388 from "../images/IMG-20261205-WA3029.jpg"
// import image389 from "../images/IMG-20261205-WA3662.jpg"
// import image390 from "../images/IMG-20261205-WA3770.jpg"
// import image391 from "../images/IMG-20261205-WA4261.jpg"
// import image392 from "../images/IMG-20261205-WA4547.jpg"
// import image393 from "../images/IMG-20261205-WA5229.jpg"
// import image394 from "../images/IMG-20261205-WA5396.jpg"
// import image395 from "../images/IMG-20261205-WA5501.jpg"
// import image396 from "../images/IMG-20261205-WA5703.jpg"
// import image397 from "../images/IMG-20261205-WA6317.jpg"
// import image398 from "../images/IMG-20261205-WA6439.jpg"
// import image399 from "../images/IMG-20261205-WA6916.jpg"
// import image400 from "../images/IMG-20261205-WA6948.jpg"
// import image401 from "../images/IMG-20261205-WA6990.jpg"
// import image402 from "../images/IMG-20261205-WA7284.jpg"
// import image403 from "../images/IMG-20261205-WA7295.jpg"
// import image404 from "../images/IMG-20261205-WA7683.jpg"
// import image405 from "../images/IMG-20261205-WA7870.jpg"
// import image406 from "../images/IMG-20261205-WA8245.jpg"
// import image407 from "../images/IMG-20261205-WA8474.jpg"
// import image408 from "../images/IMG-20261205-WA8526.jpg"
// import image409 from "../images/IMG-20261205-WA8733.jpg"
// import image410 from "../images/IMG-20261205-WA9102.jpg"
// import image411 from "../images/IMG-20261205-WA9350.jpg"
// import image412 from "../images/IMG-20261205-WA9358.jpg"
// import image413 from "../images/IMG-20261205-WA4936.jpg"



















// // import image362 fromm "../images/img-20261204-w"










// // import image332 from "../images/IMG-20261201-WA0053.jpg"































// // import image306 from "../images/IMG-20261130-WA0112.jpg"










// // import image295 from "../images/IMG-20261130-WA0103.jpg"
// // import image255 from "../images/IMG-20261130-WA0063.jpg"
// // import image256 from "../images/IMG-20261130-WA0064.jpg"


// const PRODUCT_IMAGES: string[] = [
// image3311, image359,image360, image361, image362, image363,
// image332, image333, image334, image335, image336,
// image337, image338, image339, image340, image341,
// image342, image343, image344, image345, image346,
// image347, image348, image349, image350, image351,
// image352, image353, image354, image355, image356,
// image357, image358,  image255, image256,
// image257, image258, image259, image260, image263, 
// image264, image265, image266,
// image267, image268, image269, image270, image271,
// image272, image273, image274, image275, image276,
// image277, image278, image279, image280, image281,
// image282, image283, image284, image285, image286,
// image287, image288, image289, image290, image291,
// image292, image293, image294, image295, image296,
// image297, image298, image299, image300, image302,
// image304, image305, image306, image307,image308,
// image309, image310, image311, image312, image313,
// image314, image315, image316, image317, image318,
// image319, image320, image321, image322, image323,
// image324, image325, image326, image327, image328,
// image329, image330, image331,
//    image02, image03, image04, image05,
//   image06, image07, image08, image10,
//   image11, image12, image14, image15,
//   image16, image17, image18, image19, image20,
//   image21, image22, image23, image24, image25,
//   image26, image27, image28, image29, image30,
//   image31, image32, image33, image34, image35,
//   image36, image37, image38, image39, image40,
//   image41, image42, image43, image44, image45,
//   image46, image47, image48, image49, image50,
//   image51,  image53, image54, image55, 
  
//   // image59,image61, image62, image63, image66, image68,   image75, 
//   //  image90,   image94, 
//   // image69, image97, image98, image99, image100,
//   // image101,image102,image103,image104,image105,
//   // image106, image108, image109, image110,
//   // image111, image112, image113, image114, 
//   image147,
// // image148, 
// image149, image150, image151, image152,
// image153, image154, image156, image157, 
// image158, image160, image301, image162,
// image163, image164, image165, image166, image167,
// image168, image169, image170, image171, image172,
// image173, image174, image175, image176, image177,
// image178, image179, image180, image181, image182,
// image183, image184, image185,
// // image202,
// image01, image203, image204, image205, 
// // image206,
// image207, image208, image209, image210, image211,
// image212, image213, image214, image215, image216,
// image217, image218, image219, image220, image221,
// image222, image223, image224, image225, image226,
// image227, image228, image229, image230, image231,
// image232, image233, image234, image235, image236,
// image237, image238, image239, image240, image241,
// image242, image243, image244, image245, image246,
// image247, image248, image249, image250, image251,
// image252, 
// image253, image254,
// image364, image365, image366, image367, image368,
//   image369, image370, image371, image372, image373,
//   image374, image375, image376, image377, image378, 
//   image379, image380, image381, image382, image383,
//   image384, image385, image389, image390, image391,
//   image392, image393, image394, image395, image396,
//   image397, image398, image399, image400, image401,
//   image402, image403, image404, image405, image406,
//   image407, image408, image409, image410, image411, 
//   image412, image413,image386, image387, image388,

// // image252, image253, image254,
// // image01, image203, image204
//   // image143, image144, image145, image146,
  
// ];

// // ---------------------------------------------------------------
// // COLLECTION COVER IMAGES
// // ---------------------------------------------------------------
// const img = (kw: string, id: number, w = 700, h = 880) => {
//   const photos: Record<string, string[]> = {
//     terracotta: [
//       "photo-1485955900006-10f4d324d411",
//       "photo-1416879595882-3373a0480b5b",
//     ],
//     ceramic: [
//       "photo-1578500494198-246f612d3b3d",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     stone: [
//       "photo-1578749556568-bc2c40e68b61",
//       "photo-1610701596007-11502861dcfa",
//     ],
//     rattan: [
//       "photo-1594818379496-da1e345b0ded",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     green: [
//       "photo-1485955900006-10f4d324d411",
//       "photo-1416879595882-3373a0480b5b",
//     ],
//     succulent: [
//       "photo-1501004318641-b39e6451bec6",
//       "photo-1485955900006-10f4d324d411",
//     ],
//     tote: [
//       "photo-1544816155-12df9643f363",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     handbag: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     mini: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     raffia: [
//       "photo-1590874103328-eac38a683ce7",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     clutch: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     canvas: [
//       "photo-1544816155-12df9643f363",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     arch: [
//       "photo-1618221195710-dd6b41faaea6",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     round: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     wall: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     vanity: [
//       "photo-1618221195710-dd6b41faaea6",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     cream: [
//       "photo-1556228720-195a672e8a03",
//       "photo-1601049541289-9b1b7bbbfe19",
//     ],
//     moisturizer: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//     shea: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     night: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     hand: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     sunscreen: [
//       "photo-1556228720-195a672e8a03",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     serum: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1601049541289-9b1b7bbbfe19",
//     ],
//     hyaluronic: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//     vitamin: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     skincare: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     rose: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     candle: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     amber: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     vanilla: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     lavender: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     sandalwood: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     votive: [
//       "photo-1602874801007-bd458bb1b8b6",
//       "photo-1603006905003-be475563bc59",
//     ],
//     reed: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     home: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     pampas: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     linen: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     marble: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     botanical: [
//       "photo-1497250681960-ef046c08a56e",
//       "photo-1485955900006-10f4d324d411",
//     ],
//     knit: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     pillow: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     velvet: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     silk: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     bath: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     stoneware: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     glazed: [
//       "photo-1578749556568-bc2c40e68b61",
//       "photo-1490312278390-ab64016e0aa9",
//     ],
//     gold: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     crystal: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     bamboo: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     jade: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     journal: [
//       "photo-1544816155-12df9643f363",
//       "photo-1455390582262-044cdead277a",
//     ],
//     spa: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//   };

//   const keyword = kw.split(",")[0].trim().toLowerCase();
//   const options = photos[keyword] ?? photos.home;
//   const photoId = options[(id - 1) % options.length];

//   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// };

// type Row = [string, string, number, string, number, string?];

// const rows: Row[] = [
//        ["The Spray bottle  ", "Bath & Body", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
//        [" Salt & stone body wash", "Body Wash", 29000, "journal,notebook,pen", 13, "BESTSELLER"],
//               [" Byoma hydrating serum", "Serums", 33000, "journal,notebook,pen", 13, "BESTSELLER"],
//        ["Tatcha the dewy skin cream", "Face Creams", 130000, "journal,notebook,pen", 13, "BESTSELLER"],
//               ["Elemis midnight glow ritual", "Serums", 109000, "journal,notebook,pen", 13, "BESTSELLER"],
//        ["Kiss New York", "Makeup & Beauty Accessories", 12800, "journal,notebook,pen", 13, "BESTSELLER"],



//    [" Egg crate ", "Kitchen & Dining", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Eleganza head massage brush", "Haircare & Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//    [" Excellent houseware", "Kitchen & Dining", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Ceramic mug coaster ", "Kitchen & Dining", 14280, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Children slippers ", "Accessories", 5100, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Sallea strawberry candles", "Candles", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Glass jug ", "Kitchen & Dining", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
//    [" Plastic bathing brush ", "Bath & Body", 1900, "journal,notebook,pen", 13, "BESTSELLER"],
//    [" Ice block moulder ", "Kitchen & Dining", 6200, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Storage bowl container- gold handle ", "Kitchen & Dining", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Beverage Tins ", "Kitchen & Dining", 9800, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["W with love drinking cup ", "Kitchen & Dining", 6850, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["8D Eyelashes", "Makeup & Beauty Accessories", 3000, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Christmas mug ", "Kitchen & Dining", 3450, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Fancy kit jug ", "Kitchen & Dining", 6850, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Christmas mug ", "Kitchen & Dining", 3450, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Blue mug ", "Kitchen & Dining", 7600, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Sauce plate ", "Kitchen & Dining", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Salad tong ", "Kitchen & Dining", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["The bathing bowl ", "Bath & Body", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Love shaped plate ", "Kitchen & Dining", 7100, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Love shaped plate ", "Kitchen & Dining", 7100, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Makeup mirror", "Makeup & Beauty Accessories", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["The golden straw glass ", "Kitchen & Dining", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Hong zhi sheng", "Kitchen & Dining", 3600, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Silicon pot holder", "Kitchen & Dining", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Silicon brush", "Kitchen & Dining", 1820, "journal,notebook,pen", 13, "BESTSELLER"],

//    ["Eucerin Even Pigment Perfector Dual serum", "Serums", 53200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals kids", "Bath & Body", 9900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Doris oat milk perfume body wash", "Body Wash", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Tila sunscreen", "Sun Care", 35000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["M Ria skin- coconut body", "Body Care", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Eucerin oil gel", "Face Creams", 16500, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin Urea Repair ", "Body Care", 31500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Auva Azelaic Acid", "Serums", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Laroche Posay  ", "Self-care Accessories", 28450, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Abani body wash- Nutty berries", "Body Wash", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Abani body wash- Vanilla crush", "Body Wash", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Coconut oil", "Body Care", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. teal probiotic balm ", "Body Care", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Niacinamide 10% Body wash", "Body Wash", 17200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Medicube collagen capsule cream", "Face Creams", 24800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Medicube kojic Acid pad", "Masks & Treatments", 24900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Magnesium spray", "Bath & Body", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove oat milk & berry brulee sugar scrub ", "Bath & Body", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals body wash probiotic lemon balm", "Body Wash", 9450, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Abani body lotion", "Body Care", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Restoration body lotion", "Body Care", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove exfoliating body polish- Kiwi seeds & cool aloe scent ", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove exfoliating body scrub- Crushed lavender & coconut milk", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove exfoliating body scrub- Colloidal oat meal & colendula oil", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Vitamin C ", "Wellness & Pantry", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Magnesium spray- Minerals & Essential oils ", "Bath & Body", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Cerave moisturizing cream", "Face Creams", 19350, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Beauty of Joseon Matte sun stick", "Sun Care", 28500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin Photoaging control sun protection", "Sun Care", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Anua Niacinamide 10 TX4", "Serums", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Beauty of Joseon (Aqua Fresh Rice +B5)", "Sun Care", 18700, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Salicylic acid daily gentle cleanser", "Cleansers", 15200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Double brightening cream", "Face Creams", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Cosrx Low PH gel cleanser", "Cleansers", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove body spray", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove body spray- advanced care", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Propolis light cream ", "Face Creams", 28000 , "journal,notebook,pen", 13, "BESTSELLER"],
//         ["E45 Creame", "Body Care", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Relax Relief", "Bath & Body", 9650, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Blended Salt Soak", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teal Blended salt soak- Vitamin Restore", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals pure epsom salt soaking solution", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Shea Sugar Scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Rice Milk & Velvet Acai", "Bath & Body", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Probiotics Lemon", "Wellness & Pantry", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kenco caramel latte", "Wellness & Pantry" , 11500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Shea sugar scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Hollister Feelin Chill", "Bath & Body", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove Relaxing body wash", "Body Wash", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Gordani Gold", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove beauty cream bar", "Bath & Body", 11200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Acivelle Invisible fresh", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Feminelle smoothing shaving gel", "Bath & Body", 16790, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Glacier deodorant", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Bodycology pink vanilla wish", "Bath & Body", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Seba med intimate wash", "Bath & Body", 15000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Activelle invisible fresh", "Bath & Body", 12990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Oriflame feminelle moisturizing cream", "Body Care", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove moisturizing cream", "Body Care", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Bobycon cherry blossom", "Bath & Body", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Rixos", "Bath & Body", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Aluminium-free deodorant ", "Bath & Body", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove- men care mineral powder", "Bath & Body", 7200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Tila cocoa butter", "Body Care", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["M RIA Skin coconut body lotion", "Body Care", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Lizara baby lotion", "Body Care", 12950, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Seba med- Repair lotion", "Body Care", 21000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove advanced care ", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Sebamed - Skin care oil ", "Body Care", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dermafactory hair growth tonic", "Haircare & Accessories", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Tila Cocoa butter", "Body Care", 24550, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Seba med- Olive cleansing bar soap", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Tila body wash", "Body Wash", 19500, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Dr Teals Shea sugar scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],

//   // Pots
//   ["Stylpro Wavelength Masks", "Masks & Treatments", 247000, "ceramic,planter", 9],
//   ["Cyro Rubber Mask", "Masks & Treatments", 36900, "stone,pot,plant", 7],
//   ["Neck and Chest Mask", "Masks & Treatments", 28600, "rattan,basket,plant", 14],
//   ["L'occitane cream", "Face Creams", 58900, "green,ceramic,vase", 6, "NEW"],
//   ["Byoma Hydrating Toner", "Toners", 29400, "succulent,pot", 18],

//   // Bags
//   ["Aveeno Body Oil", "Body Care", 34500, "tote,bag,leather", 8, "BESTSELLER"],
//   ["Ex-callus Exfoliating Socks", "Body Care", 9500, "handbag,fashion", 5],
//   // ["Round-lab Toner 150ml", "Toners", 39500, "mini,handbag", 10],
//   ["Medicube Collagen Jelly Cream", "Face Creams", 33000, "raffia,bag", 11, "NEW"],
//   ["Exfoliating Toner", "Toners", 39000, "clutch,bag", 7],
//   ["Healthy Foot Cream", "Body Care", 18999, "canvas,tote,bag", 20],

//   // Mirrors
//   // ["Fenty Body Wash", "Body Wash", 64000, "arch,mirror,interior", 4, "THE EDIT"],
//   ["Dr. Sam's Cleanser", "Cleansers", 53500, "round,mirror,gold", 6],
//   ["Naturium Body Wash", "Body Wash", 48500, "wall,mirror,decor", 5],
//   ["Rose Toes Footmask", "Body Care", 20800, "vanity,mirror,makeup", 16],
//   ["Cerave Foaming Cleanser", "Cleansers", 63900, "rattan,mirror", 3],

//   // Creams
//   ["Dove Moisturizing Cream", "Body Care", 2800, "face,cream,jar", 5, "BESTSELLER"],
//   ["Vitamin C glowing mask", "Masks & Treatments", 3500, "moisturizer,cream", 9],
//   ["The Round lab toner 150ml", "Toners", 39500, "shea,butter,skincare", 13],
//   ["Sakura Lip Mask", "Lip Care", 2500, "night,cream,skincare", 6],
//   ["Laneige Moisturizer", "Face Creams", 55000, "hand,cream", 22],
//   ["Collagen Lip Mask", "Lip Care", 2500, "sunscreen,skincare", 10, "NEW"],

//   // Serum
//   ["Cudalie Serum", "Serums", 89300, "serum,dropper", 4, "BESTSELLER"],
//   ["Sakura Eye Mask", "Eye Care", 2500, "hyaluronic,serum", 7],
//   ["Mint Foot Lotion", "Body Care", 9580, "vitamin,serum", 5],
//   ["Glycolic Body Wash", "Body Wash", 41000, "skincare,bottle", 3],
//   ["Rhode Facial Ceramide", "Serums", 76600, "rose,mist,spray", 15],

//   // Candles
//   ["Milk Hydrating Mask", "Masks & Treatments", 3500, "candle,amber", 14, "BESTSELLER"],
//   ["Hydrating Socks", "Body Care", 13500, "vanilla,candle", 17],
//   ["Collagen Lip Mask", "Lip Care", 12800, "lavender,candle", 11],
//   ["Fenty skin toner", "Toners", 79000, "sandalwood,candle", 8],
//   ["Collagen Eye Mask", "Eye Care", 2500, "votive,candle", 19],
//   ["Beauty of Joseon (Probiotic) ", "Sun Care", 27000, "reed,diffuser", 9, "NEW"],

//   // Home Decor
//   ["Fenty  Beauty Lip gloss", "Lip Care", 35999, "ceramic,vase", 6, "THE EDIT"],
//   ["Dried Pampas Bundle", "Home Decor", 165000, "pampas,grass", 12],
//   ["Collagen gel mask", "Masks & Treatments", 25800, "linen,table,runner", 10],
//   ["Pore pad", "Masks & Treatments", 39000, "marble,tray", 8],
//   ["Perfume Oil", "Home Fragrance", 6500, "botanical,print,frame", 7],

//   // Throws & Linen
//   ["Fenty body wash", "Body Wash", 64000, "knit,throw,blanket", 6, "BESTSELLER"],
//   ["Sports Armband", "Accessories", 20000, "linen,pillow,bedroom", 12],
//   ["Keepsake boxes", "Home Decor", 36900, "velvet,cushion", 15],
//   ["Fenty beauty lig gloss", "Lip Care", 35999, "silk,sleep,mask", 20, "NEW"],
//   ["rhode cream", "Face Creams", 42500, "bath,towel,spa", 9],

//   // Tableware
//   ["Biodance Seakelp mask", "Masks & Treatments", 36900, "stoneware,plates", 7],
//   ["Pro-collagen cleansing balm", "Cleansers", 131794, "ceramic,mug,coffee", 16],
//     ["Biodance bio-collagen mask", "Masks & Treatments", 36900, "stoneware,plates", 7],
//   // ["Gold Cutlery Set", "Self-care Accessories", 28800, "gold,cutlery", 5, "THE EDIT"],
//   ["Round lab toner 100ml", "Toners", 23200, "crystal,glass,tumbler", 11],
//   ["Rhode lip gloss", "Lip Care", 49000, "teapot,tea,ceramic", 6],

//   // Self-care Basics
//   ["Baylis & Harding present boxes", "Accessories", 36900, "bath,tray,bamboo", 7],
//   ["Thrill seeker glassy gloss", "Lip Care", 22500, "jade,roller,skincare", 18],
//   // ["Silk Scrunchie Set", "Haircare & Accessories", 6200, "silk,scrunchie", 25, "NEW"],
//   ["Premium Incense cones ", "Home Fragrance", 7800, "bath,salts,spa", 14],
//   ["Foot Scrub", "Bath & Body", 1000, "journal,notebook,pen", 13, "BESTSELLER"],

//   // Books
//   ["The Soft Edit Journal", "Books & Journals", 14990 , "journal,book", 24, "NEW"],
//   // ["Hair & body fragrance ", "Home Fragrance", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Whole body deodorant", "Bath & Body", 14900, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Hazel Cleanser", "Cleansers", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Mushy cleanser", "Cleansers", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Estrid Razor", "Self-care Accessories", 26500, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["L'occitane Hand balm (cream flavour)", "Body Care", 79880, "journal,notebook,pen", 13, "BESTSELLER"],
//     // ["Rhode Lip treatment", "Lip Care", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//       // ["Exfoliating Facial Towel ", "Bath & Body", 11000, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Disposable Bath Towel", "Bath & Body", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
//     // ["Bath Crystals", "Bath & Body", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
//       // ["Cottonelle", "Self-care Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Soy wax candle", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//     // ["Litbright Scented Candle", "Candles", 15300, "journal, notebook, pen", 13, "BESTSELLER"],
//   // ["Citronella Outdoor candle ", "Candles", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Citronella Bucket candle ", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],  
//   // ["Rose & Mysterious oud Scented candle", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Veyes natural aroma(Air Freshener) ", "Home Fragrance", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Flickering flame ", "Self-care Accessories", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Eyelash Adhesive", "Makeup & Beauty Accessories", 900, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Home & Styling Collection ", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Coconut, white amber, vanilla, sandalwoos scented candle", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Led Candle", "Candles", 12000, "journal,notebook,pen", 13, "BESTSELLER"], 
//   // ["Vanilla Caramel Scented candle ", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Grape essential oil ", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//     // ["AB Room spray ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Iced Violet Home Fragrance", "Home Fragrance", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Splenda Fragrance", "Home Fragrance", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Fragrant Disc", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Fenty body wash", "Body Wash", 64000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Double-sided tabletop mirror", "Home Decor", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Press-on nails-12 pieces", "Makeup & Beauty Accessories", 4200, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Disposable Bath Towel", "Bath & Body", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Twinings Strawberry & Raspberry Tea ", "Wellness & Pantry", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Finishing Bag", "Makeup & Beauty Accessories", 3900, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["8D-Eyelashes(A pair) ", "Makeup & Beauty Accessories",3000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Multi-function hanger with clips ", "Home Decor", 8700, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Loyd Cold Tea ", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Mokate Ice Frappe ", "Wellness & Pantry", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Neck Pillow (Large)", "Accessories", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
//     // ["Neck Pillow (Large)", "Accessories", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Splenda Zero-calorie sweetener ", "Wellness & Pantry", 26000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["La Dolce Vita Wall art ", "Home Decor", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Macrame wall mirror (big)", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Macrame wall mirror (big)", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Fannest cleaning cloth ", "Home Decor", 4950, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Soap savers ", "Self-care Accessories", 5900, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Makeup Remover (Cleansing towlettes) ", "Cleansers", 14366, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Blossomakeup Eyeliner ", "Makeup & Beauty Accessories", 1800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Spa headband & wristband set ", "Haircare & Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Keratin hair care", "Haircare & Accessories", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Eco argan oil ", "Haircare & Accessories", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Eco olive oil ", "Haircare & Accessories", 8000, "journal,notebook,pen", 13, "BESTSELLER"],
//   [ "Professional hair comb", "Haircare & Accessories", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Conditioner hair cap", "Haircare & Accessories", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Hair-brush", "Haircare & Accessories", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Excellent houseware ", "Kitchen & Dining", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Makeup / Pencil Pouch", "Makeup & Beauty Accessories", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Silky Bonnet", "Haircare & Accessories", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Edge cnontrol hair gel", "Haircare & Accessories", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Pimple patches", "Masks & Treatments", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
//     ["NuskiBell Bonnet", "Haircare & Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Lock-in setting spray", "Makeup & Beauty Accessories", 14300, "journal,notebook,pen", 13, "BESTSELLER"], 
//    ["Della vita knot headband ", "Haircare & Accessories", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Travel bottleset ", "Accessories", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Hair comb", "Haircare & Accessories", 6700, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Kingeyes makeup spray", "Makeup & Beauty Accessories", 1580, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Hair Ties", "Haircare & Accessories", 1500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Body scrub ", "Bath & Body", 2200, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash", "Body Wash", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["dishie serum", "Serums", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
//     ["Polythene bag", "Accessories", 2500, "terracotta,plant,pot", 12, "BESTSELLER"],
//       ["Grape essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Coconut essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//                 // ["Mango essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Honey peach essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Green lime oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Spa solace fragrance diffuser", "Home Fragrance", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Room Spray", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Mango peach essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["AB Fragrant Disc", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Miscellaneous", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kuxuan Fragrances - Vanilla Snake", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kuxuan Fragrances - Dream Lavender", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Scented candle (Love)", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Bougie parfume", "Home Fragrance", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Litbright Scented Candle white tea & wild mint", "Candles", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Serenity Candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Splendid Fragrance Diffuser  ", "Home Fragrance", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Serenity soy wax candle patissier  ", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kuxuan Fragrances- English Pearl Freesia", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Scented candles (Rose & Mysterious oud) ", "Candles", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Jewelry box", "Home Decor", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Citronella outdoor candle", "Candles", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Urban Home Fragrance", "Home Fragrance", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Mokate Gold premium coffee", "Wellness & Pantry", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
//                 ["Aroma Di Rogito Scented Candle ( Bestfriend)", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Mokate gold premium coffee 3 in 1", "Wellness & Pantry", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Rose wonderland fragranced diffuser ", "Home Fragrance", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Miscellaneous", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Scented Candle (Let's Misbehave) ", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Miscellaneous", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Loyd Warming Juicy Lemon ", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Miscellaneous", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         [" ", "Miscellaneous", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         [" Calabash candle  ", "Candles", 16900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Miscellaneous", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["AB Fragrant Disc ", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Loyd Plum & cinnamon", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Haute Home Fragrance", "Home Fragrance", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
//         [" ", "Miscellaneous", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Citronella candle wax 160g ", "Candles", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Room Spray AB (Marshmellow Rose) ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Cute Little Rose", "Home Fragrance", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Citronella candle wax 160g", "Candles", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Room Spray AB (Marshmellow Rose) ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["LED candle", "Candles", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Litbright Candle light Japanese quincel", "Candles", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
//                 ["Aroma Di Rogito Scented Candle (Peace) ", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Cute Little Rose", "Home Fragrance", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
//                 ["Cosmetic Box", "Home Decor", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
//                         ["Nature EAU NABATI Oil Diffuser", "Home Fragrance", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Cosmetic Box ", "Home Decor", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//                 ["Baby Seba med boy milk", "Body Care", 15000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Seba med moisturising baby lotion", "Body Care", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin pigment perfector (daycare)", "Face Creams", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Seba med cleansing bar (small) ", "Bath & Body", 7800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin pigment perfector (nightcare)", "Face Creams", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin moisturising body cream", "Body Care", 32800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Madagascar centella", "Serums", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["L'occitane en provence shower oil (250ml) ", "Bath & Body", 52500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Journal", "Books & Journals", 15500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- He who promised is faithful", "Books & Journals", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Power words", "Books & Journals", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Home & styling collection", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Majestic pure massage oil", "Body Care", 28400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- How teens win", "Books & Journals", 16550, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- 3-minute prayers for brave boys ", "Books & Journals", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin hydra repair", "Face Creams", 28850, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Sketch book", "Books & Journals", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Bible devotion for girls", "Books & Journals", 14200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- How to win friends and influence people", "Books & Journals", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Washi tape", "Books & Journals", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["3- minute devotion for girls", "Books & Journals", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Surrounded by liars", "Books & Journals", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The praying woman's devotional", "Books & Journals", 14600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- A Parent's Guide To Youtube ", "Books & Journals", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dishie serum", "Serums", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Moments with God for men", "Books & Journals", 13600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Biodeance refreshing sea mask", "Masks & Treatments", 36900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["NLT Premium gift bible", "Books & Journals", 25000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Venice Italy", "Books & Journals", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Blackberry & bay premium incense sticks", "Home Fragrance", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Mushy face & body cleanser", "Cleansers", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Surrounded by bad bosses", "Books & Journals", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Flickering flame", "Candles", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- 3-minute prayers for courageous girls", "Books & Journals", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Bible devotion for boys", "Books & Journals", 14200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Hidden Potentials", "Books & Journals", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- One Minute Devotion For Girls", "Books & Journals", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Finding  Me", "Books & Journals", 30800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- A Parent's Guide To Pornography", "Books & Journals", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Surrounded by idiots", "Books & Journals", 18800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Medicube face brush", "Self-care Accessories", 18930, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Acai berry bath crystals", "Bath & Body", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Activelle Deodorant", "Bath & Body", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Raising the complete child", "Books & Journals", 10700, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eyelash Adhesive", "Makeup & Beauty Accessories", 900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Capri Dolce Vita", "Books & Journals", 12200, "journal,notebook,pen", 15, "BESTSELLER"],
//         ["Veyes Reed Diffuse", "Home Fragrance", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Women's devotional bible", "Books & Journals", 29500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Marvis whitening mint", "Bath & Body", 28000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Exfoliating facial towels", "Bath & Body", 11000, "journal,notebook,pen", 13, "BESTSELLER"],

        
       


//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],




        
//         // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],





        










  


  
//       //  ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],




        










  



            



// ];

// const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
//   const id = i + 1;

//   return {
//     id: 100 + id,
//     name: r[0],
//     category: r[1],
//     price: r[2],
//     image: PRODUCT_IMAGES[i],
//     stock: r[4],
//     tag: r[5],
//     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
//     frequent: frequentIds.has(id),
//     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
//   };
// });

// export const COLLECTIONS = [
//   { name: "Accessories", slug: "accessories", kw: "accessories", blurb: "Useful little pieces for everyday living." },
//   { name: "Bath & Body", slug: "bath-body", kw: "bath,body care", blurb: "Comforting rituals for body, bath and beyond." },
//   { name: "Body Care", slug: "body-care", kw: "body care,skincare", blurb: "Nourishing care for skin from neck to toe." },
//   { name: "Body Wash", slug: "body-wash", kw: "body wash", blurb: "A fresh, thoughtful cleanse for every shower." },
//   { name: "Books & Journals", slug: "books-journals", kw: "book,journal", blurb: "A little inspiration for a softer everyday." },
//   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
//   { name: "Cleansers", slug: "cleansers", kw: "skincare,cleanser", blurb: "A fresh start for your daily skincare ritual." },
//   { name: "Eye Care", slug: "eye-care", kw: "eye care", blurb: "Delicate care for the eye area." },
//   { name: "Face Creams", slug: "face-creams", kw: "skincare,face cream", blurb: "Everyday comfort and hydration for your face." },
//   { name: "Haircare & Accessories", slug: "haircare-accessories", kw: "haircare", blurb: "Thoughtful essentials for your hair and styling rituals." },
//   { name: "Home Decor", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
//   { name: "Home Fragrance", slug: "home-fragrance", kw: "home fragrance,candle", blurb: "Scented touches for a softer atmosphere." },

//   { name: "Kitchen & Dining", slug: "kitchen-dining", kw: "ceramic,kitchen", blurb: "Lovely pieces for your kitchen and table." },
//   { name: "Lip Care", slug: "lip-care", kw: "lip care", blurb: "Comfort and care for your lips." },
//   { name: "Makeup & Beauty Accessories", slug: "makeup-beauty-accessories", kw: "makeup,beauty", blurb: "Finishing touches for your beauty routine." },
//   { name: "Masks & Treatments", slug: "masks-treatments", kw: "skincare,face mask", blurb: "Targeted skincare moments for a little extra care." },
//   { name: "Miscellaneous", slug: "miscellaneous", kw: "self care,beauty", blurb: "A few lovely finds awaiting their perfect routine." },
//   { name: "Self-care Accessories", slug: "self-care-accessories", kw: "self care,beauty", blurb: "Small essentials for your everyday self-care." },
//   { name: "Serums", slug: "serums", kw: "skincare,serum", blurb: "Targeted care, thoughtful formulas." },
//   { name: "Sun Care", slug: "sun-care", kw: "sunscreen", blurb: "Daily protection for skin under the sun." },
//   { name: "Toners", slug: "toners", kw: "skincare,toner", blurb: "A refreshing step between cleansing and moisturising." },
//   { name: "Wellness & Pantry", slug: "wellness-pantry", kw: "tea,coffee", blurb: "Little comforts for your daily pause." },
// ].map((c, i) => ({
//   ...c,
//   image: img(c.kw, 300 + i, 800, 1000),
//   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// }));

// export const SHOP_BANNERS = [
//   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
//   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
//   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
//   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
//   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
//   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// ];

// // ---------------------------------------------------------------
// // LOVER VIDEOS
// // ---------------------------------------------------------------
// export type LoverVideo = {
//   id: number;
//   title: string;
//   product: string;
//   src: string;
//   sourceUrl: string;
//   duration: string;
//   muted: boolean;
//   loop: boolean;
//   playsInline: boolean;
// };

// export const LOVER_VIDEOS: LoverVideo[] = [
//   {
//     id: 1,
//     title: "Your morning glow ritual",
//     product: "The Daily Glow Serum",
//     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
//     duration: "3 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 2,
//     title: "A moment of deep hydration",
//     product: "Cloud Nine Moisturiser",
//     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
//     duration: "28 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 3,
//     title: "The soft skin ritual",
//     product: "Soft Focus Face Cream",
//     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
//     duration: "11 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 4,
//     title: "Slow evenings, warm light",
//     product: "Amber Dusk Candle",
//     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
//     duration: "Product ambience",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 5,
//     title: "A little green moment",
//     product: "Terracotta Bloom Plant Pot",
//     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
//     duration: "Skincare and plant styling",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 6,
//     title: "Everyday, carried beautifully",
//     product: "The Everyday Tote",
//     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
//     duration: "13 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 7,
//     title: "A softer view of home",
//     product: "Arch Standing Mirror",
//     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
//     duration: "22 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 8,
//     title: "Make room for softness",
//     product: "Cloud Knit Throw",
//     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
//     duration: "28 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 9,
//     title: "A bath-night reset",
//     product: "Bath Salts — Eucalyptus",
//     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
//     duration: "Product ambience",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 10,
//     title: "A little ritual, every day",
//     product: "Hydra Dew Serum",
//     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
//     duration: "12 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
// ];

// export const MARQUEE_ITEMS = [
//   "Pots",
//   "Bags",
//   "Mirrors",
//   "Creams",
//   "Serums",
//   "Candles",
//   "Books",
//   "Throws & Linen",
//   "Tableware",
//   "Self-care Basics",
// ];

// export const QUOTES = [
//   "It's literally The Soft Edit. Live beautifully.",
//   "Self-care is not selfish. It is how you refill your cup.",
//   "Make room for a softer kind of life.",
//   "Rest is a ritual, not a reward.",
//   "Be gentle with yourself. You are doing beautifully.",
//   "Small rituals, big glow.",
// ];

// export const ngn = (n: number) =>
//   new Intl.NumberFormat("en-NG", {
//     style: "currency",
//     currency: "NGN",
//     maximumFractionDigits: 0,
//   }).format(n);

// export const slugify = (s: string) =>
//   s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");



// // // // The Soft Edit — catalogue data.
// // // // Product images are imported from src/images (image01 - image54).
// // // // Replace any file in src/images with your own photo of the same name to update it.

// // // export type StoreProduct = {
// // //   id: number;
// // //   name: string;
// // //   category: string; // one of COLLECTIONS[].name
// // //   price: number; // Naira
// // //   image: string;
// // //   stock: number;
// // //   tag?: string;
// // //   bestSeller?: boolean;
// // //   frequent?: boolean;
// // //   blurb: string;
// // // };

// // // // ---------------------------------------------------------------
// // // // PRODUCT IMAGES — imported (54 total)
// // // // Put image01.jpg ... image54.jpg inside src/images/
// // // // If your files are .png or .webp, change the extension below.
// // // // ---------------------------------------------------------------
// // // import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// // // import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// // // import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// // // import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// // // import image05 from "../images/IMG-20261115-WA0017.jpg";
// // // import image06 from "../images/IMG-20261115-WA0018.jpg";
// // // import image07 from "../images/IMG-20261115-WA0019.jpg";
// // // import image08 from "../images/IMG-20261115-WA0020.jpg";
// // // import image09 from "../images/IMG-20261115-WA0021.jpg";

// // // import image10 from "../images/IMG-20261115-WA0022.jpg";
// // // import image11 from "../images/IMG-20261115-WA0023.jpg";
// // // import image12 from "../images/IMG-20261115-WA0024.jpg";
// // // import image13 from "../images/IMG-20261115-WA0025.jpg";
// // // import image14 from "../images/IMG-20261115-WA0026.jpg";
// // // import image15 from "../images/IMG-20261115-WA0027.jpg";
// // // import image16 from "../images/IMG-20261115-WA0028.jpg";
// // // import image17 from "../images/IMG-20261115-WA0029.jpg";
// // // import image18 from "../images/IMG-20261115-WA0030.jpg";
// // // import image19 from "../images/IMG-20261115-WA0031.jpg";
// // // import image20 from "../images/IMG-20261115-WA0032.jpg";
// // // import image21 from "../images/IMG-20261115-WA0033.jpg";
// // // import image22 from "../images/IMG-20261115-WA0034.jpg";
// // // import image23 from "../images/IMG-20261115-WA0035.jpg";
// // // import image24 from "../images/IMG-20261115-WA0036.jpg";
// // // import image25 from "../images/IMG-20261115-WA0037.jpg";
// // // import image26 from "../images/IMG-20261115-WA0038.jpg";
// // // import image27 from "../images/IMG-20261115-WA0039.jpg";
// // // import image28 from "../images/IMG-20261115-WA0040.jpg";
// // // import image29 from "../images/IMG-20261115-WA0041.jpg";
// // // import image30 from "../images/IMG-20261115-WA0042.jpg";
// // // import image31 from "../images/IMG-20261115-WA0043.jpg";
// // // import image32 from "../images/IMG-20261115-WA0044.jpg";
// // // import image33 from "../images/IMG-20261115-WA0045.jpg";
// // // import image34 from "../images/IMG-20261115-WA0046.jpg";
// // // import image35 from "../images/IMG-20261115-WA0047.jpg";
// // // import image36 from "../images/IMG-20261115-WA0048.jpg";
// // // import image37 from "../images/IMG-20261115-WA0049.jpg";
// // // import image38 from "../images/IMG-20261115-WA0050.jpg";
// // // import image39 from "../images/IMG-20261115-WA0051.jpg";
// // // import image40 from "../images/IMG-20261115-WA0052.jpg";
// // // import image41 from "../images/IMG-20261115-WA0053.jpg";
// // // import image42 from "../images/IMG-20261115-WA0054.jpg";
// // // import image43 from "../images/IMG-20261115-WA0055.jpg";
// // // import image44 from "../images/IMG-20261115-WA0056.jpg";
// // // import image45 from "../images/IMG-20261115-WA0057.jpg";
// // // import image46 from "../images/IMG-20261115-WA0058.jpg";
// // // import image47 from "../images/IMG-20261115-WA0059.jpg";
// // // import image48 from "../images/IMG-20261115-WA0060.jpg";
// // // import image49 from "../images/IMG-20261115-WA0061.jpg";
// // // import image50 from "../images/IMG-20261115-WA0062.jpg";
// // // import image51 from "../images/IMG-20261115-WA0063.jpg";
// // // import image52 from "../images/IMG-20261115-WA0064.jpg";
// // // import image53 from "../images/IMG-20261115-WA0065.jpg";
// // // import image54 from "../images/IMG-20261115-WA0068.jpg";
// // // import image55 from "../images/books.jpg"
// // // // Same order as the rows below: image01 = first product, image54 = last product.
// // // const PRODUCT_IMAGES: string[] = [
// // //   image01, image02, image03, image04, image05, image06, image07, image08, image09, image10,
// // //   image11, image12, image13, image14, image15, image16, image17, image18, image19, image20,
// // //   image21, image22, image23, image24, image25, image26, image27, image28, image29, image30,
// // //   image31, image32, image33, image34, image35, image36, image37, image38, image39, image40,
// // //   image41, image42, image43, image44, image45, image46, image47, image48, image49, image50,
// // //   image51, image52, image53, image54,image55
// // // ];

// // // // const img = (kw: string, id: number, w = 700, h = 880) =>
// // // //   `https://loremflickr.com/${w}/${h}/${kw}?lock=${id}`;

// // // // Still used for the collection cover images below (not the products).
// // // const img = (kw: string, id: number, w = 700, h = 880) => {
// // //   const photos: Record<string, string[]> = {
// // //     terracotta: [
// // //       "photo-1485955900006-10f4d324d411",
// // //       "photo-1416879595882-3373a0480b5b",
// // //     ],
// // //     ceramic: [
// // //       "photo-1578500494198-246f612d3b3d",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     stone: [
// // //       "photo-1578749556568-bc2c40e68b61",
// // //       "photo-1610701596007-11502861dcfa",
// // //     ],
// // //     rattan: [
// // //       "photo-1594818379496-da1e345b0ded",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     green: [
// // //       "photo-1485955900006-10f4d324d411",
// // //       "photo-1416879595882-3373a0480b5b",
// // //     ],
// // //     succulent: [
// // //       "photo-1501004318641-b39e6451bec6",
// // //       "photo-1485955900006-10f4d324d411",
// // //     ],
// // //     tote: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     handbag: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     mini: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     raffia: [
// // //       "photo-1590874103328-eac38a683ce7",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     clutch: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     canvas: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     arch: [
// // //       "photo-1618221195710-dd6b41faaea6",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     round: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     wall: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     vanity: [
// // //       "photo-1618221195710-dd6b41faaea6",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     cream: [
// // //       "photo-1556228720-195a672e8a03",
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //     ],
// // //     moisturizer: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //     shea: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     night: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     hand: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     sunscreen: [
// // //       "photo-1556228720-195a672e8a03",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     serum: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //     ],
// // //     hyaluronic: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //     vitamin: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     skincare: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     rose: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     candle: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     amber: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     vanilla: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     lavender: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     sandalwood: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     votive: [
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //       "photo-1603006905003-be475563bc59",
// // //     ],
// // //     reed: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     home: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     pampas: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     linen: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     marble: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     botanical: [
// // //       "photo-1497250681960-ef046c08a56e",
// // //       "photo-1485955900006-10f4d324d411",
// // //     ],
// // //     knit: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     pillow: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     velvet: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     silk: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     bath: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     stoneware: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     glazed: [
// // //       "photo-1578749556568-bc2c40e68b61",
// // //       "photo-1490312278390-ab64016e0aa9",
// // //     ],
// // //     gold: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     crystal: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     bamboo: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     jade: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     journal: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1455390582262-044cdead277a",
// // //     ],
// // //     spa: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //   };

// // //   const keyword = kw.split(",")[0].trim().toLowerCase();
// // //   const options = photos[keyword] ?? photos.home;
// // //   const photoId = options[(id - 1) % options.length];

// // //   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// // // };


// // // type Row = [string, string, number, string, number, string?];

// // // const rows: Row[] = [
// // //   // Pots
// // //   ["Polythene bag", "Masks", 5000, "terracotta,plant,pot", 12, "BESTSELLER"],
// // //   ["Stylpro Wavelength Masks", "Pots", 24700, "ceramic,planter", 9],
// // //   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
// // //   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
// // //   ["L'occitane cream", "Cream", 25400, "green,ceramic,vase", 6, "NEW"],
// // //   ["Byoma Hydrating Toner", "Toner", 22500, "succulent,pot", 18],
// // //   // Bags
// // //   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
// // //   ["Ex-callus Exfoliating Socks", "Bags", 22000, "handbag,fashion", 5],
// // //   ["Round-lab Toner", "Bags", 29800, "mini,handbag", 10],
// // //   ["Collagen Jelly Cream", "Bags", 27500, "raffia,bag", 11, "NEW"],
// // //   ["Exfoliating Toner", "Bags", 21500, "clutch,bag", 7],
// // //   ["Foot Cream", "Creams", 12800, "canvas,tote,bag", 20],
// // //   // Mirrors
// // //   ["Fenty Body Wash", "Mirrors", 28000, "arch,mirror,interior", 4, "THE EDIT"],
// // //   ["Dr. Sam's Cleanser", "Mirrors", 36500, "round,mirror,gold", 6],
// // //   ["Naturium Body Wash", "Mirrors", 35000, "wall,mirror,decor", 5],
// // //   ["Rose Toes Footmask", "Mirrors", 11500, "vanity,mirror,makeup", 16],
// // //   ["Cerave Foaming Cleanser", "Mirrors", 42000, "rattan,mirror", 3],
// // //   // Creams
// // //   ["Dove Moisturizing Cream", "Creams", 27500, "face,cream,jar", 5, "BESTSELLER"],
// // //   ["Vitamin C glowing mask", "Creams", 16000, "moisturizer,cream", 9],
// // //   ["The Round lab toner", "Creams", 14500, "shea,butter,skincare", 13],
// // //   ["Lip Mask", "Creams", 19800, "night,cream,skincare", 6],
// // //   ["Velvet Hand Cream", "Creams", 7800, "hand,cream", 22],
// // //   ["Daily Veil SPF 50", "Creams", 15500, "sunscreen,skincare", 10, "NEW"],
// // //   // Serums
// // //   ["The Daily Glow Serum", "Serums", 14000, "serum,dropper", 4, "BESTSELLER"],
// // //   ["Hydra Dew Serum", "Serums", 15200, "hyaluronic,serum", 7],
// // //   ["Vitamin C Radiance Drops", "Serums", 16800, "vitamin,serum", 5],
// // //   ["Overnight Repair Elixir", "Serums", 21000, "skincare,bottle", 3],
// // //   ["Rose Petal Face Mist", "Serums", 9500, "rose,mist,spray", 15],
// // //   // Candles
// // //   ["Amber Dusk Candle", "Candles", 13500, "candle,amber", 14, "BESTSELLER"],
// // //   ["Vanilla Cloud Candle", "Candles", 12500, "vanilla,candle", 17],
// // //   ["Lavender Hour Candle", "Candles", 12800, "lavender,candle", 11],
// // //   ["Sandalwood Glow Candle", "Candles", 14800, "sandalwood,candle", 8],
// // //   ["Mini Votive Trio", "Candles", 8200, "votive,candle", 19],
// // //   ["Reed Diffuser — Soft Linen", "Candles", 16500, "reed,diffuser", 9, "NEW"],
// // //   // Home Decor
// // //   ["Sculpted Ceramic Vase", "Books", 24500, "ceramic,vase", 6, "THE EDIT"],
// // //   ["Dried Pampas Bundle", "Books", 9800, "pampas,grass", 12],
// // //   ["Linen Table Runner", "Books", 11800, "linen,table,runner", 10],
// // //   ["Marble Trinket Tray", "Books", 14200, "marble,tray", 8],
// // //   ["Framed Botanical Print", "Books", 19500, "botanical,print,frame", 7],
// // //   // Throws & Linen
// // //   ["Cloud Knit Throw", "Throws & Linen", 38500, "knit,throw,blanket", 6, "BESTSELLER"],
// // //   ["Pure Linen Pillowcase Pair", "Throws & Linen", 18500, "linen,pillow,bedroom", 12],
// // //   ["Velvet Cushion Cover", "Throws & Linen", 11200, "velvet,cushion", 15],
// // //   ["Silk Sleep Eye Mask", "Throws & Linen", 8800, "silk,sleep,mask", 20, "NEW"],
// // //   ["Waffle Bath Towel Set", "Throws & Linen", 26500, "bath,towel,spa", 9],
// // //   // Tableware
// // //   ["Stoneware Dinner Plate Set", "Tableware", 32500, "stoneware,plates", 7],
// // //   ["Glazed Coffee Mug Duo", "Tableware", 10500, "ceramic,mug,coffee", 16],
// // //   ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
// // //   ["Crystal Tumbler Pair", "Tableware", 13800, "crystal,glass,tumbler", 11],
// // //   ["Ceramic Teapot & Cups", "Tableware", 24800, "teapot,tea,ceramic", 6],
// // //   // Self-care Basics
// // //   ["Bamboo Bath Tray", "Self-care Basics", 19800, "bath,tray,bamboo", 7],
// // //   ["Jade Face Roller", "Self-care Basics", 7800, "jade,roller,skincare", 18],
// // //   ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
// // //   ["Bath Salts — Eucalyptus", "Self-care Basics", 8800, "bath,salts,spa", 14],
// // //   ["Journal & Pen Gift Set", "Self-care Basics", 12500, "journal,notebook,pen", 13, "BESTSELLER"],
// // // ];

// // // const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// // // const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// // // export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
// // //   const id = i + 1;
// // //   return {
// // //     id: 100 + id, // offset so it never clashes with the 4 original demo products
// // //     name: r[0],
// // //     category: r[1],
// // //     price: r[2],
// // //     image: PRODUCT_IMAGES[i], // imported image01 - image54
// // //     stock: r[4],
// // //     tag: r[5],
// // //     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
// // //     frequent: frequentIds.has(id),
// // //     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
// // //   };
// // // });

// // // export const COLLECTIONS = [
// // //   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
// // //   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
// // //   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
// // //   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
// // //   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
// // //   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
// // //   { name: "Books", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
// // //   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
// // //   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
// // //   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// // // ].map((c, i) => ({
// // //   ...c,
// // //   image: img(c.kw, 300 + i, 800, 1000),
// // //   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// // // }));

// // // export const SHOP_BANNERS = [
// // //   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
// // //   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
// // //   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
// // //   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
// // //   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
// // //   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// // // ];

// // // // export const LOVER_VIDEOS = [
// // // //   { id: 1, title: "Morning glow routine", product: "The Daily Glow Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
// // // //   { id: 2, title: "Candle-lit evenings", product: "Amber Dusk Candle", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
// // // //   { id: 3, title: "Styling my corner", product: "Terracotta Bloom Plant Pot", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
// // // //   { id: 4, title: "Out the door with my tote", product: "The Everyday Tote", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
// // // //   { id: 5, title: "Mirror check", product: "Arch Standing Mirror", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
// // // //   { id: 6, title: "Night cream, night ritual", product: "Silk Night Cream", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
// // // //   { id: 7, title: "Sunday throw season", product: "Cloud Knit Throw", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
// // // //   { id: 8, title: "Setting the table", product: "Stoneware Dinner Plate Set", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
// // // //   { id: 9, title: "Bath-night basics", product: "Bath Salts — Eucalyptus", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" },
// // // //   { id: 10, title: "Hydrate and go", product: "Hydra Dew Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
// // // // ];


// // // export type LoverVideo = {
// // //   id: number;
// // //   title: string;
// // //   product: string;
// // //   src: string;
// // //   sourceUrl: string;
// // //   duration: string;
// // //   muted: boolean;
// // //   loop: boolean;
// // //   playsInline: boolean;
// // // };


// // // export const LOVER_VIDEOS: LoverVideo[] = [
// // //   {
// // //     id: 1,
// // //     title: "Your morning glow ritual",
// // //     product: "The Daily Glow Serum",
// // //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// // //     duration: "3 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 2,
// // //     title: "A moment of deep hydration",
// // //     product: "Cloud Nine Moisturiser",
// // //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// // //     duration: "28 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 3,
// // //     title: "The soft skin ritual",
// // //     product: "Soft Focus Face Cream",
// // //     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
// // //     duration: "11 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 4,
// // //     title: "Slow evenings, warm light",
// // //     product: "Amber Dusk Candle",
// // //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// // //     duration: "Product ambience",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 5,
// // //     title: "A little green moment",
// // //     product: "Terracotta Bloom Plant Pot",
// // //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// // //     duration: "Skincare and plant styling",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 6,
// // //     title: "Everyday, carried beautifully",
// // //     product: "The Everyday Tote",
// // //     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
// // //     duration: "13 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 7,
// // //     title: "A softer view of home",
// // //     product: "Arch Standing Mirror",
// // //     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
// // //     duration: "22 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 8,
// // //     title: "Make room for softness",
// // //     product: "Cloud Knit Throw",
// // //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// // //     duration: "28 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 9,
// // //     title: "A bath-night reset",
// // //     product: "Bath Salts — Eucalyptus",
// // //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// // //     duration: "Product ambience",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 10,
// // //     title: "A little ritual, every day",
// // //     product: "Hydra Dew Serum",
// // //     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
// // //     duration: "12 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // // ];

// // // export const MARQUEE_ITEMS = [
// // //   "Pots", "Bags", "Mirrors", "Creams", "Serums", "Candles", "Books",
// // //   "Throws & Linen", "Tableware", "Self-care Basics",
// // // ];

// // // export const QUOTES = [
// // //   "It's literally The Soft Edit. Live beautifully.",
// // //   "Self-care is not selfish. It is how you refill your cup.",
// // //   "Make room for a softer kind of life.",
// // //   "Rest is a ritual, not a reward.",
// // //   "Be gentle with yourself. You are doing beautifully.",
// // //   "Small rituals, big glow.",
// // // ];

// // // export const ngn = (n: number) =>
// // //   new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);

// // // export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");


// // // The Soft Edit — catalogue data.
// // // Product images are imported from src/images (image01 - image55).
// // // Replace any file in src/images with your own photo of the same name to update it.

// // export type StoreProduct = {
// //   id: number;
// //   name: string;
// //   category: string;
// //   price: number;
// //   image: string;
// //   stock: number;
// //   tag?: string;
// //   bestSeller?: boolean;
// //   frequent?: boolean;
// //   blurb: string;
// // };

// // // ---------------------------------------------------------------
// // // PRODUCT IMAGES — imported (55 total)
// // // Put image01.jpg ... image54.jpg and books.jpg inside src/images/
// // // ---------------------------------------------------------------
// // import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// // import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// // import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// // import image05 from "../images/IMG-20261115-WA0017.jpg";
// // import image06 from "../images/IMG-20261115-WA0018.jpg";
// // import image07 from "../images/IMG-20261115-WA0019.jpg";
// // import image08 from "../images/IMG-20261115-WA0020.jpg";
// // import image09 from "../images/IMG-20261115-WA0021.jpg";

// // import image10 from "../images/IMG-20261115-WA0022.jpg";
// // import image11 from "../images/IMG-20261115-WA0023.jpg";
// // import image12 from "../images/IMG-20261115-WA0024.jpg";
// // import image13 from "../images/IMG-20261115-WA0025.jpg";
// // import image14 from "../images/IMG-20261115-WA0026.jpg";
// // import image15 from "../images/IMG-20261115-WA0027.jpg";
// // import image16 from "../images/IMG-20261115-WA0028.jpg";
// // import image17 from "../images/IMG-20261115-WA0029.jpg";
// // import image18 from "../images/IMG-20261115-WA0030(1).jpg";
// // import image19 from "../images/IMG-20261115-WA0031.jpg";
// // import image20 from "../images/IMG-20261115-WA0032.jpg";
// // import image21 from "../images/IMG-20261115-WA0033.jpg";
// // import image22 from "../images/IMG-20261115-WA0034.jpg";
// // import image23 from "../images/IMG-20261115-WA0035.jpg";
// // import image24 from "../images/IMG-20261115-WA0036.jpg";
// // import image25 from "../images/IMG-20261115-WA0037.jpg";
// // import image26 from "../images/IMG-20261115-WA0038.jpg";
// // import image27 from "../images/IMG-20261115-WA0039.jpg";
// // import image28 from "../images/IMG-20261115-WA0040.jpg";
// // import image29 from "../images/IMG-20261115-WA0041.jpg";
// // import image30 from "../images/IMG-20261115-WA0042.jpg";
// // import image31 from "../images/IMG-20261115-WA0043.jpg";
// // import image32 from "../images/IMG-20261115-WA0044.jpg";
// // import image33 from "../images/IMG-20261115-WA0045.jpg";
// // import image34 from "../images/IMG-20261115-WA0046.jpg";
// // import image35 from "../images/IMG-20261115-WA0047.jpg";
// // import image36 from "../images/IMG-20261115-WA0048.jpg";
// // import image37 from "../images/IMG-20261115-WA0049.jpg";
// // import image38 from "../images/IMG-20261115-WA0050.jpg";
// // import image39 from "../images/IMG-20261115-WA0051.jpg";
// // import image40 from "../images/IMG-20261115-WA0052.jpg";
// // import image41 from "../images/IMG-20261115-WA0053.jpg";
// // import image42 from "../images/IMG-20261115-WA0054.jpg";
// // import image43 from "../images/IMG-20261115-WA0055.jpg";
// // import image44 from "../images/IMG-20261115-WA0056.jpg";
// // import image45 from "../images/IMG-20261115-WA0057.jpg";
// // import image46 from "../images/IMG-20261115-WA0058.jpg";
// // import image47 from "../images/IMG-20261115-WA0059.jpg";
// // import image48 from "../images/IMG-20261115-WA0060.jpg";
// // import image49 from "../images/IMG-20261115-WA0061.jpg";
// // import image50 from "../images/IMG-20261115-WA0062.jpg";
// // import image51 from "../images/IMG-20261115-WA0063.jpg";
// // // import image52 from "../images/IMG-20261115-WA0064.jpg";
// // import image53 from "../images/IMG-20261115-WA0065.jpg";
// // import image54 from "../images/IMG-20261115-WA0068.jpg";
// // import image55 from "../images/books.jpg";
// // // import image56 from "../images/IMG-20261117-WA0004.jpg";
// // // import image57 from "../images/IMG-20261117-WA0008.jpg";
// // // import image58 from "../images/IMG-20261117-WA0011.jpg";
// // import image59 from "../images/IMG-20261117-WA0014.jpg";
// // // import image60 from "../images/IMG-20261117-WA0016.jpg";
// // import image61 from "../images/IMG-20261117-WA0020.jpg";
// // import image62 from "../images/IMG-20261117-WA0022.jpg";
// // import image63 from "../images/IMG-20261117-WA0025.jpg";
// // // import image64 from "../images/IMG-20261117-WA0028.jpg";
// // // import image65 from "../images/IMG-20261117-WA0029.jpg";
// // import image66 from "../images/IMG-20261117-WA0032.jpg";
// // // import image67 from "../images/IMG-20261117-WA0038.jpg";
// // import image68 from "../images/IMG-20261117-WA0041.jpg";
// // import image69 from "../images/IMG-20261117-WA0044.jpg";
// // import image202 from "../images/IMG-20261117-WA0047.jpg";
// // // import image71 from "../images/IMG-20261117-WA0051.jpg";
// // // import image72 from "../images/IMG-20261117-WA0054.jpg";
// // // import image73 from "../images/IMG-20261118-WA0001.jpg";
// // // import image74 from "../images/IMG-20261118-WA0002.jpg";
// // import image75 from "../images/IMG-20261118-WA0005.jpg";
// // // import image76 from "../images/IMG-20261118-WA0010.jpg";
// // // import image77 from "../images/IMG-20261118-WA0015.jpg";
// // // import image78 from "../images/IMG-20261118-WA0016.jpg";
// // // import image79 from "../images/IMG-20261120-WA0018.jpg";
// // // import image80 from "../images/IMG-20261120-WA0021.jpg";
// // // import image81 from "../images/IMG-20261120-WA0027.jpg";
// // // import image82 from "../images/IMG-20261121-WA0002.jpg";
// // // import image83 from "../images/IMG-20261121-WA0005.jpg";
// // // import image84 from "../images/IMG-20261121-WA0011.jpg";
// // // import image85 from "../images/IMG-20261121-WA0014.jpg";
// // // import image86 from "../images/IMG-20261121-WA0023.jpg";
// // // import image87 from "../images/IMG-20261121-WA0029.jpg";
// // // import image88 from "../images/IMG-20261121-WA0032.jpg";
// // // import image89 from "../images/IMG-20261121-WA0050.jpg";
// // import image90 from "../images/IMG-20261121-WA0055.jpg";
// // // import image91 from "../images/IMG-20261121-WA0056.jpg";
// // // import image92 from "../images/IMG-20261121-WA0058.jpg";
// // // import image93 from "../images/IMG-20261121-WA0059.jpg";
// // import image94 from "../images/IMG-20261121-WA0060.jpg";
// // // import image95 from "../images/IMG-20261121-WA0061.jpg";
// // import image97 from "../images/IMG-20261121-WA0064.jpg";
// // import image98 from "../images/IMG-20261124-WA0147.jpg";
// // import image99 from "../images/IMG-20261121-WA0070.jpg";
// // import image100 from "../images/IMG-20261121-WA0073.jpg";
// // import image101 from "../images/IMG-20261121-WA0076.jpg";
// // import image102 from "../images/IMG-20261121-WA0079.jpg";
// // import image103 from "../images/IMG-20261121-WA0080.jpg";
// // import image104 from "../images/IMG-20261121-WA0089.jpg";
// // import image105 from "../images/IMG-20261121-WA0090.jpg";
// // import image106 from "../images/IMG-20261121-WA0093.jpg";
// // // import image107 from "../images/IMG-20261121-WA0094.jpg";
// // import image108 from "../images/IMG-20261121-WA0097.jpg";
// // import image109 from "../images/IMG-20261121-WA0100.jpg";
// // import image110 from "../images/IMG-20261121-WA0105.jpg";
// // import image111 from "../images/IMG-20261121-WA0106.jpg";
// // import image112 from "../images/IMG-20261121-WA0109.jpg";
// // import image113 from "../images/IMG-20261121-WA0112.jpg";
// // import image114 from "../images/IMG-20261121-WA0115.jpg";
// // // import image115 from "../images/IMG-20261121-WA0118.jpg";
// // // import image116 from "../images/IMG-20261121-WA0119.jpg";
// // // import image119 from "../images/IMG-20261121-WA0120.jpg";
// // // import image120 from "../images/IMG-20261121-WA0121.jpg";
// // // import image121 from "../images/IMG-20261121-WA0122.jpg";
// // // import image122 from "../images/IMG-20261121-WA0123.jpg";
// // // import image123 from "../images/IMG-20261121-WA0124.jpg";
// // // import image124 from "../images/IMG-20261121-WA0125.jpg";
// // // import image125 from "../images/IMG-20261121-WA0126.jpg";
// // // import image126 from "../images/IMG-20261121-WA0127.jpg";
// // // import image127 from "../images/IMG-20261121-WA0128.jpg";
// // // import image128 from "../images/IMG-20261121-WA0131.jpg";
// // // import image129 from "../images/IMG-20261121-WA0134.jpg";
// // // import image130 from "../images/IMG-20261121-WA0137.jpg";
// // import image131 from "../images/IMG-20261121-WA0140.jpg";
// // // import image132 from "../images/IMG-20261121-WA0143.jpg";
// // // import image133 from "../images/IMG-20261121-WA0146.jpg";
// // // import image134 from "../images/IMG-20261121-WA0149.jpg";
// // // import image135 from "../images/IMG-20261121-WA0152.jpg";
// // // import image136 from "../images/IMG-20261121-WA0155.jpg";
// // // import image137 from "../images/IMG-20261121-WA0158.jpg";
// // // import image138 from "../images/IMG-20261121-WA0161.jpg";
// // // import image139 from "../images/IMG-20261121-WA0164.jpg";
// // // import image140 from "../images/IMG-20261121-WA0167.jpg";
// // // import image141 from "../images/IMG-20261121-WA0170.jpg";
// // // import image142 from "../images/IMG-20261121-WA0173.jpg";
// // // import image143 from "../images/IMG-20261121-WA0176.jpg";
// // // import image144 from "../images/IMG-20261121-WA0179.jpg";
// // // import image145 from "../images/IMG-20261121-WA0182.jpg";
// // // import image146 from "../images/IMG-20261121-WA0185.jpg";
// // import image147 from "../images/IMG-20261123-WA0026(1).jpg";
// // import image148 from "../images/IMG-20261123-WA0027.jpg";
// // import image149 from "../images/IMG-20261123-WA0031.jpg";
// // import image150 from "../images/IMG-20261123-WA0038(1).jpg";
// // import image151 from "../images/IMG-20261123-WA0039(1).jpg";
// // import image152 from "../images/IMG-20261123-WA0040(1).jpg";
// // import image153 from "../images/IMG-20261123-WA0041(1).jpg";
// // import image154 from "../images/IMG-20261124-WA0001(1).jpg";
// // // import image155 from "../images/IMG-20261124-WA0002(1).jpg";
// // import image156 from "../images/IMG-20261124-WA0002(1).jpg";
// // import image157 from "../images/IMG-20261124-WA0003(1).jpg";
// // import image159 from "../images/IMG-20261124-WA0005(1).jpg";
// // import image158 from "../images/IMG-20261124-WA0004(1).jpg";
// // import image160 from "../images/IMG-20261124-WA0006(1).jpg";
// // import image161 from "../images/IMG-20261124-WA0007(2).jpg";
// // import image301 from "../images/IMG-20261124-WA0007(2).jpg";
// // import image162 from "../images/IMG-20261124-WA0008(1).jpg";
// // import image163 from "../images/IMG-20261124-WA0009(1).jpg";
// // import image164 from "../images/IMG-20261124-WA0010(1).jpg";
// // import image165 from "../images/IMG-20261124-WA0011(1).jpg";
// // import image166 from "../images/IMG-20261124-WA0012(1).jpg";
// // import image167 from "../images/IMG-20261124-WA0013(1).jpg";
// // import image168 from "../images/IMG-20261124-WA0014(1).jpg";
// // import image169 from "../images/IMG-20261124-WA0015(1).jpg";
// // import image170 from "../images/IMG-20261124-WA0016(1).jpg";
// // import image171 from "../images/IMG-20261124-WA0017(1).jpg";
// // import image172 from "../images/IMG-20261124-WA0018(1).jpg";
// // import image173 from "../images/IMG-20261124-WA0019(1).jpg";
// // import image174 from "../images/IMG-20261124-WA0020(1).jpg";
// // import image175 from "../images/IMG-20261124-WA0021(1).jpg";
// // import image176 from "../images/IMG-20261124-WA0022(1).jpg";
// // import image177 from "../images/IMG-20261124-WA0023(1).jpg";
// // import image178 from "../images/IMG-20261124-WA0024(1).jpg";
// // import image179 from "../images/IMG-20261124-WA0025(1).jpg";
// // import image180 from "../images/IMG-20261124-WA0026.jpg";
// // import image181 from "../images/IMG-20261124-WA0027(1).jpg";
// // import image182 from "../images/IMG-20261124-WA0028(1).jpg";
// // import image183 from "../images/IMG-20261124-WA0029(1).jpg";
// // import image184 from "../images/IMG-20261124-WA0030(1).jpg";
// // import image185 from "../images/IMG-20261124-WA0031(1).jpg";
// // // import image186 from "../images/IMG-20261124-WA0032.jpg";
// // // import image187 from "../images/IMG-20261124-WA0033.jpg";
// // // import image188 from "../images/IMG-20261124-WA0034.jpg";
// // // import image189 from "../images/IMG-20261124-WA0035.jpg";
// // // import image190 from "../images/IMG-20261124-WA0036.jpg";
// // // import image191 from "../images/IMG-20261124-WA0037.jpg";
// // // import image192 from "../images/IMG-20261124-WA0038.jpg";
// // // import image193 from "../images/IMG-20261124-WA0039.jpg";
// // // import image194 from "../images/IMG-20261124-WA0040.jpg";
// // // import image195 from "../images/IMG-20261124-WA0041.jpg";
// // // import image196 from "../images/IMG-20261124-WA0042.jpg";
// // // import image197 from "../images/IMG-20261124-WA0043.jpg";
// // // import image198 from "../images/IMG-20261124-WA0044.jpg";
// // // import image199 from "../images/IMG-20261124-WA0045.jpg";
// // // import image200 from "../images/IMG-20261124-WA0046.jpg";
// // // import image201 from "../images/IMG-20261124-WA0047.jpg";
// // import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// // import image203 from "../images/IMG-20261124-WA0149.jpg";
// // import image204 from "../images/IMG-20261124-WA0150.jpg";
// // import image205 from "../images/IMG-20261124-WA0151.jpg";
// // // import image206 from "../images/IMG-20261124-WA0152.jpg";
// // import image207 from "../images/IMG-20261124-WA0153.jpg";
// // import image208 from "../images/IMG-20261124-WA0154.jpg";
// // import image209 from "../images/IMG-20261124-WA0155.jpg";
// // import image210 from "../images/IMG-20261124-WA0156.jpg";
// // import image211 from "../images/IMG-20261124-WA0157.jpg";
// // import image212 from "../images/IMG-20261124-WA0158.jpg";
// // import image213 from "../images/IMG-20261124-WA0159.jpg";
// // import image214 from "../images/IMG-20261124-WA0160.jpg";
// // import image215 from "../images/IMG-20261124-WA0161.jpg";
// // import image216 from "../images/IMG-20261124-WA0162.jpg";
// // import image217 from "../images/IMG-20261124-WA0163.jpg";
// // import image218 from "../images/IMG-20261124-WA0164.jpg";
// // import image219 from "../images/IMG-20261124-WA0165.jpg";
// // import image220 from "../images/IMG-20261124-WA0166.jpg";
// // import image221 from "../images/IMG-20261124-WA0167.jpg";
// // import image222 from "../images/IMG-20261124-WA0168.jpg";
// // import image223 from "../images/IMG-20261124-WA0169.jpg";
// // import image224 from "../images/IMG-20261124-WA0170.jpg";
// // import image225 from "../images/IMG-20261124-WA0171.jpg";
// // import image226 from "../images/IMG-20261124-WA0172.jpg";
// // import image227 from "../images/IMG-20261124-WA0173.jpg";
// // import image228 from "../images/IMG-20261124-WA0174.jpg";
// // import image229 from "../images/IMG-20261124-WA0175.jpg";
// // import image230 from "../images/IMG-20261124-WA0176.jpg";
// // import image231 from "../images/IMG-20261124-WA0177.jpg";
// // import image232 from "../images/IMG-20261124-WA0178.jpg";
// // import image233 from "../images/IMG-20261124-WA0179.jpg";
// // import image234 from "../images/IMG-20261124-WA0180.jpg";
// // import image235 from "../images/IMG-20261124-WA0181.jpg";
// // import image236 from "../images/IMG-20261124-WA0182.jpg";
// // import image237 from "../images/IMG-20261124-WA0183.jpg";
// // import image238 from "../images/IMG-20261124-WA0184.jpg";
// // import image239 from "../images/IMG-20261124-WA0185.jpg";
// // import image240 from "../images/IMG-20261124-WA0186.jpg";
// // import image241 from "../images/IMG-20261124-WA0187.jpg";
// // import image242 from "../images/IMG-20261124-WA0188.jpg";
// // import image243 from "../images/IMG-20261124-WA0189.jpg";
// // import image244 from "../images/IMG-20261124-WA0190.jpg";
// // import image245 from "../images/IMG-20261124-WA0191.jpg";
// // import image246 from "../images/IMG-20261124-WA0192.jpg";
// // import image247 from "../images/IMG-20261124-WA0193.jpg";
// // import image248 from "../images/IMG-20261124-WA0194.jpg";
// // import image249 from "../images/IMG-20261124-WA0195.jpg";
// // import image250 from "../images/IMG-20261124-WA0196.jpg";
// // import image251 from "../images/IMG-20261124-WA0197.jpg";
// // import image252 from "../images/IMG-20261124-WA0198.jpg";
// // import image253 from "../images/IMG-20261124-WA0199.jpg";
// // import image254 from "../images/IMG-20261124-WA0200.jpg";
// // import image255 from "../images/IMG-20261130-WA0063.jpg"
// // import image256 from "../images/IMG-20261130-WA0064.jpg"
// // import image257 from "../images/IMG-20261130-WA0065.jpg"
// // import image258 from "../images/IMG-20261130-WA0066.jpg"
// // import image259 from "../images/IMG-20261130-WA0067.jpg"
// // import image260 from "../images/IMG-20261130-WA0068.jpg"
// // // import image261 from "../images/IMG-20261130-WA0069.jpg"
// // // import image262 from "../images/IMG-20261130-WA0070.jpg"
// // import image263 from "../images/IMG-20261130-WA0071.jpg"
// // import image264 from "../images/IMG-20261130-WA0072.jpg"
// // import image265 from "../images/IMG-20261130-WA0073.jpg"
// // import image266 from "../images/IMG-20261130-WA0074.jpg"
// // import image267 from "../images/IMG-20261130-WA0075.jpg"
// // import image268 from "../images/IMG-20261130-WA0076.jpg"
// // import image269 from "../images/IMG-20261130-WA0077.jpg"
// // import image270 from "../images/IMG-20261130-WA0078.jpg"
// // import image271 from "../images/IMG-20261130-WA0079.jpg"
// // import image272 from "../images/IMG-20261130-WA0080.jpg"
// // import image273 from "../images/IMG-20261130-WA0081.jpg"
// // import image274 from "../images/IMG-20261130-WA0082.jpg"
// // import image275 from "../images/IMG-20261130-WA0083.jpg"
// // import image276 from "../images/IMG-20261130-WA0084.jpg"
// // import image277 from "../images/IMG-20261130-WA0085.jpg"
// // import image278 from "../images/IMG-20261130-WA0086.jpg"
// // import image279 from "../images/IMG-20261130-WA0087.jpg"
// // import image280 from "../images/IMG-20261130-WA0088.jpg"
// // import image281 from "../images/IMG-20261130-WA0089.jpg"
// // import image282 from "../images/IMG-20261130-WA0090.jpg"
// // import image283 from "../images/IMG-20261130-WA0091.jpg"
// // import image284 from "../images/IMG-20261130-WA0092.jpg"
// // import image285 from "../images/IMG-20261130-WA0093.jpg"
// // import image286 from "../images/IMG-20261130-WA0094.jpg"
// // import image287 from "../images/IMG-20261130-WA0095.jpg"
// // import image288 from "../images/IMG-20261130-WA0096.jpg"
// // import image289 from "../images/IMG-20261130-WA0097.jpg"
// // import image290 from "../images/IMG-20261130-WA0098.jpg"
// // import image291 from "../images/IMG-20261130-WA0099.jpg"
// // import image292 from "../images/IMG-20261130-WA0100.jpg"
// // import image293 from "../images/IMG-20261130-WA0101.jpg"
// // import image294 from "../images/IMG-20261130-WA0102.jpg"
// // import image295 from "../images/IMG-20261130-WA0110.jpg"
// // import image296 from "../images/IMG-20261130-WA0111.jpg"
// // import image297 from "../images/IMG-20261130-WA0112.jpg"
// // import image298 from "../images/IMG-20261130-WA0113.jpg"
// // import image299 from "../images/IMG-20261130-WA0114.jpg"
// // import image300 from "../images/IMG-20261130-WA0115.jpg"
// // import image302 from "../images/IMG-20261130-WA0116.jpg"
// // // import image303 from "../images/IMG-20261130-WA0112.jpg"
// // import image304 from "../images/IMG-20261124-WA0047.jpg"
// // import image305 from "../images/IMG-20261130-WA0089.jpg"
// // // import image306 from "../images/IMG-20261130-WA0112.jpg"










// // // import image295 from "../images/IMG-20261130-WA0103.jpg"
// // // import image255 from "../images/IMG-20261130-WA0063.jpg"
// // // import image256 from "../images/IMG-20261130-WA0064.jpg"


// // const PRODUCT_IMAGES: string[] = [
// //    image02, image03, image04, image05,
// //   image06, image07, image08, image09, image10,
// //   image11, image12, image13, image14, image15,
// //   image16, image17, image18, image19, image20,
// //   image21, image22, image23, image24, image25,
// //   image26, image27, image28, image29, image30,
// //   image31, image32, image33, image34, image35,
// //   image36, image37, image38, image39, image40,
// //   image41, image42, image43, image44, image45,
// //   image46, image47, image48, image49, image50,
// //   image51,  image53, image54, image55,
// //   image59,image61, image62, image63, image66, image68,   image75, 
// //    image90,   image94, 
// //   image69, image97, image98, image99, image100,
// //   image101,image102,image103,image104,image105,
// //   image106, image108, image109, image110,
// //   image111, image112, image113, image114, 
// //   image13, 
// //   image147,
// // image148, image149, image150, image151, image152,
// // image153, image154, image156, image157, image159,
// // image158, image160, image161, image301, image162,
// // image163, image164, image165, image166, image167,
// // image168, image169, image170, image171, image172,
// // image173, image174, image175, image176, image177,
// // image178, image179, image180, image181, image182,
// // image183, image184, image185, 
// // image202,
// // image01, image203, image204, image205, 
// // // image206,
// // image207, image208, image209, image210, image211,
// // image212, image213, image214, image215, image216,
// // image217, image218, image219, image220, image221,
// // image222, image223, image224, image225, image226,
// // image227, image228, image229, image230, image231,
// // image232, image233, image234, image235, image236,
// // image237, image238, image239, image240, image241,
// // image242, image243, image244, image245, image246,
// // image247, image248, image249, image250, image251,
// // image252, image253, image254, image255, image256,
// // image257, image258, image259, image260, image263, 
// // image264, image265, image266,
// // image267, image268, image269, image270, image271,
// // image272, image273, image274, image275, image276,
// // image277, image278, image279, image280, image281,
// // image282, image283, image284, image285, image286,
// // image287, image288, image289, image290, image291,
// // image292, image293, image294, image295, image296,
// // image297, image298, image299, image300, image302,
// // image304, image305

// // // image252, image253, image254,
// // // image01, image203, image204
// //   // image143, image144, image145, image146,
  
// // ];

// // // ---------------------------------------------------------------
// // // COLLECTION COVER IMAGES
// // // ---------------------------------------------------------------
// // const img = (kw: string, id: number, w = 700, h = 880) => {
// //   const photos: Record<string, string[]> = {
// //     terracotta: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     ceramic: [
// //       "photo-1578500494198-246f612d3b3d",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     stone: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1610701596007-11502861dcfa",
// //     ],
// //     rattan: [
// //       "photo-1594818379496-da1e345b0ded",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     green: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     succulent: [
// //       "photo-1501004318641-b39e6451bec6",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     tote: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     handbag: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     mini: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     raffia: [
// //       "photo-1590874103328-eac38a683ce7",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     clutch: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     canvas: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     arch: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     round: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     wall: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     vanity: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     cream: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     moisturizer: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     shea: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     night: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     hand: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     sunscreen: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     serum: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     hyaluronic: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     vitamin: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     skincare: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     rose: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     candle: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     amber: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     vanilla: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     lavender: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     sandalwood: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     votive: [
// //       "photo-1602874801007-bd458bb1b8b6",
// //       "photo-1603006905003-be475563bc59",
// //     ],
// //     reed: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     home: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pampas: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     linen: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     marble: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     botanical: [
// //       "photo-1497250681960-ef046c08a56e",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     knit: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pillow: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     velvet: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     silk: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     bath: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     stoneware: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     glazed: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1490312278390-ab64016e0aa9",
// //     ],
// //     gold: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     crystal: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     bamboo: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     jade: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     journal: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1455390582262-044cdead277a",
// //     ],
// //     spa: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //   };

// //   const keyword = kw.split(",")[0].trim().toLowerCase();
// //   const options = photos[keyword] ?? photos.home;
// //   const photoId = options[(id - 1) % options.length];

// //   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// // };

// // type Row = [string, string, number, string, number, string?];

// // const rows: Row[] = [
// //   // Pots
// //   ["Stylpro Wavelength Masks", "Pots", 247000, "ceramic,planter", 9],
// //   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
// //   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
// //   ["L'occitane cream", "Cream", 58900, "green,ceramic,vase", 6, "NEW"],
// //   ["Byoma Hydrating Toner", "Toner", 29400, "succulent,pot", 18],

// //   // Bags
// //   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
// //   ["Ex-callus Exfoliating Socks", "Bags", 9500, "handbag,fashion", 5],
// //   ["Round-lab Toner 150ml", "Bags", 39500, "mini,handbag", 10],
// //   ["Medicube Collagen Jelly Cream", "Bags", 33000, "raffia,bag", 11, "NEW"],
// //   ["Exfoliating Toner", "Bags", 39000, "clutch,bag", 7],
// //   ["Healthy Foot Cream", "Creams", 18999, "canvas,tote,bag", 20],

// //   // Mirrors
// //   ["Fenty Body Wash", "Mirrors", 64000, "arch,mirror,interior", 4, "THE EDIT"],
// //   ["Dr. Sam's Cleanser", "Mirrors", 53500, "round,mirror,gold", 6],
// //   ["Naturium Body Wash", "Mirrors", 48500, "wall,mirror,decor", 5],
// //   ["Rose Toes Footmask", "Mirrors", 20800, "vanity,mirror,makeup", 16],
// //   ["Cerave Foaming Cleanser", "Mirrors", 63900, "rattan,mirror", 3],

// //   // Creams
// //   ["Dove Moisturizing Cream", "Creams", 2800, "face,cream,jar", 5, "BESTSELLER"],
// //   ["Vitamin C glowing mask", "Creams", 3500, "moisturizer,cream", 9],
// //   ["The Round lab toner 100ml", "Creams", 23200, "shea,butter,skincare", 13],
// //   ["Sakura Lip Mask", "Creams", 2500, "night,cream,skincare", 6],
// //   ["Laneige Moisturizer", "Creams", 55000, "hand,cream", 22],
// //   ["Collagen Lip Mask", "Creams", 2500, "sunscreen,skincare", 10, "NEW"],

// //   // Serum
// //   ["Cudalie Serum", "Serums", 89300, "serum,dropper", 4, "BESTSELLER"],
// //   ["Sakura Eye Mask", "Serums", 2500, "hyaluronic,serum", 7],
// //   ["Mint Foot Lotion", "Serums", 9580, "vitamin,serum", 5],
// //   ["Glycolic Body Wash", "Serums", 41000, "skincare,bottle", 3],
// //   ["Rhode Facial Ceramide", "Serums", 76600, "rose,mist,spray", 15],

// //   // Candles
// //   ["Milk Hydrating Mask", "Candles", 3500, "candle,amber", 14, "BESTSELLER"],
// //   ["Hydrating Socks", "Candles", 13500, "vanilla,candle", 17],
// //   ["Collagen Lip Mask", "Candles", 12800, "lavender,candle", 11],
// //   ["Fenty skin toner", "Candles", 79000, "sandalwood,candle", 8],
// //   ["Collagen Eye Mask", "Candles", 2500, "votive,candle", 19],
// //   ["Beauty of Joseon", "Candles", 27000, "reed,diffuser", 9, "NEW"],

// //   // Home Decor
// //   ["Fenty  Beauty Lip gloss", "Home Decor", 35999, "ceramic,vase", 6, "THE EDIT"],
// //   ["Dried Pampas Bundle", "Home Decor", 165000, "pampas,grass", 12],
// //   ["Collagen gel mask", "Home Decor", 25800, "linen,table,runner", 10],
// //   ["Pore pad", "Home Decor", 39000, "marble,tray", 8],
// //   ["Perfume Oil", "Home Decor", 6500, "botanical,print,frame", 7],

// //   // Throws & Linen
// //   ["Fenty body wash", "Throws & Linen", 64000, "knit,throw,blanket", 6, "BESTSELLER"],
// //   ["Sports Armband", "Throws & Linen", 20000, "linen,pillow,bedroom", 12],
// //   ["Keepsake boxes", "Throws & Linen", 36900, "velvet,cushion", 15],
// //   ["Fenty beauty lig gloss", "Throws & Linen", 35999, "silk,sleep,mask", 20, "NEW"],
// //   ["rhode cream", "Throws & Linen", 42500, "bath,towel,spa", 9],

// //   // Tableware
// //   ["Biodance Seakelp mask", "Tableware", 36900, "stoneware,plates", 7],
// //   ["Pro-collagen cleansing balm", "Tableware", 131794, "ceramic,mug,coffee", 16],
// //     ["Biodance bio-collagen mask", "Tableware", 36900, "stoneware,plates", 7],
// //   // ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
// //   ["Roundlab toner", "Tableware", 36900, "crystal,glass,tumbler", 11],
// //   ["Rhode lip gloss", "Tableware", 24800, "teapot,tea,ceramic", 6],

// //   // Self-care Basics
// //   ["Baylis & Harding present boxes", "Self-care Basics", 36900, "bath,tray,bamboo", 7],
// //   ["Thrill seeker glassy gloss", "Self-care Basics", 22500, "jade,roller,skincare", 18],
// //   // ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
// //   ["Premium Incense cones ", "Self-care Basics", 7800, "bath,salts,spa", 14],
// //   ["Foot Scrub", "Self-care Basics", 1000, "journal,notebook,pen", 13, "BESTSELLER"],

// //   // Books
// //   ["The Soft Edit Journal", "Books", 14990 , "journal,book", 24, "NEW"],
// //   ["Hair & body fragrance ", "Self-care Basics", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Whole body deodorant", "Self-care Basics", 14900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Hazel Cleanser", "Self-care Basics", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Mushy cleanser", "Self-care Basics", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Estrid Razor", "Self-care Basics", 26500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["L'occitane Hand balm (cream flavour)", "Self-care Basics", 79880, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["Rhode Lip treatment", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //       ["Exfoliating Facial Towel ", "Self-care Basics", 11000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Disposable Bath Towel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["Bath Crystals", "Self-care Basics", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
// //       ["Cottonelle", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Soy wax candle", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["Litbright Scented Candle", "Self-care Basics", 15300, "journal, notebook, pen", 13, "BESTSELLER"],
// //   ["Citronella Outdoor candle ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Citronella Bucket candle ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],  
// //   ["Rose & Mysterious oud Scented candle", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Veyes natural aroma(Air Freshener) ", "Self-care Basics", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Flickering flame ", "Self-care Basics", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Eyelash Adhesive", "Self-care Basics", 900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Home & Styling Collection ", "Self-care Basics", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Coconut, white amber, vanilla, sandalwoos scented candle", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Led Candle", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"], 
// //   ["Vanilla Caramel Scented candle ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Grape essential oil ", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["AB Room spray ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Iced Violet Home Fragrance", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Splenda Fragrance", "Self-care Basics", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Fragrant Disc", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Fenty body wash", "Self-care Basics", 64000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Double-sided tabletop mirror", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Press-on nails-12 pieces", "Self-care Basics", 4200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Disposable Bath Towel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Twinings Strawberry & Raspberry Tea ", "Self-care Basics", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Finishing Bag", "Self-care Basics", 3900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["8D-Eyelashes(A pair) ", "Self-care Basics",3000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Multi-function hanger with clips ", "Self-care Basics", 8700, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Loyd Cold Tea ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Mokate Ice Frappe ", "Self-care Basics", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Neck Pillow", "Self-care Basics", 7800, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["Neck Pillow (Large)", "Self-care Basics", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Splenda Zero-calorie sweetener ", "Self-care Basics", 26000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["La Dolce Vita Wall art ", "Self-care Basics", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Macrame wall mirror (small)", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Macrame wall mirror (big)", "Self-care Basics", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Fannest cleaning cloth ", "Self-care Basics", 4950, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Soap savers ", "Self-care Basics", 5900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Makeup Remover (Cleansing towlettes) ", "Self-care Basics", 14366, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Blossomakeup Eyeliner ", "Self-care Basics", 1800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Spa headband & wristband set ", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Keratin hair care", "Self-care Basics", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Eco argan oil ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Eco olive oil ", "Self-care Basics", 8000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   [ "Professional hair comb", "Self-care Basics", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Conditioner hair cap", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Hair-brush", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Excellent houseware ", "Self-care Basics", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Makeup / Pencil Pouch", "Self-care Basics", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Silky Bonnet", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Edge cnontrol hair gel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Pimple patches", "Self-care Basics", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["NuskiBell Bonnet", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Lock-in setting spray", "Self-care Basics", 14300, "journal,notebook,pen", 13, "BESTSELLER"], 
// //    ["Della vita knot headband ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Travel bottleset ", "Self-care Basics", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Hair comb", "Self-care Basics", 6700, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Kingeyes makeup spray", "Self-care Basics", 1580, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Hair Ties", "Self-care Basics", 1500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Body scrub ", "Self-care Basics", 2200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["dishie serum", "Self-care Basics", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["Polythene bag", "Masks", 2500, "terracotta,plant,pot", 12, "BESTSELLER"],
// //       ["Grape essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Coconut essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 // ["Mango essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Honey peach essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Green lime oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Spa solace fragrance diffuser", "Self-care Basics", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Room Spray", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Mango peach essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["AB Fragrant Disc", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kuxuan Fragrances - Vanilla Snake", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kuxuan Fragrances - Dream Lavender", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Scented candle (Love)", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Bougie parfume", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Litbright Scented Candle white tea & wild mint", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Serenity Candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Splendid Fragrance Diffuser  ", "Self-care Basics", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Serenity soy wax candle patissier  ", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kuxuan Fragrances- English Pearl Freesia", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Scented candles (Rose & Mysterious oud) ", "Self-care Basics", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Jewelry box", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Citronella outdoor candle", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Urban Home Fragrance", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Mokate Gold premium coffee", "Self-care Basics", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 ["Aroma Di Rogito Scented Candle ( Bestfriend)", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Mokate gold premium coffee 3 in 1", "Self-care Basics", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Rose wonderland fragranced diffuser ", "Self-care Basics", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Scented Candle (Let's Misbehave) ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Loyd Warming Juicy Lemon ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         [" ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         [" Calabash candle  ", "Self-care Basics", 16900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["AB Fragrant Disc ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Loyd Plum & cinnamon", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Haute Home Fragrance", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         [" ", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Citronella candle wax 160g ", "Self-care Basics", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Room Spray AB (Marshmellow Rose) ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Cute Little Rose", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Citronella candle wax 160g", "Self-care Basics", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Room Spray AB (Marshmellow Rose) ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["LED candle", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Litbright Candle light Japanese quincel", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 ["Aroma Di Rogito Scented Candle (Peace) ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Cute Little Rose", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 ["Cosmetic Box", "Self-care Basics", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
// //                         ["Nature EAU NABATI Oil Diffuser", "Self-care Basics", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Cosmetic Box ", "Self-care Basics", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin Even Pigment Perfector Dual serum", "Self-care Basics", 53200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals kids", "Self-care Basics", 9900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Doris oat milk perfume body wash", "Self-care Basics", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Tila sunscreen", "Self-care Basics", 35000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["M Ria skin- coconut body", "Self-care Basics", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin oil gel", "Self-care Basics", 16500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin Urea Repair ", "Self-care Basics", 31500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Auva Azelaic Acid", "Self-care Basics", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Laroche Posay  ", "Self-care Basics", 28450, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Abani body wash- Nutty berries", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Abani body wash- Vanilla crush", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Coconut oil", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. teal probiotic balm ", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Niacinamide 10% Body wash", "Self-care Basics", 17200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Medicube collagen capsule cream", "Self-care Basics", 24800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Medicube kojic Acid pad", "Self-care Basics", 24900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Magnesium spray", "Self-care Basics", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove oat milk & berry brulee sugar scrub ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals body wash probiotic lemon balm", "Self-care Basics", 9450, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Abani body lotion", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Restoration body lotion", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove exfoliating body polish- Kiwi seeds & cool aloe scent ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove exfoliating body scrub- Crushed lavender & coconut milk", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove exfoliating body scrub- Colloidal oat meal & colendula oil", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Vitamin C ", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Magnesium spray- Minerals & Essential oils ", "Self-care Basics", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Cerave moisturizing cream", "Self-care Basics", 19350, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Boj Matte Sun", "Self-care Basics", 28500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin Photoaging control sun protection", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Anua Niacinamide 10 TX4", "Self-care Basics", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Beauty of Joseon", "Self-care Basics", 27000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Salicylic acid daily gentle cleanser", "Self-care Basics", 15200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Double brightening cream", "Self-care Basics", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Cosrx Low PH gel cleanser", "Self-care Basics", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove body spray", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove body spray- advanced care", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Propolis light cream ", "Self-care Basics", 28000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["E45 Creame", "Self-care Basics", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Relax Relief", "Self-care Basics", 9650, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Blended Salt Soak", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teal Blended salt soak- Vitamin Restore", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals pure epsom salt soaking solution", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Shea Sugar Scrub", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Rice Milk & Velvet Acai", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Probiotics Lemon", "Self-care Basics", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kenco salted caramel latte", "Self-care Basics", 11500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Shea sugar scrub", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],


// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],




        
// //         // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],





        










  


  
// //       //  ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],




        










  



            



// // ];

// // const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// // const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// // export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
// //   const id = i + 1;

// //   return {
// //     id: 100 + id,
// //     name: r[0],
// //     category: r[1],
// //     price: r[2],
// //     image: PRODUCT_IMAGES[i],
// //     stock: r[4],
// //     tag: r[5],
// //     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
// //     frequent: frequentIds.has(id),
// //     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
// //   };
// // });

// // export const COLLECTIONS = [
// //   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
// //   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
// //   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
// //   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
// //   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
// //   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
// //   { name: "Home Decor", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
// //   { name: "Books", slug: "books", kw: "journal,book", blurb: "A little inspiration for a softer everyday." },
// //   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
// //   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
// //   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// // ].map((c, i) => ({
// //   ...c,
// //   image: img(c.kw, 300 + i, 800, 1000),
// //   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// // }));

// // export const SHOP_BANNERS = [
// //   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
// //   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
// //   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
// //   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
// //   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
// //   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// // ];

// // // ---------------------------------------------------------------
// // // LOVER VIDEOS
// // // ---------------------------------------------------------------
// // export type LoverVideo = {
// //   id: number;
// //   title: string;
// //   product: string;
// //   src: string;
// //   sourceUrl: string;
// //   duration: string;
// //   muted: boolean;
// //   loop: boolean;
// //   playsInline: boolean;
// // };

// // export const LOVER_VIDEOS: LoverVideo[] = [
// //   {
// //     id: 1,
// //     title: "Your morning glow ritual",
// //     product: "The Daily Glow Serum",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "3 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 2,
// //     title: "A moment of deep hydration",
// //     product: "Cloud Nine Moisturiser",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 3,
// //     title: "The soft skin ritual",
// //     product: "Soft Focus Face Cream",
// //     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
// //     duration: "11 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 4,
// //     title: "Slow evenings, warm light",
// //     product: "Amber Dusk Candle",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 5,
// //     title: "A little green moment",
// //     product: "Terracotta Bloom Plant Pot",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "Skincare and plant styling",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 6,
// //     title: "Everyday, carried beautifully",
// //     product: "The Everyday Tote",
// //     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
// //     duration: "13 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 7,
// //     title: "A softer view of home",
// //     product: "Arch Standing Mirror",
// //     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
// //     duration: "22 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 8,
// //     title: "Make room for softness",
// //     product: "Cloud Knit Throw",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 9,
// //     title: "A bath-night reset",
// //     product: "Bath Salts — Eucalyptus",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 10,
// //     title: "A little ritual, every day",
// //     product: "Hydra Dew Serum",
// //     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
// //     duration: "12 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// // ];

// // export const MARQUEE_ITEMS = [
// //   "Pots",
// //   "Bags",
// //   "Mirrors",
// //   "Creams",
// //   "Serums",
// //   "Candles",
// //   "Books",
// //   "Throws & Linen",
// //   "Tableware",
// //   "Self-care Basics",
// // ];

// // export const QUOTES = [
// //   "It's literally The Soft Edit. Live beautifully.",
// //   "Self-care is not selfish. It is how you refill your cup.",
// //   "Make room for a softer kind of life.",
// //   "Rest is a ritual, not a reward.",
// //   "Be gentle with yourself. You are doing beautifully.",
// //   "Small rituals, big glow.",
// // ];

// // export const ngn = (n: number) =>
// //   new Intl.NumberFormat("en-NG", {
// //     style: "currency",
// //     currency: "NGN",
// //     maximumFractionDigits: 0,
// //   }).format(n);

// // export const slugify = (s: string) =>
// //   s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// // // The Soft Edit — catalogue data.
// // // Product images are imported from src/images (image01 - image54).
// // // Replace any file in src/images with your own photo of the same name to update it.

// // export type StoreProduct = {
// //   id: number;
// //   name: string;
// //   category: string; // one of COLLECTIONS[].name
// //   price: number; // Naira
// //   image: string;
// //   stock: number;
// //   tag?: string;
// //   bestSeller?: boolean;
// //   frequent?: boolean;
// //   blurb: string;
// // };

// // // ---------------------------------------------------------------
// // // PRODUCT IMAGES — imported (54 total)
// // // Put image01.jpg ... image54.jpg inside src/images/
// // // If your files are .png or .webp, change the extension below.
// // // ---------------------------------------------------------------
// // import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// // import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// // import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// // import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// // import image05 from "../images/IMG-20261115-WA0017.jpg";
// // import image06 from "../images/IMG-20261115-WA0018.jpg";
// // import image07 from "../images/IMG-20261115-WA0019.jpg";
// // import image08 from "../images/IMG-20261115-WA0020.jpg";
// // import image09 from "../images/IMG-20261115-WA0021.jpg";

// // import image10 from "../images/IMG-20261115-WA0022.jpg";
// // import image11 from "../images/IMG-20261115-WA0023.jpg";
// // import image12 from "../images/IMG-20261115-WA0024.jpg";
// // import image13 from "../images/IMG-20261115-WA0025.jpg";
// // import image14 from "../images/IMG-20261115-WA0026.jpg";
// // import image15 from "../images/IMG-20261115-WA0027.jpg";
// // import image16 from "../images/IMG-20261115-WA0028.jpg";
// // import image17 from "../images/IMG-20261115-WA0029.jpg";
// // import image18 from "../images/IMG-20261115-WA0030.jpg";
// // import image19 from "../images/IMG-20261115-WA0031.jpg";
// // import image20 from "../images/IMG-20261115-WA0032.jpg";
// // import image21 from "../images/IMG-20261115-WA0033.jpg";
// // import image22 from "../images/IMG-20261115-WA0034.jpg";
// // import image23 from "../images/IMG-20261115-WA0035.jpg";
// // import image24 from "../images/IMG-20261115-WA0036.jpg";
// // import image25 from "../images/IMG-20261115-WA0037.jpg";
// // import image26 from "../images/IMG-20261115-WA0038.jpg";
// // import image27 from "../images/IMG-20261115-WA0039.jpg";
// // import image28 from "../images/IMG-20261115-WA0040.jpg";
// // import image29 from "../images/IMG-20261115-WA0041.jpg";
// // import image30 from "../images/IMG-20261115-WA0042.jpg";
// // import image31 from "../images/IMG-20261115-WA0043.jpg";
// // import image32 from "../images/IMG-20261115-WA0044.jpg";
// // import image33 from "../images/IMG-20261115-WA0045.jpg";
// // import image34 from "../images/IMG-20261115-WA0046.jpg";
// // import image35 from "../images/IMG-20261115-WA0047.jpg";
// // import image36 from "../images/IMG-20261115-WA0048.jpg";
// // import image37 from "../images/IMG-20261115-WA0049.jpg";
// // import image38 from "../images/IMG-20261115-WA0050.jpg";
// // import image39 from "../images/IMG-20261115-WA0051.jpg";
// // import image40 from "../images/IMG-20261115-WA0052.jpg";
// // import image41 from "../images/IMG-20261115-WA0053.jpg";
// // import image42 from "../images/IMG-20261115-WA0054.jpg";
// // import image43 from "../images/IMG-20261115-WA0055.jpg";
// // import image44 from "../images/IMG-20261115-WA0056.jpg";
// // import image45 from "../images/IMG-20261115-WA0057.jpg";
// // import image46 from "../images/IMG-20261115-WA0058.jpg";
// // import image47 from "../images/IMG-20261115-WA0059.jpg";
// // import image48 from "../images/IMG-20261115-WA0060.jpg";
// // import image49 from "../images/IMG-20261115-WA0061.jpg";
// // import image50 from "../images/IMG-20261115-WA0062.jpg";
// // import image51 from "../images/IMG-20261115-WA0063.jpg";
// // import image52 from "../images/IMG-20261115-WA0064.jpg";
// // import image53 from "../images/IMG-20261115-WA0065.jpg";
// // import image54 from "../images/IMG-20261115-WA0068.jpg";
// // import image55 from "../images/books.jpg"
// // // Same order as the rows below: image01 = first product, image54 = last product.
// // const PRODUCT_IMAGES: string[] = [
// //   image01, image02, image03, image04, image05, image06, image07, image08, image09, image10,
// //   image11, image12, image13, image14, image15, image16, image17, image18, image19, image20,
// //   image21, image22, image23, image24, image25, image26, image27, image28, image29, image30,
// //   image31, image32, image33, image34, image35, image36, image37, image38, image39, image40,
// //   image41, image42, image43, image44, image45, image46, image47, image48, image49, image50,
// //   image51, image52, image53, image54,image55
// // ];

// // // const img = (kw: string, id: number, w = 700, h = 880) =>
// // //   `https://loremflickr.com/${w}/${h}/${kw}?lock=${id}`;

// // // Still used for the collection cover images below (not the products).
// // const img = (kw: string, id: number, w = 700, h = 880) => {
// //   const photos: Record<string, string[]> = {
// //     terracotta: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     ceramic: [
// //       "photo-1578500494198-246f612d3b3d",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     stone: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1610701596007-11502861dcfa",
// //     ],
// //     rattan: [
// //       "photo-1594818379496-da1e345b0ded",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     green: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     succulent: [
// //       "photo-1501004318641-b39e6451bec6",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     tote: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     handbag: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     mini: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     raffia: [
// //       "photo-1590874103328-eac38a683ce7",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     clutch: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     canvas: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     arch: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     round: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     wall: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     vanity: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     cream: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     moisturizer: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     shea: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     night: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     hand: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     sunscreen: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     serum: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     hyaluronic: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     vitamin: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     skincare: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     rose: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     candle: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     amber: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     vanilla: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     lavender: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     sandalwood: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     votive: [
// //       "photo-1602874801007-bd458bb1b8b6",
// //       "photo-1603006905003-be475563bc59",
// //     ],
// //     reed: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     home: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pampas: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     linen: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     marble: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     botanical: [
// //       "photo-1497250681960-ef046c08a56e",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     knit: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pillow: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     velvet: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     silk: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     bath: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     stoneware: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     glazed: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1490312278390-ab64016e0aa9",
// //     ],
// //     gold: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     crystal: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     bamboo: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     jade: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     journal: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1455390582262-044cdead277a",
// //     ],
// //     spa: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //   };

// //   const keyword = kw.split(",")[0].trim().toLowerCase();
// //   const options = photos[keyword] ?? photos.home;
// //   const photoId = options[(id - 1) % options.length];

// //   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// // };


// // type Row = [string, string, number, string, number, string?];

// // const rows: Row[] = [
// //   // Pots
// //   ["Polythene bag", "Masks", 5000, "terracotta,plant,pot", 12, "BESTSELLER"],
// //   ["Stylpro Wavelength Masks", "Pots", 24700, "ceramic,planter", 9],
// //   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
// //   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
// //   ["L'occitane cream", "Cream", 25400, "green,ceramic,vase", 6, "NEW"],
// //   ["Byoma Hydrating Toner", "Toner", 22500, "succulent,pot", 18],
// //   // Bags
// //   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
// //   ["Ex-callus Exfoliating Socks", "Bags", 22000, "handbag,fashion", 5],
// //   ["Round-lab Toner", "Bags", 29800, "mini,handbag", 10],
// //   ["Collagen Jelly Cream", "Bags", 27500, "raffia,bag", 11, "NEW"],
// //   ["Exfoliating Toner", "Bags", 21500, "clutch,bag", 7],
// //   ["Foot Cream", "Creams", 12800, "canvas,tote,bag", 20],
// //   // Mirrors
// //   ["Fenty Body Wash", "Mirrors", 28000, "arch,mirror,interior", 4, "THE EDIT"],
// //   ["Dr. Sam's Cleanser", "Mirrors", 36500, "round,mirror,gold", 6],
// //   ["Naturium Body Wash", "Mirrors", 35000, "wall,mirror,decor", 5],
// //   ["Rose Toes Footmask", "Mirrors", 11500, "vanity,mirror,makeup", 16],
// //   ["Cerave Foaming Cleanser", "Mirrors", 42000, "rattan,mirror", 3],
// //   // Creams
// //   ["Dove Moisturizing Cream", "Creams", 27500, "face,cream,jar", 5, "BESTSELLER"],
// //   ["Vitamin C glowing mask", "Creams", 16000, "moisturizer,cream", 9],
// //   ["The Round lab toner", "Creams", 14500, "shea,butter,skincare", 13],
// //   ["Lip Mask", "Creams", 19800, "night,cream,skincare", 6],
// //   ["Velvet Hand Cream", "Creams", 7800, "hand,cream", 22],
// //   ["Daily Veil SPF 50", "Creams", 15500, "sunscreen,skincare", 10, "NEW"],
// //   // Serums
// //   ["The Daily Glow Serum", "Serums", 14000, "serum,dropper", 4, "BESTSELLER"],
// //   ["Hydra Dew Serum", "Serums", 15200, "hyaluronic,serum", 7],
// //   ["Vitamin C Radiance Drops", "Serums", 16800, "vitamin,serum", 5],
// //   ["Overnight Repair Elixir", "Serums", 21000, "skincare,bottle", 3],
// //   ["Rose Petal Face Mist", "Serums", 9500, "rose,mist,spray", 15],
// //   // Candles
// //   ["Amber Dusk Candle", "Candles", 13500, "candle,amber", 14, "BESTSELLER"],
// //   ["Vanilla Cloud Candle", "Candles", 12500, "vanilla,candle", 17],
// //   ["Lavender Hour Candle", "Candles", 12800, "lavender,candle", 11],
// //   ["Sandalwood Glow Candle", "Candles", 14800, "sandalwood,candle", 8],
// //   ["Mini Votive Trio", "Candles", 8200, "votive,candle", 19],
// //   ["Reed Diffuser — Soft Linen", "Candles", 16500, "reed,diffuser", 9, "NEW"],
// //   // Home Decor
// //   ["Sculpted Ceramic Vase", "Books", 24500, "ceramic,vase", 6, "THE EDIT"],
// //   ["Dried Pampas Bundle", "Books", 9800, "pampas,grass", 12],
// //   ["Linen Table Runner", "Books", 11800, "linen,table,runner", 10],
// //   ["Marble Trinket Tray", "Books", 14200, "marble,tray", 8],
// //   ["Framed Botanical Print", "Books", 19500, "botanical,print,frame", 7],
// //   // Throws & Linen
// //   ["Cloud Knit Throw", "Throws & Linen", 38500, "knit,throw,blanket", 6, "BESTSELLER"],
// //   ["Pure Linen Pillowcase Pair", "Throws & Linen", 18500, "linen,pillow,bedroom", 12],
// //   ["Velvet Cushion Cover", "Throws & Linen", 11200, "velvet,cushion", 15],
// //   ["Silk Sleep Eye Mask", "Throws & Linen", 8800, "silk,sleep,mask", 20, "NEW"],
// //   ["Waffle Bath Towel Set", "Throws & Linen", 26500, "bath,towel,spa", 9],
// //   // Tableware
// //   ["Stoneware Dinner Plate Set", "Tableware", 32500, "stoneware,plates", 7],
// //   ["Glazed Coffee Mug Duo", "Tableware", 10500, "ceramic,mug,coffee", 16],
// //   ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
// //   ["Crystal Tumbler Pair", "Tableware", 13800, "crystal,glass,tumbler", 11],
// //   ["Ceramic Teapot & Cups", "Tableware", 24800, "teapot,tea,ceramic", 6],
// //   // Self-care Basics
// //   ["Bamboo Bath Tray", "Self-care Basics", 19800, "bath,tray,bamboo", 7],
// //   ["Jade Face Roller", "Self-care Basics", 7800, "jade,roller,skincare", 18],
// //   ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
// //   ["Bath Salts — Eucalyptus", "Self-care Basics", 8800, "bath,salts,spa", 14],
// //   ["Journal & Pen Gift Set", "Self-care Basics", 12500, "journal,notebook,pen", 13, "BESTSELLER"],
// // ];

// // const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// // const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// // export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
// //   const id = i + 1;
// //   return {
// //     id: 100 + id, // offset so it never clashes with the 4 original demo products
// //     name: r[0],
// //     category: r[1],
// //     price: r[2],
// //     image: PRODUCT_IMAGES[i], // imported image01 - image54
// //     stock: r[4],
// //     tag: r[5],
// //     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
// //     frequent: frequentIds.has(id),
// //     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
// //   };
// // });

// // export const COLLECTIONS = [
// //   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
// //   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
// //   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
// //   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
// //   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
// //   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
// //   { name: "Books", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
// //   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
// //   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
// //   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// // ].map((c, i) => ({
// //   ...c,
// //   image: img(c.kw, 300 + i, 800, 1000),
// //   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// // }));

// // export const SHOP_BANNERS = [
// //   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
// //   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
// //   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
// //   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
// //   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
// //   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// // ];

// // // export const LOVER_VIDEOS = [
// // //   { id: 1, title: "Morning glow routine", product: "The Daily Glow Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
// // //   { id: 2, title: "Candle-lit evenings", product: "Amber Dusk Candle", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
// // //   { id: 3, title: "Styling my corner", product: "Terracotta Bloom Plant Pot", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
// // //   { id: 4, title: "Out the door with my tote", product: "The Everyday Tote", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
// // //   { id: 5, title: "Mirror check", product: "Arch Standing Mirror", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
// // //   { id: 6, title: "Night cream, night ritual", product: "Silk Night Cream", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
// // //   { id: 7, title: "Sunday throw season", product: "Cloud Knit Throw", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
// // //   { id: 8, title: "Setting the table", product: "Stoneware Dinner Plate Set", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
// // //   { id: 9, title: "Bath-night basics", product: "Bath Salts — Eucalyptus", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" },
// // //   { id: 10, title: "Hydrate and go", product: "Hydra Dew Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
// // // ];


// // export type LoverVideo = {
// //   id: number;
// //   title: string;
// //   product: string;
// //   src: string;
// //   sourceUrl: string;
// //   duration: string;
// //   muted: boolean;
// //   loop: boolean;
// //   playsInline: boolean;
// // };


// // export const LOVER_VIDEOS: LoverVideo[] = [
// //   {
// //     id: 1,
// //     title: "Your morning glow ritual",
// //     product: "The Daily Glow Serum",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "3 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 2,
// //     title: "A moment of deep hydration",
// //     product: "Cloud Nine Moisturiser",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 3,
// //     title: "The soft skin ritual",
// //     product: "Soft Focus Face Cream",
// //     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
// //     duration: "11 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 4,
// //     title: "Slow evenings, warm light",
// //     product: "Amber Dusk Candle",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 5,
// //     title: "A little green moment",
// //     product: "Terracotta Bloom Plant Pot",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "Skincare and plant styling",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 6,
// //     title: "Everyday, carried beautifully",
// //     product: "The Everyday Tote",
// //     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
// //     duration: "13 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 7,
// //     title: "A softer view of home",
// //     product: "Arch Standing Mirror",
// //     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
// //     duration: "22 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 8,
// //     title: "Make room for softness",
// //     product: "Cloud Knit Throw",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 9,
// //     title: "A bath-night reset",
// //     product: "Bath Salts — Eucalyptus",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 10,
// //     title: "A little ritual, every day",
// //     product: "Hydra Dew Serum",
// //     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
// //     duration: "12 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// // ];

// // export const MARQUEE_ITEMS = [
// //   "Pots", "Bags", "Mirrors", "Creams", "Serums", "Candles", "Books",
// //   "Throws & Linen", "Tableware", "Self-care Basics",
// // ];

// // export const QUOTES = [
// //   "It's literally The Soft Edit. Live beautifully.",
// //   "Self-care is not selfish. It is how you refill your cup.",
// //   "Make room for a softer kind of life.",
// //   "Rest is a ritual, not a reward.",
// //   "Be gentle with yourself. You are doing beautifully.",
// //   "Small rituals, big glow.",
// // ];

// // export const ngn = (n: number) =>
// //   new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);

// // export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");


// // The Soft Edit — catalogue data.
// // Product images are imported from src/images (image01 - image55).
// // Replace any file in src/images with your own photo of the same name to update it.

// export type StoreProduct = {
//   id: number;
//   name: string;
//   category: string;
//   price: number;
//   image: string;
//   stock: number;
//   tag?: string;
//   bestSeller?: boolean;
//   frequent?: boolean;
//   blurb: string;
// };

// // ---------------------------------------------------------------
// // PRODUCT IMAGES — imported (55 total)
// // Put image01.jpg ... image54.jpg and books.jpg inside src/images/
// // ---------------------------------------------------------------
// import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// import image05 from "../images/IMG-20261115-WA0017.jpg";
// import image06 from "../images/IMG-20261115-WA0018.jpg";
// import image07 from "../images/IMG-20261115-WA0019.jpg";
// import image08 from "../images/IMG-20261115-WA0020.jpg";
// // import image09 from "../images/IMG-20261115-WA0021.jpg";

// import image10 from "../images/IMG-20261115-WA0022.jpg";
// import image11 from "../images/IMG-20261115-WA0023.jpg";
// import image12 from "../images/IMG-20261115-WA0024.jpg";
// // import image13 from "../images/IMG-20261115-WA0025.jpg";
// import image14 from "../images/IMG-20261115-WA0026.jpg";
// import image15 from "../images/IMG-20261115-WA0027.jpg";
// import image16 from "../images/IMG-20261115-WA0028.jpg";
// import image17 from "../images/IMG-20261115-WA0029.jpg";
// import image18 from "../images/IMG-20261115-WA0030(1).jpg";
// import image19 from "../images/IMG-20261115-WA0031.jpg";
// import image20 from "../images/IMG-20261115-WA0032.jpg";
// import image21 from "../images/IMG-20261115-WA0033.jpg";
// import image22 from "../images/IMG-20261115-WA0034.jpg";
// import image23 from "../images/IMG-20261115-WA0035.jpg";
// import image24 from "../images/IMG-20261115-WA0036.jpg";
// import image25 from "../images/IMG-20261115-WA0037.jpg";
// import image26 from "../images/IMG-20261115-WA0038.jpg";
// import image27 from "../images/IMG-20261115-WA0039.jpg";
// import image28 from "../images/IMG-20261115-WA0040.jpg";
// import image29 from "../images/IMG-20261115-WA0041.jpg";
// import image30 from "../images/IMG-20261115-WA0042.jpg";
// import image31 from "../images/IMG-20261115-WA0043.jpg";
// import image32 from "../images/IMG-20261115-WA0044.jpg";
// import image33 from "../images/IMG-20261115-WA0045.jpg";
// import image34 from "../images/IMG-20261115-WA0046.jpg";
// import image35 from "../images/IMG-20261115-WA0047.jpg";
// import image36 from "../images/IMG-20261115-WA0048.jpg";
// import image37 from "../images/IMG-20261115-WA0049.jpg";
// import image38 from "../images/IMG-20261115-WA0050.jpg";
// import image39 from "../images/IMG-20261115-WA0051.jpg";
// import image40 from "../images/IMG-20261115-WA0052.jpg";
// import image41 from "../images/IMG-20261115-WA0053.jpg";
// import image42 from "../images/IMG-20261115-WA0054.jpg";
// import image43 from "../images/IMG-20261115-WA0055.jpg";
// import image44 from "../images/IMG-20261115-WA0056.jpg";
// import image45 from "../images/IMG-20261115-WA0057.jpg";
// import image46 from "../images/IMG-20261115-WA0058.jpg";
// import image47 from "../images/IMG-20261115-WA0059.jpg";
// import image48 from "../images/IMG-20261115-WA0060.jpg";
// import image49 from "../images/IMG-20261115-WA00612.jpg";
// import image50 from "../images/IMG-20261115-WA0062.jpg";
// import image51 from "../images/IMG-20261115-WA0063.jpg";
// // import image52 from "../images/IMG-20261115-WA0064.jpg";
// import image53 from "../images/IMG-20261115-WA0065.jpg";
// import image54 from "../images/IMG-20261115-WA0068.jpg";
// import image55 from "../images/books.jpg";
// // import image56 from "../images/IMG-20261117-WA0004.jpg";
// // import image57 from "../images/IMG-20261117-WA0008.jpg";
// // import image58 from "../images/IMG-20261117-WA0011.jpg";
// // import image59 from "../images/IMG-20261117-WA0014.jpg";
// // import image60 from "../images/IMG-20261117-WA0016.jpg";
// // import image61 from "../images/IMG-20261117-WA0020.jpg";
// // import image62 from "../images/IMG-20261117-WA0022.jpg";
// // import image63 from "../images/IMG-20261117-WA0025.jpg";
// // import image64 from "../images/IMG-20261117-WA0028.jpg";
// // import image65 from "../images/IMG-20261117-WA0029.jpg";
// // import image66 from "../images/IMG-20261117-WA0032.jpg";
// // import image67 from "../images/IMG-20261117-WA0038.jpg";
// // import image68 from "../images/IMG-20261117-WA0041.jpg";
// // import image69 from "../images/IMG-20261117-WA0044.jpg";
// // import image202 from "../images/IMG-20261117-WA0047.jpg";
// // import image71 from "../images/IMG-20261117-WA0051.jpg";
// // import image72 from "../images/IMG-20261117-WA0054.jpg";
// // import image73 from "../images/IMG-20261118-WA0001.jpg";
// // import image74 from "../images/IMG-20261118-WA0002.jpg";
// // import image75 from "../images/IMG-20261118-WA0005.jpg";
// // import image76 from "../images/IMG-20261118-WA0010.jpg";
// // import image77 from "../images/IMG-20261118-WA0015.jpg";
// // import image78 from "../images/IMG-20261118-WA0016.jpg";
// // import image79 from "../images/IMG-20261120-WA0018.jpg";
// // import image80 from "../images/IMG-20261120-WA0021.jpg";
// // import image81 from "../images/IMG-20261120-WA0027.jpg";
// // import image82 from "../images/IMG-20261121-WA0002.jpg";
// // import image83 from "../images/IMG-20261121-WA0005.jpg";
// // import image84 from "../images/IMG-20261121-WA0011.jpg";
// // import image85 from "../images/IMG-20261121-WA0014.jpg";
// // import image86 from "../images/IMG-20261121-WA0023.jpg";
// // import image87 from "../images/IMG-20261121-WA0029.jpg";
// // import image88 from "../images/IMG-20261121-WA0032.jpg";
// // import image89 from "../images/IMG-20261121-WA0050.jpg";
// // import image90 from "../images/IMG-20261121-WA0055.jpg";
// // import image91 from "../images/IMG-20261121-WA0056.jpg";
// // import image92 from "../images/IMG-20261121-WA0058.jpg";
// // import image93 from "../images/IMG-20261121-WA0059.jpg";
// // import image94 from "../images/IMG-20261121-WA0060.jpg";
// // import image95 from "../images/IMG-20261121-WA0061.jpg";
// // import image97 from "../images/IMG-20261121-WA0064.jpg";
// // import image98 from "../images/IMG-20261124-WA0147.jpg";
// // import image99 from "../images/IMG-20261121-WA0070.jpg";
// // import image100 from "../images/IMG-20261121-WA0073.jpg";
// // import image101 from "../images/IMG-20261121-WA0076.jpg";
// // import image102 from "../images/IMG-20261121-WA0079.jpg";
// // import image103 from "../images/IMG-20261121-WA0080.jpg";
// // import image104 from "../images/IMG-20261121-WA0089.jpg";
// // import image105 from "../images/IMG-20261121-WA0090.jpg";
// // import image106 from "../images/IMG-20261121-WA0093.jpg";
// // import image107 from "../images/IMG-20261121-WA0094.jpg";
// // import image108 from "../images/IMG-20261121-WA0097.jpg";
// // import image109 from "../images/IMG-20261121-WA0100.jpg";
// // import image110 from "../images/IMG-20261121-WA0105.jpg";
// // import image111 from "../images/IMG-20261121-WA0106.jpg";
// // import image112 from "../images/IMG-20261121-WA0109.jpg";
// // import image113 from "../images/IMG-20261121-WA0112.jpg";
// // import image114 from "../images/IMG-20261121-WA0115.jpg";
// // import image115 from "../images/IMG-20261121-WA0118.jpg";
// // import image116 from "../images/IMG-20261121-WA0119.jpg";
// // import image119 from "../images/IMG-20261121-WA0120.jpg";
// // import image120 from "../images/IMG-20261121-WA0121.jpg";
// // import image121 from "../images/IMG-20261121-WA0122.jpg";
// // import image122 from "../images/IMG-20261121-WA0123.jpg";
// // import image123 from "../images/IMG-20261121-WA0124.jpg";
// // import image124 from "../images/IMG-20261121-WA0125.jpg";
// // import image125 from "../images/IMG-20261121-WA0126.jpg";
// // import image126 from "../images/IMG-20261121-WA0127.jpg";
// // import image127 from "../images/IMG-20261121-WA0128.jpg";
// // import image128 from "../images/IMG-20261121-WA0131.jpg";
// // import image129 from "../images/IMG-20261121-WA0134.jpg";
// // import image130 from "../images/IMG-20261121-WA0137.jpg";
// // import image131 from "../images/IMG-20261121-WA0140.jpg";
// // import image132 from "../images/IMG-20261121-WA0143.jpg";
// // import image133 from "../images/IMG-20261121-WA0146.jpg";
// // import image134 from "../images/IMG-20261121-WA0149.jpg";
// // import image135 from "../images/IMG-20261121-WA0152.jpg";
// // import image136 from "../images/IMG-20261121-WA0155.jpg";
// // import image137 from "../images/IMG-20261121-WA0158.jpg";
// // import image138 from "../images/IMG-20261121-WA0161.jpg";
// // import image139 from "../images/IMG-20261121-WA0164.jpg";
// // import image140 from "../images/IMG-20261121-WA0167.jpg";
// // import image141 from "../images/IMG-20261121-WA0170.jpg";
// // import image142 from "../images/IMG-20261121-WA0173.jpg";
// // import image143 from "../images/IMG-20261121-WA0176.jpg";
// // import image144 from "../images/IMG-20261121-WA0179.jpg";
// // import image145 from "../images/IMG-20261121-WA0182.jpg";
// // import image146 from "../images/IMG-20261121-WA0185.jpg";
// import image147 from "../images/IMG-20261123-WA0026(1).jpg";
// // import image148 from "../images/IMG-20261123-WA0027.jpg";
// import image149 from "../images/IMG-20261123-WA0031.jpg";
// import image150 from "../images/IMG-20261123-WA0038(1).jpg";
// import image151 from "../images/IMG-20261123-WA0039(1).jpg";
// import image152 from "../images/IMG-20261123-WA0040(1).jpg";
// import image153 from "../images/IMG-20261123-WA0041(1).jpg";
// import image154 from "../images/IMG-20261124-WA0001(1).jpg";
// // import image155 from "../images/IMG-20261124-WA0002(1).jpg";
// import image156 from "../images/IMG-20261124-WA0002(1).jpg";
// import image157 from "../images/IMG-20261124-WA0003(1).jpg";
// // import image159 from "../images/IMG-20261124-WA0005(1).jpg";
// import image158 from "../images/IMG-20261124-WA0004(1).jpg";
// import image160 from "../images/IMG-20261124-WA0006(1).jpg";
// // import image161 from "../images/IMG-20261124-WA0007(2).jpg";
// import image301 from "../images/IMG-20261124-WA0007(2).jpg";
// import image162 from "../images/IMG-20261124-WA0008(1).jpg";
// import image163 from "../images/IMG-20261124-WA0009(1).jpg";
// import image164 from "../images/IMG-20261124-WA0010(1).jpg";
// import image165 from "../images/IMG-20261124-WA0011(1).jpg";
// import image166 from "../images/IMG-20261124-WA0012(1).jpg";
// import image167 from "../images/IMG-20261124-WA0013(1).jpg";
// import image168 from "../images/IMG-20261124-WA0014(1).jpg";
// import image169 from "../images/IMG-20261124-WA0015(1).jpg";
// import image170 from "../images/IMG-20261124-WA0016(1).jpg";
// import image171 from "../images/IMG-20261124-WA0017(1).jpg";
// import image172 from "../images/IMG-20261124-WA0018(1).jpg";
// import image173 from "../images/IMG-20261124-WA0019(1).jpg";
// import image174 from "../images/IMG-20261124-WA0020(1).jpg";
// import image175 from "../images/IMG-20261124-WA0021(1).jpg";
// import image176 from "../images/IMG-20261124-WA0022(1).jpg";
// import image177 from "../images/IMG-20261124-WA0023(1).jpg";
// import image178 from "../images/IMG-20261124-WA0024(1).jpg";
// import image179 from "../images/IMG-20261124-WA0025(1).jpg";
// import image180 from "../images/IMG-20261124-WA0026.jpg";
// import image181 from "../images/IMG-20261124-WA0027(1).jpg";
// import image182 from "../images/IMG-20261124-WA0028(1).jpg";
// import image183 from "../images/IMG-20261124-WA0029(1).jpg";
// import image184 from "../images/IMG-20261124-WA0030(1).jpg";
// import image185 from "../images/IMG-20261124-WA0031(1).jpg";
// // import image186 from "../images/IMG-20261124-WA0032.jpg";
// // import image187 from "../images/IMG-20261124-WA0033.jpg";
// // import image188 from "../images/IMG-20261124-WA0034.jpg";
// // import image189 from "../images/IMG-20261124-WA0035.jpg";
// // import image190 from "../images/IMG-20261124-WA0036.jpg";
// // import image191 from "../images/IMG-20261124-WA0037.jpg";
// // import image192 from "../images/IMG-20261124-WA0038.jpg";
// // import image193 from "../images/IMG-20261124-WA0039.jpg";
// // import image194 from "../images/IMG-20261124-WA0040.jpg";
// // import image195 from "../images/IMG-20261124-WA0041.jpg";
// // import image196 from "../images/IMG-20261124-WA0042.jpg";
// // import image197 from "../images/IMG-20261124-WA0043.jpg";
// // import image198 from "../images/IMG-20261124-WA0044.jpg";
// // import image199 from "../images/IMG-20261124-WA0045.jpg";
// // import image200 from "../images/IMG-20261124-WA0046.jpg";
// // import image201 from "../images/IMG-20261124-WA0047.jpg";
// import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// import image203 from "../images/IMG-20261124-WA0149.jpg";
// import image204 from "../images/IMG-20261124-WA0150.jpg";
// import image205 from "../images/IMG-20261124-WA0151.jpg";
// // import image206 from "../images/IMG-20261124-WA0152.jpg";
// import image207 from "../images/IMG-20261124-WA0153.jpg";
// import image208 from "../images/IMG-20261124-WA0154.jpg";
// import image209 from "../images/IMG-20261124-WA0155.jpg";
// import image210 from "../images/IMG-20261124-WA0156.jpg";
// import image211 from "../images/IMG-20261124-WA0157.jpg";
// import image212 from "../images/IMG-20261124-WA0158.jpg";
// import image213 from "../images/IMG-20261124-WA0159.jpg";
// import image214 from "../images/IMG-20261124-WA0160.jpg";
// import image215 from "../images/IMG-20261124-WA0161.jpg";
// import image216 from "../images/IMG-20261124-WA0162.jpg";
// import image217 from "../images/IMG-20261124-WA0163.jpg";
// import image218 from "../images/IMG-20261124-WA0164.jpg";
// import image219 from "../images/IMG-20261124-WA0165.jpg";
// import image220 from "../images/IMG-20261124-WA0166.jpg";
// import image221 from "../images/IMG-20261124-WA0167.jpg";
// import image222 from "../images/IMG-20261124-WA0168.jpg";
// import image223 from "../images/IMG-20261124-WA0169.jpg";
// import image224 from "../images/IMG-20261124-WA0170.jpg";
// import image225 from "../images/IMG-20261124-WA0171.jpg";
// import image226 from "../images/IMG-20261124-WA0172.jpg";
// import image227 from "../images/IMG-20261124-WA0173.jpg";
// import image228 from "../images/IMG-20261124-WA0174.jpg";
// import image229 from "../images/IMG-20261124-WA0175.jpg";
// import image230 from "../images/IMG-20261124-WA0176.jpg";
// import image231 from "../images/IMG-20261124-WA0177.jpg";
// import image232 from "../images/IMG-20261124-WA0178.jpg";
// import image233 from "../images/IMG-20261124-WA0179.jpg";
// import image234 from "../images/IMG-20261124-WA0180.jpg";
// import image235 from "../images/IMG-20261124-WA0181.jpg";
// import image236 from "../images/IMG-20261124-WA0182.jpg";
// import image237 from "../images/IMG-20261124-WA0183.jpg";
// import image238 from "../images/IMG-20261124-WA0184.jpg";
// import image239 from "../images/IMG-20261124-WA0185.jpg";
// import image240 from "../images/IMG-20261124-WA0186.jpg";
// import image241 from "../images/IMG-20261124-WA0187.jpg";
// import image242 from "../images/IMG-20261124-WA0188.jpg";
// import image243 from "../images/IMG-20261124-WA0189.jpg";
// import image244 from "../images/IMG-20261124-WA0190.jpg";
// import image245 from "../images/IMG-20261124-WA0191.jpg";
// import image246 from "../images/IMG-20261124-WA0192.jpg";
// import image247 from "../images/IMG-20261124-WA0193.jpg";
// import image248 from "../images/IMG-20261124-WA0194.jpg";
// import image249 from "../images/IMG-20261124-WA0195.jpg";
// import image250 from "../images/IMG-20261124-WA01963.jpg";
// import image251 from "../images/IMG-20261124-WA0197.jpg";
// import image252 from "../images/IMG-20261124-WA0198.jpg";
// import image253 from "../images/IMG-20261124-WA0199.jpg";
// import image254 from "../images/IMG-20261124-WA0200.jpg";
// import image255 from "../images/IMG-20261130-WA0063.jpg"
// import image256 from "../images/IMG-20261130-WA0064.jpg"
// import image257 from "../images/IMG-20261130-WA0065.jpg"
// import image258 from "../images/IMG-20261130-WA0066.jpg"
// import image259 from "../images/IMG-20261130-WA0067.jpg"
// import image260 from "../images/IMG-20261130-WA0068.jpg"
// // import image261 from "../images/IMG-20261130-WA0069.jpg"
// // import image262 from "../images/IMG-20261130-WA0070.jpg"
// import image263 from "../images/IMG-20261130-WA0071.jpg"
// import image264 from "../images/IMG-20261130-WA0072.jpg"
// import image265 from "../images/IMG-20261130-WA0073.jpg"
// import image266 from "../images/IMG-20261130-WA0074.jpg"
// import image267 from "../images/IMG-20261130-WA0075.jpg"
// import image268 from "../images/IMG-20261130-WA0076.jpg"
// import image269 from "../images/IMG-20261130-WA0077.jpg"
// import image270 from "../images/IMG-20261130-WA0078.jpg"
// import image271 from "../images/IMG-20261130-WA0079.jpg"
// import image272 from "../images/IMG-20261130-WA0080.jpg"
// import image273 from "../images/IMG-20261130-WA0081.jpg"
// import image274 from "../images/IMG-20261130-WA0082.jpg"
// import image275 from "../images/IMG-20261130-WA0083.jpg"
// import image276 from "../images/IMG-20261130-WA0084.jpg"
// import image277 from "../images/IMG-20261130-WA0085.jpg"
// import image278 from "../images/IMG-20261130-WA0086.jpg"
// import image279 from "../images/IMG-20261130-WA0087.jpg"
// import image280 from "../images/IMG-20261130-WA0088.jpg"
// import image281 from "../images/IMG-20261130-WA0089.jpg"
// import image282 from "../images/IMG-20261130-WA0090.jpg"
// import image283 from "../images/IMG-20261130-WA0091.jpg"
// import image284 from "../images/IMG-20261130-WA0092.jpg"
// import image285 from "../images/IMG-20261130-WA0093.jpg"
// import image286 from "../images/IMG-20261130-WA0094.jpg"
// import image287 from "../images/IMG-20261130-WA0095.jpg"
// import image288 from "../images/IMG-20261130-WA0096.jpg"
// import image289 from "../images/IMG-20261130-WA0097.jpg"
// import image290 from "../images/IMG-20261130-WA0098.jpg"
// import image291 from "../images/IMG-20261130-WA0099.jpg"
// import image292 from "../images/IMG-20261130-WA0100.jpg"
// import image293 from "../images/IMG-20261130-WA0101.jpg"
// import image294 from "../images/IMG-20261130-WA0102.jpg"
// import image295 from "../images/IMG-20261130-WA0110.jpg"
// import image296 from "../images/IMG-20261130-WA0111.jpg"
// import image297 from "../images/IMG-20261130-WA0112.jpg"
// import image298 from "../images/IMG-20261130-WA0113.jpg"
// import image299 from "../images/IMG-20261130-WA0114.jpg"
// import image300 from "../images/IMG-20261130-WA0115.jpg"
// import image302 from "../images/IMG-20261130-WA0116.jpg"
// // import image303 from "../images/IMG-20261130-WA0112.jpg"
// import image304 from "../images/IMG-20261124-WA0047.jpg"
// import image305 from "../images/IMG-20261130-WA0089.jpg"
// import image306 from "../images/IMG-20261201-WA0005.jpg"
// import image307 from "../images/IMG-20261201-WA0007.jpg"
// import image308 from "../images/IMG-20261201-WA0012.jpg"
// import image309 from "../images/IMG-20261201-WA0013.jpg"
// import image310 from "../images/IMG-20261201-WA0016.jpg"
// import image311 from "../images/IMG-20261201-WA0017.jpg"
// import image312 from "../images/IMG-20261201-WA0018.jpg"
// import image313 from "../images/IMG-20261201-WA0019.jpg"
// import image314 from "../images/IMG-20261201-WA0020.jpg"
// import image315 from "../images/IMG-20261201-WA0021.jpg"
// import image316 from "../images/IMG-20261201-WA0022.jpg"
// import image317 from "../images/IMG-20261201-WA0023.jpg"
// import image318 from "../images/IMG-20261201-WA0024.jpg"
// import image319 from "../images/IMG-20261201-WA0026.jpg"
// import image320 from "../images/IMG-20261201-WA0030.jpg"
// import image321 from "../images/IMG-20261201-WA0032.jpg"
// import image322 from "../images/IMG-20261201-WA0034.jpg"
// import image323 from "../images/IMG-20261201-WA0035.jpg"
// import image324 from "../images/IMG-20261201-WA0038.jpg"
// import image325 from "../images/IMG-20261201-WA0041.jpg"
// import image326 from "../images/IMG-20261201-WA0045.jpg"
// import image327 from "../images/IMG-20261201-WA0047.jpg"
// import image328 from "../images/IMG-20261201-WA0048.jpg"
// import image329 from "../images/IMG-20261201-WA0049.jpg"
// import image330 from "../images/IMG-20261201-WA0051.jpg"
// import image331 from "../images/IMG-20261201-WA0052.jpg"
// import image3311 from "../images/IMG-20261202-WA0003.jpg"
// import image332 from "../images/IMG-20261202-WA0004.jpg"
// import image333 from "../images/IMG-20261202-WA0005.jpg"
// import image334 from "../images/IMG-20261202-WA0007.jpg"
// import image335 from "../images/IMG-20261202-WA0009.jpg"
// import image336 from "../images/IMG-20261202-WA0012.jpg"
// import image337 from "../images/IMG-20261202-WA0014.jpg"
// import image338 from "../images/IMG-20261202-WA0015.jpg"
// import image339 from "../images/IMG-20261203-WA0004.jpg"
// import image340 from "../images/IMG-20261203-WA0005.jpg"
// import image341 from "../images/IMG-20261203-WA0006.jpg"
// import image342 from "../images/IMG-20261203-WA0007.jpg"
// import image343 from "../images/IMG-20261203-WA0008.jpg"
// import image344 from "../images/IMG-20261203-WA0009.jpg"
// import image345 from "../images/IMG-20261203-WA0010.jpg"
// import image346 from "../images/IMG-20261203-WA0011.jpg"
// import image347 from "../images/IMG-20261203-WA0012.jpg"
// import image348 from "../images/IMG-20261203-WA0013.jpg"
// import image349 from "../images/IMG-20261203-WA0014.jpg"
// import image350 from "../images/IMG-20261203-WA0015.jpg"
// import image351 from "../images/IMG-20261203-WA0016.jpg"
// import image352 from "../images/IMG-20261203-WA0017.jpg"
// import image353 from "../images/IMG-20261203-WA0018.jpg"
// import image354 from "../images/IMG-20261203-WA0019.jpg"
// import image355 from "../images/IMG-20261203-WA0020.jpg"
// import image356 from "../images/IMG-20261203-WA0021.jpg"
// import image357 from "../images/IMG-20261203-WA0022.jpg"
// import image358 from "../images/IMG-20261203-WA0023.jpg"
// import image359 from "../images/IMG-20261204-WA9860.jpg"
// import image360 from "../images/IMG-20261204-WA6043.jpg"
// import image361 from "../images/IMG-20261204-WA9938.jpg"
// import image362 from "../images/IMG-20261204-WA8308.jpg"
// import image363 from "../images/IMG-20261204-WA8865.jpg"
// import image364 from "../images/IMG-20261204-WA0069.jpg"
// import image365 from "../images/IMG-20261204-WA0070(1).jpg"
// import image366 from "../images/IMG-20261204-WA0073(1).jpg"
// import image367 from "../images/IMG-20261204-WA0076.jpg"
// import image368 from "../images/IMG-20261204-WA0077(1).jpg"
// import image369 from "../images/IMG-20261204-WA0083(1).jpg"
// import image370 from "../images/IMG-20261204-WA0087.jpg"
// import image371 from "../images/IMG-20261204-WA0088.jpg"
// import image372 from "../images/IMG-20261205-WA0075.jpg"
// import image373 from "../images/IMG-20261205-WA0287.jpg"
// import image374 from "../images/IMG-20261205-WA0307.jpg"
// import image375 from "../images/IMG-20261205-WA0817.jpg"
// import image376 from "../images/IMG-20261205-WA0901.jpg"
// import image377 from "../images/IMG-20261205-WA0990.jpg"
// import image378 from "../images/IMG-20261205-WA1090.jpg"
// import image379 from "../images/IMG-20261205-WA1406.jpg"
// import image380 from "../images/IMG-20261205-WA1519.jpg"
// import image381 from "../images/IMG-20261205-WA1523.jpg"
// import image382 from "../images/IMG-20261205-WA2147.jpg"
// import image383 from "../images/IMG-20261205-WA2448.jpg"
// import image384 from "../images/IMG-20261205-WA2571.jpg"
// import image385 from "../images/IMG-20261205-WA2763.jpg"
// import image386 from "../images/IMG-20261205-WA2926.jpg"
// import image387 from "../images/IMG-20261205-WA3008.jpg"
// import image388 from "../images/IMG-20261205-WA3029.jpg"
// import image389 from "../images/IMG-20261205-WA3662.jpg"
// import image390 from "../images/IMG-20261205-WA3770.jpg"
// import image391 from "../images/IMG-20261205-WA4261.jpg"
// import image392 from "../images/IMG-20261205-WA4547.jpg"
// import image393 from "../images/IMG-20261205-WA5229.jpg"
// import image394 from "../images/IMG-20261205-WA5396.jpg"
// import image395 from "../images/IMG-20261205-WA5501.jpg"
// import image396 from "../images/IMG-20261205-WA5703.jpg"
// import image397 from "../images/IMG-20261205-WA6317.jpg"
// import image398 from "../images/IMG-20261205-WA6439.jpg"
// import image399 from "../images/IMG-20261205-WA6916.jpg"
// import image400 from "../images/IMG-20261205-WA6948.jpg"
// import image401 from "../images/IMG-20261205-WA6990.jpg"
// import image402 from "../images/IMG-20261205-WA7284.jpg"
// import image403 from "../images/IMG-20261205-WA7295.jpg"
// import image404 from "../images/IMG-20261205-WA7683.jpg"
// import image405 from "../images/IMG-20261205-WA7870.jpg"
// import image406 from "../images/IMG-20261205-WA8245.jpg"
// import image407 from "../images/IMG-20261205-WA8474.jpg"
// import image408 from "../images/IMG-20261205-WA8526.jpg"
// import image409 from "../images/IMG-20261205-WA8733.jpg"
// import image410 from "../images/IMG-20261205-WA9102.jpg"
// import image411 from "../images/IMG-20261205-WA9350.jpg"
// import image412 from "../images/IMG-20261205-WA9358.jpg"
// import image413 from "../images/IMG-20261205-WA4936.jpg"



















// // import image362 fromm "../images/img-20261204-w"










// // import image332 from "../images/IMG-20261201-WA0053.jpg"































// // import image306 from "../images/IMG-20261130-WA0112.jpg"










// // import image295 from "../images/IMG-20261130-WA0103.jpg"
// // import image255 from "../images/IMG-20261130-WA0063.jpg"
// // import image256 from "../images/IMG-20261130-WA0064.jpg"


// const PRODUCT_IMAGES: string[] = [
// image3311, image359,image360, image361, image362, image363,
// image332, image333, image334, image335, image336,
// image337, image338, image339, image340, image341,
// image342, image343, image344, image345, image346,
// image347, image348, image349, image350, image351,
// image352, image353, image354, image355, image356,
// image357, image358,  image255, image256,
// image257, image258, image259, image260, image263, 
// image264, image265, image266,
// image267, image268, image269, image270, image271,
// image272, image273, image274, image275, image276,
// image277, image278, image279, image280, image281,
// image282, image283, image284, image285, image286,
// image287, image288, image289, image290, image291,
// image292, image293, image294, image295, image296,
// image297, image298, image299, image300, image302,
// image304, image305, image306, image307,image308,
// image309, image310, image311, image312, image313,
// image314, image315, image316, image317, image318,
// image319, image320, image321, image322, image323,
// image324, image325, image326, image327, image328,
// image329, image330, image331,
//    image02, image03, image04, image05,
//   image06, image07, image08, image10,
//   image11, image12, image14, image15,
//   image16, image17, image18, image19, image20,
//   image21, image22, image23, image24, image25,
//   image26, image27, image28, image29, image30,
//   image31, image32, image33, image34, image35,
//   image36, image37, image38, image39, image40,
//   image41, image42, image43, image44, image45,
//   image46, image47, image48, image49, image50,
//   image51,  image53, image54, image55, 
  
//   // image59,image61, image62, image63, image66, image68,   image75, 
//   //  image90,   image94, 
//   // image69, image97, image98, image99, image100,
//   // image101,image102,image103,image104,image105,
//   // image106, image108, image109, image110,
//   // image111, image112, image113, image114, 
//   image147,
// // image148, 
// image149, image150, image151, image152,
// image153, image154, image156, image157, 
// image158, image160, image301, image162,
// image163, image164, image165, image166, image167,
// image168, image169, image170, image171, image172,
// image173, image174, image175, image176, image177,
// image178, image179, image180, image181, image182,
// image183, image184, image185,
// // image202,
// image01, image203, image204, image205, 
// // image206,
// image207, image208, image209, image210, image211,
// image212, image213, image214, image215, image216,
// image217, image218, image219, image220, image221,
// image222, image223, image224, image225, image226,
// image227, image228, image229, image230, image231,
// image232, image233, image234, image235, image236,
// image237, image238, image239, image240, image241,
// image242, image243, image244, image245, image246,
// image247, image248, image249, image250, image251,
// image252, 
// image253, image254,
// image364, image365, image366, image367, image368,
//   image369, image370, image371, image372, image373,
//   image374, image375, image376, image377, image378, 
//   image379, image380, image381, image382, image383,
//   image384, image385, image389, image390, image391,
//   image392, image393, image394, image395, image396,
//   image397, image398, image399, image400, image401,
//   image402, image403, image404, image405, image406,
//   image407, image408, image409, image410, image411, 
//   image412, image413,image386, image387, image388,

// // image252, image253, image254,
// // image01, image203, image204
//   // image143, image144, image145, image146,
  
// ];

// // ---------------------------------------------------------------
// // COLLECTION COVER IMAGES
// // ---------------------------------------------------------------
// const img = (kw: string, id: number, w = 700, h = 880) => {
//   const photos: Record<string, string[]> = {
//     terracotta: [
//       "photo-1485955900006-10f4d324d411",
//       "photo-1416879595882-3373a0480b5b",
//     ],
//     ceramic: [
//       "photo-1578500494198-246f612d3b3d",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     stone: [
//       "photo-1578749556568-bc2c40e68b61",
//       "photo-1610701596007-11502861dcfa",
//     ],
//     rattan: [
//       "photo-1594818379496-da1e345b0ded",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     green: [
//       "photo-1485955900006-10f4d324d411",
//       "photo-1416879595882-3373a0480b5b",
//     ],
//     succulent: [
//       "photo-1501004318641-b39e6451bec6",
//       "photo-1485955900006-10f4d324d411",
//     ],
//     tote: [
//       "photo-1544816155-12df9643f363",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     handbag: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     mini: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     raffia: [
//       "photo-1590874103328-eac38a683ce7",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     clutch: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     canvas: [
//       "photo-1544816155-12df9643f363",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     arch: [
//       "photo-1618221195710-dd6b41faaea6",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     round: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     wall: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     vanity: [
//       "photo-1618221195710-dd6b41faaea6",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     cream: [
//       "photo-1556228720-195a672e8a03",
//       "photo-1601049541289-9b1b7bbbfe19",
//     ],
//     moisturizer: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//     shea: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     night: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     hand: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     sunscreen: [
//       "photo-1556228720-195a672e8a03",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     serum: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1601049541289-9b1b7bbbfe19",
//     ],
//     hyaluronic: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//     vitamin: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     skincare: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     rose: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     candle: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     amber: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     vanilla: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     lavender: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     sandalwood: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     votive: [
//       "photo-1602874801007-bd458bb1b8b6",
//       "photo-1603006905003-be475563bc59",
//     ],
//     reed: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     home: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     pampas: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     linen: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     marble: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     botanical: [
//       "photo-1497250681960-ef046c08a56e",
//       "photo-1485955900006-10f4d324d411",
//     ],
//     knit: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     pillow: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     velvet: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     silk: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     bath: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     stoneware: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     glazed: [
//       "photo-1578749556568-bc2c40e68b61",
//       "photo-1490312278390-ab64016e0aa9",
//     ],
//     gold: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     crystal: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     bamboo: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     jade: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     journal: [
//       "photo-1544816155-12df9643f363",
//       "photo-1455390582262-044cdead277a",
//     ],
//     spa: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//   };

//   const keyword = kw.split(",")[0].trim().toLowerCase();
//   const options = photos[keyword] ?? photos.home;
//   const photoId = options[(id - 1) % options.length];

//   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// };

// type Row = [string, string, number, string, number, string?];

// const rows: Row[] = [
//        ["The Spray bottle  ", "body & bath", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
//        [" Salt & stone body wash", "Serums", 29000, "journal,notebook,pen", 13, "BESTSELLER"],
//               [" Byoma hydrating serum", "Serums", 33000, "journal,notebook,pen", 13, "BESTSELLER"],
//        ["Tatcha the dewy skin cream", "Serums", 130000, "journal,notebook,pen", 13, "BESTSELLER"],
//               ["Elemis midnight glow ritual", "Serums", 109000, "journal,notebook,pen", 13, "BESTSELLER"],
//        ["Kiss New York", "Serums", 12800, "journal,notebook,pen", 13, "BESTSELLER"],



//    [" Egg crate ", "Serums", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Eleganza head massage brush", "Serums", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//    [" Excellent houseware", "Serums", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Ceramic mug coaster ", "Serums", 14280, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Children slippers ", "Serums", 5100, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Sallea strawberry candles", "Serums", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Glass jug ", "Serums", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
//    [" Plastic bathing brush ", "Serums", 1900, "journal,notebook,pen", 13, "BESTSELLER"],
//    [" Ice block moulder ", "Serums", 6200, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Storage bowl container- gold handle ", "Serums", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Beverage Tins ", "Serums", 9800, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["W with love drinking cup ", "Serums", 6850, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["8D Eyelashes", "Serums", 3000, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Christmas mug ", "Serums", 3450, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Fancy kit jug ", "Serums", 6850, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Christmas mug ", "Serums", 3450, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Blue mug ", "Serums", 7600, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Sauce plate ", "Serums", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Salad tong ", "Serums", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["The bathing bowl ", "Serums", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Love shaped plate ", "Serums", 7100, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Love shaped plate ", "Serums", 7100, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Makeup mirror", "Serums", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["The golden straw glass ", "Serums", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Hong zhi sheng", "Serums", 3600, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Silicon pot holder", "Serums", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Silicon brush", "Serums", 1820, "journal,notebook,pen", 13, "BESTSELLER"],

//    ["Eucerin Even Pigment Perfector Dual serum", "Serums", 53200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals kids", "Bath & Body", 9900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Doris oat milk perfume body wash", "Body Wash", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Tila sunscreen", "Sun Care", 35000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["M Ria skin- coconut body", "Self-care Accessories", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
//    ["Eucerin oil gel", "Face Creams", 16500, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin Urea Repair ", "Face Creams", 31500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Auva Azelaic Acid", "Serums", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Laroche Posay  ", "Self-care Accessories", 28450, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Abani body wash- Nutty berries", "Body Wash", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Abani body wash- Vanilla crush", "Body Wash", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Coconut oil", "Wellness & Pantry", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. teal probiotic balm ", "Face Creams", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Niacinamide 10% Body wash", "Body Wash", 17200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Medicube collagen capsule cream", "Face Creams", 24800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Medicube kojic Acid pad", "Masks & Treatments", 24900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Magnesium spray", "Bath & Body", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove oat milk & berry brulee sugar scrub ", "Bath & Body", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals body wash probiotic lemon balm", "Face Creams", 9450, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Abani body lotion", "Body Care", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Restoration body lotion", "Body Care", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove exfoliating body polish- Kiwi seeds & cool aloe scent ", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove exfoliating body scrub- Crushed lavender & coconut milk", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove exfoliating body scrub- Colloidal oat meal & colendula oil", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Vitamin C ", "Wellness & Pantry", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Magnesium spray- Minerals & Essential oils ", "Home Fragrance", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Cerave moisturizing cream", "Face Creams", 19350, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Beauty of Joseon Matte sun stick", "Sun Care", 28500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin Photoaging control sun protection", "Sun Care", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Anua Niacinamide 10 TX4", "Serums", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Beauty of Joseon (Aqua Fresh Rice +B5)", "Self-care Accessories", 18700, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Salicylic acid daily gentle cleanser", "Cleansers", 15200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Double brightening cream", "Face Creams", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Cosrx Low PH gel cleanser", "Cleansers", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove body spray", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove body spray- advanced care", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Propolis light cream ", "Face Creams", 28000 , "journal,notebook,pen", 13, "BESTSELLER"],
//         ["E45 Creame", "Face Creams", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Relax Relief", "Bath & Body", 9650, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Blended Salt Soak", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teal Blended salt soak- Vitamin Restore", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals pure epsom salt soaking solution", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Shea Sugar Scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Rice Milk & Velvet Acai", "Self-care Accessories", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Probiotics Lemon", " Wellness & Pantry", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kenco caramel latte", "Wellness & Pantry" , 11500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Shea sugar scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Hollister Feelin Chill", "Bath & Body", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove Relaxing body wash", "Bath & Body", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Gordani Gold", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove beauty cream bar", "Bath & Body", 11200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Acivelle Invisible fresh", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Feminelle smoothing shaving gel", "Bath & Body", 16790, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Glacier deodorant", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Bodycology pink vanilla wish", "Bath & Body", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Seba med intimate wash", "Bath & Body", 15000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Activelle invisible fresh", "Bath & Body", 12990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Oriflame feminelle moisturizing cream", "Bath & Body", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove moisturizing cream", "Bath & Body", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Bobycon cherry blossom", "Bath & Body", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Rixos", "Bath & Body", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Aluminium-free deodorant ", "Bath & Body", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove- men care mineral powder", "Bath & Body", 7200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Tila cocoa butter", "Bath & Body", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["M RIA Skin coconut body lotion", "Bath & Body", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Lizara baby lotion", "Bath & Body", 12950, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Seba med- Repair lotion", "Bath & Body", 21000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove advanced care ", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Sebamed - Skin care oil ", "Bath & Body", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dermafactory hair growth tonic", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Tila Cocoa butter", "Bath & Body", 24550, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Seba med- Olive cleansing bar soap", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Tila body wash", "Bath & Body", 19500, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Dr Teals Shea sugar scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],

//   // Pots
//   ["Stylpro Wavelength Masks", "Masks & Treatments", 247000, "ceramic,planter", 9],
//   ["Cyro Rubber Mask", "Masks & Treatments", 36900, "stone,pot,plant", 7],
//   ["Neck and Chest Mask", "Masks & Treatments", 28600, "rattan,basket,plant", 14],
//   ["L'occitane cream", "Face Creams", 58900, "green,ceramic,vase", 6, "NEW"],
//   ["Byoma Hydrating Toner", "Toners", 29400, "succulent,pot", 18],

//   // Bags
//   ["Aveeno Body Oil", "Bath & Body", 34500, "tote,bag,leather", 8, "BESTSELLER"],
//   ["Ex-callus Exfoliating Socks", "Bath & Body", 9500, "handbag,fashion", 5],
//   // ["Round-lab Toner 150ml", "Toners", 39500, "mini,handbag", 10],
//   ["Medicube Collagen Jelly Cream", "Face Creams", 33000, "raffia,bag", 11, "NEW"],
//   ["Exfoliating Toner", "Toners", 39000, "clutch,bag", 7],
//   ["Healthy Foot Cream", "Body Care", 18999, "canvas,tote,bag", 20],

//   // Mirrors
//   // ["Fenty Body Wash", "Body Wash", 64000, "arch,mirror,interior", 4, "THE EDIT"],
//   ["Dr. Sam's Cleanser", "Cleansers", 53500, "round,mirror,gold", 6],
//   ["Naturium Body Wash", "Body Wash", 48500, "wall,mirror,decor", 5],
//   ["Rose Toes Footmask", "Masks & Treatments", 20800, "vanity,mirror,makeup", 16],
//   ["Cerave Foaming Cleanser", "Cleansers", 63900, "rattan,mirror", 3],

//   // Creams
//   ["Dove Moisturizing Cream", "Face Creams", 2800, "face,cream,jar", 5, "BESTSELLER"],
//   ["Vitamin C glowing mask", "Masks & Treatments", 3500, "moisturizer,cream", 9],
//   ["The Round lab toner 150ml", "Toners", 39500, "shea,butter,skincare", 13],
//   ["Sakura Lip Mask", "Lip Care", 2500, "night,cream,skincare", 6],
//   ["Laneige Moisturizer", "Face Creams", 55000, "hand,cream", 22],
//   ["Collagen Lip Mask", "Lip Care", 2500, "sunscreen,skincare", 10, "NEW"],

//   // Serum
//   ["Cudalie Serum", "Serums", 89300, "serum,dropper", 4, "BESTSELLER"],
//   ["Sakura Eye Mask", "Eye Care", 2500, "hyaluronic,serum", 7],
//   ["Mint Foot Lotion", "Body Care", 9580, "vitamin,serum", 5],
//   ["Glycolic Body Wash", "Body Wash", 41000, "skincare,bottle", 3],
//   ["Rhode Facial Ceramide", "Self-care Accessories", 76600, "rose,mist,spray", 15],

//   // Candles
//   ["Milk Hydrating Mask", "Masks & Treatments", 3500, "candle,amber", 14, "BESTSELLER"],
//   ["Hydrating Socks", "Bath & Body", 13500, "vanilla,candle", 17],
//   ["Collagen Lip Mask", "Lip Care", 12800, "lavender,candle", 11],
//   ["Fenty skin toner", "Toners", 79000, "sandalwood,candle", 8],
//   ["Collagen Eye Mask", "Eye Care", 2500, "votive,candle", 19],
//   ["Beauty of Joseon (Probiotic) ", "Self-care Accessories", 27000, "reed,diffuser", 9, "NEW"],

//   // Home Decor
//   ["Fenty  Beauty Lip gloss", "Lip Care", 35999, "ceramic,vase", 6, "THE EDIT"],
//   ["Dried Pampas Bundle", "Home Decor", 165000, "pampas,grass", 12],
//   ["Collagen gel mask", "Masks & Treatments", 25800, "linen,table,runner", 10],
//   ["Pore pad", "Masks & Treatments", 39000, "marble,tray", 8],
//   ["Perfume Oil", "Home Fragrance", 6500, "botanical,print,frame", 7],

//   // Throws & Linen
//   ["Fenty body wash", "Body Wash", 64000, "knit,throw,blanket", 6, "BESTSELLER"],
//   ["Sports Armband", "Accessories", 20000, "linen,pillow,bedroom", 12],
//   ["Keepsake boxes", "Home Decor", 36900, "velvet,cushion", 15],
//   ["Fenty beauty lig gloss", "Makeup & Beauty Accessories", 35999, "silk,sleep,mask", 20, "NEW"],
//   ["rhode cream", "Face Creams", 42500, "bath,towel,spa", 9],

//   // Tableware
//   ["Biodance Seakelp mask", "Masks & Treatments", 36900, "stoneware,plates", 7],
//   ["Pro-collagen cleansing balm", "Cleansers", 131794, "ceramic,mug,coffee", 16],
//     ["Biodance bio-collagen mask", "Masks & Treatments", 36900, "stoneware,plates", 7],
//   // ["Gold Cutlery Set", "Self-care Accessories", 28800, "gold,cutlery", 5, "THE EDIT"],
//   ["Round lab toner 100ml", "Toners", 23200, "crystal,glass,tumbler", 11],
//   ["Rhode lip gloss", "Lip Care", 49000, "teapot,tea,ceramic", 6],

//   // Self-care Basics
//   ["Baylis & Harding present boxes", "Accessories", 36900, "bath,tray,bamboo", 7],
//   ["Thrill seeker glassy gloss", "Makeup & Beauty Accessories", 22500, "jade,roller,skincare", 18],
//   // ["Silk Scrunchie Set", "Haircare & Accessories", 6200, "silk,scrunchie", 25, "NEW"],
//   ["Premium Incense cones ", "Self-care Accessories", 7800, "bath,salts,spa", 14],
//   ["Foot Scrub", "Bath & Body", 1000, "journal,notebook,pen", 13, "BESTSELLER"],

//   // Books
//   ["The Soft Edit Journal", "Books & Journals", 14990 , "journal,book", 24, "NEW"],
//   // ["Hair & body fragrance ", "Home Fragrance", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Whole body deodorant", "Bath & Body", 14900, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Hazel Cleanser", "Cleansers", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Mushy cleanser", "Cleansers", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Estrid Razor", "Self-care Accessories", 26500, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["L'occitane Hand balm (cream flavour)", "Body Care", 79880, "journal,notebook,pen", 13, "BESTSELLER"],
//     // ["Rhode Lip treatment", "Lip Care", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//       // ["Exfoliating Facial Towel ", "Bath & Body", 11000, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Disposable Bath Towel", "Bath & Body", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
//     // ["Bath Crystals", "Bath & Body", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
//       // ["Cottonelle", "Self-care Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Soy wax candle", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//     // ["Litbright Scented Candle", "Candles", 15300, "journal, notebook, pen", 13, "BESTSELLER"],
//   // ["Citronella Outdoor candle ", "Candles", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Citronella Bucket candle ", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],  
//   // ["Rose & Mysterious oud Scented candle", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Veyes natural aroma(Air Freshener) ", "Home Fragrance", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Flickering flame ", "Self-care Accessories", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Eyelash Adhesive", "Makeup & Beauty Accessories", 900, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Home & Styling Collection ", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Coconut, white amber, vanilla, sandalwoos scented candle", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Led Candle", "Candles", 12000, "journal,notebook,pen", 13, "BESTSELLER"], 
//   // ["Vanilla Caramel Scented candle ", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Grape essential oil ", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//     // ["AB Room spray ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Iced Violet Home Fragrance", "Home Fragrance", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Splenda Fragrance", "Home Fragrance", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Fragrant Disc", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Fenty body wash", "Body Wash", 64000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Double-sided tabletop mirror", "Home Decor", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Press-on nails-12 pieces", "Makeup & Beauty Accessories", 4200, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Disposable Bath Towel", "Bath & Body", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Twinings Strawberry & Raspberry Tea ", "Wellness & Pantry", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Finishing Bag", "Makeup & Beauty Accessories", 3900, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["8D-Eyelashes(A pair) ", "Makeup & Beauty Accessories",3000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Multi-function hanger with clips ", "Home Decor", 8700, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Loyd Cold Tea ", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Mokate Ice Frappe ", "Wellness & Pantry", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Neck Pillow (Large)", "Accessories", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
//     // ["Neck Pillow (Large)", "Accessories", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Splenda Zero-calorie sweetener ", "Wellness & Pantry", 26000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["La Dolce Vita Wall art ", "Home Decor", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Macrame wall mirror (big)", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Macrame wall mirror (big)", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Fannest cleaning cloth ", "Home Decor", 4950, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Soap savers ", "Home Decor", 5900, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Makeup Remover (Cleansing towlettes) ", "Cleansers", 14366, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Blossomakeup Eyeliner ", "Makeup & Beauty Accessories", 1800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Spa headband & wristband set ", "Haircare & Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Keratin hair care", "Haircare & Accessories", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Eco argan oil ", "Haircare & Accessories", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Eco olive oil ", "Haircare & Accessories", 8000, "journal,notebook,pen", 13, "BESTSELLER"],
//   [ "Professional hair comb", "Haircare & Accessories", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Conditioner hair cap", "Haircare & Accessories", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Hair-brush", "Haircare & Accessories", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Excellent houseware ", "Self-care Accessories", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Makeup / Pencil Pouch", "Makeup & Beauty Accessories", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Silky Bonnet", "Haircare & Accessories", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Edge cnontrol hair gel", "Haircare & Accessories", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Pimple patches", "Masks & Treatments", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
//     ["NuskiBell Bonnet", "Haircare & Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Lock-in setting spray", "Makeup & Beauty Accessories", 14300, "journal,notebook,pen", 13, "BESTSELLER"], 
//    ["Della vita knot headband ", "Haircare & Accessories", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Travel bottleset ", "Accessories", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Hair comb", "Haircare & Accessories", 6700, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Kingeyes makeup spray", "Makeup & Beauty Accessories", 1580, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Hair Ties", "Haircare & Accessories", 1500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Body scrub ", "Bath & Body", 2200, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash", "Body Wash", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["dishie serum", "Serums", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
//     ["Polythene bag", "Accessories", 2500, "terracotta,plant,pot", 12, "BESTSELLER"],
//       ["Grape essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Coconut essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//                 // ["Mango essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Honey peach essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Green lime oil", "Self-care Accessories", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Spa solace fragrance diffuser", "Home Fragrance", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Room Spray", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Mango peach essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["AB Fragrant Disc", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Miscellaneous", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kuxuan Fragrances - Vanilla Snake", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kuxuan Fragrances - Dream Lavender", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Scented candle (Love)", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Bougie parfume", "Home Fragrance", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Litbright Scented Candle white tea & wild mint", "Candles", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Serenity Candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Splendid Fragrance Diffuser  ", "Home Fragrance", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Serenity soy wax candle patissier  ", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kuxuan Fragrances- English Pearl Freesia", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Scented candles (Rose & Mysterious oud) ", "Candles", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Jewelry box", "Home Decor", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Citronella outdoor candle", "Candles", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Urban Home Fragrance", "Home Fragrance", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Mokate Gold premium coffee", "Wellness & Pantry", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
//                 ["Aroma Di Rogito Scented Candle ( Bestfriend)", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Mokate gold premium coffee 3 in 1", "Wellness & Pantry", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Rose wonderland fragranced diffuser ", "Home Fragrance", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Miscellaneous", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Scented Candle (Let's Misbehave) ", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Miscellaneous", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Loyd Warming Juicy Lemon ", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Miscellaneous", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         [" ", "Miscellaneous", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         [" Calabash candle  ", "Candles", 16900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Miscellaneous", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["AB Fragrant Disc ", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Loyd Plum & cinnamon", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Haute Home Fragrance", "Home Fragrance", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
//         [" ", "Miscellaneous", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Citronella candle wax 160g ", "Candles", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Room Spray AB (Marshmellow Rose) ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Cute Little Rose", "Home Fragrance", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Citronella candle wax 160g", "Candles", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Room Spray AB (Marshmellow Rose) ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["LED candle", "Candles", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Litbright Candle light Japanese quincel", "Candles", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
//                 ["Aroma Di Rogito Scented Candle (Peace) ", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Cute Little Rose", "Home Fragrance", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
//                 ["Cosmetic Box", "Home Decor", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
//                         ["Nature EAU NABATI Oil Diffuser", "Home Fragrance", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Cosmetic Box ", "Home Decor", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//                 ["Baby Seba med boy milk", "Candles", 15000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Seba med moisturising baby lotion", "Candles", 19000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin pigment perfector (daycare)", "Candles", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Seba med cleansing bar (small) ", "Candles", 7800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin pigment perfector (nightcare)", "Candles", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin moisturising body cream", "Candles", 32800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Madagascar centella", "Candles", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["L'occitane en provence shower oil (250ml) ", "Candles", 52500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Journal", "Candles", 15500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- He who promised is faithful", "Candles", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Power words", "Candles", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Home & styling collection", "Candles", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Majestic pure massage oil", "Candles", 28400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- How teens win", "Candles", 16550, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- 3-minute prayers for brave boys ", "Candles", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin hydra repair", "Candles", 28850, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Sketch book", "Candles", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Bible devotion for girls", "Candles", 14200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- How to win friends and influence people", "Candles", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Washi tape", "Candles", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["3- minute devotion for girls", "Candles", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Surrounded by liars", "Candles", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The praying woman's devotional", "Candles", 14600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- A Parent's Guide To Youtube ", "Candles", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dishie serum", "Candles", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Moments with God for men", "Candles", 13600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Biodeance refreshing sea mask", "Candles", 36900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["NLT Premium gift bible", "Candles", 25000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Venice Italy", "Candles", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Blackberry & bay premium incense sticks", "Candles", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Mushy face & body cleanser", "Candles", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Surrounded by bad bosses", "Candles", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Flickering flame", "Candles", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- 3-minute prayers for courageous girls", "Candles", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Bible devotion for boys", "Candles", 14200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Hidden Potentials", "Candles", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- One Minute Devotion For Girls", "Candles", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Finding  Me", "Candles", 30800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- A Parent's Guide To Pornography", "Candles", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Surrounded by idiots", "Candles", 18800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Medicube face brush", "Candles", 18930, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Acai berry bath crystals", "Candles", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Activelle Deodorant", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Raising the complete child", "Candles", 10700, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eyelash Adhesive", "Candles", 900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["The book- Capri Dolce Vita", "Candles", 12200, "journal,notebook,pen", 15, "BESTSELLER"],
//         ["Veyes Reed Diffuse", "Candles", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Women's devotional bible", "Candles", 29500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Marvis whitening mint", "Candles", 28000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Exfoliating facial towels", "Candles", 11000, "journal,notebook,pen", 13, "BESTSELLER"],

        
       


//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],




        
//         // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],





        










  


  
//       //  ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],




        










  



            



// ];

// const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
//   const id = i + 1;

//   return {
//     id: 100 + id,
//     name: r[0],
//     category: r[1],
//     price: r[2],
//     image: PRODUCT_IMAGES[i],
//     stock: r[4],
//     tag: r[5],
//     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
//     frequent: frequentIds.has(id),
//     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
//   };
// });

// export const COLLECTIONS = [
//   { name: "Accessories", slug: "accessories", kw: "accessories", blurb: "Useful little pieces for everyday living." },
//   { name: "Bath & Body", slug: "bath-body", kw: "bath,body care", blurb: "Comforting rituals for body, bath and beyond." },
//   { name: "Body Care", slug: "body-care", kw: "body care,skincare", blurb: "Nourishing care for skin from neck to toe." },
//   { name: "Body Wash", slug: "body-wash", kw: "body wash", blurb: "A fresh, thoughtful cleanse for every shower." },
//   { name: "Books & Journals", slug: "books-journals", kw: "book,journal", blurb: "A little inspiration for a softer everyday." },
//   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
//   { name: "Cleansers", slug: "cleansers", kw: "skincare,cleanser", blurb: "A fresh start for your daily skincare ritual." },
//   { name: "Eye Care", slug: "eye-care", kw: "eye care", blurb: "Delicate care for the eye area." },
//   { name: "Face Creams", slug: "face-creams", kw: "skincare,face cream", blurb: "Everyday comfort and hydration for your face." },
//   { name: "Haircare & Accessories", slug: "haircare-accessories", kw: "haircare", blurb: "Thoughtful essentials for your hair and styling rituals." },
//   { name: "Home Decor", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
//   { name: "Home Fragrance", slug: "home-fragrance", kw: "home fragrance,candle", blurb: "Scented touches for a softer atmosphere." },
//   { name: "Lip Care", slug: "lip-care", kw: "lip care", blurb: "Comfort and care for your lips." },
//   { name: "Makeup & Beauty Accessories", slug: "makeup-beauty-accessories", kw: "makeup,beauty", blurb: "Finishing touches for your beauty routine." },
//   { name: "Masks & Treatments", slug: "masks-treatments", kw: "skincare,face mask", blurb: "Targeted skincare moments for a little extra care." },
//   { name: "Miscellaneous", slug: "miscellaneous", kw: "self care,beauty", blurb: "A few lovely finds awaiting their perfect routine." },
//   { name: "Self-care Accessories", slug: "self-care-accessories", kw: "self care,beauty", blurb: "Small essentials for your everyday self-care." },
//   { name: "Serums", slug: "serums", kw: "skincare,serum", blurb: "Targeted care, thoughtful formulas." },
//   { name: "Sun Care", slug: "sun-care", kw: "sunscreen", blurb: "Daily protection for skin under the sun." },
//   { name: "Toners", slug: "toners", kw: "skincare,toner", blurb: "A refreshing step between cleansing and moisturising." },
//   { name: "Wellness & Pantry", slug: "wellness-pantry", kw: "tea,coffee", blurb: "Little comforts for your daily pause." },
// ].map((c, i) => ({
//   ...c,
//   image: img(c.kw, 300 + i, 800, 1000),
//   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// }));

// export const SHOP_BANNERS = [
//   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
//   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
//   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
//   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
//   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
//   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// ];

// // ---------------------------------------------------------------
// // LOVER VIDEOS
// // ---------------------------------------------------------------
// export type LoverVideo = {
//   id: number;
//   title: string;
//   product: string;
//   src: string;
//   sourceUrl: string;
//   duration: string;
//   muted: boolean;
//   loop: boolean;
//   playsInline: boolean;
// };

// export const LOVER_VIDEOS: LoverVideo[] = [
//   {
//     id: 1,
//     title: "Your morning glow ritual",
//     product: "The Daily Glow Serum",
//     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
//     duration: "3 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 2,
//     title: "A moment of deep hydration",
//     product: "Cloud Nine Moisturiser",
//     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
//     duration: "28 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 3,
//     title: "The soft skin ritual",
//     product: "Soft Focus Face Cream",
//     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
//     duration: "11 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 4,
//     title: "Slow evenings, warm light",
//     product: "Amber Dusk Candle",
//     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
//     duration: "Product ambience",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 5,
//     title: "A little green moment",
//     product: "Terracotta Bloom Plant Pot",
//     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
//     duration: "Skincare and plant styling",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 6,
//     title: "Everyday, carried beautifully",
//     product: "The Everyday Tote",
//     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
//     duration: "13 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 7,
//     title: "A softer view of home",
//     product: "Arch Standing Mirror",
//     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
//     duration: "22 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 8,
//     title: "Make room for softness",
//     product: "Cloud Knit Throw",
//     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
//     duration: "28 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 9,
//     title: "A bath-night reset",
//     product: "Bath Salts — Eucalyptus",
//     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
//     duration: "Product ambience",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 10,
//     title: "A little ritual, every day",
//     product: "Hydra Dew Serum",
//     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
//     duration: "12 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
// ];

// export const MARQUEE_ITEMS = [
//   "Pots",
//   "Bags",
//   "Mirrors",
//   "Creams",
//   "Serums",
//   "Candles",
//   "Books",
//   "Throws & Linen",
//   "Tableware",
//   "Self-care Basics",
// ];

// export const QUOTES = [
//   "It's literally The Soft Edit. Live beautifully.",
//   "Self-care is not selfish. It is how you refill your cup.",
//   "Make room for a softer kind of life.",
//   "Rest is a ritual, not a reward.",
//   "Be gentle with yourself. You are doing beautifully.",
//   "Small rituals, big glow.",
// ];

// export const ngn = (n: number) =>
//   new Intl.NumberFormat("en-NG", {
//     style: "currency",
//     currency: "NGN",
//     maximumFractionDigits: 0,
//   }).format(n);

// export const slugify = (s: string) =>
//   s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");



// // // // The Soft Edit — catalogue data.
// // // // Product images are imported from src/images (image01 - image54).
// // // // Replace any file in src/images with your own photo of the same name to update it.

// // // export type StoreProduct = {
// // //   id: number;
// // //   name: string;
// // //   category: string; // one of COLLECTIONS[].name
// // //   price: number; // Naira
// // //   image: string;
// // //   stock: number;
// // //   tag?: string;
// // //   bestSeller?: boolean;
// // //   frequent?: boolean;
// // //   blurb: string;
// // // };

// // // // ---------------------------------------------------------------
// // // // PRODUCT IMAGES — imported (54 total)
// // // // Put image01.jpg ... image54.jpg inside src/images/
// // // // If your files are .png or .webp, change the extension below.
// // // // ---------------------------------------------------------------
// // // import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// // // import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// // // import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// // // import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// // // import image05 from "../images/IMG-20261115-WA0017.jpg";
// // // import image06 from "../images/IMG-20261115-WA0018.jpg";
// // // import image07 from "../images/IMG-20261115-WA0019.jpg";
// // // import image08 from "../images/IMG-20261115-WA0020.jpg";
// // // import image09 from "../images/IMG-20261115-WA0021.jpg";

// // // import image10 from "../images/IMG-20261115-WA0022.jpg";
// // // import image11 from "../images/IMG-20261115-WA0023.jpg";
// // // import image12 from "../images/IMG-20261115-WA0024.jpg";
// // // import image13 from "../images/IMG-20261115-WA0025.jpg";
// // // import image14 from "../images/IMG-20261115-WA0026.jpg";
// // // import image15 from "../images/IMG-20261115-WA0027.jpg";
// // // import image16 from "../images/IMG-20261115-WA0028.jpg";
// // // import image17 from "../images/IMG-20261115-WA0029.jpg";
// // // import image18 from "../images/IMG-20261115-WA0030.jpg";
// // // import image19 from "../images/IMG-20261115-WA0031.jpg";
// // // import image20 from "../images/IMG-20261115-WA0032.jpg";
// // // import image21 from "../images/IMG-20261115-WA0033.jpg";
// // // import image22 from "../images/IMG-20261115-WA0034.jpg";
// // // import image23 from "../images/IMG-20261115-WA0035.jpg";
// // // import image24 from "../images/IMG-20261115-WA0036.jpg";
// // // import image25 from "../images/IMG-20261115-WA0037.jpg";
// // // import image26 from "../images/IMG-20261115-WA0038.jpg";
// // // import image27 from "../images/IMG-20261115-WA0039.jpg";
// // // import image28 from "../images/IMG-20261115-WA0040.jpg";
// // // import image29 from "../images/IMG-20261115-WA0041.jpg";
// // // import image30 from "../images/IMG-20261115-WA0042.jpg";
// // // import image31 from "../images/IMG-20261115-WA0043.jpg";
// // // import image32 from "../images/IMG-20261115-WA0044.jpg";
// // // import image33 from "../images/IMG-20261115-WA0045.jpg";
// // // import image34 from "../images/IMG-20261115-WA0046.jpg";
// // // import image35 from "../images/IMG-20261115-WA0047.jpg";
// // // import image36 from "../images/IMG-20261115-WA0048.jpg";
// // // import image37 from "../images/IMG-20261115-WA0049.jpg";
// // // import image38 from "../images/IMG-20261115-WA0050.jpg";
// // // import image39 from "../images/IMG-20261115-WA0051.jpg";
// // // import image40 from "../images/IMG-20261115-WA0052.jpg";
// // // import image41 from "../images/IMG-20261115-WA0053.jpg";
// // // import image42 from "../images/IMG-20261115-WA0054.jpg";
// // // import image43 from "../images/IMG-20261115-WA0055.jpg";
// // // import image44 from "../images/IMG-20261115-WA0056.jpg";
// // // import image45 from "../images/IMG-20261115-WA0057.jpg";
// // // import image46 from "../images/IMG-20261115-WA0058.jpg";
// // // import image47 from "../images/IMG-20261115-WA0059.jpg";
// // // import image48 from "../images/IMG-20261115-WA0060.jpg";
// // // import image49 from "../images/IMG-20261115-WA0061.jpg";
// // // import image50 from "../images/IMG-20261115-WA0062.jpg";
// // // import image51 from "../images/IMG-20261115-WA0063.jpg";
// // // import image52 from "../images/IMG-20261115-WA0064.jpg";
// // // import image53 from "../images/IMG-20261115-WA0065.jpg";
// // // import image54 from "../images/IMG-20261115-WA0068.jpg";
// // // import image55 from "../images/books.jpg"
// // // // Same order as the rows below: image01 = first product, image54 = last product.
// // // const PRODUCT_IMAGES: string[] = [
// // //   image01, image02, image03, image04, image05, image06, image07, image08, image09, image10,
// // //   image11, image12, image13, image14, image15, image16, image17, image18, image19, image20,
// // //   image21, image22, image23, image24, image25, image26, image27, image28, image29, image30,
// // //   image31, image32, image33, image34, image35, image36, image37, image38, image39, image40,
// // //   image41, image42, image43, image44, image45, image46, image47, image48, image49, image50,
// // //   image51, image52, image53, image54,image55
// // // ];

// // // // const img = (kw: string, id: number, w = 700, h = 880) =>
// // // //   `https://loremflickr.com/${w}/${h}/${kw}?lock=${id}`;

// // // // Still used for the collection cover images below (not the products).
// // // const img = (kw: string, id: number, w = 700, h = 880) => {
// // //   const photos: Record<string, string[]> = {
// // //     terracotta: [
// // //       "photo-1485955900006-10f4d324d411",
// // //       "photo-1416879595882-3373a0480b5b",
// // //     ],
// // //     ceramic: [
// // //       "photo-1578500494198-246f612d3b3d",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     stone: [
// // //       "photo-1578749556568-bc2c40e68b61",
// // //       "photo-1610701596007-11502861dcfa",
// // //     ],
// // //     rattan: [
// // //       "photo-1594818379496-da1e345b0ded",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     green: [
// // //       "photo-1485955900006-10f4d324d411",
// // //       "photo-1416879595882-3373a0480b5b",
// // //     ],
// // //     succulent: [
// // //       "photo-1501004318641-b39e6451bec6",
// // //       "photo-1485955900006-10f4d324d411",
// // //     ],
// // //     tote: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     handbag: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     mini: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     raffia: [
// // //       "photo-1590874103328-eac38a683ce7",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     clutch: [
// // //       "photo-1584917865442-de89df76afd3",
// // //       "photo-1590874103328-eac38a683ce7",
// // //     ],
// // //     canvas: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1584917865442-de89df76afd3",
// // //     ],
// // //     arch: [
// // //       "photo-1618221195710-dd6b41faaea6",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     round: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     wall: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     vanity: [
// // //       "photo-1618221195710-dd6b41faaea6",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     cream: [
// // //       "photo-1556228720-195a672e8a03",
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //     ],
// // //     moisturizer: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //     shea: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     night: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     hand: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     sunscreen: [
// // //       "photo-1556228720-195a672e8a03",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     serum: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //     ],
// // //     hyaluronic: [
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //     vitamin: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     skincare: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     rose: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     candle: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     amber: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     vanilla: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     lavender: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     sandalwood: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     votive: [
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //       "photo-1603006905003-be475563bc59",
// // //     ],
// // //     reed: [
// // //       "photo-1603006905003-be475563bc59",
// // //       "photo-1602874801007-bd458bb1b8b6",
// // //     ],
// // //     home: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     pampas: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     linen: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     marble: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     botanical: [
// // //       "photo-1497250681960-ef046c08a56e",
// // //       "photo-1485955900006-10f4d324d411",
// // //     ],
// // //     knit: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     pillow: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     velvet: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     silk: [
// // //       "photo-1616486338812-3dadae4b4ace",
// // //       "photo-1618221195710-dd6b41faaea6",
// // //     ],
// // //     bath: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556228720-195a672e8a03",
// // //     ],
// // //     stoneware: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     glazed: [
// // //       "photo-1578749556568-bc2c40e68b61",
// // //       "photo-1490312278390-ab64016e0aa9",
// // //     ],
// // //     gold: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     crystal: [
// // //       "photo-1490312278390-ab64016e0aa9",
// // //       "photo-1578749556568-bc2c40e68b61",
// // //     ],
// // //     bamboo: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1616486338812-3dadae4b4ace",
// // //     ],
// // //     jade: [
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //       "photo-1608248543803-ba4f8c70ae0b",
// // //     ],
// // //     journal: [
// // //       "photo-1544816155-12df9643f363",
// // //       "photo-1455390582262-044cdead277a",
// // //     ],
// // //     spa: [
// // //       "photo-1601049541289-9b1b7bbbfe19",
// // //       "photo-1556229010-6c3f2c9ca5f8",
// // //     ],
// // //   };

// // //   const keyword = kw.split(",")[0].trim().toLowerCase();
// // //   const options = photos[keyword] ?? photos.home;
// // //   const photoId = options[(id - 1) % options.length];

// // //   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// // // };


// // // type Row = [string, string, number, string, number, string?];

// // // const rows: Row[] = [
// // //   // Pots
// // //   ["Polythene bag", "Masks", 5000, "terracotta,plant,pot", 12, "BESTSELLER"],
// // //   ["Stylpro Wavelength Masks", "Pots", 24700, "ceramic,planter", 9],
// // //   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
// // //   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
// // //   ["L'occitane cream", "Cream", 25400, "green,ceramic,vase", 6, "NEW"],
// // //   ["Byoma Hydrating Toner", "Toner", 22500, "succulent,pot", 18],
// // //   // Bags
// // //   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
// // //   ["Ex-callus Exfoliating Socks", "Bags", 22000, "handbag,fashion", 5],
// // //   ["Round-lab Toner", "Bags", 29800, "mini,handbag", 10],
// // //   ["Collagen Jelly Cream", "Bags", 27500, "raffia,bag", 11, "NEW"],
// // //   ["Exfoliating Toner", "Bags", 21500, "clutch,bag", 7],
// // //   ["Foot Cream", "Creams", 12800, "canvas,tote,bag", 20],
// // //   // Mirrors
// // //   ["Fenty Body Wash", "Mirrors", 28000, "arch,mirror,interior", 4, "THE EDIT"],
// // //   ["Dr. Sam's Cleanser", "Mirrors", 36500, "round,mirror,gold", 6],
// // //   ["Naturium Body Wash", "Mirrors", 35000, "wall,mirror,decor", 5],
// // //   ["Rose Toes Footmask", "Mirrors", 11500, "vanity,mirror,makeup", 16],
// // //   ["Cerave Foaming Cleanser", "Mirrors", 42000, "rattan,mirror", 3],
// // //   // Creams
// // //   ["Dove Moisturizing Cream", "Creams", 27500, "face,cream,jar", 5, "BESTSELLER"],
// // //   ["Vitamin C glowing mask", "Creams", 16000, "moisturizer,cream", 9],
// // //   ["The Round lab toner", "Creams", 14500, "shea,butter,skincare", 13],
// // //   ["Lip Mask", "Creams", 19800, "night,cream,skincare", 6],
// // //   ["Velvet Hand Cream", "Creams", 7800, "hand,cream", 22],
// // //   ["Daily Veil SPF 50", "Creams", 15500, "sunscreen,skincare", 10, "NEW"],
// // //   // Serums
// // //   ["The Daily Glow Serum", "Serums", 14000, "serum,dropper", 4, "BESTSELLER"],
// // //   ["Hydra Dew Serum", "Serums", 15200, "hyaluronic,serum", 7],
// // //   ["Vitamin C Radiance Drops", "Serums", 16800, "vitamin,serum", 5],
// // //   ["Overnight Repair Elixir", "Serums", 21000, "skincare,bottle", 3],
// // //   ["Rose Petal Face Mist", "Serums", 9500, "rose,mist,spray", 15],
// // //   // Candles
// // //   ["Amber Dusk Candle", "Candles", 13500, "candle,amber", 14, "BESTSELLER"],
// // //   ["Vanilla Cloud Candle", "Candles", 12500, "vanilla,candle", 17],
// // //   ["Lavender Hour Candle", "Candles", 12800, "lavender,candle", 11],
// // //   ["Sandalwood Glow Candle", "Candles", 14800, "sandalwood,candle", 8],
// // //   ["Mini Votive Trio", "Candles", 8200, "votive,candle", 19],
// // //   ["Reed Diffuser — Soft Linen", "Candles", 16500, "reed,diffuser", 9, "NEW"],
// // //   // Home Decor
// // //   ["Sculpted Ceramic Vase", "Books", 24500, "ceramic,vase", 6, "THE EDIT"],
// // //   ["Dried Pampas Bundle", "Books", 9800, "pampas,grass", 12],
// // //   ["Linen Table Runner", "Books", 11800, "linen,table,runner", 10],
// // //   ["Marble Trinket Tray", "Books", 14200, "marble,tray", 8],
// // //   ["Framed Botanical Print", "Books", 19500, "botanical,print,frame", 7],
// // //   // Throws & Linen
// // //   ["Cloud Knit Throw", "Throws & Linen", 38500, "knit,throw,blanket", 6, "BESTSELLER"],
// // //   ["Pure Linen Pillowcase Pair", "Throws & Linen", 18500, "linen,pillow,bedroom", 12],
// // //   ["Velvet Cushion Cover", "Throws & Linen", 11200, "velvet,cushion", 15],
// // //   ["Silk Sleep Eye Mask", "Throws & Linen", 8800, "silk,sleep,mask", 20, "NEW"],
// // //   ["Waffle Bath Towel Set", "Throws & Linen", 26500, "bath,towel,spa", 9],
// // //   // Tableware
// // //   ["Stoneware Dinner Plate Set", "Tableware", 32500, "stoneware,plates", 7],
// // //   ["Glazed Coffee Mug Duo", "Tableware", 10500, "ceramic,mug,coffee", 16],
// // //   ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
// // //   ["Crystal Tumbler Pair", "Tableware", 13800, "crystal,glass,tumbler", 11],
// // //   ["Ceramic Teapot & Cups", "Tableware", 24800, "teapot,tea,ceramic", 6],
// // //   // Self-care Basics
// // //   ["Bamboo Bath Tray", "Self-care Basics", 19800, "bath,tray,bamboo", 7],
// // //   ["Jade Face Roller", "Self-care Basics", 7800, "jade,roller,skincare", 18],
// // //   ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
// // //   ["Bath Salts — Eucalyptus", "Self-care Basics", 8800, "bath,salts,spa", 14],
// // //   ["Journal & Pen Gift Set", "Self-care Basics", 12500, "journal,notebook,pen", 13, "BESTSELLER"],
// // // ];

// // // const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// // // const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// // // export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
// // //   const id = i + 1;
// // //   return {
// // //     id: 100 + id, // offset so it never clashes with the 4 original demo products
// // //     name: r[0],
// // //     category: r[1],
// // //     price: r[2],
// // //     image: PRODUCT_IMAGES[i], // imported image01 - image54
// // //     stock: r[4],
// // //     tag: r[5],
// // //     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
// // //     frequent: frequentIds.has(id),
// // //     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
// // //   };
// // // });

// // // export const COLLECTIONS = [
// // //   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
// // //   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
// // //   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
// // //   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
// // //   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
// // //   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
// // //   { name: "Books", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
// // //   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
// // //   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
// // //   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// // // ].map((c, i) => ({
// // //   ...c,
// // //   image: img(c.kw, 300 + i, 800, 1000),
// // //   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// // // }));

// // // export const SHOP_BANNERS = [
// // //   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
// // //   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
// // //   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
// // //   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
// // //   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
// // //   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// // // ];

// // // // export const LOVER_VIDEOS = [
// // // //   { id: 1, title: "Morning glow routine", product: "The Daily Glow Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
// // // //   { id: 2, title: "Candle-lit evenings", product: "Amber Dusk Candle", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
// // // //   { id: 3, title: "Styling my corner", product: "Terracotta Bloom Plant Pot", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
// // // //   { id: 4, title: "Out the door with my tote", product: "The Everyday Tote", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
// // // //   { id: 5, title: "Mirror check", product: "Arch Standing Mirror", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
// // // //   { id: 6, title: "Night cream, night ritual", product: "Silk Night Cream", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
// // // //   { id: 7, title: "Sunday throw season", product: "Cloud Knit Throw", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
// // // //   { id: 8, title: "Setting the table", product: "Stoneware Dinner Plate Set", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
// // // //   { id: 9, title: "Bath-night basics", product: "Bath Salts — Eucalyptus", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" },
// // // //   { id: 10, title: "Hydrate and go", product: "Hydra Dew Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
// // // // ];


// // // export type LoverVideo = {
// // //   id: number;
// // //   title: string;
// // //   product: string;
// // //   src: string;
// // //   sourceUrl: string;
// // //   duration: string;
// // //   muted: boolean;
// // //   loop: boolean;
// // //   playsInline: boolean;
// // // };


// // // export const LOVER_VIDEOS: LoverVideo[] = [
// // //   {
// // //     id: 1,
// // //     title: "Your morning glow ritual",
// // //     product: "The Daily Glow Serum",
// // //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// // //     duration: "3 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 2,
// // //     title: "A moment of deep hydration",
// // //     product: "Cloud Nine Moisturiser",
// // //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// // //     duration: "28 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 3,
// // //     title: "The soft skin ritual",
// // //     product: "Soft Focus Face Cream",
// // //     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
// // //     duration: "11 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 4,
// // //     title: "Slow evenings, warm light",
// // //     product: "Amber Dusk Candle",
// // //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// // //     duration: "Product ambience",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 5,
// // //     title: "A little green moment",
// // //     product: "Terracotta Bloom Plant Pot",
// // //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// // //     duration: "Skincare and plant styling",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 6,
// // //     title: "Everyday, carried beautifully",
// // //     product: "The Everyday Tote",
// // //     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
// // //     duration: "13 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 7,
// // //     title: "A softer view of home",
// // //     product: "Arch Standing Mirror",
// // //     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
// // //     duration: "22 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 8,
// // //     title: "Make room for softness",
// // //     product: "Cloud Knit Throw",
// // //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// // //     duration: "28 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 9,
// // //     title: "A bath-night reset",
// // //     product: "Bath Salts — Eucalyptus",
// // //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// // //     duration: "Product ambience",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // //   {
// // //     id: 10,
// // //     title: "A little ritual, every day",
// // //     product: "Hydra Dew Serum",
// // //     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
// // //     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
// // //     duration: "12 seconds",
// // //     muted: true,
// // //     loop: true,
// // //     playsInline: true,
// // //   },
// // // ];

// // // export const MARQUEE_ITEMS = [
// // //   "Pots", "Bags", "Mirrors", "Creams", "Serums", "Candles", "Books",
// // //   "Throws & Linen", "Tableware", "Self-care Basics",
// // // ];

// // // export const QUOTES = [
// // //   "It's literally The Soft Edit. Live beautifully.",
// // //   "Self-care is not selfish. It is how you refill your cup.",
// // //   "Make room for a softer kind of life.",
// // //   "Rest is a ritual, not a reward.",
// // //   "Be gentle with yourself. You are doing beautifully.",
// // //   "Small rituals, big glow.",
// // // ];

// // // export const ngn = (n: number) =>
// // //   new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);

// // // export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");


// // // The Soft Edit — catalogue data.
// // // Product images are imported from src/images (image01 - image55).
// // // Replace any file in src/images with your own photo of the same name to update it.

// // export type StoreProduct = {
// //   id: number;
// //   name: string;
// //   category: string;
// //   price: number;
// //   image: string;
// //   stock: number;
// //   tag?: string;
// //   bestSeller?: boolean;
// //   frequent?: boolean;
// //   blurb: string;
// // };

// // // ---------------------------------------------------------------
// // // PRODUCT IMAGES — imported (55 total)
// // // Put image01.jpg ... image54.jpg and books.jpg inside src/images/
// // // ---------------------------------------------------------------
// // import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// // import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// // import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// // import image05 from "../images/IMG-20261115-WA0017.jpg";
// // import image06 from "../images/IMG-20261115-WA0018.jpg";
// // import image07 from "../images/IMG-20261115-WA0019.jpg";
// // import image08 from "../images/IMG-20261115-WA0020.jpg";
// // import image09 from "../images/IMG-20261115-WA0021.jpg";

// // import image10 from "../images/IMG-20261115-WA0022.jpg";
// // import image11 from "../images/IMG-20261115-WA0023.jpg";
// // import image12 from "../images/IMG-20261115-WA0024.jpg";
// // import image13 from "../images/IMG-20261115-WA0025.jpg";
// // import image14 from "../images/IMG-20261115-WA0026.jpg";
// // import image15 from "../images/IMG-20261115-WA0027.jpg";
// // import image16 from "../images/IMG-20261115-WA0028.jpg";
// // import image17 from "../images/IMG-20261115-WA0029.jpg";
// // import image18 from "../images/IMG-20261115-WA0030(1).jpg";
// // import image19 from "../images/IMG-20261115-WA0031.jpg";
// // import image20 from "../images/IMG-20261115-WA0032.jpg";
// // import image21 from "../images/IMG-20261115-WA0033.jpg";
// // import image22 from "../images/IMG-20261115-WA0034.jpg";
// // import image23 from "../images/IMG-20261115-WA0035.jpg";
// // import image24 from "../images/IMG-20261115-WA0036.jpg";
// // import image25 from "../images/IMG-20261115-WA0037.jpg";
// // import image26 from "../images/IMG-20261115-WA0038.jpg";
// // import image27 from "../images/IMG-20261115-WA0039.jpg";
// // import image28 from "../images/IMG-20261115-WA0040.jpg";
// // import image29 from "../images/IMG-20261115-WA0041.jpg";
// // import image30 from "../images/IMG-20261115-WA0042.jpg";
// // import image31 from "../images/IMG-20261115-WA0043.jpg";
// // import image32 from "../images/IMG-20261115-WA0044.jpg";
// // import image33 from "../images/IMG-20261115-WA0045.jpg";
// // import image34 from "../images/IMG-20261115-WA0046.jpg";
// // import image35 from "../images/IMG-20261115-WA0047.jpg";
// // import image36 from "../images/IMG-20261115-WA0048.jpg";
// // import image37 from "../images/IMG-20261115-WA0049.jpg";
// // import image38 from "../images/IMG-20261115-WA0050.jpg";
// // import image39 from "../images/IMG-20261115-WA0051.jpg";
// // import image40 from "../images/IMG-20261115-WA0052.jpg";
// // import image41 from "../images/IMG-20261115-WA0053.jpg";
// // import image42 from "../images/IMG-20261115-WA0054.jpg";
// // import image43 from "../images/IMG-20261115-WA0055.jpg";
// // import image44 from "../images/IMG-20261115-WA0056.jpg";
// // import image45 from "../images/IMG-20261115-WA0057.jpg";
// // import image46 from "../images/IMG-20261115-WA0058.jpg";
// // import image47 from "../images/IMG-20261115-WA0059.jpg";
// // import image48 from "../images/IMG-20261115-WA0060.jpg";
// // import image49 from "../images/IMG-20261115-WA0061.jpg";
// // import image50 from "../images/IMG-20261115-WA0062.jpg";
// // import image51 from "../images/IMG-20261115-WA0063.jpg";
// // // import image52 from "../images/IMG-20261115-WA0064.jpg";
// // import image53 from "../images/IMG-20261115-WA0065.jpg";
// // import image54 from "../images/IMG-20261115-WA0068.jpg";
// // import image55 from "../images/books.jpg";
// // // import image56 from "../images/IMG-20261117-WA0004.jpg";
// // // import image57 from "../images/IMG-20261117-WA0008.jpg";
// // // import image58 from "../images/IMG-20261117-WA0011.jpg";
// // import image59 from "../images/IMG-20261117-WA0014.jpg";
// // // import image60 from "../images/IMG-20261117-WA0016.jpg";
// // import image61 from "../images/IMG-20261117-WA0020.jpg";
// // import image62 from "../images/IMG-20261117-WA0022.jpg";
// // import image63 from "../images/IMG-20261117-WA0025.jpg";
// // // import image64 from "../images/IMG-20261117-WA0028.jpg";
// // // import image65 from "../images/IMG-20261117-WA0029.jpg";
// // import image66 from "../images/IMG-20261117-WA0032.jpg";
// // // import image67 from "../images/IMG-20261117-WA0038.jpg";
// // import image68 from "../images/IMG-20261117-WA0041.jpg";
// // import image69 from "../images/IMG-20261117-WA0044.jpg";
// // import image202 from "../images/IMG-20261117-WA0047.jpg";
// // // import image71 from "../images/IMG-20261117-WA0051.jpg";
// // // import image72 from "../images/IMG-20261117-WA0054.jpg";
// // // import image73 from "../images/IMG-20261118-WA0001.jpg";
// // // import image74 from "../images/IMG-20261118-WA0002.jpg";
// // import image75 from "../images/IMG-20261118-WA0005.jpg";
// // // import image76 from "../images/IMG-20261118-WA0010.jpg";
// // // import image77 from "../images/IMG-20261118-WA0015.jpg";
// // // import image78 from "../images/IMG-20261118-WA0016.jpg";
// // // import image79 from "../images/IMG-20261120-WA0018.jpg";
// // // import image80 from "../images/IMG-20261120-WA0021.jpg";
// // // import image81 from "../images/IMG-20261120-WA0027.jpg";
// // // import image82 from "../images/IMG-20261121-WA0002.jpg";
// // // import image83 from "../images/IMG-20261121-WA0005.jpg";
// // // import image84 from "../images/IMG-20261121-WA0011.jpg";
// // // import image85 from "../images/IMG-20261121-WA0014.jpg";
// // // import image86 from "../images/IMG-20261121-WA0023.jpg";
// // // import image87 from "../images/IMG-20261121-WA0029.jpg";
// // // import image88 from "../images/IMG-20261121-WA0032.jpg";
// // // import image89 from "../images/IMG-20261121-WA0050.jpg";
// // import image90 from "../images/IMG-20261121-WA0055.jpg";
// // // import image91 from "../images/IMG-20261121-WA0056.jpg";
// // // import image92 from "../images/IMG-20261121-WA0058.jpg";
// // // import image93 from "../images/IMG-20261121-WA0059.jpg";
// // import image94 from "../images/IMG-20261121-WA0060.jpg";
// // // import image95 from "../images/IMG-20261121-WA0061.jpg";
// // import image97 from "../images/IMG-20261121-WA0064.jpg";
// // import image98 from "../images/IMG-20261124-WA0147.jpg";
// // import image99 from "../images/IMG-20261121-WA0070.jpg";
// // import image100 from "../images/IMG-20261121-WA0073.jpg";
// // import image101 from "../images/IMG-20261121-WA0076.jpg";
// // import image102 from "../images/IMG-20261121-WA0079.jpg";
// // import image103 from "../images/IMG-20261121-WA0080.jpg";
// // import image104 from "../images/IMG-20261121-WA0089.jpg";
// // import image105 from "../images/IMG-20261121-WA0090.jpg";
// // import image106 from "../images/IMG-20261121-WA0093.jpg";
// // // import image107 from "../images/IMG-20261121-WA0094.jpg";
// // import image108 from "../images/IMG-20261121-WA0097.jpg";
// // import image109 from "../images/IMG-20261121-WA0100.jpg";
// // import image110 from "../images/IMG-20261121-WA0105.jpg";
// // import image111 from "../images/IMG-20261121-WA0106.jpg";
// // import image112 from "../images/IMG-20261121-WA0109.jpg";
// // import image113 from "../images/IMG-20261121-WA0112.jpg";
// // import image114 from "../images/IMG-20261121-WA0115.jpg";
// // // import image115 from "../images/IMG-20261121-WA0118.jpg";
// // // import image116 from "../images/IMG-20261121-WA0119.jpg";
// // // import image119 from "../images/IMG-20261121-WA0120.jpg";
// // // import image120 from "../images/IMG-20261121-WA0121.jpg";
// // // import image121 from "../images/IMG-20261121-WA0122.jpg";
// // // import image122 from "../images/IMG-20261121-WA0123.jpg";
// // // import image123 from "../images/IMG-20261121-WA0124.jpg";
// // // import image124 from "../images/IMG-20261121-WA0125.jpg";
// // // import image125 from "../images/IMG-20261121-WA0126.jpg";
// // // import image126 from "../images/IMG-20261121-WA0127.jpg";
// // // import image127 from "../images/IMG-20261121-WA0128.jpg";
// // // import image128 from "../images/IMG-20261121-WA0131.jpg";
// // // import image129 from "../images/IMG-20261121-WA0134.jpg";
// // // import image130 from "../images/IMG-20261121-WA0137.jpg";
// // import image131 from "../images/IMG-20261121-WA0140.jpg";
// // // import image132 from "../images/IMG-20261121-WA0143.jpg";
// // // import image133 from "../images/IMG-20261121-WA0146.jpg";
// // // import image134 from "../images/IMG-20261121-WA0149.jpg";
// // // import image135 from "../images/IMG-20261121-WA0152.jpg";
// // // import image136 from "../images/IMG-20261121-WA0155.jpg";
// // // import image137 from "../images/IMG-20261121-WA0158.jpg";
// // // import image138 from "../images/IMG-20261121-WA0161.jpg";
// // // import image139 from "../images/IMG-20261121-WA0164.jpg";
// // // import image140 from "../images/IMG-20261121-WA0167.jpg";
// // // import image141 from "../images/IMG-20261121-WA0170.jpg";
// // // import image142 from "../images/IMG-20261121-WA0173.jpg";
// // // import image143 from "../images/IMG-20261121-WA0176.jpg";
// // // import image144 from "../images/IMG-20261121-WA0179.jpg";
// // // import image145 from "../images/IMG-20261121-WA0182.jpg";
// // // import image146 from "../images/IMG-20261121-WA0185.jpg";
// // import image147 from "../images/IMG-20261123-WA0026(1).jpg";
// // import image148 from "../images/IMG-20261123-WA0027.jpg";
// // import image149 from "../images/IMG-20261123-WA0031.jpg";
// // import image150 from "../images/IMG-20261123-WA0038(1).jpg";
// // import image151 from "../images/IMG-20261123-WA0039(1).jpg";
// // import image152 from "../images/IMG-20261123-WA0040(1).jpg";
// // import image153 from "../images/IMG-20261123-WA0041(1).jpg";
// // import image154 from "../images/IMG-20261124-WA0001(1).jpg";
// // // import image155 from "../images/IMG-20261124-WA0002(1).jpg";
// // import image156 from "../images/IMG-20261124-WA0002(1).jpg";
// // import image157 from "../images/IMG-20261124-WA0003(1).jpg";
// // import image159 from "../images/IMG-20261124-WA0005(1).jpg";
// // import image158 from "../images/IMG-20261124-WA0004(1).jpg";
// // import image160 from "../images/IMG-20261124-WA0006(1).jpg";
// // import image161 from "../images/IMG-20261124-WA0007(2).jpg";
// // import image301 from "../images/IMG-20261124-WA0007(2).jpg";
// // import image162 from "../images/IMG-20261124-WA0008(1).jpg";
// // import image163 from "../images/IMG-20261124-WA0009(1).jpg";
// // import image164 from "../images/IMG-20261124-WA0010(1).jpg";
// // import image165 from "../images/IMG-20261124-WA0011(1).jpg";
// // import image166 from "../images/IMG-20261124-WA0012(1).jpg";
// // import image167 from "../images/IMG-20261124-WA0013(1).jpg";
// // import image168 from "../images/IMG-20261124-WA0014(1).jpg";
// // import image169 from "../images/IMG-20261124-WA0015(1).jpg";
// // import image170 from "../images/IMG-20261124-WA0016(1).jpg";
// // import image171 from "../images/IMG-20261124-WA0017(1).jpg";
// // import image172 from "../images/IMG-20261124-WA0018(1).jpg";
// // import image173 from "../images/IMG-20261124-WA0019(1).jpg";
// // import image174 from "../images/IMG-20261124-WA0020(1).jpg";
// // import image175 from "../images/IMG-20261124-WA0021(1).jpg";
// // import image176 from "../images/IMG-20261124-WA0022(1).jpg";
// // import image177 from "../images/IMG-20261124-WA0023(1).jpg";
// // import image178 from "../images/IMG-20261124-WA0024(1).jpg";
// // import image179 from "../images/IMG-20261124-WA0025(1).jpg";
// // import image180 from "../images/IMG-20261124-WA0026.jpg";
// // import image181 from "../images/IMG-20261124-WA0027(1).jpg";
// // import image182 from "../images/IMG-20261124-WA0028(1).jpg";
// // import image183 from "../images/IMG-20261124-WA0029(1).jpg";
// // import image184 from "../images/IMG-20261124-WA0030(1).jpg";
// // import image185 from "../images/IMG-20261124-WA0031(1).jpg";
// // // import image186 from "../images/IMG-20261124-WA0032.jpg";
// // // import image187 from "../images/IMG-20261124-WA0033.jpg";
// // // import image188 from "../images/IMG-20261124-WA0034.jpg";
// // // import image189 from "../images/IMG-20261124-WA0035.jpg";
// // // import image190 from "../images/IMG-20261124-WA0036.jpg";
// // // import image191 from "../images/IMG-20261124-WA0037.jpg";
// // // import image192 from "../images/IMG-20261124-WA0038.jpg";
// // // import image193 from "../images/IMG-20261124-WA0039.jpg";
// // // import image194 from "../images/IMG-20261124-WA0040.jpg";
// // // import image195 from "../images/IMG-20261124-WA0041.jpg";
// // // import image196 from "../images/IMG-20261124-WA0042.jpg";
// // // import image197 from "../images/IMG-20261124-WA0043.jpg";
// // // import image198 from "../images/IMG-20261124-WA0044.jpg";
// // // import image199 from "../images/IMG-20261124-WA0045.jpg";
// // // import image200 from "../images/IMG-20261124-WA0046.jpg";
// // // import image201 from "../images/IMG-20261124-WA0047.jpg";
// // import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// // import image203 from "../images/IMG-20261124-WA0149.jpg";
// // import image204 from "../images/IMG-20261124-WA0150.jpg";
// // import image205 from "../images/IMG-20261124-WA0151.jpg";
// // // import image206 from "../images/IMG-20261124-WA0152.jpg";
// // import image207 from "../images/IMG-20261124-WA0153.jpg";
// // import image208 from "../images/IMG-20261124-WA0154.jpg";
// // import image209 from "../images/IMG-20261124-WA0155.jpg";
// // import image210 from "../images/IMG-20261124-WA0156.jpg";
// // import image211 from "../images/IMG-20261124-WA0157.jpg";
// // import image212 from "../images/IMG-20261124-WA0158.jpg";
// // import image213 from "../images/IMG-20261124-WA0159.jpg";
// // import image214 from "../images/IMG-20261124-WA0160.jpg";
// // import image215 from "../images/IMG-20261124-WA0161.jpg";
// // import image216 from "../images/IMG-20261124-WA0162.jpg";
// // import image217 from "../images/IMG-20261124-WA0163.jpg";
// // import image218 from "../images/IMG-20261124-WA0164.jpg";
// // import image219 from "../images/IMG-20261124-WA0165.jpg";
// // import image220 from "../images/IMG-20261124-WA0166.jpg";
// // import image221 from "../images/IMG-20261124-WA0167.jpg";
// // import image222 from "../images/IMG-20261124-WA0168.jpg";
// // import image223 from "../images/IMG-20261124-WA0169.jpg";
// // import image224 from "../images/IMG-20261124-WA0170.jpg";
// // import image225 from "../images/IMG-20261124-WA0171.jpg";
// // import image226 from "../images/IMG-20261124-WA0172.jpg";
// // import image227 from "../images/IMG-20261124-WA0173.jpg";
// // import image228 from "../images/IMG-20261124-WA0174.jpg";
// // import image229 from "../images/IMG-20261124-WA0175.jpg";
// // import image230 from "../images/IMG-20261124-WA0176.jpg";
// // import image231 from "../images/IMG-20261124-WA0177.jpg";
// // import image232 from "../images/IMG-20261124-WA0178.jpg";
// // import image233 from "../images/IMG-20261124-WA0179.jpg";
// // import image234 from "../images/IMG-20261124-WA0180.jpg";
// // import image235 from "../images/IMG-20261124-WA0181.jpg";
// // import image236 from "../images/IMG-20261124-WA0182.jpg";
// // import image237 from "../images/IMG-20261124-WA0183.jpg";
// // import image238 from "../images/IMG-20261124-WA0184.jpg";
// // import image239 from "../images/IMG-20261124-WA0185.jpg";
// // import image240 from "../images/IMG-20261124-WA0186.jpg";
// // import image241 from "../images/IMG-20261124-WA0187.jpg";
// // import image242 from "../images/IMG-20261124-WA0188.jpg";
// // import image243 from "../images/IMG-20261124-WA0189.jpg";
// // import image244 from "../images/IMG-20261124-WA0190.jpg";
// // import image245 from "../images/IMG-20261124-WA0191.jpg";
// // import image246 from "../images/IMG-20261124-WA0192.jpg";
// // import image247 from "../images/IMG-20261124-WA0193.jpg";
// // import image248 from "../images/IMG-20261124-WA0194.jpg";
// // import image249 from "../images/IMG-20261124-WA0195.jpg";
// // import image250 from "../images/IMG-20261124-WA0196.jpg";
// // import image251 from "../images/IMG-20261124-WA0197.jpg";
// // import image252 from "../images/IMG-20261124-WA0198.jpg";
// // import image253 from "../images/IMG-20261124-WA0199.jpg";
// // import image254 from "../images/IMG-20261124-WA0200.jpg";
// // import image255 from "../images/IMG-20261130-WA0063.jpg"
// // import image256 from "../images/IMG-20261130-WA0064.jpg"
// // import image257 from "../images/IMG-20261130-WA0065.jpg"
// // import image258 from "../images/IMG-20261130-WA0066.jpg"
// // import image259 from "../images/IMG-20261130-WA0067.jpg"
// // import image260 from "../images/IMG-20261130-WA0068.jpg"
// // // import image261 from "../images/IMG-20261130-WA0069.jpg"
// // // import image262 from "../images/IMG-20261130-WA0070.jpg"
// // import image263 from "../images/IMG-20261130-WA0071.jpg"
// // import image264 from "../images/IMG-20261130-WA0072.jpg"
// // import image265 from "../images/IMG-20261130-WA0073.jpg"
// // import image266 from "../images/IMG-20261130-WA0074.jpg"
// // import image267 from "../images/IMG-20261130-WA0075.jpg"
// // import image268 from "../images/IMG-20261130-WA0076.jpg"
// // import image269 from "../images/IMG-20261130-WA0077.jpg"
// // import image270 from "../images/IMG-20261130-WA0078.jpg"
// // import image271 from "../images/IMG-20261130-WA0079.jpg"
// // import image272 from "../images/IMG-20261130-WA0080.jpg"
// // import image273 from "../images/IMG-20261130-WA0081.jpg"
// // import image274 from "../images/IMG-20261130-WA0082.jpg"
// // import image275 from "../images/IMG-20261130-WA0083.jpg"
// // import image276 from "../images/IMG-20261130-WA0084.jpg"
// // import image277 from "../images/IMG-20261130-WA0085.jpg"
// // import image278 from "../images/IMG-20261130-WA0086.jpg"
// // import image279 from "../images/IMG-20261130-WA0087.jpg"
// // import image280 from "../images/IMG-20261130-WA0088.jpg"
// // import image281 from "../images/IMG-20261130-WA0089.jpg"
// // import image282 from "../images/IMG-20261130-WA0090.jpg"
// // import image283 from "../images/IMG-20261130-WA0091.jpg"
// // import image284 from "../images/IMG-20261130-WA0092.jpg"
// // import image285 from "../images/IMG-20261130-WA0093.jpg"
// // import image286 from "../images/IMG-20261130-WA0094.jpg"
// // import image287 from "../images/IMG-20261130-WA0095.jpg"
// // import image288 from "../images/IMG-20261130-WA0096.jpg"
// // import image289 from "../images/IMG-20261130-WA0097.jpg"
// // import image290 from "../images/IMG-20261130-WA0098.jpg"
// // import image291 from "../images/IMG-20261130-WA0099.jpg"
// // import image292 from "../images/IMG-20261130-WA0100.jpg"
// // import image293 from "../images/IMG-20261130-WA0101.jpg"
// // import image294 from "../images/IMG-20261130-WA0102.jpg"
// // import image295 from "../images/IMG-20261130-WA0110.jpg"
// // import image296 from "../images/IMG-20261130-WA0111.jpg"
// // import image297 from "../images/IMG-20261130-WA0112.jpg"
// // import image298 from "../images/IMG-20261130-WA0113.jpg"
// // import image299 from "../images/IMG-20261130-WA0114.jpg"
// // import image300 from "../images/IMG-20261130-WA0115.jpg"
// // import image302 from "../images/IMG-20261130-WA0116.jpg"
// // // import image303 from "../images/IMG-20261130-WA0112.jpg"
// // import image304 from "../images/IMG-20261124-WA0047.jpg"
// // import image305 from "../images/IMG-20261130-WA0089.jpg"
// // // import image306 from "../images/IMG-20261130-WA0112.jpg"










// // // import image295 from "../images/IMG-20261130-WA0103.jpg"
// // // import image255 from "../images/IMG-20261130-WA0063.jpg"
// // // import image256 from "../images/IMG-20261130-WA0064.jpg"


// // const PRODUCT_IMAGES: string[] = [
// //    image02, image03, image04, image05,
// //   image06, image07, image08, image09, image10,
// //   image11, image12, image13, image14, image15,
// //   image16, image17, image18, image19, image20,
// //   image21, image22, image23, image24, image25,
// //   image26, image27, image28, image29, image30,
// //   image31, image32, image33, image34, image35,
// //   image36, image37, image38, image39, image40,
// //   image41, image42, image43, image44, image45,
// //   image46, image47, image48, image49, image50,
// //   image51,  image53, image54, image55,
// //   image59,image61, image62, image63, image66, image68,   image75, 
// //    image90,   image94, 
// //   image69, image97, image98, image99, image100,
// //   image101,image102,image103,image104,image105,
// //   image106, image108, image109, image110,
// //   image111, image112, image113, image114, 
// //   image13, 
// //   image147,
// // image148, image149, image150, image151, image152,
// // image153, image154, image156, image157, image159,
// // image158, image160, image161, image301, image162,
// // image163, image164, image165, image166, image167,
// // image168, image169, image170, image171, image172,
// // image173, image174, image175, image176, image177,
// // image178, image179, image180, image181, image182,
// // image183, image184, image185, 
// // image202,
// // image01, image203, image204, image205, 
// // // image206,
// // image207, image208, image209, image210, image211,
// // image212, image213, image214, image215, image216,
// // image217, image218, image219, image220, image221,
// // image222, image223, image224, image225, image226,
// // image227, image228, image229, image230, image231,
// // image232, image233, image234, image235, image236,
// // image237, image238, image239, image240, image241,
// // image242, image243, image244, image245, image246,
// // image247, image248, image249, image250, image251,
// // image252, image253, image254, image255, image256,
// // image257, image258, image259, image260, image263, 
// // image264, image265, image266,
// // image267, image268, image269, image270, image271,
// // image272, image273, image274, image275, image276,
// // image277, image278, image279, image280, image281,
// // image282, image283, image284, image285, image286,
// // image287, image288, image289, image290, image291,
// // image292, image293, image294, image295, image296,
// // image297, image298, image299, image300, image302,
// // image304, image305

// // // image252, image253, image254,
// // // image01, image203, image204
// //   // image143, image144, image145, image146,
  
// // ];

// // // ---------------------------------------------------------------
// // // COLLECTION COVER IMAGES
// // // ---------------------------------------------------------------
// // const img = (kw: string, id: number, w = 700, h = 880) => {
// //   const photos: Record<string, string[]> = {
// //     terracotta: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     ceramic: [
// //       "photo-1578500494198-246f612d3b3d",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     stone: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1610701596007-11502861dcfa",
// //     ],
// //     rattan: [
// //       "photo-1594818379496-da1e345b0ded",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     green: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     succulent: [
// //       "photo-1501004318641-b39e6451bec6",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     tote: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     handbag: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     mini: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     raffia: [
// //       "photo-1590874103328-eac38a683ce7",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     clutch: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     canvas: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     arch: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     round: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     wall: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     vanity: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     cream: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     moisturizer: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     shea: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     night: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     hand: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     sunscreen: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     serum: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     hyaluronic: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     vitamin: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     skincare: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     rose: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     candle: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     amber: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     vanilla: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     lavender: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     sandalwood: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     votive: [
// //       "photo-1602874801007-bd458bb1b8b6",
// //       "photo-1603006905003-be475563bc59",
// //     ],
// //     reed: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     home: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pampas: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     linen: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     marble: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     botanical: [
// //       "photo-1497250681960-ef046c08a56e",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     knit: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pillow: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     velvet: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     silk: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     bath: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     stoneware: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     glazed: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1490312278390-ab64016e0aa9",
// //     ],
// //     gold: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     crystal: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     bamboo: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     jade: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     journal: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1455390582262-044cdead277a",
// //     ],
// //     spa: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //   };

// //   const keyword = kw.split(",")[0].trim().toLowerCase();
// //   const options = photos[keyword] ?? photos.home;
// //   const photoId = options[(id - 1) % options.length];

// //   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// // };

// // type Row = [string, string, number, string, number, string?];

// // const rows: Row[] = [
// //   // Pots
// //   ["Stylpro Wavelength Masks", "Pots", 247000, "ceramic,planter", 9],
// //   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
// //   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
// //   ["L'occitane cream", "Cream", 58900, "green,ceramic,vase", 6, "NEW"],
// //   ["Byoma Hydrating Toner", "Toner", 29400, "succulent,pot", 18],

// //   // Bags
// //   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
// //   ["Ex-callus Exfoliating Socks", "Bags", 9500, "handbag,fashion", 5],
// //   ["Round-lab Toner 150ml", "Bags", 39500, "mini,handbag", 10],
// //   ["Medicube Collagen Jelly Cream", "Bags", 33000, "raffia,bag", 11, "NEW"],
// //   ["Exfoliating Toner", "Bags", 39000, "clutch,bag", 7],
// //   ["Healthy Foot Cream", "Creams", 18999, "canvas,tote,bag", 20],

// //   // Mirrors
// //   ["Fenty Body Wash", "Mirrors", 64000, "arch,mirror,interior", 4, "THE EDIT"],
// //   ["Dr. Sam's Cleanser", "Mirrors", 53500, "round,mirror,gold", 6],
// //   ["Naturium Body Wash", "Mirrors", 48500, "wall,mirror,decor", 5],
// //   ["Rose Toes Footmask", "Mirrors", 20800, "vanity,mirror,makeup", 16],
// //   ["Cerave Foaming Cleanser", "Mirrors", 63900, "rattan,mirror", 3],

// //   // Creams
// //   ["Dove Moisturizing Cream", "Creams", 2800, "face,cream,jar", 5, "BESTSELLER"],
// //   ["Vitamin C glowing mask", "Creams", 3500, "moisturizer,cream", 9],
// //   ["The Round lab toner 100ml", "Creams", 23200, "shea,butter,skincare", 13],
// //   ["Sakura Lip Mask", "Creams", 2500, "night,cream,skincare", 6],
// //   ["Laneige Moisturizer", "Creams", 55000, "hand,cream", 22],
// //   ["Collagen Lip Mask", "Creams", 2500, "sunscreen,skincare", 10, "NEW"],

// //   // Serum
// //   ["Cudalie Serum", "Serums", 89300, "serum,dropper", 4, "BESTSELLER"],
// //   ["Sakura Eye Mask", "Serums", 2500, "hyaluronic,serum", 7],
// //   ["Mint Foot Lotion", "Serums", 9580, "vitamin,serum", 5],
// //   ["Glycolic Body Wash", "Serums", 41000, "skincare,bottle", 3],
// //   ["Rhode Facial Ceramide", "Serums", 76600, "rose,mist,spray", 15],

// //   // Candles
// //   ["Milk Hydrating Mask", "Candles", 3500, "candle,amber", 14, "BESTSELLER"],
// //   ["Hydrating Socks", "Candles", 13500, "vanilla,candle", 17],
// //   ["Collagen Lip Mask", "Candles", 12800, "lavender,candle", 11],
// //   ["Fenty skin toner", "Candles", 79000, "sandalwood,candle", 8],
// //   ["Collagen Eye Mask", "Candles", 2500, "votive,candle", 19],
// //   ["Beauty of Joseon", "Candles", 27000, "reed,diffuser", 9, "NEW"],

// //   // Home Decor
// //   ["Fenty  Beauty Lip gloss", "Home Decor", 35999, "ceramic,vase", 6, "THE EDIT"],
// //   ["Dried Pampas Bundle", "Home Decor", 165000, "pampas,grass", 12],
// //   ["Collagen gel mask", "Home Decor", 25800, "linen,table,runner", 10],
// //   ["Pore pad", "Home Decor", 39000, "marble,tray", 8],
// //   ["Perfume Oil", "Home Decor", 6500, "botanical,print,frame", 7],

// //   // Throws & Linen
// //   ["Fenty body wash", "Throws & Linen", 64000, "knit,throw,blanket", 6, "BESTSELLER"],
// //   ["Sports Armband", "Throws & Linen", 20000, "linen,pillow,bedroom", 12],
// //   ["Keepsake boxes", "Throws & Linen", 36900, "velvet,cushion", 15],
// //   ["Fenty beauty lig gloss", "Throws & Linen", 35999, "silk,sleep,mask", 20, "NEW"],
// //   ["rhode cream", "Throws & Linen", 42500, "bath,towel,spa", 9],

// //   // Tableware
// //   ["Biodance Seakelp mask", "Tableware", 36900, "stoneware,plates", 7],
// //   ["Pro-collagen cleansing balm", "Tableware", 131794, "ceramic,mug,coffee", 16],
// //     ["Biodance bio-collagen mask", "Tableware", 36900, "stoneware,plates", 7],
// //   // ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
// //   ["Roundlab toner", "Tableware", 36900, "crystal,glass,tumbler", 11],
// //   ["Rhode lip gloss", "Tableware", 24800, "teapot,tea,ceramic", 6],

// //   // Self-care Basics
// //   ["Baylis & Harding present boxes", "Self-care Basics", 36900, "bath,tray,bamboo", 7],
// //   ["Thrill seeker glassy gloss", "Self-care Basics", 22500, "jade,roller,skincare", 18],
// //   // ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
// //   ["Premium Incense cones ", "Self-care Basics", 7800, "bath,salts,spa", 14],
// //   ["Foot Scrub", "Self-care Basics", 1000, "journal,notebook,pen", 13, "BESTSELLER"],

// //   // Books
// //   ["The Soft Edit Journal", "Books", 14990 , "journal,book", 24, "NEW"],
// //   ["Hair & body fragrance ", "Self-care Basics", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Whole body deodorant", "Self-care Basics", 14900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Hazel Cleanser", "Self-care Basics", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Mushy cleanser", "Self-care Basics", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Estrid Razor", "Self-care Basics", 26500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["L'occitane Hand balm (cream flavour)", "Self-care Basics", 79880, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["Rhode Lip treatment", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //       ["Exfoliating Facial Towel ", "Self-care Basics", 11000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Disposable Bath Towel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["Bath Crystals", "Self-care Basics", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
// //       ["Cottonelle", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Soy wax candle", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["Litbright Scented Candle", "Self-care Basics", 15300, "journal, notebook, pen", 13, "BESTSELLER"],
// //   ["Citronella Outdoor candle ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Citronella Bucket candle ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],  
// //   ["Rose & Mysterious oud Scented candle", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Veyes natural aroma(Air Freshener) ", "Self-care Basics", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Flickering flame ", "Self-care Basics", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Eyelash Adhesive", "Self-care Basics", 900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Home & Styling Collection ", "Self-care Basics", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Coconut, white amber, vanilla, sandalwoos scented candle", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Led Candle", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"], 
// //   ["Vanilla Caramel Scented candle ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Grape essential oil ", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["AB Room spray ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Iced Violet Home Fragrance", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Splenda Fragrance", "Self-care Basics", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Fragrant Disc", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Fenty body wash", "Self-care Basics", 64000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Double-sided tabletop mirror", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Press-on nails-12 pieces", "Self-care Basics", 4200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Disposable Bath Towel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Twinings Strawberry & Raspberry Tea ", "Self-care Basics", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Finishing Bag", "Self-care Basics", 3900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["8D-Eyelashes(A pair) ", "Self-care Basics",3000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Multi-function hanger with clips ", "Self-care Basics", 8700, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Loyd Cold Tea ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Mokate Ice Frappe ", "Self-care Basics", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Neck Pillow", "Self-care Basics", 7800, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["Neck Pillow (Large)", "Self-care Basics", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Splenda Zero-calorie sweetener ", "Self-care Basics", 26000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["La Dolce Vita Wall art ", "Self-care Basics", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Macrame wall mirror (small)", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Macrame wall mirror (big)", "Self-care Basics", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Fannest cleaning cloth ", "Self-care Basics", 4950, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Soap savers ", "Self-care Basics", 5900, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Makeup Remover (Cleansing towlettes) ", "Self-care Basics", 14366, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Blossomakeup Eyeliner ", "Self-care Basics", 1800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Spa headband & wristband set ", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Keratin hair care", "Self-care Basics", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Eco argan oil ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Eco olive oil ", "Self-care Basics", 8000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   [ "Professional hair comb", "Self-care Basics", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Conditioner hair cap", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Hair-brush", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Excellent houseware ", "Self-care Basics", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Makeup / Pencil Pouch", "Self-care Basics", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Silky Bonnet", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Edge cnontrol hair gel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Pimple patches", "Self-care Basics", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["NuskiBell Bonnet", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Lock-in setting spray", "Self-care Basics", 14300, "journal,notebook,pen", 13, "BESTSELLER"], 
// //    ["Della vita knot headband ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Travel bottleset ", "Self-care Basics", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Hair comb", "Self-care Basics", 6700, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Kingeyes makeup spray", "Self-care Basics", 1580, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Hair Ties", "Self-care Basics", 1500, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["Body scrub ", "Self-care Basics", 2200, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //   ["dishie serum", "Self-care Basics", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
// //     ["Polythene bag", "Masks", 2500, "terracotta,plant,pot", 12, "BESTSELLER"],
// //       ["Grape essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Coconut essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 // ["Mango essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Honey peach essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Green lime oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Spa solace fragrance diffuser", "Self-care Basics", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Room Spray", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Mango peach essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["AB Fragrant Disc", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kuxuan Fragrances - Vanilla Snake", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kuxuan Fragrances - Dream Lavender", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Scented candle (Love)", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Bougie parfume", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Litbright Scented Candle white tea & wild mint", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Serenity Candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Splendid Fragrance Diffuser  ", "Self-care Basics", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Serenity soy wax candle patissier  ", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kuxuan Fragrances- English Pearl Freesia", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Scented candles (Rose & Mysterious oud) ", "Self-care Basics", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Jewelry box", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Citronella outdoor candle", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Urban Home Fragrance", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Mokate Gold premium coffee", "Self-care Basics", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 ["Aroma Di Rogito Scented Candle ( Bestfriend)", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Mokate gold premium coffee 3 in 1", "Self-care Basics", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Rose wonderland fragranced diffuser ", "Self-care Basics", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Scented Candle (Let's Misbehave) ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Loyd Warming Juicy Lemon ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
// //         [" ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         [" Calabash candle  ", "Self-care Basics", 16900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["AB Fragrant Disc ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Loyd Plum & cinnamon", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Haute Home Fragrance", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         [" ", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Citronella candle wax 160g ", "Self-care Basics", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Room Spray AB (Marshmellow Rose) ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Cute Little Rose", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Citronella candle wax 160g", "Self-care Basics", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Room Spray AB (Marshmellow Rose) ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["LED candle", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Litbright Candle light Japanese quincel", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 ["Aroma Di Rogito Scented Candle (Peace) ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Aroma Di Rogito Cute Little Rose", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
// //                 ["Cosmetic Box", "Self-care Basics", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
// //                         ["Nature EAU NABATI Oil Diffuser", "Self-care Basics", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Cosmetic Box ", "Self-care Basics", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin Even Pigment Perfector Dual serum", "Self-care Basics", 53200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals kids", "Self-care Basics", 9900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Doris oat milk perfume body wash", "Self-care Basics", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Tila sunscreen", "Self-care Basics", 35000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["M Ria skin- coconut body", "Self-care Basics", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin oil gel", "Self-care Basics", 16500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin Urea Repair ", "Self-care Basics", 31500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Auva Azelaic Acid", "Self-care Basics", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Laroche Posay  ", "Self-care Basics", 28450, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Abani body wash- Nutty berries", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Abani body wash- Vanilla crush", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Coconut oil", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. teal probiotic balm ", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Niacinamide 10% Body wash", "Self-care Basics", 17200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Medicube collagen capsule cream", "Self-care Basics", 24800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Medicube kojic Acid pad", "Self-care Basics", 24900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Magnesium spray", "Self-care Basics", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove oat milk & berry brulee sugar scrub ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals body wash probiotic lemon balm", "Self-care Basics", 9450, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Abani body lotion", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Restoration body lotion", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove exfoliating body polish- Kiwi seeds & cool aloe scent ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove exfoliating body scrub- Crushed lavender & coconut milk", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove exfoliating body scrub- Colloidal oat meal & colendula oil", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Vitamin C ", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Magnesium spray- Minerals & Essential oils ", "Self-care Basics", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Cerave moisturizing cream", "Self-care Basics", 19350, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Boj Matte Sun", "Self-care Basics", 28500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Eucerin Photoaging control sun protection", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Anua Niacinamide 10 TX4", "Self-care Basics", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Beauty of Joseon", "Self-care Basics", 27000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Salicylic acid daily gentle cleanser", "Self-care Basics", 15200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Double brightening cream", "Self-care Basics", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Cosrx Low PH gel cleanser", "Self-care Basics", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove body spray", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dove body spray- advanced care", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Propolis light cream ", "Self-care Basics", 28000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["E45 Creame", "Self-care Basics", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Relax Relief", "Self-care Basics", 9650, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Blended Salt Soak", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teal Blended salt soak- Vitamin Restore", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals pure epsom salt soaking solution", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Shea Sugar Scrub", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Rice Milk & Velvet Acai", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr. Teals Probiotics Lemon", "Self-care Basics", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Kenco salted caramel latte", "Self-care Basics", 11500, "journal,notebook,pen", 13, "BESTSELLER"],
// //         ["Dr Teals Shea sugar scrub", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],


// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
// //         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],




        
// //         // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],





        










  


  
// //       //  ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],




        










  



            



// // ];

// // const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// // const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// // export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
// //   const id = i + 1;

// //   return {
// //     id: 100 + id,
// //     name: r[0],
// //     category: r[1],
// //     price: r[2],
// //     image: PRODUCT_IMAGES[i],
// //     stock: r[4],
// //     tag: r[5],
// //     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
// //     frequent: frequentIds.has(id),
// //     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
// //   };
// // });

// // export const COLLECTIONS = [
// //   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
// //   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
// //   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
// //   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
// //   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
// //   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
// //   { name: "Home Decor", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
// //   { name: "Books", slug: "books", kw: "journal,book", blurb: "A little inspiration for a softer everyday." },
// //   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
// //   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
// //   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// // ].map((c, i) => ({
// //   ...c,
// //   image: img(c.kw, 300 + i, 800, 1000),
// //   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// // }));

// // export const SHOP_BANNERS = [
// //   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
// //   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
// //   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
// //   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
// //   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
// //   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// // ];

// // // ---------------------------------------------------------------
// // // LOVER VIDEOS
// // // ---------------------------------------------------------------
// // export type LoverVideo = {
// //   id: number;
// //   title: string;
// //   product: string;
// //   src: string;
// //   sourceUrl: string;
// //   duration: string;
// //   muted: boolean;
// //   loop: boolean;
// //   playsInline: boolean;
// // };

// // export const LOVER_VIDEOS: LoverVideo[] = [
// //   {
// //     id: 1,
// //     title: "Your morning glow ritual",
// //     product: "The Daily Glow Serum",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "3 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 2,
// //     title: "A moment of deep hydration",
// //     product: "Cloud Nine Moisturiser",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 3,
// //     title: "The soft skin ritual",
// //     product: "Soft Focus Face Cream",
// //     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
// //     duration: "11 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 4,
// //     title: "Slow evenings, warm light",
// //     product: "Amber Dusk Candle",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 5,
// //     title: "A little green moment",
// //     product: "Terracotta Bloom Plant Pot",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "Skincare and plant styling",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 6,
// //     title: "Everyday, carried beautifully",
// //     product: "The Everyday Tote",
// //     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
// //     duration: "13 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 7,
// //     title: "A softer view of home",
// //     product: "Arch Standing Mirror",
// //     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
// //     duration: "22 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 8,
// //     title: "Make room for softness",
// //     product: "Cloud Knit Throw",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 9,
// //     title: "A bath-night reset",
// //     product: "Bath Salts — Eucalyptus",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 10,
// //     title: "A little ritual, every day",
// //     product: "Hydra Dew Serum",
// //     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
// //     duration: "12 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// // ];

// // export const MARQUEE_ITEMS = [
// //   "Pots",
// //   "Bags",
// //   "Mirrors",
// //   "Creams",
// //   "Serums",
// //   "Candles",
// //   "Books",
// //   "Throws & Linen",
// //   "Tableware",
// //   "Self-care Basics",
// // ];

// // export const QUOTES = [
// //   "It's literally The Soft Edit. Live beautifully.",
// //   "Self-care is not selfish. It is how you refill your cup.",
// //   "Make room for a softer kind of life.",
// //   "Rest is a ritual, not a reward.",
// //   "Be gentle with yourself. You are doing beautifully.",
// //   "Small rituals, big glow.",
// // ];

// // export const ngn = (n: number) =>
// //   new Intl.NumberFormat("en-NG", {
// //     style: "currency",
// //     currency: "NGN",
// //     maximumFractionDigits: 0,
// //   }).format(n);

// // export const slugify = (s: string) =>
// //   s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// // The Soft Edit — catalogue data.
// // Product images are imported from src/images (image01 - image54).
// // Replace any file in src/images with your own photo of the same name to update it.

// export type StoreProduct = {
//   id: number;
//   name: string;
//   category: string; // one of COLLECTIONS[].name
//   price: number; // Naira
//   image: string;
//   stock: number;
//   tag?: string;
//   bestSeller?: boolean;
//   frequent?: boolean;
//   blurb: string;
// };

// // ---------------------------------------------------------------
// // PRODUCT IMAGES — imported (54 total)
// // Put image01.jpg ... image54.jpg inside src/images/
// // If your files are .png or .webp, change the extension below.
// // ---------------------------------------------------------------
// import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// import image05 from "../images/IMG-20261115-WA0017.jpg";
// import image06 from "../images/IMG-20261115-WA0018.jpg";
// import image07 from "../images/IMG-20261115-WA0019.jpg";
// import image08 from "../images/IMG-20261115-WA0020.jpg";
// import image09 from "../images/IMG-20261115-WA0021.jpg";

// import image10 from "../images/IMG-20261115-WA0022.jpg";
// import image11 from "../images/IMG-20261115-WA0023.jpg";
// import image12 from "../images/IMG-20261115-WA0024.jpg";
// import image13 from "../images/IMG-20261115-WA0025.jpg";
// import image14 from "../images/IMG-20261115-WA0026.jpg";
// import image15 from "../images/IMG-20261115-WA0027.jpg";
// import image16 from "../images/IMG-20261115-WA0028.jpg";
// import image17 from "../images/IMG-20261115-WA0029.jpg";
// import image18 from "../images/IMG-20261115-WA0030.jpg";
// import image19 from "../images/IMG-20261115-WA0031.jpg";
// import image20 from "../images/IMG-20261115-WA0032.jpg";
// import image21 from "../images/IMG-20261115-WA0033.jpg";
// import image22 from "../images/IMG-20261115-WA0034.jpg";
// import image23 from "../images/IMG-20261115-WA0035.jpg";
// import image24 from "../images/IMG-20261115-WA0036.jpg";
// import image25 from "../images/IMG-20261115-WA0037.jpg";
// import image26 from "../images/IMG-20261115-WA0038.jpg";
// import image27 from "../images/IMG-20261115-WA0039.jpg";
// import image28 from "../images/IMG-20261115-WA0040.jpg";
// import image29 from "../images/IMG-20261115-WA0041.jpg";
// import image30 from "../images/IMG-20261115-WA0042.jpg";
// import image31 from "../images/IMG-20261115-WA0043.jpg";
// import image32 from "../images/IMG-20261115-WA0044.jpg";
// import image33 from "../images/IMG-20261115-WA0045.jpg";
// import image34 from "../images/IMG-20261115-WA0046.jpg";
// import image35 from "../images/IMG-20261115-WA0047.jpg";
// import image36 from "../images/IMG-20261115-WA0048.jpg";
// import image37 from "../images/IMG-20261115-WA0049.jpg";
// import image38 from "../images/IMG-20261115-WA0050.jpg";
// import image39 from "../images/IMG-20261115-WA0051.jpg";
// import image40 from "../images/IMG-20261115-WA0052.jpg";
// import image41 from "../images/IMG-20261115-WA0053.jpg";
// import image42 from "../images/IMG-20261115-WA0054.jpg";
// import image43 from "../images/IMG-20261115-WA0055.jpg";
// import image44 from "../images/IMG-20261115-WA0056.jpg";
// import image45 from "../images/IMG-20261115-WA0057.jpg";
// import image46 from "../images/IMG-20261115-WA0058.jpg";
// import image47 from "../images/IMG-20261115-WA0059.jpg";
// import image48 from "../images/IMG-20261115-WA0060.jpg";
// import image49 from "../images/IMG-20261115-WA0061.jpg";
// import image50 from "../images/IMG-20261115-WA0062.jpg";
// import image51 from "../images/IMG-20261115-WA0063.jpg";
// import image52 from "../images/IMG-20261115-WA0064.jpg";
// import image53 from "../images/IMG-20261115-WA0065.jpg";
// import image54 from "../images/IMG-20261115-WA0068.jpg";
// import image55 from "../images/books.jpg"
// // Same order as the rows below: image01 = first product, image54 = last product.
// const PRODUCT_IMAGES: string[] = [
//   image01, image02, image03, image04, image05, image06, image07, image08, image09, image10,
//   image11, image12, image13, image14, image15, image16, image17, image18, image19, image20,
//   image21, image22, image23, image24, image25, image26, image27, image28, image29, image30,
//   image31, image32, image33, image34, image35, image36, image37, image38, image39, image40,
//   image41, image42, image43, image44, image45, image46, image47, image48, image49, image50,
//   image51, image52, image53, image54,image55
// ];

// // const img = (kw: string, id: number, w = 700, h = 880) =>
// //   `https://loremflickr.com/${w}/${h}/${kw}?lock=${id}`;

// // Still used for the collection cover images below (not the products).
// const img = (kw: string, id: number, w = 700, h = 880) => {
//   const photos: Record<string, string[]> = {
//     terracotta: [
//       "photo-1485955900006-10f4d324d411",
//       "photo-1416879595882-3373a0480b5b",
//     ],
//     ceramic: [
//       "photo-1578500494198-246f612d3b3d",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     stone: [
//       "photo-1578749556568-bc2c40e68b61",
//       "photo-1610701596007-11502861dcfa",
//     ],
//     rattan: [
//       "photo-1594818379496-da1e345b0ded",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     green: [
//       "photo-1485955900006-10f4d324d411",
//       "photo-1416879595882-3373a0480b5b",
//     ],
//     succulent: [
//       "photo-1501004318641-b39e6451bec6",
//       "photo-1485955900006-10f4d324d411",
//     ],
//     tote: [
//       "photo-1544816155-12df9643f363",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     handbag: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     mini: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     raffia: [
//       "photo-1590874103328-eac38a683ce7",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     clutch: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     canvas: [
//       "photo-1544816155-12df9643f363",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     arch: [
//       "photo-1618221195710-dd6b41faaea6",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     round: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     wall: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     vanity: [
//       "photo-1618221195710-dd6b41faaea6",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     cream: [
//       "photo-1556228720-195a672e8a03",
//       "photo-1601049541289-9b1b7bbbfe19",
//     ],
//     moisturizer: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//     shea: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     night: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     hand: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     sunscreen: [
//       "photo-1556228720-195a672e8a03",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     serum: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1601049541289-9b1b7bbbfe19",
//     ],
//     hyaluronic: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//     vitamin: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     skincare: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     rose: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     candle: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     amber: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     vanilla: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     lavender: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     sandalwood: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     votive: [
//       "photo-1602874801007-bd458bb1b8b6",
//       "photo-1603006905003-be475563bc59",
//     ],
//     reed: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     home: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     pampas: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     linen: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     marble: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     botanical: [
//       "photo-1497250681960-ef046c08a56e",
//       "photo-1485955900006-10f4d324d411",
//     ],
//     knit: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     pillow: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     velvet: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     silk: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     bath: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     stoneware: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     glazed: [
//       "photo-1578749556568-bc2c40e68b61",
//       "photo-1490312278390-ab64016e0aa9",
//     ],
//     gold: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     crystal: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     bamboo: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     jade: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     journal: [
//       "photo-1544816155-12df9643f363",
//       "photo-1455390582262-044cdead277a",
//     ],
//     spa: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//   };

//   const keyword = kw.split(",")[0].trim().toLowerCase();
//   const options = photos[keyword] ?? photos.home;
//   const photoId = options[(id - 1) % options.length];

//   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// };


// type Row = [string, string, number, string, number, string?];

// const rows: Row[] = [
//   // Pots
//   ["Polythene bag", "Masks", 5000, "terracotta,plant,pot", 12, "BESTSELLER"],
//   ["Stylpro Wavelength Masks", "Pots", 24700, "ceramic,planter", 9],
//   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
//   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
//   ["L'occitane cream", "Cream", 25400, "green,ceramic,vase", 6, "NEW"],
//   ["Byoma Hydrating Toner", "Toner", 22500, "succulent,pot", 18],
//   // Bags
//   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
//   ["Ex-callus Exfoliating Socks", "Bags", 22000, "handbag,fashion", 5],
//   ["Round-lab Toner", "Bags", 29800, "mini,handbag", 10],
//   ["Collagen Jelly Cream", "Bags", 27500, "raffia,bag", 11, "NEW"],
//   ["Exfoliating Toner", "Bags", 21500, "clutch,bag", 7],
//   ["Foot Cream", "Creams", 12800, "canvas,tote,bag", 20],
//   // Mirrors
//   ["Fenty Body Wash", "Mirrors", 28000, "arch,mirror,interior", 4, "THE EDIT"],
//   ["Dr. Sam's Cleanser", "Mirrors", 36500, "round,mirror,gold", 6],
//   ["Naturium Body Wash", "Mirrors", 35000, "wall,mirror,decor", 5],
//   ["Rose Toes Footmask", "Mirrors", 11500, "vanity,mirror,makeup", 16],
//   ["Cerave Foaming Cleanser", "Mirrors", 42000, "rattan,mirror", 3],
//   // Creams
//   ["Dove Moisturizing Cream", "Creams", 27500, "face,cream,jar", 5, "BESTSELLER"],
//   ["Vitamin C glowing mask", "Creams", 16000, "moisturizer,cream", 9],
//   ["The Round lab toner", "Creams", 14500, "shea,butter,skincare", 13],
//   ["Lip Mask", "Creams", 19800, "night,cream,skincare", 6],
//   ["Velvet Hand Cream", "Creams", 7800, "hand,cream", 22],
//   ["Daily Veil SPF 50", "Creams", 15500, "sunscreen,skincare", 10, "NEW"],
//   // Serums
//   ["The Daily Glow Serum", "Serums", 14000, "serum,dropper", 4, "BESTSELLER"],
//   ["Hydra Dew Serum", "Serums", 15200, "hyaluronic,serum", 7],
//   ["Vitamin C Radiance Drops", "Serums", 16800, "vitamin,serum", 5],
//   ["Overnight Repair Elixir", "Serums", 21000, "skincare,bottle", 3],
//   ["Rose Petal Face Mist", "Serums", 9500, "rose,mist,spray", 15],
//   // Candles
//   ["Amber Dusk Candle", "Candles", 13500, "candle,amber", 14, "BESTSELLER"],
//   ["Vanilla Cloud Candle", "Candles", 12500, "vanilla,candle", 17],
//   ["Lavender Hour Candle", "Candles", 12800, "lavender,candle", 11],
//   ["Sandalwood Glow Candle", "Candles", 14800, "sandalwood,candle", 8],
//   ["Mini Votive Trio", "Candles", 8200, "votive,candle", 19],
//   ["Reed Diffuser — Soft Linen", "Candles", 16500, "reed,diffuser", 9, "NEW"],
//   // Home Decor
//   ["Sculpted Ceramic Vase", "Books", 24500, "ceramic,vase", 6, "THE EDIT"],
//   ["Dried Pampas Bundle", "Books", 9800, "pampas,grass", 12],
//   ["Linen Table Runner", "Books", 11800, "linen,table,runner", 10],
//   ["Marble Trinket Tray", "Books", 14200, "marble,tray", 8],
//   ["Framed Botanical Print", "Books", 19500, "botanical,print,frame", 7],
//   // Throws & Linen
//   ["Cloud Knit Throw", "Throws & Linen", 38500, "knit,throw,blanket", 6, "BESTSELLER"],
//   ["Pure Linen Pillowcase Pair", "Throws & Linen", 18500, "linen,pillow,bedroom", 12],
//   ["Velvet Cushion Cover", "Throws & Linen", 11200, "velvet,cushion", 15],
//   ["Silk Sleep Eye Mask", "Throws & Linen", 8800, "silk,sleep,mask", 20, "NEW"],
//   ["Waffle Bath Towel Set", "Throws & Linen", 26500, "bath,towel,spa", 9],
//   // Tableware
//   ["Stoneware Dinner Plate Set", "Tableware", 32500, "stoneware,plates", 7],
//   ["Glazed Coffee Mug Duo", "Tableware", 10500, "ceramic,mug,coffee", 16],
//   ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
//   ["Crystal Tumbler Pair", "Tableware", 13800, "crystal,glass,tumbler", 11],
//   ["Ceramic Teapot & Cups", "Tableware", 24800, "teapot,tea,ceramic", 6],
//   // Self-care Basics
//   ["Bamboo Bath Tray", "Self-care Basics", 19800, "bath,tray,bamboo", 7],
//   ["Jade Face Roller", "Self-care Basics", 7800, "jade,roller,skincare", 18],
//   ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
//   ["Bath Salts — Eucalyptus", "Self-care Basics", 8800, "bath,salts,spa", 14],
//   ["Journal & Pen Gift Set", "Self-care Basics", 12500, "journal,notebook,pen", 13, "BESTSELLER"],
// ];

// const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
//   const id = i + 1;
//   return {
//     id: 100 + id, // offset so it never clashes with the 4 original demo products
//     name: r[0],
//     category: r[1],
//     price: r[2],
//     image: PRODUCT_IMAGES[i], // imported image01 - image54
//     stock: r[4],
//     tag: r[5],
//     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
//     frequent: frequentIds.has(id),
//     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
//   };
// });

// export const COLLECTIONS = [
//   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
//   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
//   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
//   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
//   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
//   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
//   { name: "Books", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
//   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
//   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
//   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// ].map((c, i) => ({
//   ...c,
//   image: img(c.kw, 300 + i, 800, 1000),
//   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// }));

// export const SHOP_BANNERS = [
//   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
//   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
//   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
//   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
//   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
//   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// ];

// // export const LOVER_VIDEOS = [
// //   { id: 1, title: "Morning glow routine", product: "The Daily Glow Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
// //   { id: 2, title: "Candle-lit evenings", product: "Amber Dusk Candle", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
// //   { id: 3, title: "Styling my corner", product: "Terracotta Bloom Plant Pot", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
// //   { id: 4, title: "Out the door with my tote", product: "The Everyday Tote", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
// //   { id: 5, title: "Mirror check", product: "Arch Standing Mirror", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
// //   { id: 6, title: "Night cream, night ritual", product: "Silk Night Cream", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
// //   { id: 7, title: "Sunday throw season", product: "Cloud Knit Throw", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
// //   { id: 8, title: "Setting the table", product: "Stoneware Dinner Plate Set", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
// //   { id: 9, title: "Bath-night basics", product: "Bath Salts — Eucalyptus", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" },
// //   { id: 10, title: "Hydrate and go", product: "Hydra Dew Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
// // ];


// export type LoverVideo = {
//   id: number;
//   title: string;
//   product: string;
//   src: string;
//   sourceUrl: string;
//   duration: string;
//   muted: boolean;
//   loop: boolean;
//   playsInline: boolean;
// };


// export const LOVER_VIDEOS: LoverVideo[] = [
//   {
//     id: 1,
//     title: "Your morning glow ritual",
//     product: "The Daily Glow Serum",
//     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
//     duration: "3 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 2,
//     title: "A moment of deep hydration",
//     product: "Cloud Nine Moisturiser",
//     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
//     duration: "28 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 3,
//     title: "The soft skin ritual",
//     product: "Soft Focus Face Cream",
//     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
//     duration: "11 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 4,
//     title: "Slow evenings, warm light",
//     product: "Amber Dusk Candle",
//     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
//     duration: "Product ambience",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 5,
//     title: "A little green moment",
//     product: "Terracotta Bloom Plant Pot",
//     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
//     duration: "Skincare and plant styling",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 6,
//     title: "Everyday, carried beautifully",
//     product: "The Everyday Tote",
//     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
//     duration: "13 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 7,
//     title: "A softer view of home",
//     product: "Arch Standing Mirror",
//     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
//     duration: "22 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 8,
//     title: "Make room for softness",
//     product: "Cloud Knit Throw",
//     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
//     duration: "28 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 9,
//     title: "A bath-night reset",
//     product: "Bath Salts — Eucalyptus",
//     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
//     duration: "Product ambience",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 10,
//     title: "A little ritual, every day",
//     product: "Hydra Dew Serum",
//     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
//     duration: "12 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
// ];

// export const MARQUEE_ITEMS = [
//   "Pots", "Bags", "Mirrors", "Creams", "Serums", "Candles", "Books",
//   "Throws & Linen", "Tableware", "Self-care Basics",
// ];

// export const QUOTES = [
//   "It's literally The Soft Edit. Live beautifully.",
//   "Self-care is not selfish. It is how you refill your cup.",
//   "Make room for a softer kind of life.",
//   "Rest is a ritual, not a reward.",
//   "Be gentle with yourself. You are doing beautifully.",
//   "Small rituals, big glow.",
// ];

// export const ngn = (n: number) =>
//   new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);

// export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");


// The Soft Edit — catalogue data.
// Product images are imported from src/images (image01 - image55).
// Replace any file in src/images with your own photo of the same name to update it.

export type StoreProduct = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  stock: number;
  tag?: string;
  bestSeller?: boolean;
  frequent?: boolean;
  blurb: string;
};

// ---------------------------------------------------------------
// PRODUCT IMAGES — imported (55 total)
// Put image01.jpg ... image54.jpg and books.jpg inside src/images/
// ---------------------------------------------------------------
import image02 from "../images/IMG-20261115-WA0002(1).jpg";
import image03 from "../images/IMG-20261115-WA0003(1).jpg";
import image04 from "../images/IMG-20261115-WA0004(1).jpg";
import image05 from "../images/IMG-20261115-WA0017.jpg";
import image06 from "../images/IMG-20261115-WA0018.jpg";
import image07 from "../images/IMG-20261115-WA0019.jpg";
import image08 from "../images/IMG-20261115-WA0020.jpg";
// import image09 from "../images/IMG-20261115-WA0021.jpg";

import image10 from "../images/IMG-20261115-WA0022.jpg";
import image11 from "../images/IMG-20261115-WA0023.jpg";
import image12 from "../images/IMG-20261115-WA0024.jpg";
// import image13 from "../images/IMG-20261115-WA0025.jpg";
import image14 from "../images/IMG-20261115-WA0026.jpg";
import image15 from "../images/IMG-20261115-WA0027.jpg";
import image16 from "../images/IMG-20261115-WA0028.jpg";
import image17 from "../images/IMG-20261115-WA0029.jpg";
import image18 from "../images/IMG-20261115-WA0030(1).jpg";
import image19 from "../images/IMG-20261115-WA0031.jpg";
import image20 from "../images/IMG-20261115-WA0032.jpg";
import image21 from "../images/IMG-20261115-WA0033.jpg";
import image22 from "../images/IMG-20261115-WA0034.jpg";
import image23 from "../images/IMG-20261115-WA0035.jpg";
import image24 from "../images/IMG-20261115-WA0036.jpg";
import image25 from "../images/IMG-20261115-WA0037.jpg";
import image26 from "../images/IMG-20261115-WA0038.jpg";
// import image27 from "../images/IMG-20261115-WA0039.jpg";
import image28 from "../images/IMG-20261115-WA0040.jpg";
import image29 from "../images/IMG-20261115-WA0041.jpg";
import image30 from "../images/IMG-20261115-WA0042.jpg";
import image31 from "../images/IMG-20261115-WA0043.jpg";
import image32 from "../images/IMG-20261115-WA0044.jpg";
import image33 from "../images/IMG-20261115-WA0045.jpg";
import image34 from "../images/IMG-20261115-WA0046.jpg";
import image35 from "../images/IMG-20261115-WA0047.jpg";
// import image36 from "../images/IMG-20261115-WA0048.jpg";
import image37 from "../images/IMG-20261115-WA0049.jpg";
import image38 from "../images/IMG-20261115-WA0050.jpg";
import image39 from "../images/IMG-20261115-WA0051.jpg";
import image40 from "../images/IMG-20261115-WA0052.jpg";
import image41 from "../images/IMG-20261115-WA0053.jpg";
import image42 from "../images/IMG-20261115-WA0054.jpg";
import image43 from "../images/IMG-20261115-WA0055.jpg";
import image44 from "../images/IMG-20261115-WA0056.jpg";
import image45 from "../images/IMG-20261115-WA0057.jpg";
import image46 from "../images/IMG-20261115-WA0058.jpg";
import image47 from "../images/IMG-20261115-WA0059.jpg";
import image48 from "../images/IMG-20261115-WA0060.jpg";
import image49 from "../images/IMG-20261115-WA00612.jpg";
import image50 from "../images/IMG-20261115-WA0062.jpg";
import image51 from "../images/IMG-20261115-WA0063.jpg";
// import image52 from "../images/IMG-20261115-WA0064.jpg";
// import image53 from "../images/IMG-20261115-WA0065.jpg";
import image54 from "../images/IMG-20261115-WA0068.jpg";
import image55 from "../images/books.jpg";
// import image56 from "../images/IMG-20261117-WA0004.jpg";
// import image57 from "../images/IMG-20261117-WA0008.jpg";
// import image58 from "../images/IMG-20261117-WA0011.jpg";
// import image59 from "../images/IMG-20261117-WA0014.jpg";
// import image60 from "../images/IMG-20261117-WA0016.jpg";
// import image61 from "../images/IMG-20261117-WA0020.jpg";
// import image62 from "../images/IMG-20261117-WA0022.jpg";
// import image63 from "../images/IMG-20261117-WA0025.jpg";
// import image64 from "../images/IMG-20261117-WA0028.jpg";
// import image65 from "../images/IMG-20261117-WA0029.jpg";
// import image66 from "../images/IMG-20261117-WA0032.jpg";
// import image67 from "../images/IMG-20261117-WA0038.jpg";
// import image68 from "../images/IMG-20261117-WA0041.jpg";
// import image69 from "../images/IMG-20261117-WA0044.jpg";
// import image202 from "../images/IMG-20261117-WA0047.jpg";
// import image71 from "../images/IMG-20261117-WA0051.jpg";
// import image72 from "../images/IMG-20261117-WA0054.jpg";
// import image73 from "../images/IMG-20261118-WA0001.jpg";
// import image74 from "../images/IMG-20261118-WA0002.jpg";
// import image75 from "../images/IMG-20261118-WA0005.jpg";
// import image76 from "../images/IMG-20261118-WA0010.jpg";
// import image77 from "../images/IMG-20261118-WA0015.jpg";
// import image78 from "../images/IMG-20261118-WA0016.jpg";
// import image79 from "../images/IMG-20261120-WA0018.jpg";
// import image80 from "../images/IMG-20261120-WA0021.jpg";
// import image81 from "../images/IMG-20261120-WA0027.jpg";
// import image82 from "../images/IMG-20261121-WA0002.jpg";
// import image83 from "../images/IMG-20261121-WA0005.jpg";
// import image84 from "../images/IMG-20261121-WA0011.jpg";
// import image85 from "../images/IMG-20261121-WA0014.jpg";
// import image86 from "../images/IMG-20261121-WA0023.jpg";
// import image87 from "../images/IMG-20261121-WA0029.jpg";
// import image88 from "../images/IMG-20261121-WA0032.jpg";
// import image89 from "../images/IMG-20261121-WA0050.jpg";
// import image90 from "../images/IMG-20261121-WA0055.jpg";
// import image91 from "../images/IMG-20261121-WA0056.jpg";
// import image92 from "../images/IMG-20261121-WA0058.jpg";
// import image93 from "../images/IMG-20261121-WA0059.jpg";
// import image94 from "../images/IMG-20261121-WA0060.jpg";
// import image95 from "../images/IMG-20261121-WA0061.jpg";
// import image97 from "../images/IMG-20261121-WA0064.jpg";
// import image98 from "../images/IMG-20261124-WA0147.jpg";
// import image99 from "../images/IMG-20261121-WA0070.jpg";
// import image100 from "../images/IMG-20261121-WA0073.jpg";
// import image101 from "../images/IMG-20261121-WA0076.jpg";
// import image102 from "../images/IMG-20261121-WA0079.jpg";
// import image103 from "../images/IMG-20261121-WA0080.jpg";
// import image104 from "../images/IMG-20261121-WA0089.jpg";
// import image105 from "../images/IMG-20261121-WA0090.jpg";
// import image106 from "../images/IMG-20261121-WA0093.jpg";
// import image107 from "../images/IMG-20261121-WA0094.jpg";
// import image108 from "../images/IMG-20261121-WA0097.jpg";
// import image109 from "../images/IMG-20261121-WA0100.jpg";
// import image110 from "../images/IMG-20261121-WA0105.jpg";
// import image111 from "../images/IMG-20261121-WA0106.jpg";
// import image112 from "../images/IMG-20261121-WA0109.jpg";
// import image113 from "../images/IMG-20261121-WA0112.jpg";
// import image114 from "../images/IMG-20261121-WA0115.jpg";
// import image115 from "../images/IMG-20261121-WA0118.jpg";
// import image116 from "../images/IMG-20261121-WA0119.jpg";
// import image119 from "../images/IMG-20261121-WA0120.jpg";
// import image120 from "../images/IMG-20261121-WA0121.jpg";
// import image121 from "../images/IMG-20261121-WA0122.jpg";
// import image122 from "../images/IMG-20261121-WA0123.jpg";
// import image123 from "../images/IMG-20261121-WA0124.jpg";
// import image124 from "../images/IMG-20261121-WA0125.jpg";
// import image125 from "../images/IMG-20261121-WA0126.jpg";
// import image126 from "../images/IMG-20261121-WA0127.jpg";
// import image127 from "../images/IMG-20261121-WA0128.jpg";
// import image128 from "../images/IMG-20261121-WA0131.jpg";
// import image129 from "../images/IMG-20261121-WA0134.jpg";
// import image130 from "../images/IMG-20261121-WA0137.jpg";
// import image131 from "../images/IMG-20261121-WA0140.jpg";
// import image132 from "../images/IMG-20261121-WA0143.jpg";
// import image133 from "../images/IMG-20261121-WA0146.jpg";
// import image134 from "../images/IMG-20261121-WA0149.jpg";
// import image135 from "../images/IMG-20261121-WA0152.jpg";
// import image136 from "../images/IMG-20261121-WA0155.jpg";
// import image137 from "../images/IMG-20261121-WA0158.jpg";
// import image138 from "../images/IMG-20261121-WA0161.jpg";
// import image139 from "../images/IMG-20261121-WA0164.jpg";
// import image140 from "../images/IMG-20261121-WA0167.jpg";
// import image141 from "../images/IMG-20261121-WA0170.jpg";
// import image142 from "../images/IMG-20261121-WA0173.jpg";
// import image143 from "../images/IMG-20261121-WA0176.jpg";
// import image144 from "../images/IMG-20261121-WA0179.jpg";
// import image145 from "../images/IMG-20261121-WA0182.jpg";
// import image146 from "../images/IMG-20261121-WA0185.jpg";
import image147 from "../images/IMG-20261123-WA0026(1).jpg";
// import image148 from "../images/IMG-20261123-WA0027.jpg";
import image149 from "../images/IMG-20261123-WA0031.jpg";
import image150 from "../images/IMG-20261123-WA0038(1).jpg";
import image151 from "../images/IMG-20261123-WA0039(1).jpg";
import image152 from "../images/IMG-20261123-WA0040(1).jpg";
import image153 from "../images/IMG-20261123-WA0041(1).jpg";
import image154 from "../images/IMG-20261124-WA0001(1).jpg";
// import image155 from "../images/IMG-20261124-WA0002(1).jpg";
import image156 from "../images/IMG-20261124-WA0002(1).jpg";
import image157 from "../images/IMG-20261124-WA0003(1).jpg";
// import image159 from "../images/IMG-20261124-WA0005(1).jpg";
import image158 from "../images/IMG-20261124-WA0004(1).jpg";
import image160 from "../images/IMG-20261124-WA0006(1).jpg";
// import image161 from "../images/IMG-20261124-WA0007(2).jpg";
import image301 from "../images/IMG-20261124-WA0007(2).jpg";
import image162 from "../images/IMG-20261124-WA0008(1).jpg";
import image163 from "../images/IMG-20261124-WA0009(1).jpg";
import image164 from "../images/IMG-20261124-WA0010(1).jpg";
import image165 from "../images/IMG-20261124-WA0011(1).jpg";
import image166 from "../images/IMG-20261124-WA0012(1).jpg";
import image167 from "../images/IMG-20261124-WA0013(1).jpg";
import image168 from "../images/IMG-20261124-WA0014(1).jpg";
import image169 from "../images/IMG-20261124-WA0015(1).jpg";
import image170 from "../images/IMG-20261124-WA0016(1).jpg";
import image171 from "../images/IMG-20261124-WA0017(1).jpg";
import image172 from "../images/IMG-20261124-WA0018(1).jpg";
import image173 from "../images/IMG-20261124-WA0019(1).jpg";
import image174 from "../images/IMG-20261124-WA0020(1).jpg";
import image175 from "../images/IMG-20261124-WA0021(1).jpg";
import image176 from "../images/IMG-20261124-WA0022(1).jpg";
import image177 from "../images/IMG-20261124-WA0023(1).jpg";
import image178 from "../images/IMG-20261124-WA0024(1).jpg";
import image179 from "../images/IMG-20261124-WA0025(1).jpg";
import image180 from "../images/IMG-20261124-WA0026.jpg";
import image181 from "../images/IMG-20261124-WA0027(1).jpg";
import image182 from "../images/IMG-20261124-WA0028(1).jpg";
import image183 from "../images/IMG-20261124-WA0029(1).jpg";
import image184 from "../images/IMG-20261124-WA0030(1).jpg";
import image185 from "../images/IMG-20261124-WA0031(1).jpg";
// import image186 from "../images/IMG-20261124-WA0032.jpg";
// import image187 from "../images/IMG-20261124-WA0033.jpg";
// import image188 from "../images/IMG-20261124-WA0034.jpg";
// import image189 from "../images/IMG-20261124-WA0035.jpg";
// import image190 from "../images/IMG-20261124-WA0036.jpg";
// import image191 from "../images/IMG-20261124-WA0037.jpg";
// import image192 from "../images/IMG-20261124-WA0038.jpg";
// import image193 from "../images/IMG-20261124-WA0039.jpg";
// import image194 from "../images/IMG-20261124-WA0040.jpg";
// import image195 from "../images/IMG-20261124-WA0041.jpg";
// import image196 from "../images/IMG-20261124-WA0042.jpg";
// import image197 from "../images/IMG-20261124-WA0043.jpg";
// import image198 from "../images/IMG-20261124-WA0044.jpg";
// import image199 from "../images/IMG-20261124-WA0045.jpg";
// import image200 from "../images/IMG-20261124-WA0046.jpg";
// import image201 from "../images/IMG-20261124-WA0047.jpg";
import image01 from "../images/IMG-20261027-WA0001(1).jpg";
import image203 from "../images/IMG-20261124-WA0149.jpg";
import image204 from "../images/IMG-20261124-WA0150.jpg";
import image205 from "../images/IMG-20261124-WA0151.jpg";
// import image206 from "../images/IMG-20261124-WA0152.jpg";
import image207 from "../images/IMG-20261124-WA0153.jpg";
import image208 from "../images/IMG-20261124-WA0154.jpg";
import image209 from "../images/IMG-20261124-WA0155.jpg";
import image210 from "../images/IMG-20261124-WA0156.jpg";
import image211 from "../images/IMG-20261124-WA0157.jpg";
import image212 from "../images/IMG-20261124-WA0158.jpg";
import image213 from "../images/IMG-20261124-WA0159.jpg";
import image214 from "../images/IMG-20261124-WA0160.jpg";
import image215 from "../images/IMG-20261124-WA0161.jpg";
import image216 from "../images/IMG-20261124-WA0162.jpg";
import image217 from "../images/IMG-20261124-WA0163.jpg";
import image218 from "../images/IMG-20261124-WA0164.jpg";
import image219 from "../images/IMG-20261124-WA0165.jpg";
import image220 from "../images/IMG-20261124-WA0166.jpg";
import image221 from "../images/IMG-20261124-WA0167.jpg";
import image222 from "../images/IMG-20261124-WA0168.jpg";
import image223 from "../images/IMG-20261124-WA0169.jpg";
import image224 from "../images/IMG-20261124-WA0170.jpg";
import image225 from "../images/IMG-20261124-WA0171.jpg";
import image226 from "../images/IMG-20261124-WA0172.jpg";
import image227 from "../images/IMG-20261124-WA0173.jpg";
import image228 from "../images/IMG-20261124-WA0174.jpg";
import image229 from "../images/IMG-20261124-WA0175.jpg";
import image230 from "../images/IMG-20261124-WA0176.jpg";
import image231 from "../images/IMG-20261124-WA0177.jpg";
import image232 from "../images/IMG-20261124-WA0178.jpg";
import image233 from "../images/IMG-20261124-WA0179.jpg";
import image234 from "../images/IMG-20261124-WA0180.jpg";
import image235 from "../images/IMG-20261124-WA0181.jpg";
import image236 from "../images/IMG-20261124-WA0182.jpg";
import image237 from "../images/IMG-20261124-WA0183.jpg";
import image238 from "../images/IMG-20261124-WA0184.jpg";
import image239 from "../images/IMG-20261124-WA0185.jpg";
import image240 from "../images/IMG-20261124-WA0186.jpg";
import image241 from "../images/IMG-20261124-WA0187.jpg";
import image242 from "../images/IMG-20261124-WA0188.jpg";
import image243 from "../images/IMG-20261124-WA0189.jpg";
import image244 from "../images/IMG-20261124-WA0190.jpg";
import image245 from "../images/IMG-20261124-WA0191.jpg";
import image246 from "../images/IMG-20261124-WA0192.jpg";
import image247 from "../images/IMG-20261124-WA0193.jpg";
import image248 from "../images/IMG-20261124-WA0194.jpg";
import image249 from "../images/IMG-20261124-WA0195.jpg";
import image250 from "../images/IMG-20261124-WA01963.jpg";
import image251 from "../images/IMG-20261124-WA0197.jpg";
import image252 from "../images/IMG-20261124-WA0198.jpg";
import image253 from "../images/IMG-20261124-WA0199.jpg";
import image254 from "../images/IMG-20261124-WA0200.jpg";
import image255 from "../images/IMG-20261130-WA0063.jpg"
import image256 from "../images/IMG-20261130-WA0064.jpg"
import image257 from "../images/IMG-20261130-WA0065.jpg"
import image258 from "../images/IMG-20261130-WA0066.jpg"
import image259 from "../images/IMG-20261130-WA0067.jpg"
import image260 from "../images/IMG-20261130-WA0068.jpg"
// import image261 from "../images/IMG-20261130-WA0069.jpg"
// import image262 from "../images/IMG-20261130-WA0070.jpg"
import image263 from "../images/IMG-20261130-WA0071.jpg"
import image264 from "../images/IMG-20261130-WA0072.jpg"
import image265 from "../images/IMG-20261130-WA0073.jpg"
import image266 from "../images/IMG-20261130-WA0074.jpg"
import image267 from "../images/IMG-20261130-WA0075.jpg"
import image268 from "../images/IMG-20261130-WA0076.jpg"
import image269 from "../images/IMG-20261130-WA0077.jpg"
import image270 from "../images/IMG-20261130-WA0078.jpg"
import image271 from "../images/IMG-20261130-WA0079.jpg"
import image272 from "../images/IMG-20261130-WA0080.jpg"
import image273 from "../images/IMG-20261130-WA0081.jpg"
import image274 from "../images/IMG-20261130-WA0082.jpg"
import image275 from "../images/IMG-20261130-WA0083.jpg"
import image276 from "../images/IMG-20261130-WA0084.jpg"
import image277 from "../images/IMG-20261130-WA0085.jpg"
import image278 from "../images/IMG-20261130-WA0086.jpg"
import image279 from "../images/IMG-20261130-WA0087.jpg"
import image280 from "../images/IMG-20261130-WA0088.jpg"
import image281 from "../images/IMG-20261130-WA0089.jpg"
import image282 from "../images/IMG-20261130-WA0090.jpg"
import image283 from "../images/IMG-20261130-WA0091.jpg"
import image284 from "../images/IMG-20261130-WA0092.jpg"
import image285 from "../images/IMG-20261130-WA0093.jpg"
import image286 from "../images/IMG-20261130-WA0094.jpg"
import image287 from "../images/IMG-20261130-WA0095.jpg"
import image288 from "../images/IMG-20261130-WA0096.jpg"
import image289 from "../images/IMG-20261130-WA0097.jpg"
import image290 from "../images/IMG-20261130-WA0098.jpg"
import image291 from "../images/IMG-20261130-WA0099.jpg"
import image292 from "../images/IMG-20261130-WA0100.jpg"
import image293 from "../images/IMG-20261130-WA0101.jpg"
import image294 from "../images/IMG-20261130-WA0102.jpg"
import image295 from "../images/IMG-20261130-WA0110.jpg"
import image296 from "../images/IMG-20261130-WA0111.jpg"
import image297 from "../images/IMG-20261130-WA0112.jpg"
import image298 from "../images/IMG-20261130-WA0113.jpg"
import image299 from "../images/IMG-20261130-WA0114.jpg"
import image300 from "../images/IMG-20261130-WA0115.jpg"
import image302 from "../images/IMG-20261130-WA0116.jpg"
// import image303 from "../images/IMG-20261130-WA0112.jpg"
import image304 from "../images/IMG-20261124-WA0047.jpg"
import image305 from "../images/IMG-20261130-WA0089.jpg"
import image306 from "../images/IMG-20261201-WA0005.jpg"
import image307 from "../images/IMG-20261201-WA0007.jpg"
import image308 from "../images/IMG-20261201-WA0012.jpg"
import image309 from "../images/IMG-20261201-WA0013.jpg"
import image310 from "../images/IMG-20261201-WA0016.jpg"
import image311 from "../images/IMG-20261201-WA0017.jpg"
import image312 from "../images/IMG-20261201-WA0018.jpg"
import image313 from "../images/IMG-20261201-WA0019.jpg"
import image314 from "../images/IMG-20261201-WA0020.jpg"
import image315 from "../images/IMG-20261201-WA0021.jpg"
import image316 from "../images/IMG-20261201-WA0022.jpg"
import image317 from "../images/IMG-20261201-WA0023.jpg"
import image318 from "../images/IMG-20261201-WA0024.jpg"
import image319 from "../images/IMG-20261201-WA0026.jpg"
import image320 from "../images/IMG-20261201-WA0030.jpg"
import image321 from "../images/IMG-20261201-WA0032.jpg"
import image322 from "../images/IMG-20261201-WA0034.jpg"
import image323 from "../images/IMG-20261201-WA0035.jpg"
import image324 from "../images/IMG-20261201-WA0038.jpg"
import image325 from "../images/IMG-20261201-WA0041.jpg"
import image326 from "../images/IMG-20261201-WA0045.jpg"
import image327 from "../images/IMG-20261201-WA0047.jpg"
import image328 from "../images/IMG-20261201-WA0048.jpg"
import image329 from "../images/IMG-20261201-WA0049.jpg"
import image330 from "../images/IMG-20261201-WA0051.jpg"
import image331 from "../images/IMG-20261201-WA0052.jpg"
import image3311 from "../images/IMG-20261202-WA0003.jpg"
import image332 from "../images/IMG-20261202-WA0004.jpg"
import image333 from "../images/IMG-20261202-WA0005.jpg"
import image334 from "../images/IMG-20261202-WA0007.jpg"
import image335 from "../images/IMG-20261202-WA0009.jpg"
import image336 from "../images/IMG-20261202-WA0012.jpg"
import image337 from "../images/IMG-20261202-WA0014.jpg"
import image338 from "../images/IMG-20261202-WA0015.jpg"
import image339 from "../images/IMG-20261203-WA0004.jpg"
import image340 from "../images/IMG-20261203-WA0005.jpg"
import image341 from "../images/IMG-20261203-WA0006.jpg"
import image342 from "../images/IMG-20261203-WA0007.jpg"
import image343 from "../images/IMG-20261203-WA0008.jpg"
import image344 from "../images/IMG-20261203-WA0009.jpg"
import image345 from "../images/IMG-20261203-WA0010.jpg"
import image346 from "../images/IMG-20261203-WA0011.jpg"
import image347 from "../images/IMG-20261203-WA0012.jpg"
import image348 from "../images/IMG-20261203-WA0013.jpg"
import image349 from "../images/IMG-20261203-WA0014.jpg"
import image350 from "../images/IMG-20261203-WA0015.jpg"
import image351 from "../images/IMG-20261203-WA0016.jpg"
import image352 from "../images/IMG-20261203-WA0017.jpg"
import image353 from "../images/IMG-20261203-WA0018.jpg"
import image354 from "../images/IMG-20261203-WA0019.jpg"
import image355 from "../images/IMG-20261203-WA0020.jpg"
import image356 from "../images/IMG-20261203-WA0021.jpg"
import image357 from "../images/IMG-20261203-WA0022.jpg"
import image358 from "../images/IMG-20261203-WA0023.jpg"
import image359 from "../images/IMG-20261204-WA9860.jpg"
import image360 from "../images/IMG-20261204-WA6043.jpg"
import image361 from "../images/IMG-20261204-WA9938.jpg"
import image362 from "../images/IMG-20261204-WA8308.jpg"
import image363 from "../images/IMG-20261204-WA8865.jpg"
import image364 from "../images/IMG-20261204-WA0069.jpg"
import image365 from "../images/IMG-20261204-WA0070(1).jpg"
import image366 from "../images/IMG-20261204-WA0073(1).jpg"
import image367 from "../images/IMG-20261204-WA0076.jpg"
import image368 from "../images/IMG-20261204-WA0077(1).jpg"
import image369 from "../images/IMG-20261204-WA0083(1).jpg"
import image370 from "../images/IMG-20261204-WA0087.jpg"
import image371 from "../images/IMG-20261204-WA0088.jpg"
import image372 from "../images/IMG-20261205-WA0075.jpg"
import image373 from "../images/IMG-20261205-WA0287.jpg"
import image374 from "../images/IMG-20261205-WA0307.jpg"
import image375 from "../images/IMG-20261205-WA0817.jpg"
import image376 from "../images/IMG-20261205-WA0901.jpg"
import image377 from "../images/IMG-20261205-WA0990.jpg"
import image378 from "../images/IMG-20261205-WA1090.jpg"
import image379 from "../images/IMG-20261205-WA1406.jpg"
import image380 from "../images/IMG-20261205-WA1519.jpg"
import image381 from "../images/IMG-20261205-WA1523.jpg"
import image382 from "../images/IMG-20261205-WA2147.jpg"
import image383 from "../images/IMG-20261205-WA2448.jpg"
import image384 from "../images/IMG-20261205-WA2571.jpg"
import image385 from "../images/IMG-20261205-WA2763.jpg"
import image386 from "../images/IMG-20261205-WA2926.jpg"
import image387 from "../images/IMG-20261205-WA3008.jpg"
import image388 from "../images/IMG-20261205-WA3029.jpg"
import image389 from "../images/IMG-20261205-WA3662.jpg"
import image390 from "../images/IMG-20261205-WA3770.jpg"
import image391 from "../images/IMG-20261205-WA4261.jpg"
import image392 from "../images/IMG-20261205-WA4547.jpg"
import image393 from "../images/IMG-20261205-WA5229.jpg"
import image394 from "../images/IMG-20261205-WA5396.jpg"
import image395 from "../images/IMG-20261205-WA5501.jpg"
import image396 from "../images/IMG-20261205-WA5703.jpg"
import image397 from "../images/IMG-20261205-WA6317.jpg"
import image398 from "../images/IMG-20261205-WA6439.jpg"
import image399 from "../images/IMG-20261205-WA6916.jpg"
import image400 from "../images/IMG-20261205-WA6948.jpg"
import image401 from "../images/IMG-20261205-WA6990.jpg"
import image402 from "../images/IMG-20261205-WA7284.jpg"
import image403 from "../images/IMG-20261205-WA7295.jpg"
import image404 from "../images/IMG-20261205-WA7683.jpg"
import image405 from "../images/IMG-20261205-WA7870.jpg"
import image406 from "../images/IMG-20261205-WA8245.jpg"
import image407 from "../images/IMG-20261205-WA8474.jpg"
import image408 from "../images/IMG-20261205-WA8526.jpg"
import image409 from "../images/IMG-20261205-WA8733.jpg"
import image410 from "../images/IMG-20261205-WA9102.jpg"
import image411 from "../images/IMG-20261205-WA9350.jpg"
import image412 from "../images/IMG-20261205-WA9358.jpg"
import image413 from "../images/IMG-20261205-WA4936.jpg"
import image414 from "../images/IMG-20261203-WA0036.jpg"
import image415 from "../images/IMG-20261203-WA0037.jpg"
import image416 from "../images/IMG-20261203-WA0039.jpg"
import image417 from "../images/IMG-20261203-WA0040.jpg"
import image418 from "../images/IMG-20261203-WA0042.jpg"
import image419 from "../images/IMG-20261203-WA0045.jpg"
import image420 from "../images/IMG-20261203-WA0047.jpg"
import image421 from "../images/IMG-20261203-WA0049.jpg"
import image422 from "../images/IMG-20261203-WA0051.jpg"
import image423 from "../images/IMG-20261205-WA0006.jpg"
import image424 from "../images/IMG-20261205-WA0007.jpg"
import image425 from "../images/IMG-20261205-WA0009.jpg"
import image426 from "../images/IMG-20261205-WA0012.jpg"
import image427 from "../images/IMG-20261205-WA0013.jpg"
import image428 from "../images/IMG-20261205-WA0015.jpg"
import image429 from "../images/IMG-20261205-WA0016.jpg"
import image430 from "../images/IMG-20261205-WA0020.jpg"
import image431 from "../images/IMG-20261205-WA0022.jpg"
import image432 from "../images/IMG-20261205-WA0024.jpg"
import image433 from "../images/IMG-20261205-WA0027.jpg"
import image434 from "../images/IMG-20261214-WA0005.jpg"
import image435 from "../images/IMG-20261214-WA0007.jpg"
import image436 from "../images/IMG-20261214-WA0008.jpg"
import image437 from "../images/IMG-20261214-WA0009.jpg"
import image438 from "../images/IMG-20261214-WA0010.jpg"
import image439 from "../images/IMG-20261214-WA0011.jpg"
import image440 from "../images/IMG-20261214-WA0012.jpg"
import image441 from "../images/IMG-20261214-WA0013.jpg"
import image442 from "../images/IMG-20261214-WA0015.jpg"
import image443 from "../images/IMG-20261214-WA0016.jpg"
import image444 from "../images/IMG-20261214-WA0018.jpg"
import image445 from "../images/IMG-20261214-WA0019.jpg"
import image446 from "../images/IMG-20261214-WA0020.jpg"
import image447 from "../images/IMG-20261214-WA0021.jpg"
import image448 from "../images/IMG-20261214-WA0022.jpg"
import image449 from "../images/IMG-20261214-WA0023.jpg"
import image450 from "../images/IMG-20261214-WA0024.jpg"
import image451 from "../images/IMG-20261214-WA0025.jpg"
import image452 from "../images/IMG-20261214-WA0026.jpg"
import image453 from "../images/IMG-20261214-WA0027.jpg"
import image454 from "../images/IMG-20261214-WA0028.jpg"
import image455 from "../images/IMG-20261214-WA0049.jpg"
import image456 from "../images/IMG-20261214-WA0051.jpg"
import image457 from "../images/IMG-20261214-WA0056.jpg"
import image458 from "../images/IMG-20261214-WA0061.jpg"
import image459 from "../images/IMG-20261214-WA0063.jpg"




































































// import image362 fromm "../images/img-20261204-w"










// import image332 from "../images/IMG-20261201-WA0053.jpg"































// import image306 from "../images/IMG-20261130-WA0112.jpg"










// import image295 from "../images/IMG-20261130-WA0103.jpg"
// import image255 from "../images/IMG-20261130-WA0063.jpg"
// import image256 from "../images/IMG-20261130-WA0064.jpg"


const PRODUCT_IMAGES: string[] = [
image434, image435, image436, image437, image438,
image439, image440, image441, image442, image443,
image444, image445, image446, image447, image448,
image449, image450, image451, image452, image453,
image454, image455, image456, image457, image458,
image459,
image3311, image359,image360, image361, image362, image363,
image332, image333, image334, image335, image336,
image337, image338, image339, image340, image341,
image342, image343, image344, image345, image346,
image347, image348, image349, image350, image351,
image352, image353, image354, image355, image356,
image357, image358,  image255, image256,
image257, image258, image259, image260, image263, 
image264, image265, image266,
image267, image268, image269, image270, image271,
image272, image273, image274, image275, image276,
image277, image278, image279, image280, image281,
image282, image283, image284, image285, image286,
image287, image288, image289, image290, image291,
image292, image293, image294, image295, image296,
image297, image298, image299, image300, image302,
image304, image305, image306, image307,image308,
image309, image310, image311, image312, image313,
image314, image315, image316, image317, image318,
image319, image320, image321, image322, image323,
image324, image325, image326, image327, image328,
image329, image330, image331,
   image02, image03, image04, image05,
  image06, image07, image08, image10,
  image11, image12, image14, image15,
  image16, image17, image18, image19, image20,
  image21, image22, image23, image24, image25,
  image26, 
//   image27,
   image28, image29, image30,
  image31, image32, image33, image34, image35,
//   image36,
   image37, image38, image39, image40,
  image41, image42, image43, image44, image45,
  image46, image47, image48, image49, image50,
  image51, 
//    image53,
   image54, image55, 
  
  // image59,image61, image62, image63, image66, image68,   image75, 
  //  image90,   image94, 
  // image69, image97, image98, image99, image100,
  // image101,image102,image103,image104,image105,
  // image106, image108, image109, image110,
  // image111, image112, image113, image114, 
  image147,
// image148, 
image149, image150, image151, image152,
image153, image154, image156, image157, 
image158, image160, image301, image162,
image163, image164, image165, image166, image167,
image168, image169, image170, image171, image172,
image173, image174, image175, image176, image177,
image178, image179, image180, image181, image182,
image183, image184, image185,
// image202,
image01, image203, image204, image205, 
// image206,
image207, image208, image209, image210, image211,
image212, image213, image214, image215, image216,
image217, image218, image219, image220, image221,
image222, image223, image224, image225, image226,
image227, image228, image229, image230, image231,
image232, image233, image234, image235, image236,
image237, image238, image239, image240, image241,
image242, image243, image244, image245, image246,
image247, image248, image249, image250, image251,
image252, 
image253, image254,
image364, image365, image366, image367, image368,
  image369, image370, image371, image372, image373,
  image374, image375, image376, image377, image378, 
  image379, image380, image381, image382, image383,
  image384, image385, image389, image390, image391,
  image392, image393, image394, image395, image396,
  image397, image398, image399, image400, image401,
  image402, image403, image404, image405, image406,
  image407, image408, image409, image410, image411, 
  image412,image386, image387, image388,
  image413, image414, image415, image416, image417,
image418, image419, image420, image421, image422,
image423, image424, image425, image426, image427,
image428, image429, image430, image431, image432,
image433,


// image252, image253, image254,
// image01, image203, image204
  // image143, image144, image145, image146,
  
];

// ---------------------------------------------------------------
// COLLECTION COVER IMAGES
// ---------------------------------------------------------------
const img = (kw: string, id: number, w = 700, h = 880) => {
  const photos: Record<string, string[]> = {
    terracotta: [
      "photo-1485955900006-10f4d324d411",
      "photo-1416879595882-3373a0480b5b",
    ],
    ceramic: [
      "photo-1578500494198-246f612d3b3d",
      "photo-1578749556568-bc2c40e68b61",
    ],
    stone: [
      "photo-1578749556568-bc2c40e68b61",
      "photo-1610701596007-11502861dcfa",
    ],
    rattan: [
      "photo-1594818379496-da1e345b0ded",
      "photo-1616486338812-3dadae4b4ace",
    ],
    green: [
      "photo-1485955900006-10f4d324d411",
      "photo-1416879595882-3373a0480b5b",
    ],
    succulent: [
      "photo-1501004318641-b39e6451bec6",
      "photo-1485955900006-10f4d324d411",
    ],
    tote: [
      "photo-1544816155-12df9643f363",
      "photo-1584917865442-de89df76afd3",
    ],
    handbag: [
      "photo-1584917865442-de89df76afd3",
      "photo-1590874103328-eac38a683ce7",
    ],
    mini: [
      "photo-1584917865442-de89df76afd3",
      "photo-1590874103328-eac38a683ce7",
    ],
    raffia: [
      "photo-1590874103328-eac38a683ce7",
      "photo-1584917865442-de89df76afd3",
    ],
    clutch: [
      "photo-1584917865442-de89df76afd3",
      "photo-1590874103328-eac38a683ce7",
    ],
    canvas: [
      "photo-1544816155-12df9643f363",
      "photo-1584917865442-de89df76afd3",
    ],
    arch: [
      "photo-1618221195710-dd6b41faaea6",
      "photo-1616486338812-3dadae4b4ace",
    ],
    round: [
      "photo-1616486338812-3dadae4b4ace",
      "photo-1618221195710-dd6b41faaea6",
    ],
    wall: [
      "photo-1616486338812-3dadae4b4ace",
      "photo-1618221195710-dd6b41faaea6",
    ],
    vanity: [
      "photo-1618221195710-dd6b41faaea6",
      "photo-1616486338812-3dadae4b4ace",
    ],
    cream: [
      "photo-1556228720-195a672e8a03",
      "photo-1601049541289-9b1b7bbbfe19",
    ],
    moisturizer: [
      "photo-1608248543803-ba4f8c70ae0b",
      "photo-1556229010-6c3f2c9ca5f8",
    ],
    shea: [
      "photo-1601049541289-9b1b7bbbfe19",
      "photo-1556228720-195a672e8a03",
    ],
    night: [
      "photo-1556229010-6c3f2c9ca5f8",
      "photo-1608248543803-ba4f8c70ae0b",
    ],
    hand: [
      "photo-1601049541289-9b1b7bbbfe19",
      "photo-1556228720-195a672e8a03",
    ],
    sunscreen: [
      "photo-1556228720-195a672e8a03",
      "photo-1608248543803-ba4f8c70ae0b",
    ],
    serum: [
      "photo-1608248543803-ba4f8c70ae0b",
      "photo-1601049541289-9b1b7bbbfe19",
    ],
    hyaluronic: [
      "photo-1608248543803-ba4f8c70ae0b",
      "photo-1556229010-6c3f2c9ca5f8",
    ],
    vitamin: [
      "photo-1556229010-6c3f2c9ca5f8",
      "photo-1608248543803-ba4f8c70ae0b",
    ],
    skincare: [
      "photo-1601049541289-9b1b7bbbfe19",
      "photo-1608248543803-ba4f8c70ae0b",
    ],
    rose: [
      "photo-1556229010-6c3f2c9ca5f8",
      "photo-1608248543803-ba4f8c70ae0b",
    ],
    candle: [
      "photo-1603006905003-be475563bc59",
      "photo-1602874801007-bd458bb1b8b6",
    ],
    amber: [
      "photo-1603006905003-be475563bc59",
      "photo-1602874801007-bd458bb1b8b6",
    ],
    vanilla: [
      "photo-1603006905003-be475563bc59",
      "photo-1602874801007-bd458bb1b8b6",
    ],
    lavender: [
      "photo-1603006905003-be475563bc59",
      "photo-1602874801007-bd458bb1b8b6",
    ],
    sandalwood: [
      "photo-1603006905003-be475563bc59",
      "photo-1602874801007-bd458bb1b8b6",
    ],
    votive: [
      "photo-1602874801007-bd458bb1b8b6",
      "photo-1603006905003-be475563bc59",
    ],
    reed: [
      "photo-1603006905003-be475563bc59",
      "photo-1602874801007-bd458bb1b8b6",
    ],
    home: [
      "photo-1616486338812-3dadae4b4ace",
      "photo-1618221195710-dd6b41faaea6",
    ],
    pampas: [
      "photo-1616486338812-3dadae4b4ace",
      "photo-1618221195710-dd6b41faaea6",
    ],
    linen: [
      "photo-1616486338812-3dadae4b4ace",
      "photo-1618221195710-dd6b41faaea6",
    ],
    marble: [
      "photo-1616486338812-3dadae4b4ace",
      "photo-1618221195710-dd6b41faaea6",
    ],
    botanical: [
      "photo-1497250681960-ef046c08a56e",
      "photo-1485955900006-10f4d324d411",
    ],
    knit: [
      "photo-1616486338812-3dadae4b4ace",
      "photo-1618221195710-dd6b41faaea6",
    ],
    pillow: [
      "photo-1616486338812-3dadae4b4ace",
      "photo-1618221195710-dd6b41faaea6",
    ],
    velvet: [
      "photo-1616486338812-3dadae4b4ace",
      "photo-1618221195710-dd6b41faaea6",
    ],
    silk: [
      "photo-1616486338812-3dadae4b4ace",
      "photo-1618221195710-dd6b41faaea6",
    ],
    bath: [
      "photo-1601049541289-9b1b7bbbfe19",
      "photo-1556228720-195a672e8a03",
    ],
    stoneware: [
      "photo-1490312278390-ab64016e0aa9",
      "photo-1578749556568-bc2c40e68b61",
    ],
    glazed: [
      "photo-1578749556568-bc2c40e68b61",
      "photo-1490312278390-ab64016e0aa9",
    ],
    gold: [
      "photo-1490312278390-ab64016e0aa9",
      "photo-1578749556568-bc2c40e68b61",
    ],
    crystal: [
      "photo-1490312278390-ab64016e0aa9",
      "photo-1578749556568-bc2c40e68b61",
    ],
    bamboo: [
      "photo-1601049541289-9b1b7bbbfe19",
      "photo-1616486338812-3dadae4b4ace",
    ],
    jade: [
      "photo-1556229010-6c3f2c9ca5f8",
      "photo-1608248543803-ba4f8c70ae0b",
    ],
    journal: [
      "photo-1544816155-12df9643f363",
      "photo-1455390582262-044cdead277a",
    ],
    spa: [
      "photo-1601049541289-9b1b7bbbfe19",
      "photo-1556229010-6c3f2c9ca5f8",
    ],
  };

  const keyword = kw.split(",")[0].trim().toLowerCase();
  const options = photos[keyword] ?? photos.home;
  const photoId = options[(id - 1) % options.length];

  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
};

type Row = [string, string, number, string, number, string?];

const rows: Row[] = [
           ["Woodedn bag ", "Home & decor", 29500, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Hat ", "Home & decor", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
       ["The Rop", "Home & decor", 69500, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Wool tote bag", "Home & decor", 34000, "journal,notebook,pen", 13, "BESTSELLER"],
       ["QmQ night wear ", "Home & decor", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Gym bag ", "Home & decor", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
    //    ["The Spra ", "Home & decor", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
           ["The Rop  ", "Home & decor", 69500, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Celine paris hat", "Home & decor", 22700, "journal,notebook,pen", 13, "BESTSELLER"],
              ["Celine paris hat", "Home & decor", 22700, "journal,notebook,pen", 13, "BESTSELLER"],
    //    ["The Spray bottle  ", "Home & decor", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
       
       ["The Rop  ", "Home & decor", 69500, "journal,notebook,pen", 13, "BESTSELLER"],
       ["You night wear ", "Home & decor", 21200, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Orange hat ", "Home & decor", 17600, "journal,notebook,pen", 13, "BESTSELLER"],
              ["Camisol T-shirt  ", "Home & decor", 22200, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Wool tote bag  ", "Home & decor", 34000, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Hat cap  ", "Home & decor", 12500, "journal,notebook,pen", 13, "BESTSELLER"],
       ["The Rop ", "Home & decor", 69500, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Church hat ", "Home & decor", 12900, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Brown bag", "Home & decor", 26999, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Wooden hat", "Home & decor", 16400, "journal,notebook,pen", 13, "BESTSELLER"],
             ["You night wear", "Home & decor", 21200, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Seige bag", "Home & decor", 24600, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Mini Jewelry box", "Home & decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
              ["Aromatherapy candle", "Home & decor", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Night wear", "Home & decor", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Hat ", "Home & decor", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Hat ", "Home & decor", 17900, "journal,notebook,pen", 13, "BESTSELLER"],

    ["The Spray bottle  ", "Home & decor", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
       [" Salt & stone body wash", "Body Wash", 29000, "journal,notebook,pen", 13, "BESTSELLER"],
              [" Byoma hydrating serum", "Serums", 33000, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Tatcha the dewy skin cream", "Face Creams", 130000, "journal,notebook,pen", 13, "BESTSELLER"],
              ["Elemis midnight glow ritual", "Serums", 109000, "journal,notebook,pen", 13, "BESTSELLER"],
       ["Kiss New York", "Makeup & Beauty Accessories", 12800, "journal,notebook,pen", 13, "BESTSELLER"],



   [" Egg crate ", "Kitchen & Dining", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Eleganza head massage brush", "Haircare & Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
   [" Excellent houseware", "Kitchen & Dining", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Ceramic mug coaster ", "Kitchen & Dining", 14280, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Children slippers ", "Accessories", 5100, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Sallea strawberry candles", "Candles", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Glass jug ", "Kitchen & Dining", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
   [" Plastic bathing brush ", "Bath & Body", 1900, "journal,notebook,pen", 13, "BESTSELLER"],
   [" Ice block moulder ", "Kitchen & Dining", 6200, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Storage bowl container- gold handle ", "Kitchen & Dining", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Beverage Tins ", "Kitchen & Dining", 9800, "journal,notebook,pen", 13, "BESTSELLER"],
   ["W with love drinking cup ", "Kitchen & Dining", 6850, "journal,notebook,pen", 13, "BESTSELLER"],
   ["8D Eyelashes", "Makeup & Beauty Accessories", 3000, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Christmas mug ", "Kitchen & Dining", 3450, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Fancy kit jug ", "Kitchen & Dining", 6850, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Christmas mug ", "Kitchen & Dining", 3450, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Blue mug ", "Kitchen & Dining", 7600, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Sauce plate ", "Kitchen & Dining", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Salad tong ", "Kitchen & Dining", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
   ["The bathing bowl ", "Bath & Body", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Love shaped plate ", "Kitchen & Dining", 7100, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Love shaped plate ", "Kitchen & Dining", 7100, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Makeup mirror", "Makeup & Beauty Accessories", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
   ["The golden straw glass ", "Kitchen & Dining", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Hong zhi sheng", "Kitchen & Dining", 3600, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Silicon pot holder", "Kitchen & Dining", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Silicon brush", "Kitchen & Dining", 1820, "journal,notebook,pen", 13, "BESTSELLER"],

   ["Eucerin Even Pigment Perfector Dual serum", "Serums", 53200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr. Teals kids", "Bath & Body", 9900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Doris oat milk perfume body wash", "Body Wash", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Tila sunscreen", "Sun Care", 35000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["M Ria skin- coconut body", "Body Care", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
   ["Eucerin oil gel", "Face Creams", 16500, "journal,notebook,pen", 13, "BESTSELLER"],
        // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
        // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Eucerin Urea Repair ", "Body Care", 31500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Auva Azelaic Acid", "Serums", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Laroche Posay  ", "Self-care Accessories", 28450, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Abani body wash- Nutty berries", "Body Wash", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Abani body wash- Vanilla crush", "Body Wash", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr. Teals Coconut oil", "Body Care", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr. teal probiotic balm ", "Body Care", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Niacinamide 10% Body wash", "Body Wash", 17200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Medicube collagen capsule cream", "Face Creams", 24800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Medicube kojic Acid pad", "Masks & Treatments", 24900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr. Teals Magnesium spray", "Bath & Body", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove oat milk & berry brulee sugar scrub ", "Bath & Body", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr. Teals body wash probiotic lemon balm", "Body Wash", 9450, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Abani body lotion", "Body Care", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr. Teals Restoration body lotion", "Body Care", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove exfoliating body polish- Kiwi seeds & cool aloe scent ", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove exfoliating body scrub- Crushed lavender & coconut milk", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove exfoliating body scrub- Colloidal oat meal & colendula oil", "Bath & Body", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr. Teals Vitamin C ", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr. Teals Magnesium spray- Minerals & Essential oils ", "Bath & Body", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Cerave moisturizing cream", "Face Creams", 19350, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Beauty of Joseon Matte sun stick", "Sun Care", 28500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Eucerin Photoaging control sun protection", "Sun Care", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Anua Niacinamide 10 TX4", "Serums", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Beauty of Joseon (Aqua Fresh Rice +B5)", "Sun Care", 18700, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Salicylic acid daily gentle cleanser", "Cleansers", 15200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Double brightening cream", "Face Creams", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Cosrx Low PH gel cleanser", "Cleansers", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove body spray", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove body spray- advanced care", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Propolis light cream ", "Face Creams", 28000 , "journal,notebook,pen", 13, "BESTSELLER"],
        ["E45 Creame", "Body Care", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr Teals Relax Relief", "Bath & Body", 9650, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr Teals Blended Salt Soak", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr Teal Blended salt soak- Vitamin Restore", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr Teals pure epsom salt soaking solution", "Bath & Body", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr Teals Shea Sugar Scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Rice Milk & Velvet Acai", "Bath & Body", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr. Teals Probiotics Lemon", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Kenco caramel latte", "Wellness & Pantry" , 11500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr Teals Shea sugar scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Hollister Feelin Chill", "Bath & Body", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove Relaxing body wash", "Body Wash", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Gordani Gold", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove beauty cream bar", "Bath & Body", 11200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Acivelle Invisible fresh", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Feminelle smoothing shaving gel", "Bath & Body", 16790, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Glacier deodorant", "Bath & Body", 9190, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Bodycology pink vanilla wish", "Bath & Body", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Seba med intimate wash", "Bath & Body", 15000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Activelle invisible fresh", "Bath & Body", 12990, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Oriflame feminelle moisturizing cream", "Body Care", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove moisturizing cream", "Body Care", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Bobycon cherry blossom", "Bath & Body", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Rixos", "Bath & Body", 5300, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dr Teals Aluminium-free deodorant ", "Bath & Body",12000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove- men care mineral powder", "Bath & Body", 7200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Tila cocoa butter", "Body Care", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
        ["M RIA Skin coconut body lotion", "Body Care", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Lizara baby lotion", "Body Care", 12950, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Seba med- Repair lotion", "Body Care", 21000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove advanced care ", "Bath & Body", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Sebamed - Skin care oil ", "Body Care", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dermafactory hair growth tonic", "Haircare & Accessories", 15200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Tila Cocoa butter", "Body Care", 24550, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Seba med- Olive cleansing bar soap", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Tila body wash", "Body Wash", 19500, "journal,notebook,pen", 13, "BESTSELLER"],
        // ["Dr Teals Shea sugar scrub", "Bath & Body", 13400, "journal,notebook,pen", 13, "BESTSELLER"],

  // Pots
  ["Stylpro Wavelength Masks", "Masks & Treatments", 247000, "ceramic,planter", 9],
  ["Cyro Rubber Mask", "Masks & Treatments", 36900, "stone,pot,plant", 7],
  ["Neck and Chest Mask", "Masks & Treatments", 28600, "rattan,basket,plant", 14],
  ["L'occitane cream", "Face Creams", 58900, "green,ceramic,vase", 6, "NEW"],
  ["Byoma Hydrating Toner", "Toners", 29400, "succulent,pot", 18],

  // Bags
  ["Aveeno Body Oil", "Body Care", 18200, "tote,bag,leather", 8, "BESTSELLER"],
  ["Ex-callus Exfoliating Socks", "Body Care", 9500, "handbag,fashion", 5],
  // ["Round-lab Toner 150ml", "Toners", 39500, "mini,handbag", 10],
  ["Medicube Collagen Jelly Cream", "Face Creams", 33000, "raffia,bag", 11, "NEW"],
  ["Exfoliating Toner", "Toners", 39000, "clutch,bag", 7],
  ["Healthy Foot Cream", "Body Care", 18999, "canvas,tote,bag", 20],

  // Mirrors
  // ["Fenty Body Wash", "Body Wash", 64000, "arch,mirror,interior", 4, "THE EDIT"],
  ["Dr. Sam's Cleanser", "Cleansers", 53500, "round,mirror,gold", 6],
  ["Naturium Body Wash", "Body Wash", 48500, "wall,mirror,decor", 5],
  ["Rose Toes Footmask", "Body Care", 20800, "vanity,mirror,makeup", 16],
  ["Cerave Foaming Cleanser", "Cleansers", 31950, "rattan,mirror", 3],

  // Creams
  ["Dove Moisturizing Cream", "Body Care", 2800, "face,cream,jar", 5, "BESTSELLER"],
  ["Vitamin C glowing mask", "Masks & Treatments", 3500, "moisturizer,cream", 9],
  ["The Round lab toner 150ml", "Toners", 39500, "shea,butter,skincare", 13],
  ["Sakura Lip Mask", "Lip Care", 2500, "night,cream,skincare", 6],
  ["Laneige Moisturizer", "Face Creams", 55000, "hand,cream", 22],
  ["Collagen Lip Mask", "Lip Care", 2500, "sunscreen,skincare", 10, "NEW"],

  // Serum
  ["Cudalie Serum", "Serums", 89300, "serum,dropper", 4, "BESTSELLER"],
  ["Sakura Eye Mask", "Eye Care", 2500, "hyaluronic,serum", 7],
  ["Mint Foot Lotion", "Body Care", 9580, "vitamin,serum", 5],
//   ["Glycolic Body Wash", "Body Wash", 41000, "skincare,bottle", 3],
  ["Rhode Facial Ceramide", "Serums", 76600, "rose,mist,spray", 15],

  // Candles
  ["Milk Hydrating Mask", "Masks & Treatments", 3500, "candle,amber", 14, "BESTSELLER"],
  ["Hydrating Socks", "Body Care", 13500, "vanilla,candle", 17],
  ["Collagen Lip Mask", "Lip Care", 12800, "lavender,candle", 11],
  ["Fenty skin toner", "Toners", 79000, "sandalwood,candle", 8],
  ["Collagen Eye Mask", "Eye Care", 2500, "votive,candle", 19],
  ["Beauty of Joseon (Probiotic) ", "Sun Care", 27000, "reed,diffuser", 9, "NEW"],

  // Home Decor
  ["Fenty  Beauty Lip gloss", "Lip Care", 35999, "ceramic,vase", 6, "THE EDIT"],
//   ["Dried Pampas Bundle", "Home Decor", 165000, "pampas,grass", 12],
  ["Collagen gel mask", "Masks & Treatments", 25800, "linen,table,runner", 10],
  ["Pore pad", "Masks & Treatments", 39000, "marble,tray", 8],
  ["Perfume Oil", "Home Fragrance", 6500, "botanical,print,frame", 7],

  // Throws & Linen
  ["Fenty body wash", "Body Wash", 64000, "knit,throw,blanket", 6, "BESTSELLER"],
  ["Sports Armband", "Accessories", 20000, "linen,pillow,bedroom", 12],
  ["Keepsake boxes", "Home Decor", 36900, "velvet,cushion", 15],
  ["Fenty beauty lip gloss", "Lip Care", 35999, "silk,sleep,mask", 20, "NEW"],
  ["rhode cream", "Face Creams", 42500, "bath,towel,spa", 9],

  // Tableware
  ["Biodance Seakelp mask", "Masks & Treatments", 36900, "stoneware,plates", 7],
  ["Pro-collagen cleansing balm", "Cleansers", 131794, "ceramic,mug,coffee", 16],
    ["Biodance bio-collagen mask", "Masks & Treatments", 36900, "stoneware,plates", 7],
  // ["Gold Cutlery Set", "Self-care Accessories", 28800, "gold,cutlery", 5, "THE EDIT"],
  ["Round lab toner 100ml", "Toners", 23200, "crystal,glass,tumbler", 11],
  ["Rhode lip gloss", "Lip Care", 49000, "teapot,tea,ceramic", 6],

  // Self-care Basics
  ["Baylis & Harding present boxes", "Accessories", 36900, "bath,tray,bamboo", 7],
  ["Thrill seeker glassy gloss", "Lip Care", 22500, "jade,roller,skincare", 18],
  // ["Silk Scrunchie Set", "Haircare & Accessories", 6200, "silk,scrunchie", 25, "NEW"],
//   ["Premium Incense cones ", "Home Fragrance", 7800, "bath,salts,spa", 14],
  ["Foot Scrub", "Bath & Body", 1000, "journal,notebook,pen", 13, "BESTSELLER"],

  // Books
  ["The Soft Edit Journal", "Books & Journals", 14990 , "journal,book", 24, "NEW"],
  // ["Hair & body fragrance ", "Home Fragrance", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Whole body deodorant", "Bath & Body", 14900, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Hazel Cleanser", "Cleansers", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Mushy cleanser", "Cleansers", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Estrid Razor", "Self-care Accessories", 26500, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["L'occitane Hand balm (cream flavour)", "Body Care", 79880, "journal,notebook,pen", 13, "BESTSELLER"],
    // ["Rhode Lip treatment", "Lip Care", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
      // ["Exfoliating Facial Towel ", "Bath & Body", 11000, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Disposable Bath Towel", "Bath & Body", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
    // ["Bath Crystals", "Bath & Body", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
      // ["Cottonelle", "Self-care Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Soy wax candle", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
    // ["Litbright Scented Candle", "Candles", 15300, "journal, notebook, pen", 13, "BESTSELLER"],
  // ["Citronella Outdoor candle ", "Candles", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Citronella Bucket candle ", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],  
  // ["Rose & Mysterious oud Scented candle", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Veyes natural aroma(Air Freshener) ", "Home Fragrance", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Flickering flame ", "Self-care Accessories", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Eyelash Adhesive", "Makeup & Beauty Accessories", 900, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Home & Styling Collection ", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Coconut, white amber, vanilla, sandalwoos scented candle", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Led Candle", "Candles", 12000, "journal,notebook,pen", 13, "BESTSELLER"], 
  // ["Vanilla Caramel Scented candle ", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Grape essential oil ", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
    // ["AB Room spray ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Iced Violet Home Fragrance", "Home Fragrance", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Splenda Fragrance", "Home Fragrance", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Fragrant Disc", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Fenty body wash", "Body Wash", 64000, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Double-sided tabletop mirror", "Home Decor", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Press-on nails-12 pieces", "Makeup & Beauty Accessories", 4200, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Disposable Bath Towel", "Bath & Body", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Twinings Strawberry & Raspberry Tea ", "Wellness & Pantry", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Finishing Bag", "Makeup & Beauty Accessories", 3900, "journal,notebook,pen", 13, "BESTSELLER"],
  ["8D-Eyelashes(A pair) ", "Makeup & Beauty Accessories",3000, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Multi-function hanger with clips ", "Home Decor", 8700, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Loyd Cold Tea ", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Mokate Ice Frappe ", "Wellness & Pantry", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Neck Pillow (Large)", "Accessories", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
    // ["Neck Pillow (Large)", "Accessories", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Splenda Zero-calorie sweetener ", "Wellness & Pantry", 26000, "journal,notebook,pen", 13, "BESTSELLER"],
  ["La Dolce Vita Wall art ", "Home Decor", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Macrame wall mirror (big)", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Macrame wall mirror (big)", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Fannest cleaning cloth ", "Home Decor", 4950, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Soap savers ", "Self-care Accessories", 5900, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Makeup Remover (Cleansing towlettes) ", "Cleansers", 14366, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Blossomakeup Eyeliner ", "Makeup & Beauty Accessories", 1800, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Spa headband & wristband set ", "Haircare & Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Keratin hair care", "Haircare & Accessories", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Eco argan oil ", "Haircare & Accessories", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Eco olive oil ", "Haircare & Accessories", 8000, "journal,notebook,pen", 13, "BESTSELLER"],
  [ "Professional hair comb", "Haircare & Accessories", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Conditioner hair cap", "Haircare & Accessories", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Hair-brush", "Haircare & Accessories", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Excellent houseware ", "Kitchen & Dining", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Makeup / Pencil Pouch", "Makeup & Beauty Accessories", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Silky Bonnet", "Haircare & Accessories", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Edge cnontrol hair gel", "Haircare & Accessories", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Pimple patches", "Masks & Treatments", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
    ["NuskiBell Bonnet", "Haircare & Accessories", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Lock-in setting spray", "Makeup & Beauty Accessories", 14300, "journal,notebook,pen", 13, "BESTSELLER"], 
   ["Della vita knot headband ", "Haircare & Accessories", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Travel bottleset ", "Accessories", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Hair comb", "Haircare & Accessories", 6700, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Kingeyes makeup spray", "Makeup & Beauty Accessories", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Hair Ties", "Haircare & Accessories", 1500, "journal,notebook,pen", 13, "BESTSELLER"],
  ["Purple brush ", "Bath & Body", 2200, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash", "Body Wash", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
  // ["dishie serum", "Serums", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
    ["Polythene bag", "Accessories", 2500, "terracotta,plant,pot", 12, "BESTSELLER"],
      ["Grape essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Coconut essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
                // ["Mango essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Honey peach essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Green lime oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Spa solace fragrance diffuser", "Home Fragrance", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Room Spray", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Mango peach essential oil", "Home Fragrance", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["AB Fragrant Disc", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["", "Miscellaneous", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Kuxuan Fragrances - Vanilla Snake", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Kuxuan Fragrances - Dream Lavender", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Aroma Di Rogito Scented candle (Love)", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Bougie parfume", "Home Fragrance", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Litbright Scented Candle white tea & wild mint", "Candles", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Serenity Candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Splendid Fragrance Diffuser  ", "Home Fragrance", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Serenity soy wax candle patissier  ", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Kuxuan Fragrances- English Pearl Freesia", "Home Fragrance", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Scented candles (Rose & Mysterious oud) ", "Candles", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Jewelry box", "Home Decor", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Citronella outdoor candle", "Candles", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Urban Home Fragrance", "Home Fragrance", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Mokate Gold premium coffee", "Wellness & Pantry", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
                ["Aroma Di Rogito Scented Candle ( Bestfriend)", "Candles", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Mokate gold premium coffee 3 in 1", "Wellness & Pantry", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Rose wonderland fragranced diffuser ", "Home Fragrance", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["", "Miscellaneous", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Aroma Di Rogito Scented Candle (Let's Misbehave) ", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["", "Miscellaneous", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Loyd Warming Juicy Lemon ", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Blackberry & bay premium incense cones (big)", "Miscellaneous", 7800, "journal,notebook,pen", 13, "BESTSELLER"],
        [" ", "Miscellaneous", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Calabash candle", "Candles", 16900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["", "Miscellaneous", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["AB Fragrant Disc ", "Home Fragrance", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Loyd Plum & cinnamon", "Wellness & Pantry", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Haute Home Fragrance", "Home Fragrance", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
        [" ", "Miscellaneous", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Bougie Parafumer Candle ", "Candles", 39000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Room Spray AB (Marshmellow Rose) ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Aroma Di Rogito Cute Little Rose", "Home Fragrance", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Citronella candle wax 160g", "Candles", 39000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Room Spray AB (Marshmellow Rose) ", "Home Fragrance", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["LED candle", "Candles", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Litbright Candle light Japanese quincel", "Candles", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
                ["Aroma Di Rogito Scented Candle (Peace) ", "Candles", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Aroma Di Rogito Cute Little Rose", "Home Fragrance", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
                ["Cosmetic Box", "Home Decor", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
                        ["Nature EAU NABATI Oil Diffuser", "Home Fragrance", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Cosmetic Box ", "Home Decor", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
                ["Baby Seba med boy milk", "Body Care", 15000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Seba med moisturising baby lotion", "Body Care", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Eucerin pigment perfector (daycare)", "Face Creams", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Seba med cleansing bar (small) ", "Bath & Body", 7800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Eucerin pigment perfector (nightcare)", "Face Creams", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Eucerin moisturising body cream", "Body Care", 32800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Madagascar centella", "Serums", 32000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["L'occitane en provence shower oil (250ml) ", "Bath & Body", 52500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Journal", "Books & Journals", 15500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- He who promised is faithful", "Books & Journals", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- Power words", "Books & Journals", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Home & styling collection", "Home Decor", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Majestic pure massage oil", "Body Care", 28400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- How teens win", "Books & Journals", 16550, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- 3-minute prayers for brave boys ", "Books & Journals", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Eucerin hydra repair", "Face Creams", 28850, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Sketch book", "Books & Journals", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Bible devotion for girls", "Books & Journals", 14200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- How to win friends and influence people", "Books & Journals", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Washi tape", "Books & Journals", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["3- minute devotion for girls", "Books & Journals", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- Surrounded by liars", "Books & Journals", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The praying woman's devotional", "Books & Journals", 14600, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- A Parent's Guide To Youtube ", "Books & Journals", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dishie serum", "Serums", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- Moments with God for men", "Books & Journals", 13600, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Biodeance refreshing sea mask", "Masks & Treatments", 36900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["NLT Premium gift bible", "Books & Journals", 25000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- Venice Italy", "Books & Journals", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Blackberry & bay premium incense sticks (small) ", "Home Fragrance", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Mushy face & body cleanser", "Cleansers", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- Surrounded by bad bosses", "Books & Journals", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Flickering flame", "Candles", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- 3-minute prayers for courageous girls", "Books & Journals", 12200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Bible devotion for boys", "Books & Journals", 14200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- Hidden Potentials", "Books & Journals", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- One Minute Devotion For Girls", "Books & Journals", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- Finding  Me", "Books & Journals", 30800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- A Parent's Guide To Pornography", "Books & Journals", 8500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- Surrounded by idiots", "Books & Journals", 18800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Medicube face brush", "Self-care Accessories", 18930, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Acai berry bath crystals", "Bath & Body", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Activelle Deodorant", "Bath & Body", 12990, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- Raising the complete child", "Books & Journals", 10700, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Eyelash Adhesive", "Makeup & Beauty Accessories", 900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["The book- Capri Dolce Vita", "Books & Journals", 12200, "journal,notebook,pen", 15, "BESTSELLER"],
        // ["Veyes Reed Diffuse", "Home Fragrance", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Women's devotional bible", "Books & Journals", 29500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Marvis whitening mint", "Bath & Body", 28000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Exfoliating facial towels", "Bath & Body", 11000, "journal,notebook,pen", 13, "BESTSELLER"],
                ["Veyes reed diffuse", "Home Fragrance", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Botanical mood", "Home & Decor", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Mobile phone camera fill light", "Home & Decor", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Plastic Hangers- 5pcs", "Bath & Body", 3900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Makeup posture", "Makeup & lashes", 1200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Atmosphere mirror", "Home & Decor", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Purple Pillow", "Home & Decor", 8950, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Flower & Garden Vase", "Home & Decor", 15500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Bathroom solutions", "Bath & Body", 8800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Decorative book", "Books", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
        ["jewelry box", "Makeup & lashes", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Haoda bathroom supplies", "Bath & Body", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Snacks bowl", "Kitchen & dining", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Atmosphere pot pourri Eucalyptus", "Home & Decor", 8800, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Pencil Sharpener" , "Home & Decor", 1800 , "journal,notebook,pen", 13, "BESTSELLER"],
        ["Soft Sub Edge control", "Home & Decor", 3800 , "journal,notebook,pen", 13, "BESTSELLER"],
        ["Amra Pods", "Bath & Body", 7200, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Sure Wholebody", "Bath & Body", 14900, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Sunday Rain Bath Crystals", "Bath & Body", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Hollister feeling glow", "Bath & Body", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
        ["Dove Nourishing Body wash", "Bath & Body", 24000, "journal,notebook,pen", 13, "BESTSELLER"],


        
       


        // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
        // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
        // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
        // ["Serenity candle", "Candles", 28900, "journal,notebook,pen", 13, "BESTSELLER"],




        
        // ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],





        










  


  
      //  ["Feminelle Body-wash ", "Body Wash", 14990, "journal,notebook,pen", 13, "BESTSELLER"],




        










  



            



];

const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
  const id = i + 1;

  return {
    id: 100 + id,
    name: r[0],
    category: r[1],
    price: r[2],
    image: PRODUCT_IMAGES[i],
    stock: r[4],
    tag: r[5],
    bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
    frequent: frequentIds.has(id),
    blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
  };
});

export const COLLECTIONS = [
  { name: "Accessories", slug: "accessories", kw: "accessories", blurb: "Useful little pieces for everyday living." },
  { name: "Bath & Body", slug: "bath-body", kw: "bath,body care", blurb: "Comforting rituals for body, bath and beyond." },
  { name: "Body Care", slug: "body-care", kw: "body care,skincare", blurb: "Nourishing care for skin from neck to toe." },
  { name: "Body Wash", slug: "body-wash", kw: "body wash", blurb: "A fresh, thoughtful cleanse for every shower." },
  { name: "Books & Journals", slug: "books-journals", kw: "book,journal", blurb: "A little inspiration for a softer everyday." },
  { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
  { name: "Cleansers", slug: "cleansers", kw: "skincare,cleanser", blurb: "A fresh start for your daily skincare ritual." },
  { name: "Eye Care", slug: "eye-care", kw: "eye care", blurb: "Delicate care for the eye area." },
  { name: "Face Creams", slug: "face-creams", kw: "skincare,face cream", blurb: "Everyday comfort and hydration for your face." },
  { name: "Haircare & Accessories", slug: "haircare-accessories", kw: "haircare", blurb: "Thoughtful essentials for your hair and styling rituals." },
  { name: "Home Decor", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
  { name: "Home Fragrance", slug: "home-fragrance", kw: "home fragrance,candle", blurb: "Scented touches for a softer atmosphere." },

  { name: "Kitchen & Dining", slug: "kitchen-dining", kw: "ceramic,kitchen", blurb: "Lovely pieces for your kitchen and table." },
  { name: "Lip Care", slug: "lip-care", kw: "lip care", blurb: "Comfort and care for your lips." },
  { name: "Makeup & Beauty Accessories", slug: "makeup-beauty-accessories", kw: "makeup,beauty", blurb: "Finishing touches for your beauty routine." },
  { name: "Masks & Treatments", slug: "masks-treatments", kw: "skincare,face mask", blurb: "Targeted skincare moments for a little extra care." },
  { name: "Miscellaneous", slug: "miscellaneous", kw: "self care,beauty", blurb: "A few lovely finds awaiting their perfect routine." },
  { name: "Self-care Accessories", slug: "self-care-accessories", kw: "self care,beauty", blurb: "Small essentials for your everyday self-care." },
  { name: "Serums", slug: "serums", kw: "skincare,serum", blurb: "Targeted care, thoughtful formulas." },
  { name: "Sun Care", slug: "sun-care", kw: "sunscreen", blurb: "Daily protection for skin under the sun." },
  { name: "Toners", slug: "toners", kw: "skincare,toner", blurb: "A refreshing step between cleansing and moisturising." },
  { name: "Wellness & Pantry", slug: "wellness-pantry", kw: "tea,coffee", blurb: "Little comforts for your daily pause." },
].map((c, i) => ({
  ...c,
  image: img(c.kw, 300 + i, 800, 1000),
  count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
}));

export const SHOP_BANNERS = [
  { collection: "Bath & Body", headline: "Make bath time a ritual.", text: "Washes, scrubs and soaks for a softer day.", kw: "bath,body care" },
  { collection: "Candles", headline: "Light up a slower evening.", text: "Scented and soy candles. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
  { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
  { collection: "Home Fragrance", headline: "Make home smell like you.", text: "Diffusers, room sprays, oils and incense.", kw: "aroma,fragrance" },
  { collection: "Kitchen & Dining", headline: "Set the table with love.", text: "Mugs, jugs, plates and everyday table pieces.", kw: "tableware,home" },
  { collection: "Books & Journals", headline: "Slow down with a good page.", text: "Books and journals for quiet mornings and evenings.", kw: "book,journal" },
];

// ---------------------------------------------------------------
// LOVER VIDEOS
// ---------------------------------------------------------------
export type LoverVideo = {
  id: number;
  title: string;
  product: string;
  src: string;
  sourceUrl: string;
  duration: string;
  muted: boolean;
  loop: boolean;
  playsInline: boolean;
};

export const LOVER_VIDEOS: LoverVideo[] = [
  {
    id: 1,
    title: "Your morning glow ritual",
    product: "The Daily Glow Serum",
    src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
    sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
    duration: "3 seconds",
    muted: true,
    loop: true,
    playsInline: true,
  },
  {
    id: 2,
    title: "A moment of deep hydration",
    product: "Cloud Nine Moisturiser",
    src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
    sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
    duration: "28 seconds",
    muted: true,
    loop: true,
    playsInline: true,
  },
  {
    id: 3,
    title: "The soft skin ritual",
    product: "Soft Focus Face Cream",
    src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
    sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
    duration: "11 seconds",
    muted: true,
    loop: true,
    playsInline: true,
  },
  {
    id: 4,
    title: "Slow evenings, warm light",
    product: "Amber Dusk Candle",
    src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
    sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
    duration: "Product ambience",
    muted: true,
    loop: true,
    playsInline: true,
  },
  {
    id: 5,
    title: "A little green moment",
    product: "Terracotta Bloom Plant Pot",
    src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
    sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
    duration: "Skincare and plant styling",
    muted: true,
    loop: true,
    playsInline: true,
  },
  {
    id: 6,
    title: "Everyday, carried beautifully",
    product: "The Everyday Tote",
    src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
    sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
    duration: "13 seconds",
    muted: true,
    loop: true,
    playsInline: true,
  },
  {
    id: 7,
    title: "A softer view of home",
    product: "Arch Standing Mirror",
    src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
    sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
    duration: "22 seconds",
    muted: true,
    loop: true,
    playsInline: true,
  },
  {
    id: 8,
    title: "Make room for softness",
    product: "Cloud Knit Throw",
    src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
    sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
    duration: "28 seconds",
    muted: true,
    loop: true,
    playsInline: true,
  },
  {
    id: 9,
    title: "A bath-night reset",
    product: "Bath Salts — Eucalyptus",
    src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
    sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
    duration: "Product ambience",
    muted: true,
    loop: true,
    playsInline: true,
  },
  {
    id: 10,
    title: "A little ritual, every day",
    product: "Hydra Dew Serum",
    src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
    sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
    duration: "12 seconds",
    muted: true,
    loop: true,
    playsInline: true,
  },
];

export const MARQUEE_ITEMS = [
  "Bath & Body",
  "Serums",
  "Candles",
  "Home Fragrance",
  "Kitchen & Dining",
  "Haircare & Accessories",
  "Lip Care",
  "Home Decor",
  "Books & Journals",
  "Wellness & Pantry",
];

export const QUOTES = [
  "It's literally The Soft Edit. Live beautifully.",
  "Self-care is not selfish. It is how you refill your cup.",
  "Make room for a softer kind of life.",
  "Rest is a ritual, not a reward.",
  "Be gentle with yourself. You are doing beautifully.",
  "Small rituals, big glow.",
];

export const ngn = (n: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");



// // // The Soft Edit — catalogue data.
// // // Product images are imported from src/images (image01 - image54).
// // // Replace any file in src/images with your own photo of the same name to update it.

// // export type StoreProduct = {
// //   id: number;
// //   name: string;
// //   category: string; // one of COLLECTIONS[].name
// //   price: number; // Naira
// //   image: string;
// //   stock: number;
// //   tag?: string;
// //   bestSeller?: boolean;
// //   frequent?: boolean;
// //   blurb: string;
// // };

// // // ---------------------------------------------------------------
// // // PRODUCT IMAGES — imported (54 total)
// // // Put image01.jpg ... image54.jpg inside src/images/
// // // If your files are .png or .webp, change the extension below.
// // // ---------------------------------------------------------------
// // import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// // import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// // import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// // import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// // import image05 from "../images/IMG-20261115-WA0017.jpg";
// // import image06 from "../images/IMG-20261115-WA0018.jpg";
// // import image07 from "../images/IMG-20261115-WA0019.jpg";
// // import image08 from "../images/IMG-20261115-WA0020.jpg";
// // import image09 from "../images/IMG-20261115-WA0021.jpg";

// // import image10 from "../images/IMG-20261115-WA0022.jpg";
// // import image11 from "../images/IMG-20261115-WA0023.jpg";
// // import image12 from "../images/IMG-20261115-WA0024.jpg";
// // import image13 from "../images/IMG-20261115-WA0025.jpg";
// // import image14 from "../images/IMG-20261115-WA0026.jpg";
// // import image15 from "../images/IMG-20261115-WA0027.jpg";
// // import image16 from "../images/IMG-20261115-WA0028.jpg";
// // import image17 from "../images/IMG-20261115-WA0029.jpg";
// // import image18 from "../images/IMG-20261115-WA0030.jpg";
// // import image19 from "../images/IMG-20261115-WA0031.jpg";
// // import image20 from "../images/IMG-20261115-WA0032.jpg";
// // import image21 from "../images/IMG-20261115-WA0033.jpg";
// // import image22 from "../images/IMG-20261115-WA0034.jpg";
// // import image23 from "../images/IMG-20261115-WA0035.jpg";
// // import image24 from "../images/IMG-20261115-WA0036.jpg";
// // import image25 from "../images/IMG-20261115-WA0037.jpg";
// // import image26 from "../images/IMG-20261115-WA0038.jpg";
// // import image27 from "../images/IMG-20261115-WA0039.jpg";
// // import image28 from "../images/IMG-20261115-WA0040.jpg";
// // import image29 from "../images/IMG-20261115-WA0041.jpg";
// // import image30 from "../images/IMG-20261115-WA0042.jpg";
// // import image31 from "../images/IMG-20261115-WA0043.jpg";
// // import image32 from "../images/IMG-20261115-WA0044.jpg";
// // import image33 from "../images/IMG-20261115-WA0045.jpg";
// // import image34 from "../images/IMG-20261115-WA0046.jpg";
// // import image35 from "../images/IMG-20261115-WA0047.jpg";
// // import image36 from "../images/IMG-20261115-WA0048.jpg";
// // import image37 from "../images/IMG-20261115-WA0049.jpg";
// // import image38 from "../images/IMG-20261115-WA0050.jpg";
// // import image39 from "../images/IMG-20261115-WA0051.jpg";
// // import image40 from "../images/IMG-20261115-WA0052.jpg";
// // import image41 from "../images/IMG-20261115-WA0053.jpg";
// // import image42 from "../images/IMG-20261115-WA0054.jpg";
// // import image43 from "../images/IMG-20261115-WA0055.jpg";
// // import image44 from "../images/IMG-20261115-WA0056.jpg";
// // import image45 from "../images/IMG-20261115-WA0057.jpg";
// // import image46 from "../images/IMG-20261115-WA0058.jpg";
// // import image47 from "../images/IMG-20261115-WA0059.jpg";
// // import image48 from "../images/IMG-20261115-WA0060.jpg";
// // import image49 from "../images/IMG-20261115-WA0061.jpg";
// // import image50 from "../images/IMG-20261115-WA0062.jpg";
// // import image51 from "../images/IMG-20261115-WA0063.jpg";
// // import image52 from "../images/IMG-20261115-WA0064.jpg";
// // import image53 from "../images/IMG-20261115-WA0065.jpg";
// // import image54 from "../images/IMG-20261115-WA0068.jpg";
// // import image55 from "../images/books.jpg"
// // // Same order as the rows below: image01 = first product, image54 = last product.
// // const PRODUCT_IMAGES: string[] = [
// //   image01, image02, image03, image04, image05, image06, image07, image08, image09, image10,
// //   image11, image12, image13, image14, image15, image16, image17, image18, image19, image20,
// //   image21, image22, image23, image24, image25, image26, image27, image28, image29, image30,
// //   image31, image32, image33, image34, image35, image36, image37, image38, image39, image40,
// //   image41, image42, image43, image44, image45, image46, image47, image48, image49, image50,
// //   image51, image52, image53, image54,image55
// // ];

// // // const img = (kw: string, id: number, w = 700, h = 880) =>
// // //   `https://loremflickr.com/${w}/${h}/${kw}?lock=${id}`;

// // // Still used for the collection cover images below (not the products).
// // const img = (kw: string, id: number, w = 700, h = 880) => {
// //   const photos: Record<string, string[]> = {
// //     terracotta: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     ceramic: [
// //       "photo-1578500494198-246f612d3b3d",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     stone: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1610701596007-11502861dcfa",
// //     ],
// //     rattan: [
// //       "photo-1594818379496-da1e345b0ded",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     green: [
// //       "photo-1485955900006-10f4d324d411",
// //       "photo-1416879595882-3373a0480b5b",
// //     ],
// //     succulent: [
// //       "photo-1501004318641-b39e6451bec6",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     tote: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     handbag: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     mini: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     raffia: [
// //       "photo-1590874103328-eac38a683ce7",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     clutch: [
// //       "photo-1584917865442-de89df76afd3",
// //       "photo-1590874103328-eac38a683ce7",
// //     ],
// //     canvas: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1584917865442-de89df76afd3",
// //     ],
// //     arch: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     round: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     wall: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     vanity: [
// //       "photo-1618221195710-dd6b41faaea6",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     cream: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     moisturizer: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     shea: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     night: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     hand: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     sunscreen: [
// //       "photo-1556228720-195a672e8a03",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     serum: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1601049541289-9b1b7bbbfe19",
// //     ],
// //     hyaluronic: [
// //       "photo-1608248543803-ba4f8c70ae0b",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //     vitamin: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     skincare: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     rose: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     candle: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     amber: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     vanilla: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     lavender: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     sandalwood: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     votive: [
// //       "photo-1602874801007-bd458bb1b8b6",
// //       "photo-1603006905003-be475563bc59",
// //     ],
// //     reed: [
// //       "photo-1603006905003-be475563bc59",
// //       "photo-1602874801007-bd458bb1b8b6",
// //     ],
// //     home: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pampas: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     linen: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     marble: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     botanical: [
// //       "photo-1497250681960-ef046c08a56e",
// //       "photo-1485955900006-10f4d324d411",
// //     ],
// //     knit: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     pillow: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     velvet: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     silk: [
// //       "photo-1616486338812-3dadae4b4ace",
// //       "photo-1618221195710-dd6b41faaea6",
// //     ],
// //     bath: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556228720-195a672e8a03",
// //     ],
// //     stoneware: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     glazed: [
// //       "photo-1578749556568-bc2c40e68b61",
// //       "photo-1490312278390-ab64016e0aa9",
// //     ],
// //     gold: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     crystal: [
// //       "photo-1490312278390-ab64016e0aa9",
// //       "photo-1578749556568-bc2c40e68b61",
// //     ],
// //     bamboo: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1616486338812-3dadae4b4ace",
// //     ],
// //     jade: [
// //       "photo-1556229010-6c3f2c9ca5f8",
// //       "photo-1608248543803-ba4f8c70ae0b",
// //     ],
// //     journal: [
// //       "photo-1544816155-12df9643f363",
// //       "photo-1455390582262-044cdead277a",
// //     ],
// //     spa: [
// //       "photo-1601049541289-9b1b7bbbfe19",
// //       "photo-1556229010-6c3f2c9ca5f8",
// //     ],
// //   };

// //   const keyword = kw.split(",")[0].trim().toLowerCase();
// //   const options = photos[keyword] ?? photos.home;
// //   const photoId = options[(id - 1) % options.length];

// //   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// // };


// // type Row = [string, string, number, string, number, string?];

// // const rows: Row[] = [
// //   // Pots
// //   ["Polythene bag", "Masks", 5000, "terracotta,plant,pot", 12, "BESTSELLER"],
// //   ["Stylpro Wavelength Masks", "Pots", 24700, "ceramic,planter", 9],
// //   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
// //   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
// //   ["L'occitane cream", "Cream", 25400, "green,ceramic,vase", 6, "NEW"],
// //   ["Byoma Hydrating Toner", "Toner", 22500, "succulent,pot", 18],
// //   // Bags
// //   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
// //   ["Ex-callus Exfoliating Socks", "Bags", 22000, "handbag,fashion", 5],
// //   ["Round-lab Toner", "Bags", 29800, "mini,handbag", 10],
// //   ["Collagen Jelly Cream", "Bags", 27500, "raffia,bag", 11, "NEW"],
// //   ["Exfoliating Toner", "Bags", 21500, "clutch,bag", 7],
// //   ["Foot Cream", "Creams", 12800, "canvas,tote,bag", 20],
// //   // Mirrors
// //   ["Fenty Body Wash", "Mirrors", 28000, "arch,mirror,interior", 4, "THE EDIT"],
// //   ["Dr. Sam's Cleanser", "Mirrors", 36500, "round,mirror,gold", 6],
// //   ["Naturium Body Wash", "Mirrors", 35000, "wall,mirror,decor", 5],
// //   ["Rose Toes Footmask", "Mirrors", 11500, "vanity,mirror,makeup", 16],
// //   ["Cerave Foaming Cleanser", "Mirrors", 42000, "rattan,mirror", 3],
// //   // Creams
// //   ["Dove Moisturizing Cream", "Creams", 27500, "face,cream,jar", 5, "BESTSELLER"],
// //   ["Vitamin C glowing mask", "Creams", 16000, "moisturizer,cream", 9],
// //   ["The Round lab toner", "Creams", 14500, "shea,butter,skincare", 13],
// //   ["Lip Mask", "Creams", 19800, "night,cream,skincare", 6],
// //   ["Velvet Hand Cream", "Creams", 7800, "hand,cream", 22],
// //   ["Daily Veil SPF 50", "Creams", 15500, "sunscreen,skincare", 10, "NEW"],
// //   // Serums
// //   ["The Daily Glow Serum", "Serums", 14000, "serum,dropper", 4, "BESTSELLER"],
// //   ["Hydra Dew Serum", "Serums", 15200, "hyaluronic,serum", 7],
// //   ["Vitamin C Radiance Drops", "Serums", 16800, "vitamin,serum", 5],
// //   ["Overnight Repair Elixir", "Serums", 21000, "skincare,bottle", 3],
// //   ["Rose Petal Face Mist", "Serums", 9500, "rose,mist,spray", 15],
// //   // Candles
// //   ["Amber Dusk Candle", "Candles", 13500, "candle,amber", 14, "BESTSELLER"],
// //   ["Vanilla Cloud Candle", "Candles", 12500, "vanilla,candle", 17],
// //   ["Lavender Hour Candle", "Candles", 12800, "lavender,candle", 11],
// //   ["Sandalwood Glow Candle", "Candles", 14800, "sandalwood,candle", 8],
// //   ["Mini Votive Trio", "Candles", 8200, "votive,candle", 19],
// //   ["Reed Diffuser — Soft Linen", "Candles", 16500, "reed,diffuser", 9, "NEW"],
// //   // Home Decor
// //   ["Sculpted Ceramic Vase", "Books", 24500, "ceramic,vase", 6, "THE EDIT"],
// //   ["Dried Pampas Bundle", "Books", 9800, "pampas,grass", 12],
// //   ["Linen Table Runner", "Books", 11800, "linen,table,runner", 10],
// //   ["Marble Trinket Tray", "Books", 14200, "marble,tray", 8],
// //   ["Framed Botanical Print", "Books", 19500, "botanical,print,frame", 7],
// //   // Throws & Linen
// //   ["Cloud Knit Throw", "Throws & Linen", 38500, "knit,throw,blanket", 6, "BESTSELLER"],
// //   ["Pure Linen Pillowcase Pair", "Throws & Linen", 18500, "linen,pillow,bedroom", 12],
// //   ["Velvet Cushion Cover", "Throws & Linen", 11200, "velvet,cushion", 15],
// //   ["Silk Sleep Eye Mask", "Throws & Linen", 8800, "silk,sleep,mask", 20, "NEW"],
// //   ["Waffle Bath Towel Set", "Throws & Linen", 26500, "bath,towel,spa", 9],
// //   // Tableware
// //   ["Stoneware Dinner Plate Set", "Tableware", 32500, "stoneware,plates", 7],
// //   ["Glazed Coffee Mug Duo", "Tableware", 10500, "ceramic,mug,coffee", 16],
// //   ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
// //   ["Crystal Tumbler Pair", "Tableware", 13800, "crystal,glass,tumbler", 11],
// //   ["Ceramic Teapot & Cups", "Tableware", 24800, "teapot,tea,ceramic", 6],
// //   // Self-care Basics
// //   ["Bamboo Bath Tray", "Self-care Basics", 19800, "bath,tray,bamboo", 7],
// //   ["Jade Face Roller", "Self-care Basics", 7800, "jade,roller,skincare", 18],
// //   ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
// //   ["Bath Salts — Eucalyptus", "Self-care Basics", 8800, "bath,salts,spa", 14],
// //   ["Journal & Pen Gift Set", "Self-care Basics", 12500, "journal,notebook,pen", 13, "BESTSELLER"],
// // ];

// // const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// // const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// // export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
// //   const id = i + 1;
// //   return {
// //     id: 100 + id, // offset so it never clashes with the 4 original demo products
// //     name: r[0],
// //     category: r[1],
// //     price: r[2],
// //     image: PRODUCT_IMAGES[i], // imported image01 - image54
// //     stock: r[4],
// //     tag: r[5],
// //     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
// //     frequent: frequentIds.has(id),
// //     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
// //   };
// // });

// // export const COLLECTIONS = [
// //   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
// //   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
// //   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
// //   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
// //   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
// //   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
// //   { name: "Books", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
// //   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
// //   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
// //   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// // ].map((c, i) => ({
// //   ...c,
// //   image: img(c.kw, 300 + i, 800, 1000),
// //   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// // }));

// // export const SHOP_BANNERS = [
// //   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
// //   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
// //   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
// //   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
// //   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
// //   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// // ];

// // // export const LOVER_VIDEOS = [
// // //   { id: 1, title: "Morning glow routine", product: "The Daily Glow Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
// // //   { id: 2, title: "Candle-lit evenings", product: "Amber Dusk Candle", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
// // //   { id: 3, title: "Styling my corner", product: "Terracotta Bloom Plant Pot", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
// // //   { id: 4, title: "Out the door with my tote", product: "The Everyday Tote", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
// // //   { id: 5, title: "Mirror check", product: "Arch Standing Mirror", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
// // //   { id: 6, title: "Night cream, night ritual", product: "Silk Night Cream", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
// // //   { id: 7, title: "Sunday throw season", product: "Cloud Knit Throw", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
// // //   { id: 8, title: "Setting the table", product: "Stoneware Dinner Plate Set", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
// // //   { id: 9, title: "Bath-night basics", product: "Bath Salts — Eucalyptus", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" },
// // //   { id: 10, title: "Hydrate and go", product: "Hydra Dew Serum", src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
// // // ];


// // export type LoverVideo = {
// //   id: number;
// //   title: string;
// //   product: string;
// //   src: string;
// //   sourceUrl: string;
// //   duration: string;
// //   muted: boolean;
// //   loop: boolean;
// //   playsInline: boolean;
// // };


// // export const LOVER_VIDEOS: LoverVideo[] = [
// //   {
// //     id: 1,
// //     title: "Your morning glow ritual",
// //     product: "The Daily Glow Serum",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "3 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 2,
// //     title: "A moment of deep hydration",
// //     product: "Cloud Nine Moisturiser",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 3,
// //     title: "The soft skin ritual",
// //     product: "Soft Focus Face Cream",
// //     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
// //     duration: "11 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 4,
// //     title: "Slow evenings, warm light",
// //     product: "Amber Dusk Candle",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 5,
// //     title: "A little green moment",
// //     product: "Terracotta Bloom Plant Pot",
// //     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
// //     duration: "Skincare and plant styling",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 6,
// //     title: "Everyday, carried beautifully",
// //     product: "The Everyday Tote",
// //     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
// //     duration: "13 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 7,
// //     title: "A softer view of home",
// //     product: "Arch Standing Mirror",
// //     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
// //     duration: "22 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 8,
// //     title: "Make room for softness",
// //     product: "Cloud Knit Throw",
// //     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
// //     duration: "28 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 9,
// //     title: "A bath-night reset",
// //     product: "Bath Salts — Eucalyptus",
// //     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_4096_2160_30fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
// //     duration: "Product ambience",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// //   {
// //     id: 10,
// //     title: "A little ritual, every day",
// //     product: "Hydra Dew Serum",
// //     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
// //     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
// //     duration: "12 seconds",
// //     muted: true,
// //     loop: true,
// //     playsInline: true,
// //   },
// // ];

// // export const MARQUEE_ITEMS = [
// //   "Pots", "Bags", "Mirrors", "Creams", "Serums", "Candles", "Books",
// //   "Throws & Linen", "Tableware", "Self-care Basics",
// // ];

// // export const QUOTES = [
// //   "It's literally The Soft Edit. Live beautifully.",
// //   "Self-care is not selfish. It is how you refill your cup.",
// //   "Make room for a softer kind of life.",
// //   "Rest is a ritual, not a reward.",
// //   "Be gentle with yourself. You are doing beautifully.",
// //   "Small rituals, big glow.",
// // ];

// // export const ngn = (n: number) =>
// //   new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);

// // export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");


// // The Soft Edit — catalogue data.
// // Product images are imported from src/images (image01 - image55).
// // Replace any file in src/images with your own photo of the same name to update it.

// export type StoreProduct = {
//   id: number;
//   name: string;
//   category: string;
//   price: number;
//   image: string;
//   stock: number;
//   tag?: string;
//   bestSeller?: boolean;
//   frequent?: boolean;
//   blurb: string;
// };

// // ---------------------------------------------------------------
// // PRODUCT IMAGES — imported (55 total)
// // Put image01.jpg ... image54.jpg and books.jpg inside src/images/
// // ---------------------------------------------------------------
// import image02 from "../images/IMG-20261115-WA0002(1).jpg";
// import image03 from "../images/IMG-20261115-WA0003(1).jpg";
// import image04 from "../images/IMG-20261115-WA0004(1).jpg";
// import image05 from "../images/IMG-20261115-WA0017.jpg";
// import image06 from "../images/IMG-20261115-WA0018.jpg";
// import image07 from "../images/IMG-20261115-WA0019.jpg";
// import image08 from "../images/IMG-20261115-WA0020.jpg";
// import image09 from "../images/IMG-20261115-WA0021.jpg";

// import image10 from "../images/IMG-20261115-WA0022.jpg";
// import image11 from "../images/IMG-20261115-WA0023.jpg";
// import image12 from "../images/IMG-20261115-WA0024.jpg";
// import image13 from "../images/IMG-20261115-WA0025.jpg";
// import image14 from "../images/IMG-20261115-WA0026.jpg";
// import image15 from "../images/IMG-20261115-WA0027.jpg";
// import image16 from "../images/IMG-20261115-WA0028.jpg";
// import image17 from "../images/IMG-20261115-WA0029.jpg";
// import image18 from "../images/IMG-20261115-WA0030(1).jpg";
// import image19 from "../images/IMG-20261115-WA0031.jpg";
// import image20 from "../images/IMG-20261115-WA0032.jpg";
// import image21 from "../images/IMG-20261115-WA0033.jpg";
// import image22 from "../images/IMG-20261115-WA0034.jpg";
// import image23 from "../images/IMG-20261115-WA0035.jpg";
// import image24 from "../images/IMG-20261115-WA0036.jpg";
// import image25 from "../images/IMG-20261115-WA0037.jpg";
// import image26 from "../images/IMG-20261115-WA0038.jpg";
// import image27 from "../images/IMG-20261115-WA0039.jpg";
// import image28 from "../images/IMG-20261115-WA0040.jpg";
// import image29 from "../images/IMG-20261115-WA0041.jpg";
// import image30 from "../images/IMG-20261115-WA0042.jpg";
// import image31 from "../images/IMG-20261115-WA0043.jpg";
// import image32 from "../images/IMG-20261115-WA0044.jpg";
// import image33 from "../images/IMG-20261115-WA0045.jpg";
// import image34 from "../images/IMG-20261115-WA0046.jpg";
// import image35 from "../images/IMG-20261115-WA0047.jpg";
// import image36 from "../images/IMG-20261115-WA0048.jpg";
// import image37 from "../images/IMG-20261115-WA0049.jpg";
// import image38 from "../images/IMG-20261115-WA0050.jpg";
// import image39 from "../images/IMG-20261115-WA0051.jpg";
// import image40 from "../images/IMG-20261115-WA0052.jpg";
// import image41 from "../images/IMG-20261115-WA0053.jpg";
// import image42 from "../images/IMG-20261115-WA0054.jpg";
// import image43 from "../images/IMG-20261115-WA0055.jpg";
// import image44 from "../images/IMG-20261115-WA0056.jpg";
// import image45 from "../images/IMG-20261115-WA0057.jpg";
// import image46 from "../images/IMG-20261115-WA0058.jpg";
// import image47 from "../images/IMG-20261115-WA0059.jpg";
// import image48 from "../images/IMG-20261115-WA0060.jpg";
// import image49 from "../images/IMG-20261115-WA0061.jpg";
// import image50 from "../images/IMG-20261115-WA0062.jpg";
// import image51 from "../images/IMG-20261115-WA0063.jpg";
// // import image52 from "../images/IMG-20261115-WA0064.jpg";
// import image53 from "../images/IMG-20261115-WA0065.jpg";
// import image54 from "../images/IMG-20261115-WA0068.jpg";
// import image55 from "../images/books.jpg";
// // import image56 from "../images/IMG-20261117-WA0004.jpg";
// // import image57 from "../images/IMG-20261117-WA0008.jpg";
// // import image58 from "../images/IMG-20261117-WA0011.jpg";
// import image59 from "../images/IMG-20261117-WA0014.jpg";
// // import image60 from "../images/IMG-20261117-WA0016.jpg";
// import image61 from "../images/IMG-20261117-WA0020.jpg";
// import image62 from "../images/IMG-20261117-WA0022.jpg";
// import image63 from "../images/IMG-20261117-WA0025.jpg";
// // import image64 from "../images/IMG-20261117-WA0028.jpg";
// // import image65 from "../images/IMG-20261117-WA0029.jpg";
// import image66 from "../images/IMG-20261117-WA0032.jpg";
// // import image67 from "../images/IMG-20261117-WA0038.jpg";
// import image68 from "../images/IMG-20261117-WA0041.jpg";
// import image69 from "../images/IMG-20261117-WA0044.jpg";
// import image202 from "../images/IMG-20261117-WA0047.jpg";
// // import image71 from "../images/IMG-20261117-WA0051.jpg";
// // import image72 from "../images/IMG-20261117-WA0054.jpg";
// // import image73 from "../images/IMG-20261118-WA0001.jpg";
// // import image74 from "../images/IMG-20261118-WA0002.jpg";
// import image75 from "../images/IMG-20261118-WA0005.jpg";
// // import image76 from "../images/IMG-20261118-WA0010.jpg";
// // import image77 from "../images/IMG-20261118-WA0015.jpg";
// // import image78 from "../images/IMG-20261118-WA0016.jpg";
// // import image79 from "../images/IMG-20261120-WA0018.jpg";
// // import image80 from "../images/IMG-20261120-WA0021.jpg";
// // import image81 from "../images/IMG-20261120-WA0027.jpg";
// // import image82 from "../images/IMG-20261121-WA0002.jpg";
// // import image83 from "../images/IMG-20261121-WA0005.jpg";
// // import image84 from "../images/IMG-20261121-WA0011.jpg";
// // import image85 from "../images/IMG-20261121-WA0014.jpg";
// // import image86 from "../images/IMG-20261121-WA0023.jpg";
// // import image87 from "../images/IMG-20261121-WA0029.jpg";
// // import image88 from "../images/IMG-20261121-WA0032.jpg";
// // import image89 from "../images/IMG-20261121-WA0050.jpg";
// import image90 from "../images/IMG-20261121-WA0055.jpg";
// // import image91 from "../images/IMG-20261121-WA0056.jpg";
// // import image92 from "../images/IMG-20261121-WA0058.jpg";
// // import image93 from "../images/IMG-20261121-WA0059.jpg";
// import image94 from "../images/IMG-20261121-WA0060.jpg";
// // import image95 from "../images/IMG-20261121-WA0061.jpg";
// import image97 from "../images/IMG-20261121-WA0064.jpg";
// import image98 from "../images/IMG-20261124-WA0147.jpg";
// import image99 from "../images/IMG-20261121-WA0070.jpg";
// import image100 from "../images/IMG-20261121-WA0073.jpg";
// import image101 from "../images/IMG-20261121-WA0076.jpg";
// import image102 from "../images/IMG-20261121-WA0079.jpg";
// import image103 from "../images/IMG-20261121-WA0080.jpg";
// import image104 from "../images/IMG-20261121-WA0089.jpg";
// import image105 from "../images/IMG-20261121-WA0090.jpg";
// import image106 from "../images/IMG-20261121-WA0093.jpg";
// // import image107 from "../images/IMG-20261121-WA0094.jpg";
// import image108 from "../images/IMG-20261121-WA0097.jpg";
// import image109 from "../images/IMG-20261121-WA0100.jpg";
// import image110 from "../images/IMG-20261121-WA0105.jpg";
// import image111 from "../images/IMG-20261121-WA0106.jpg";
// import image112 from "../images/IMG-20261121-WA0109.jpg";
// import image113 from "../images/IMG-20261121-WA0112.jpg";
// import image114 from "../images/IMG-20261121-WA0115.jpg";
// // import image115 from "../images/IMG-20261121-WA0118.jpg";
// // import image116 from "../images/IMG-20261121-WA0119.jpg";
// // import image119 from "../images/IMG-20261121-WA0120.jpg";
// // import image120 from "../images/IMG-20261121-WA0121.jpg";
// // import image121 from "../images/IMG-20261121-WA0122.jpg";
// // import image122 from "../images/IMG-20261121-WA0123.jpg";
// // import image123 from "../images/IMG-20261121-WA0124.jpg";
// // import image124 from "../images/IMG-20261121-WA0125.jpg";
// // import image125 from "../images/IMG-20261121-WA0126.jpg";
// // import image126 from "../images/IMG-20261121-WA0127.jpg";
// // import image127 from "../images/IMG-20261121-WA0128.jpg";
// // import image128 from "../images/IMG-20261121-WA0131.jpg";
// // import image129 from "../images/IMG-20261121-WA0134.jpg";
// // import image130 from "../images/IMG-20261121-WA0137.jpg";
// import image131 from "../images/IMG-20261121-WA0140.jpg";
// // import image132 from "../images/IMG-20261121-WA0143.jpg";
// // import image133 from "../images/IMG-20261121-WA0146.jpg";
// // import image134 from "../images/IMG-20261121-WA0149.jpg";
// // import image135 from "../images/IMG-20261121-WA0152.jpg";
// // import image136 from "../images/IMG-20261121-WA0155.jpg";
// // import image137 from "../images/IMG-20261121-WA0158.jpg";
// // import image138 from "../images/IMG-20261121-WA0161.jpg";
// // import image139 from "../images/IMG-20261121-WA0164.jpg";
// // import image140 from "../images/IMG-20261121-WA0167.jpg";
// // import image141 from "../images/IMG-20261121-WA0170.jpg";
// // import image142 from "../images/IMG-20261121-WA0173.jpg";
// // import image143 from "../images/IMG-20261121-WA0176.jpg";
// // import image144 from "../images/IMG-20261121-WA0179.jpg";
// // import image145 from "../images/IMG-20261121-WA0182.jpg";
// // import image146 from "../images/IMG-20261121-WA0185.jpg";
// import image147 from "../images/IMG-20261123-WA0026(1).jpg";
// import image148 from "../images/IMG-20261123-WA0027.jpg";
// import image149 from "../images/IMG-20261123-WA0031.jpg";
// import image150 from "../images/IMG-20261123-WA0038(1).jpg";
// import image151 from "../images/IMG-20261123-WA0039(1).jpg";
// import image152 from "../images/IMG-20261123-WA0040(1).jpg";
// import image153 from "../images/IMG-20261123-WA0041(1).jpg";
// import image154 from "../images/IMG-20261124-WA0001(1).jpg";
// // import image155 from "../images/IMG-20261124-WA0002(1).jpg";
// import image156 from "../images/IMG-20261124-WA0002(1).jpg";
// import image157 from "../images/IMG-20261124-WA0003(1).jpg";
// import image159 from "../images/IMG-20261124-WA0005(1).jpg";
// import image158 from "../images/IMG-20261124-WA0004(1).jpg";
// import image160 from "../images/IMG-20261124-WA0006(1).jpg";
// import image161 from "../images/IMG-20261124-WA0007(2).jpg";
// import image301 from "../images/IMG-20261124-WA0007(2).jpg";
// import image162 from "../images/IMG-20261124-WA0008(1).jpg";
// import image163 from "../images/IMG-20261124-WA0009(1).jpg";
// import image164 from "../images/IMG-20261124-WA0010(1).jpg";
// import image165 from "../images/IMG-20261124-WA0011(1).jpg";
// import image166 from "../images/IMG-20261124-WA0012(1).jpg";
// import image167 from "../images/IMG-20261124-WA0013(1).jpg";
// import image168 from "../images/IMG-20261124-WA0014(1).jpg";
// import image169 from "../images/IMG-20261124-WA0015(1).jpg";
// import image170 from "../images/IMG-20261124-WA0016(1).jpg";
// import image171 from "../images/IMG-20261124-WA0017(1).jpg";
// import image172 from "../images/IMG-20261124-WA0018(1).jpg";
// import image173 from "../images/IMG-20261124-WA0019(1).jpg";
// import image174 from "../images/IMG-20261124-WA0020(1).jpg";
// import image175 from "../images/IMG-20261124-WA0021(1).jpg";
// import image176 from "../images/IMG-20261124-WA0022(1).jpg";
// import image177 from "../images/IMG-20261124-WA0023(1).jpg";
// import image178 from "../images/IMG-20261124-WA0024(1).jpg";
// import image179 from "../images/IMG-20261124-WA0025(1).jpg";
// import image180 from "../images/IMG-20261124-WA0026.jpg";
// import image181 from "../images/IMG-20261124-WA0027(1).jpg";
// import image182 from "../images/IMG-20261124-WA0028(1).jpg";
// import image183 from "../images/IMG-20261124-WA0029(1).jpg";
// import image184 from "../images/IMG-20261124-WA0030(1).jpg";
// import image185 from "../images/IMG-20261124-WA0031(1).jpg";
// // import image186 from "../images/IMG-20261124-WA0032.jpg";
// // import image187 from "../images/IMG-20261124-WA0033.jpg";
// // import image188 from "../images/IMG-20261124-WA0034.jpg";
// // import image189 from "../images/IMG-20261124-WA0035.jpg";
// // import image190 from "../images/IMG-20261124-WA0036.jpg";
// // import image191 from "../images/IMG-20261124-WA0037.jpg";
// // import image192 from "../images/IMG-20261124-WA0038.jpg";
// // import image193 from "../images/IMG-20261124-WA0039.jpg";
// // import image194 from "../images/IMG-20261124-WA0040.jpg";
// // import image195 from "../images/IMG-20261124-WA0041.jpg";
// // import image196 from "../images/IMG-20261124-WA0042.jpg";
// // import image197 from "../images/IMG-20261124-WA0043.jpg";
// // import image198 from "../images/IMG-20261124-WA0044.jpg";
// // import image199 from "../images/IMG-20261124-WA0045.jpg";
// // import image200 from "../images/IMG-20261124-WA0046.jpg";
// // import image201 from "../images/IMG-20261124-WA0047.jpg";
// import image01 from "../images/IMG-20261027-WA0001(1).jpg";
// import image203 from "../images/IMG-20261124-WA0149.jpg";
// import image204 from "../images/IMG-20261124-WA0150.jpg";
// import image205 from "../images/IMG-20261124-WA0151.jpg";
// // import image206 from "../images/IMG-20261124-WA0152.jpg";
// import image207 from "../images/IMG-20261124-WA0153.jpg";
// import image208 from "../images/IMG-20261124-WA0154.jpg";
// import image209 from "../images/IMG-20261124-WA0155.jpg";
// import image210 from "../images/IMG-20261124-WA0156.jpg";
// import image211 from "../images/IMG-20261124-WA0157.jpg";
// import image212 from "../images/IMG-20261124-WA0158.jpg";
// import image213 from "../images/IMG-20261124-WA0159.jpg";
// import image214 from "../images/IMG-20261124-WA0160.jpg";
// import image215 from "../images/IMG-20261124-WA0161.jpg";
// import image216 from "../images/IMG-20261124-WA0162.jpg";
// import image217 from "../images/IMG-20261124-WA0163.jpg";
// import image218 from "../images/IMG-20261124-WA0164.jpg";
// import image219 from "../images/IMG-20261124-WA0165.jpg";
// import image220 from "../images/IMG-20261124-WA0166.jpg";
// import image221 from "../images/IMG-20261124-WA0167.jpg";
// import image222 from "../images/IMG-20261124-WA0168.jpg";
// import image223 from "../images/IMG-20261124-WA0169.jpg";
// import image224 from "../images/IMG-20261124-WA0170.jpg";
// import image225 from "../images/IMG-20261124-WA0171.jpg";
// import image226 from "../images/IMG-20261124-WA0172.jpg";
// import image227 from "../images/IMG-20261124-WA0173.jpg";
// import image228 from "../images/IMG-20261124-WA0174.jpg";
// import image229 from "../images/IMG-20261124-WA0175.jpg";
// import image230 from "../images/IMG-20261124-WA0176.jpg";
// import image231 from "../images/IMG-20261124-WA0177.jpg";
// import image232 from "../images/IMG-20261124-WA0178.jpg";
// import image233 from "../images/IMG-20261124-WA0179.jpg";
// import image234 from "../images/IMG-20261124-WA0180.jpg";
// import image235 from "../images/IMG-20261124-WA0181.jpg";
// import image236 from "../images/IMG-20261124-WA0182.jpg";
// import image237 from "../images/IMG-20261124-WA0183.jpg";
// import image238 from "../images/IMG-20261124-WA0184.jpg";
// import image239 from "../images/IMG-20261124-WA0185.jpg";
// import image240 from "../images/IMG-20261124-WA0186.jpg";
// import image241 from "../images/IMG-20261124-WA0187.jpg";
// import image242 from "../images/IMG-20261124-WA0188.jpg";
// import image243 from "../images/IMG-20261124-WA0189.jpg";
// import image244 from "../images/IMG-20261124-WA0190.jpg";
// import image245 from "../images/IMG-20261124-WA0191.jpg";
// import image246 from "../images/IMG-20261124-WA0192.jpg";
// import image247 from "../images/IMG-20261124-WA0193.jpg";
// import image248 from "../images/IMG-20261124-WA0194.jpg";
// import image249 from "../images/IMG-20261124-WA0195.jpg";
// import image250 from "../images/IMG-20261124-WA0196.jpg";
// import image251 from "../images/IMG-20261124-WA0197.jpg";
// import image252 from "../images/IMG-20261124-WA0198.jpg";
// import image253 from "../images/IMG-20261124-WA0199.jpg";
// import image254 from "../images/IMG-20261124-WA0200.jpg";
// import image255 from "../images/IMG-20261130-WA0063.jpg"
// import image256 from "../images/IMG-20261130-WA0064.jpg"
// import image257 from "../images/IMG-20261130-WA0065.jpg"
// import image258 from "../images/IMG-20261130-WA0066.jpg"
// import image259 from "../images/IMG-20261130-WA0067.jpg"
// import image260 from "../images/IMG-20261130-WA0068.jpg"
// // import image261 from "../images/IMG-20261130-WA0069.jpg"
// // import image262 from "../images/IMG-20261130-WA0070.jpg"
// import image263 from "../images/IMG-20261130-WA0071.jpg"
// import image264 from "../images/IMG-20261130-WA0072.jpg"
// import image265 from "../images/IMG-20261130-WA0073.jpg"
// import image266 from "../images/IMG-20261130-WA0074.jpg"
// import image267 from "../images/IMG-20261130-WA0075.jpg"
// import image268 from "../images/IMG-20261130-WA0076.jpg"
// import image269 from "../images/IMG-20261130-WA0077.jpg"
// import image270 from "../images/IMG-20261130-WA0078.jpg"
// import image271 from "../images/IMG-20261130-WA0079.jpg"
// import image272 from "../images/IMG-20261130-WA0080.jpg"
// import image273 from "../images/IMG-20261130-WA0081.jpg"
// import image274 from "../images/IMG-20261130-WA0082.jpg"
// import image275 from "../images/IMG-20261130-WA0083.jpg"
// import image276 from "../images/IMG-20261130-WA0084.jpg"
// import image277 from "../images/IMG-20261130-WA0085.jpg"
// import image278 from "../images/IMG-20261130-WA0086.jpg"
// import image279 from "../images/IMG-20261130-WA0087.jpg"
// import image280 from "../images/IMG-20261130-WA0088.jpg"
// import image281 from "../images/IMG-20261130-WA0089.jpg"
// import image282 from "../images/IMG-20261130-WA0090.jpg"
// import image283 from "../images/IMG-20261130-WA0091.jpg"
// import image284 from "../images/IMG-20261130-WA0092.jpg"
// import image285 from "../images/IMG-20261130-WA0093.jpg"
// import image286 from "../images/IMG-20261130-WA0094.jpg"
// import image287 from "../images/IMG-20261130-WA0095.jpg"
// import image288 from "../images/IMG-20261130-WA0096.jpg"
// import image289 from "../images/IMG-20261130-WA0097.jpg"
// import image290 from "../images/IMG-20261130-WA0098.jpg"
// import image291 from "../images/IMG-20261130-WA0099.jpg"
// import image292 from "../images/IMG-20261130-WA0100.jpg"
// import image293 from "../images/IMG-20261130-WA0101.jpg"
// import image294 from "../images/IMG-20261130-WA0102.jpg"
// import image295 from "../images/IMG-20261130-WA0110.jpg"
// import image296 from "../images/IMG-20261130-WA0111.jpg"
// import image297 from "../images/IMG-20261130-WA0112.jpg"
// import image298 from "../images/IMG-20261130-WA0113.jpg"
// import image299 from "../images/IMG-20261130-WA0114.jpg"
// import image300 from "../images/IMG-20261130-WA0115.jpg"
// import image302 from "../images/IMG-20261130-WA0116.jpg"
// // import image303 from "../images/IMG-20261130-WA0112.jpg"
// import image304 from "../images/IMG-20261124-WA0047.jpg"
// import image305 from "../images/IMG-20261130-WA0089.jpg"
// // import image306 from "../images/IMG-20261130-WA0112.jpg"










// // import image295 from "../images/IMG-20261130-WA0103.jpg"
// // import image255 from "../images/IMG-20261130-WA0063.jpg"
// // import image256 from "../images/IMG-20261130-WA0064.jpg"


// const PRODUCT_IMAGES: string[] = [
//    image02, image03, image04, image05,
//   image06, image07, image08, image09, image10,
//   image11, image12, image13, image14, image15,
//   image16, image17, image18, image19, image20,
//   image21, image22, image23, image24, image25,
//   image26, image27, image28, image29, image30,
//   image31, image32, image33, image34, image35,
//   image36, image37, image38, image39, image40,
//   image41, image42, image43, image44, image45,
//   image46, image47, image48, image49, image50,
//   image51,  image53, image54, image55,
//   image59,image61, image62, image63, image66, image68,   image75, 
//    image90,   image94, 
//   image69, image97, image98, image99, image100,
//   image101,image102,image103,image104,image105,
//   image106, image108, image109, image110,
//   image111, image112, image113, image114, 
//   image13, 
//   image147,
// image148, image149, image150, image151, image152,
// image153, image154, image156, image157, image159,
// image158, image160, image161, image301, image162,
// image163, image164, image165, image166, image167,
// image168, image169, image170, image171, image172,
// image173, image174, image175, image176, image177,
// image178, image179, image180, image181, image182,
// image183, image184, image185, 
// image202,
// image01, image203, image204, image205, 
// // image206,
// image207, image208, image209, image210, image211,
// image212, image213, image214, image215, image216,
// image217, image218, image219, image220, image221,
// image222, image223, image224, image225, image226,
// image227, image228, image229, image230, image231,
// image232, image233, image234, image235, image236,
// image237, image238, image239, image240, image241,
// image242, image243, image244, image245, image246,
// image247, image248, image249, image250, image251,
// image252, image253, image254, image255, image256,
// image257, image258, image259, image260, image263, 
// image264, image265, image266,
// image267, image268, image269, image270, image271,
// image272, image273, image274, image275, image276,
// image277, image278, image279, image280, image281,
// image282, image283, image284, image285, image286,
// image287, image288, image289, image290, image291,
// image292, image293, image294, image295, image296,
// image297, image298, image299, image300, image302,
// image304, image305

// // image252, image253, image254,
// // image01, image203, image204
//   // image143, image144, image145, image146,
  
// ];

// // ---------------------------------------------------------------
// // COLLECTION COVER IMAGES
// // ---------------------------------------------------------------
// const img = (kw: string, id: number, w = 700, h = 880) => {
//   const photos: Record<string, string[]> = {
//     terracotta: [
//       "photo-1485955900006-10f4d324d411",
//       "photo-1416879595882-3373a0480b5b",
//     ],
//     ceramic: [
//       "photo-1578500494198-246f612d3b3d",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     stone: [
//       "photo-1578749556568-bc2c40e68b61",
//       "photo-1610701596007-11502861dcfa",
//     ],
//     rattan: [
//       "photo-1594818379496-da1e345b0ded",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     green: [
//       "photo-1485955900006-10f4d324d411",
//       "photo-1416879595882-3373a0480b5b",
//     ],
//     succulent: [
//       "photo-1501004318641-b39e6451bec6",
//       "photo-1485955900006-10f4d324d411",
//     ],
//     tote: [
//       "photo-1544816155-12df9643f363",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     handbag: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     mini: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     raffia: [
//       "photo-1590874103328-eac38a683ce7",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     clutch: [
//       "photo-1584917865442-de89df76afd3",
//       "photo-1590874103328-eac38a683ce7",
//     ],
//     canvas: [
//       "photo-1544816155-12df9643f363",
//       "photo-1584917865442-de89df76afd3",
//     ],
//     arch: [
//       "photo-1618221195710-dd6b41faaea6",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     round: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     wall: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     vanity: [
//       "photo-1618221195710-dd6b41faaea6",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     cream: [
//       "photo-1556228720-195a672e8a03",
//       "photo-1601049541289-9b1b7bbbfe19",
//     ],
//     moisturizer: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//     shea: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     night: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     hand: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     sunscreen: [
//       "photo-1556228720-195a672e8a03",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     serum: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1601049541289-9b1b7bbbfe19",
//     ],
//     hyaluronic: [
//       "photo-1608248543803-ba4f8c70ae0b",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//     vitamin: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     skincare: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     rose: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     candle: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     amber: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     vanilla: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     lavender: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     sandalwood: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     votive: [
//       "photo-1602874801007-bd458bb1b8b6",
//       "photo-1603006905003-be475563bc59",
//     ],
//     reed: [
//       "photo-1603006905003-be475563bc59",
//       "photo-1602874801007-bd458bb1b8b6",
//     ],
//     home: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     pampas: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     linen: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     marble: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     botanical: [
//       "photo-1497250681960-ef046c08a56e",
//       "photo-1485955900006-10f4d324d411",
//     ],
//     knit: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     pillow: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     velvet: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     silk: [
//       "photo-1616486338812-3dadae4b4ace",
//       "photo-1618221195710-dd6b41faaea6",
//     ],
//     bath: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556228720-195a672e8a03",
//     ],
//     stoneware: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     glazed: [
//       "photo-1578749556568-bc2c40e68b61",
//       "photo-1490312278390-ab64016e0aa9",
//     ],
//     gold: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     crystal: [
//       "photo-1490312278390-ab64016e0aa9",
//       "photo-1578749556568-bc2c40e68b61",
//     ],
//     bamboo: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1616486338812-3dadae4b4ace",
//     ],
//     jade: [
//       "photo-1556229010-6c3f2c9ca5f8",
//       "photo-1608248543803-ba4f8c70ae0b",
//     ],
//     journal: [
//       "photo-1544816155-12df9643f363",
//       "photo-1455390582262-044cdead277a",
//     ],
//     spa: [
//       "photo-1601049541289-9b1b7bbbfe19",
//       "photo-1556229010-6c3f2c9ca5f8",
//     ],
//   };

//   const keyword = kw.split(",")[0].trim().toLowerCase();
//   const options = photos[keyword] ?? photos.home;
//   const photoId = options[(id - 1) % options.length];

//   return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
// };

// type Row = [string, string, number, string, number, string?];

// const rows: Row[] = [
//   // Pots
//   ["Stylpro Wavelength Masks", "Pots", 247000, "ceramic,planter", 9],
//   ["Cyro Rubber Mask", "Masks", 36900, "stone,pot,plant", 7],
//   ["Neck and Chest Mask", "Masks", 28600, "rattan,basket,plant", 14],
//   ["L'occitane cream", "Cream", 58900, "green,ceramic,vase", 6, "NEW"],
//   ["Byoma Hydrating Toner", "Toner", 29400, "succulent,pot", 18],

//   // Bags
//   ["Aveeno Body Oil", "oil", 34500, "tote,bag,leather", 8, "BESTSELLER"],
//   ["Ex-callus Exfoliating Socks", "Bags", 9500, "handbag,fashion", 5],
//   ["Round-lab Toner 150ml", "Bags", 39500, "mini,handbag", 10],
//   ["Medicube Collagen Jelly Cream", "Bags", 33000, "raffia,bag", 11, "NEW"],
//   ["Exfoliating Toner", "Bags", 39000, "clutch,bag", 7],
//   ["Healthy Foot Cream", "Creams", 18999, "canvas,tote,bag", 20],

//   // Mirrors
//   ["Fenty Body Wash", "Mirrors", 64000, "arch,mirror,interior", 4, "THE EDIT"],
//   ["Dr. Sam's Cleanser", "Mirrors", 53500, "round,mirror,gold", 6],
//   ["Naturium Body Wash", "Mirrors", 48500, "wall,mirror,decor", 5],
//   ["Rose Toes Footmask", "Mirrors", 20800, "vanity,mirror,makeup", 16],
//   ["Cerave Foaming Cleanser", "Mirrors", 63900, "rattan,mirror", 3],

//   // Creams
//   ["Dove Moisturizing Cream", "Creams", 2800, "face,cream,jar", 5, "BESTSELLER"],
//   ["Vitamin C glowing mask", "Creams", 3500, "moisturizer,cream", 9],
//   ["The Round lab toner 100ml", "Creams", 23200, "shea,butter,skincare", 13],
//   ["Sakura Lip Mask", "Creams", 2500, "night,cream,skincare", 6],
//   ["Laneige Moisturizer", "Creams", 55000, "hand,cream", 22],
//   ["Collagen Lip Mask", "Creams", 2500, "sunscreen,skincare", 10, "NEW"],

//   // Serum
//   ["Cudalie Serum", "Serums", 89300, "serum,dropper", 4, "BESTSELLER"],
//   ["Sakura Eye Mask", "Serums", 2500, "hyaluronic,serum", 7],
//   ["Mint Foot Lotion", "Serums", 9580, "vitamin,serum", 5],
//   ["Glycolic Body Wash", "Serums", 41000, "skincare,bottle", 3],
//   ["Rhode Facial Ceramide", "Serums", 76600, "rose,mist,spray", 15],

//   // Candles
//   ["Milk Hydrating Mask", "Candles", 3500, "candle,amber", 14, "BESTSELLER"],
//   ["Hydrating Socks", "Candles", 13500, "vanilla,candle", 17],
//   ["Collagen Lip Mask", "Candles", 12800, "lavender,candle", 11],
//   ["Fenty skin toner", "Candles", 79000, "sandalwood,candle", 8],
//   ["Collagen Eye Mask", "Candles", 2500, "votive,candle", 19],
//   ["Beauty of Joseon", "Candles", 27000, "reed,diffuser", 9, "NEW"],

//   // Home Decor
//   ["Fenty  Beauty Lip gloss", "Home Decor", 35999, "ceramic,vase", 6, "THE EDIT"],
//   ["Dried Pampas Bundle", "Home Decor", 165000, "pampas,grass", 12],
//   ["Collagen gel mask", "Home Decor", 25800, "linen,table,runner", 10],
//   ["Pore pad", "Home Decor", 39000, "marble,tray", 8],
//   ["Perfume Oil", "Home Decor", 6500, "botanical,print,frame", 7],

//   // Throws & Linen
//   ["Fenty body wash", "Throws & Linen", 64000, "knit,throw,blanket", 6, "BESTSELLER"],
//   ["Sports Armband", "Throws & Linen", 20000, "linen,pillow,bedroom", 12],
//   ["Keepsake boxes", "Throws & Linen", 36900, "velvet,cushion", 15],
//   ["Fenty beauty lig gloss", "Throws & Linen", 35999, "silk,sleep,mask", 20, "NEW"],
//   ["rhode cream", "Throws & Linen", 42500, "bath,towel,spa", 9],

//   // Tableware
//   ["Biodance Seakelp mask", "Tableware", 36900, "stoneware,plates", 7],
//   ["Pro-collagen cleansing balm", "Tableware", 131794, "ceramic,mug,coffee", 16],
//     ["Biodance bio-collagen mask", "Tableware", 36900, "stoneware,plates", 7],
//   // ["Gold Cutlery Set", "Tableware", 28800, "gold,cutlery", 5, "THE EDIT"],
//   ["Roundlab toner", "Tableware", 36900, "crystal,glass,tumbler", 11],
//   ["Rhode lip gloss", "Tableware", 24800, "teapot,tea,ceramic", 6],

//   // Self-care Basics
//   ["Baylis & Harding present boxes", "Self-care Basics", 36900, "bath,tray,bamboo", 7],
//   ["Thrill seeker glassy gloss", "Self-care Basics", 22500, "jade,roller,skincare", 18],
//   // ["Silk Scrunchie Set", "Self-care Basics", 6200, "silk,scrunchie", 25, "NEW"],
//   ["Premium Incense cones ", "Self-care Basics", 7800, "bath,salts,spa", 14],
//   ["Foot Scrub", "Self-care Basics", 1000, "journal,notebook,pen", 13, "BESTSELLER"],

//   // Books
//   ["The Soft Edit Journal", "Books", 14990 , "journal,book", 24, "NEW"],
//   ["Hair & body fragrance ", "Self-care Basics", 17395, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Whole body deodorant", "Self-care Basics", 14900, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Hazel Cleanser", "Self-care Basics", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Mushy cleanser", "Self-care Basics", 9500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Estrid Razor", "Self-care Basics", 26500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["L'occitane Hand balm (cream flavour)", "Self-care Basics", 79880, "journal,notebook,pen", 13, "BESTSELLER"],
//     ["Rhode Lip treatment", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//       ["Exfoliating Facial Towel ", "Self-care Basics", 11000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Disposable Bath Towel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
//     ["Bath Crystals", "Self-care Basics", 18100, "journal,notebook,pen", 13, "BESTSELLER"],
//       ["Cottonelle", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Soy wax candle", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//     ["Litbright Scented Candle", "Self-care Basics", 15300, "journal, notebook, pen", 13, "BESTSELLER"],
//   ["Citronella Outdoor candle ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Citronella Bucket candle ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],  
//   ["Rose & Mysterious oud Scented candle", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Veyes natural aroma(Air Freshener) ", "Self-care Basics", 5950, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Flickering flame ", "Self-care Basics", 16350, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Eyelash Adhesive", "Self-care Basics", 900, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Home & Styling Collection ", "Self-care Basics", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Coconut, white amber, vanilla, sandalwoos scented candle", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Led Candle", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"], 
//   ["Vanilla Caramel Scented candle ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Grape essential oil ", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//     ["AB Room spray ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Iced Violet Home Fragrance", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Splenda Fragrance", "Self-care Basics", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Fragrant Disc", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Fenty body wash", "Self-care Basics", 64000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Double-sided tabletop mirror", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Press-on nails-12 pieces", "Self-care Basics", 4200, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Disposable Bath Towel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Twinings Strawberry & Raspberry Tea ", "Self-care Basics", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Finishing Bag", "Self-care Basics", 3900, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["8D-Eyelashes(A pair) ", "Self-care Basics",3000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Multi-function hanger with clips ", "Self-care Basics", 8700, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Loyd Cold Tea ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Mokate Ice Frappe ", "Self-care Basics", 5000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Neck Pillow", "Self-care Basics", 7800, "journal,notebook,pen", 13, "BESTSELLER"],
//     ["Neck Pillow (Large)", "Self-care Basics", 9200, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Splenda Zero-calorie sweetener ", "Self-care Basics", 26000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["La Dolce Vita Wall art ", "Self-care Basics", 14000, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Macrame wall mirror (small)", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Macrame wall mirror (big)", "Self-care Basics", 14800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Fannest cleaning cloth ", "Self-care Basics", 4950, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Soap savers ", "Self-care Basics", 5900, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Makeup Remover (Cleansing towlettes) ", "Self-care Basics", 14366, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Blossomakeup Eyeliner ", "Self-care Basics", 1800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Spa headband & wristband set ", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Keratin hair care", "Self-care Basics", 6800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Eco argan oil ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Eco olive oil ", "Self-care Basics", 8000, "journal,notebook,pen", 13, "BESTSELLER"],
//   [ "Professional hair comb", "Self-care Basics", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Conditioner hair cap", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Hair-brush", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Excellent houseware ", "Self-care Basics", 8200, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Makeup / Pencil Pouch", "Self-care Basics", 6400, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Silky Bonnet", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Edge cnontrol hair gel", "Self-care Basics", 3800, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Pimple patches", "Self-care Basics", 2100, "journal,notebook,pen", 13, "BESTSELLER"],
//     ["NuskiBell Bonnet", "Self-care Basics", 4500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Lock-in setting spray", "Self-care Basics", 14300, "journal,notebook,pen", 13, "BESTSELLER"], 
//    ["Della vita knot headband ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Travel bottleset ", "Self-care Basics", 3500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Hair comb", "Self-care Basics", 6700, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Kingeyes makeup spray", "Self-care Basics", 1580, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Hair Ties", "Self-care Basics", 1500, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["Body scrub ", "Self-care Basics", 2200, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//   ["dishie serum", "Self-care Basics", 26900, "journal,notebook,pen", 13, "BESTSELLER"],
//     ["Polythene bag", "Masks", 2500, "terracotta,plant,pot", 12, "BESTSELLER"],
//       ["Grape essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Coconut essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//                 // ["Mango essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Honey peach essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Green lime oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Spa solace fragrance diffuser", "Self-care Basics", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Room Spray", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Mango peach essential oil", "Self-care Basics", 2500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["AB Fragrant Disc", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kuxuan Fragrances - Vanilla Snake", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kuxuan Fragrances - Dream Lavender", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Scented candle (Love)", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Bougie parfume", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Litbright Scented Candle white tea & wild mint", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Serenity Candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Splendid Fragrance Diffuser  ", "Self-care Basics", 22000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Serenity soy wax candle patissier  ", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kuxuan Fragrances- English Pearl Freesia", "Self-care Basics", 11250, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Scented candles (Rose & Mysterious oud) ", "Self-care Basics", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Jewelry box", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Citronella outdoor candle", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Urban Home Fragrance", "Self-care Basics", 22500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Mokate Gold premium coffee", "Self-care Basics", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
//                 ["Aroma Di Rogito Scented Candle ( Bestfriend)", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Mokate gold premium coffee 3 in 1", "Self-care Basics", 5500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Rose wonderland fragranced diffuser ", "Self-care Basics", 34800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Scented Candle (Let's Misbehave) ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Loyd Warming Juicy Lemon ", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],
//         [" ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         [" Calabash candle  ", "Self-care Basics", 16900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["AB Fragrant Disc ", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Loyd Plum & cinnamon", "Self-care Basics", 7500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Haute Home Fragrance", "Self-care Basics", 29800, "journal,notebook,pen", 13, "BESTSELLER"],
//         [" ", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Citronella candle wax 160g ", "Self-care Basics", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Room Spray AB (Marshmellow Rose) ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Cute Little Rose", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Citronella candle wax 160g", "Self-care Basics", 8900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Room Spray AB (Marshmellow Rose) ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["LED candle", "Self-care Basics", 12000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Litbright Candle light Japanese quincel", "Self-care Basics", 15300, "journal,notebook,pen", 13, "BESTSELLER"],
//                 ["Aroma Di Rogito Scented Candle (Peace) ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Aroma Di Rogito Cute Little Rose", "Self-care Basics", 19600, "journal,notebook,pen", 13, "BESTSELLER"],
//                 ["Cosmetic Box", "Self-care Basics", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
//                         ["Nature EAU NABATI Oil Diffuser", "Self-care Basics", 24000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Cosmetic Box ", "Self-care Basics", 38700, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin Even Pigment Perfector Dual serum", "Self-care Basics", 53200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals kids", "Self-care Basics", 9900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Doris oat milk perfume body wash", "Self-care Basics", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Tila sunscreen", "Self-care Basics", 35000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["M Ria skin- coconut body", "Self-care Basics", 12300, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin oil gel", "Self-care Basics", 16500, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin Urea Repair ", "Self-care Basics", 31500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Auva Azelaic Acid", "Self-care Basics", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Laroche Posay  ", "Self-care Basics", 28450, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Abani body wash- Nutty berries", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Abani body wash- Vanilla crush", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Coconut oil", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. teal probiotic balm ", "Self-care Basics", 10500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Niacinamide 10% Body wash", "Self-care Basics", 17200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Medicube collagen capsule cream", "Self-care Basics", 24800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Medicube kojic Acid pad", "Self-care Basics", 24900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Magnesium spray", "Self-care Basics", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove oat milk & berry brulee sugar scrub ", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals body wash probiotic lemon balm", "Self-care Basics", 9450, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Abani body lotion", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Restoration body lotion", "Self-care Basics", 12400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove exfoliating body polish- Kiwi seeds & cool aloe scent ", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove exfoliating body scrub- Crushed lavender & coconut milk", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove exfoliating body scrub- Colloidal oat meal & colendula oil", "Self-care Basics", 16000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Vitamin C ", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Magnesium spray- Minerals & Essential oils ", "Self-care Basics", 12800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Cerave moisturizing cream", "Self-care Basics", 19350, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Boj Matte Sun", "Self-care Basics", 28500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Eucerin Photoaging control sun protection", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Anua Niacinamide 10 TX4", "Self-care Basics", 24150, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Beauty of Joseon", "Self-care Basics", 27000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Salicylic acid daily gentle cleanser", "Self-care Basics", 15200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Double brightening cream", "Self-care Basics", 19200, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Cosrx Low PH gel cleanser", "Self-care Basics", 14500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove body spray", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dove body spray- advanced care", "Self-care Basics", 5800, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Propolis light cream ", "Self-care Basics", 28000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["E45 Creame", "Self-care Basics", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Relax Relief", "Self-care Basics", 9650, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Blended Salt Soak", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teal Blended salt soak- Vitamin Restore", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals pure epsom salt soaking solution", "Self-care Basics", 12600, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Shea Sugar Scrub", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Rice Milk & Velvet Acai", "Self-care Basics", 18000, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr. Teals Probiotics Lemon", "Self-care Basics", 18500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Kenco salted caramel latte", "Self-care Basics", 11500, "journal,notebook,pen", 13, "BESTSELLER"],
//         ["Dr Teals Shea sugar scrub", "Self-care Basics", 13400, "journal,notebook,pen", 13, "BESTSELLER"],


//         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],
//         // ["Serenity candle", "Self-care Basics", 28900, "journal,notebook,pen", 13, "BESTSELLER"],




        
//         // ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],





        










  


  
//       //  ["Feminelle Body-wash ", "Self-care Basics", 14990, "journal,notebook,pen", 13, "BESTSELLER"],




        










  



            



// ];

// const bestIds = new Set([1, 7, 13, 18, 23, 28, 41, 46, 52, 36]);
// const frequentIds = new Set([2, 9, 16, 19, 21, 26, 29, 30, 33, 38, 42, 45, 47, 50, 51]);

// export const STORE_PRODUCTS: StoreProduct[] = rows.map((r, i) => {
//   const id = i + 1;

//   return {
//     id: 100 + id,
//     name: r[0],
//     category: r[1],
//     price: r[2],
//     image: PRODUCT_IMAGES[i],
//     stock: r[4],
//     tag: r[5],
//     bestSeller: bestIds.has(id) || r[5] === "BESTSELLER",
//     frequent: frequentIds.has(id),
//     blurb: `${r[0]} — chosen for a softer, more beautiful everyday.`,
//   };
// });

// export const COLLECTIONS = [
//   { name: "Pots", slug: "pots", kw: "plant,pot", blurb: "Planters that make every corner bloom." },
//   { name: "Bags", slug: "bags", kw: "handbag", blurb: "Carry your softness everywhere." },
//   { name: "Mirrors", slug: "mirrors", kw: "mirror,interior", blurb: "Reflect your own light." },
//   { name: "Creams", slug: "creams", kw: "cream,skincare", blurb: "Everyday comfort for your skin." },
//   { name: "Serums", slug: "serums", kw: "serum,skincare", blurb: "Targeted care, thoughtful formulas." },
//   { name: "Candles", slug: "candles", kw: "candle", blurb: "Light the mood, slow the evening." },
//   { name: "Home Decor", slug: "home-decor", kw: "home,decor", blurb: "Little details, lived in beautifully." },
//   { name: "Books", slug: "books", kw: "journal,book", blurb: "A little inspiration for a softer everyday." },
//   { name: "Throws & Linen", slug: "throws-linen", kw: "linen,bedroom", blurb: "Soft things to sink into." },
//   { name: "Tableware", slug: "tableware", kw: "ceramic,tableware", blurb: "Set the table like it matters." },
//   { name: "Self-care Basics", slug: "self-care-basics", kw: "spa,selfcare", blurb: "Rituals for the days that need you." },
// ].map((c, i) => ({
//   ...c,
//   image: img(c.kw, 300 + i, 800, 1000),
//   count: STORE_PRODUCTS.filter((p) => p.category === c.name).length,
// }));

// export const SHOP_BANNERS = [
//   { collection: "Pots", headline: "Let something green grow beside you.", text: "Hand-finished pots and planters that turn any corner into a calm little garden.", kw: "plants,home,interior" },
//   { collection: "Bags", headline: "Carry yourself softly.", text: "Everyday totes and evening clutches, made to go wherever your day goes.", kw: "handbag,fashion,woman" },
//   { collection: "Mirrors", headline: "See the light in you.", text: "Arched, rounded and gilded mirrors that make every room feel brighter.", kw: "mirror,bedroom,interior" },
//   { collection: "Candles", headline: "Light up a slower evening.", text: "Warm amber, soft vanilla and quiet lavender. Pick the mood, light the wick.", kw: "candles,cozy,evening" },
//   { collection: "Serums", headline: "Glow is a daily ritual.", text: "Gentle, targeted formulas for skin that feels as good as it looks.", kw: "skincare,serum,beauty" },
//   { collection: "Throws & Linen", headline: "Sink into something softer.", text: "Knitted throws and pure linen for the nights you owe yourself.", kw: "blanket,bedroom,cozy" },
// ];

// // ---------------------------------------------------------------
// // LOVER VIDEOS
// // ---------------------------------------------------------------
// export type LoverVideo = {
//   id: number;
//   title: string;
//   product: string;
//   src: string;
//   sourceUrl: string;
//   duration: string;
//   muted: boolean;
//   loop: boolean;
//   playsInline: boolean;
// };

// export const LOVER_VIDEOS: LoverVideo[] = [
//   {
//     id: 1,
//     title: "Your morning glow ritual",
//     product: "The Daily Glow Serum",
//     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
//     duration: "3 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 2,
//     title: "A moment of deep hydration",
//     product: "Cloud Nine Moisturiser",
//     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
//     duration: "28 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 3,
//     title: "The soft skin ritual",
//     product: "Soft Focus Face Cream",
//     src: "https://videos.pexels.com/video-files/5422167/5422167-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-5422167/",
//     duration: "11 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 4,
//     title: "Slow evenings, warm light",
//     product: "Amber Dusk Candle",
//     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
//     duration: "Product ambience",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 5,
//     title: "A little green moment",
//     product: "Terracotta Bloom Plant Pot",
//     src: "https://videos.pexels.com/video-files/6006425/6006425-hd_1920_1080_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-holding-a-cosmetic-product-6006425/",
//     duration: "Skincare and plant styling",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 6,
//     title: "Everyday, carried beautifully",
//     product: "The Everyday Tote",
//     src: "https://videos.pexels.com/video-files/7670013/7670013-hd_1080_1920_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7670013/",
//     duration: "13 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 7,
//     title: "A softer view of home",
//     product: "Arch Standing Mirror",
//     src: "https://videos.pexels.com/video-files/7306060/7306060-uhd_2160_4096_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-applying-a-skincare-product-on-her-neck-7306060/",
//     duration: "22 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 8,
//     title: "Make room for softness",
//     product: "Cloud Knit Throw",
//     src: "https://videos.pexels.com/video-files/7614371/7614371-uhd_4096_2160_25fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/woman-putting-on-skin-care-7614371/",
//     duration: "28 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 9,
//     title: "A bath-night reset",
//     product: "Bath Salts — Eucalyptus",
//     src: "https://videos.pexels.com/video-files/6343716/6343716-uhd_2160_4096_30fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/skin-care-product-with-candle-6343716/",
//     duration: "Product ambience",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
//   {
//     id: 10,
//     title: "A little ritual, every day",
//     product: "Hydra Dew Serum",
//     src: "https://videos.pexels.com/video-files/6724791/6724791-hd_1080_1920_24fps.mp4",
//     sourceUrl: "https://www.pexels.com/video/a-woman-putting-on-a-skin-serum-6724791/",
//     duration: "12 seconds",
//     muted: true,
//     loop: true,
//     playsInline: true,
//   },
// ];

// export const MARQUEE_ITEMS = [
//   "Pots",
//   "Bags",
//   "Mirrors",
//   "Creams",
//   "Serums",
//   "Candles",
//   "Books",
//   "Throws & Linen",
//   "Tableware",
//   "Self-care Basics",
// ];

// export const QUOTES = [
//   "It's literally The Soft Edit. Live beautifully.",
//   "Self-care is not selfish. It is how you refill your cup.",
//   "Make room for a softer kind of life.",
//   "Rest is a ritual, not a reward.",
//   "Be gentle with yourself. You are doing beautifully.",
//   "Small rituals, big glow.",
// ];

// export const ngn = (n: number) =>
//   new Intl.NumberFormat("en-NG", {
//     style: "currency",
//     currency: "NGN",
//     maximumFractionDigits: 0,
//   }).format(n);

// export const slugify = (s: string) =>
//   s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");