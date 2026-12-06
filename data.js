/* NordForm — katalog ma'lumotlari. Narxlar so'mda (UZS). */
window.NF = (function () {
  var COLORS = {
    oq:       { name: "Oq",         hex: "#f3f0e8" },
    qora:     { name: "Qora",       hex: "#1c1c1c" },
    kulrang:  { name: "Kulrang",    hex: "#8d8f91" },
    bej:      { name: "Bej",        hex: "#d9c8aa" },
    yashil:   { name: "Zumrad",     hex: "#2f5b4f" },
    navy:     { name: "To'q ko'k",  hex: "#1d2b45" },
    yongoq:   { name: "Yong'oq",    hex: "#6a4a30" },
    eman:     { name: "Eman",       hex: "#bf915e" },
    terrakota:{ name: "Terrakota",  hex: "#b4552f" },
    oltin:    { name: "Oltin",      hex: "#c3a056" },
    pushti:   { name: "Pudra",      hex: "#e4c4bd" },
    osmon:    { name: "Osmon",      hex: "#9fb6c9" }
  };

  var CATEGORIES = [
    { id: "yumshoq",   name: "Yumshoq mebel",     hint: "Divan va kreslolar",    img: "1555041469-a586c61ea9bc" },
    { id: "yotoqxona", name: "Yotoqxona",         hint: "Kravatlar",             img: "1616594039964-ae9021a400a0" },
    { id: "oshxona",   name: "Oshxona mebeli",    hint: "Oshxona to'plamlari",   img: "1600489000022-c2086d79f9d4" },
    { id: "eshiklar",  name: "Eshiklar",          hint: "Xona eshiklari",        img: "1537199322506-85bfd51c0601" },
    { id: "stol-stul", name: "Stol va stullar",   hint: "Ovqat zonasi",          img: "1615066390971-03e4e1c36ddf" },
    { id: "shkaflar",  name: "Shkaf va saqlash",  hint: "Shkaflar, komodlar",    img: "1722349674028-a148f4364e43" },
    { id: "ofis",      name: "Ofis mebeli",       hint: "Ish stoli, kreslo",     img: "1518455027359-f3f8164ba6bd" },
    { id: "bolalar",   name: "Bolalar xonasi",    hint: "Kravat va mebellar",    img: "1763478958800-3a2a6321f645" }
  ];

  /* Variantlar: k = narx koeffitsiyenti */
  var OPTIONS = {
    divan:   { material: [["Mato", 1], ["Velyur", 1.08], ["Tabiiy charm", 1.28]], size: [["3 o'rinli", 1], ["4 o'rinli", 1.15]] },
    kreslo:  { material: [["Mato", 1], ["Velyur", 1.08], ["Tabiiy charm", 1.3]] },
    kravat:  { material: [["Mato qoplama", 1], ["Velyur", 1.06], ["Eman massivi", 1.2]], size: [["140×200", 1], ["160×200", 1.1], ["180×200", 1.18]] },
    oshxona: { material: [["Matli LDSP", 1], ["Emal MDF", 1.18], ["Eman shpon", 1.32]], size: [["2,4 m", 1], ["3,0 m", 1.2], ["3,6 m", 1.4]] },
    eshik:   { material: [["MDF + ekoshpon", 1], ["Tabiiy shpon", 1.22], ["Eman massivi", 1.5]], size: [["70×200", 1], ["80×200", 1.05], ["90×200", 1.1]] },
    stul:    { material: [["Mato", 1], ["Eko-charm", 1.1], ["Tabiiy charm", 1.35]] },
    stol:    { material: [["LDSP", 1], ["Eman shpon", 1.2], ["Eman massivi", 1.45]], size: [["4 kishilik", 1], ["6 kishilik", 1.18], ["8 kishilik", 1.35]] },
    shkaf:   { material: [["LDSP", 1], ["Emal MDF", 1.2], ["Eman shpon", 1.35]], size: [["Standart", 1], ["Katta", 1.25]] },
    ofis:    { material: [["Standart", 1], ["Premium", 1.2]] },
    bolalar: { material: [["LDSP", 1], ["Qayin massivi", 1.25]], size: [["80×160", 1], ["90×190", 1.12]] }
  };

  function p(id, name, cat, img, price, colors, opt, extra) {
    var o = { id: id, name: name, cat: cat, img: img, price: price, colors: colors, opt: opt };
    for (var k in extra) o[k] = extra[k];
    return o;
  }

  var PRODUCTS = [
    // Yumshoq mebel
    p("oslo-divan", "Oslo divani", "yumshoq", "1555041469-a586c61ea9bc", 9450000, ["yashil", "kulrang", "bej", "navy"], "divan", { badge: "Bestseller", desc: "Yengil yog'och oyoqlardagi klassik skandinav siluet. Yumshoq velyur va chuqur o'tirish joyi.", dims: "218 × 92 × 84 sm" }),
    p("bergen-divan", "Bergen charm divani", "yumshoq", "1540574163026-643ea20ade25", 12900000, ["eman", "yongoq", "qora"], "divan", { desc: "Yillar o'tgan sari chiroyliroq bo'ladigan anilin charm, yong'oq oyoqlar.", dims: "226 × 95 × 80 sm" }),
    p("linnea-divan", "Linnea divani", "yumshoq", "1493663284031-b7e3aefcae8e", 8700000, ["kulrang", "bej", "osmon"], "divan", { desc: "Kapitone orqa suyanchiq va olinadigan g'ilofli yostiqlar.", dims: "210 × 90 × 88 sm" }),
    p("terra-divan", "Terra divani", "yumshoq", "1567016432779-094069958ea5", 9900000, ["terrakota", "yashil", "bej"], "divan", { badge: "Yangi", desc: "Iliq rangli, yumaloq qo'ltiqli zamonaviy divan.", dims: "205 × 88 × 82 sm" }),
    p("fjord-burchak", "Fjord burchak divani", "yumshoq", "1550581190-9c1c48d21d6c", 14500000, ["qora", "kulrang", "navy"], "divan", { desc: "Katta oila uchun keng burchak divan, o'ng yoki chap tomonli.", dims: "290 × 180 × 82 sm" }),
    p("sola-kreslo", "Sola kreslosi", "yumshoq", "1586023492125-27b2c045efd7", 4200000, ["oltin", "kulrang", "yashil", "navy"], "kreslo", { badge: "Bestseller", desc: "Baland orqali o'qish kreslosi. Har qanday xonaga yorqin urg'u.", dims: "78 × 82 × 98 sm" }),
    p("blanc-kreslo", "Blanc kreslosi", "yumshoq", "1567538096630-e0c55bd6374c", 3600000, ["oq", "pushti", "bej"], "kreslo", { desc: "Kapitone orqa va o'yma oyoqlar — yotoqxona va mehmonxona uchun.", dims: "68 × 70 × 90 sm" }),
    p("aura-kreslo", "Aura kreslosi", "yumshoq", "1634712282287-14ed57b9cc89", 3900000, ["osmon", "bej", "kulrang"], "kreslo", { badge: "Yangi", desc: "Ixcham, yumaloq shakl va yengil eman oyoqlar.", dims: "72 × 74 × 86 sm" }),

    // Yotoqxona
    p("nord-kravat", "Nord kravati", "yotoqxona", "1505693416388-ac5ce068fe85", 6500000, ["bej", "kulrang", "oq"], "kravat", { badge: "Bestseller", desc: "Kapitone bosh qismi va mustahkam ortopedik asos.", dims: "160 × 200 sm" }),
    p("ari-kravat", "Ari kravati", "yotoqxona", "1616594039964-ae9021a400a0", 7800000, ["oq", "bej", "pushti"], "kravat", { badge: "Yangi", desc: "Vertikal tikuvli baland bosh qism — mehmonxona darajasidagi qulaylik.", dims: "180 × 200 sm" }),
    p("skog-kravat", "Skog kravati", "yotoqxona", "1617325247661-675ab4b64ae2", 5900000, ["eman", "yongoq"], "kravat", { desc: "Past platformali massiv yog'och kravat. Sodda va abadiy.", dims: "160 × 200 sm" }),
    p("noir-kravat", "Noir kravati", "yotoqxona", "1586105251261-72a756497a11", 7200000, ["qora", "navy", "kulrang"], "kravat", { desc: "To'q rangli yumshoq bosh qism va ko'tariladigan asos ostida saqlash joyi.", dims: "180 × 200 sm" }),
    p("halden-kravat", "Halden kravati", "yotoqxona", "1631049307264-da0ec9d70304", 6900000, ["kulrang", "bej"], "kravat", { desc: "Keng gorizontal bosh qismli, tinch va mustahkam dizayn.", dims: "160 × 200 sm" }),

    // Oshxona
    p("grafit-oshxona", "Grafit oshxonasi", "oshxona", "1600489000022-c2086d79f9d4", 25500000, ["qora", "kulrang", "navy"], "oshxona", { badge: "Bestseller", desc: "Grafit fasadlar, oq kvars stoleshnitsa va ochiq javonlar. Burchak (L) shakli.", dims: "3,0 × 2,4 m" }),
    p("alba-oshxona", "Alba oshxonasi", "oshxona", "1600585152220-90363fe7e115", 28900000, ["oq", "eman"], "oshxona", { desc: "Orolli oq oshxona, eman aksentlar va yashirin tutqichlar.", dims: "3,6 m + orol" }),
    p("verde-oshxona", "Verde oshxonasi", "oshxona", "1586208958839-06c17cacdf08", 24200000, ["yashil", "oq", "bej"], "oshxona", { badge: "Yangi", desc: "Zumrad rangli ramkali fasadlar — klassika va zamonaviylik uyg'unligi.", dims: "2,4 m" }),
    p("marin-oshxona", "Marin oshxonasi", "oshxona", "1588854337236-6889d631faa8", 27400000, ["navy", "qora"], "oshxona", { desc: "To'q ko'k fasadlar, marmar orol va o'rnatilgan texnika uchun modullar.", dims: "3,6 m + orol" }),
    p("klassik-oshxona", "Klassik oshxonasi", "oshxona", "1556912172-45b7abe8b7e1", 26800000, ["oq", "bej"], "oshxona", { desc: "Ramkali oq fasadlar, baland oyna eshikli shkaflar va bar orol.", dims: "3,0 m + orol" }),
    p("sand-oshxona", "Sand oshxonasi", "oshxona", "1617228069096-4638a7ffc906", 23900000, ["bej", "oq", "kulrang"], "oshxona", { desc: "Qum rangli matli fasadlar va issiq, tabiiy kayfiyat.", dims: "3,0 m" }),

    // Eshiklar
    p("vega-eshik", "Vega eshigi", "eshiklar", "1537199322506-85bfd51c0601", 2650000, ["yongoq", "qora", "oq"], "eshik", { badge: "Bestseller", desc: "Matlangan shisha qo'yilgan zamonaviy eshik. Tutqich va oshiq-moshiqlar bilan.", dims: "80 × 200 sm" }),
    p("klassik-eshik", "Klassik 6 panelli eshik", "eshiklar", "1677457836930-3af51eb6e9a5", 2300000, ["oq", "bej", "kulrang"], "eshik", { desc: "An'anaviy olti panelli eshik — har qanday interyerga mos.", dims: "80 × 200 sm" }),
    p("linea-eshik", "Linea eshigi", "eshiklar", "1603673298820-40d77252226d", 2500000, ["yongoq", "eman", "qora"], "eshik", { desc: "Silliq yong'oq shponli minimalistik eshik, yashirin oshiq-moshiq.", dims: "80 × 200 sm" }),
    p("palazzo-eshik", "Palazzo eshigi", "eshiklar", "1542354642-233af003db87", 2900000, ["oq", "bej"], "eshik", { badge: "Yangi", desc: "Gumbazsimon frezerlangan panelli neoklassik eshik.", dims: "80 × 200 sm" }),
    p("duo-eshik", "Duo ikki tabaqali eshik", "eshiklar", "1759803545394-041ea7b71989", 4800000, ["yongoq", "qora"], "eshik", { desc: "Mehmonxona va zal uchun matlangan shishali ikki tabaqali eshik.", dims: "140 × 210 sm" }),
    p("slide-eshik", "Slide surma eshigi", "eshiklar", "1585412727096-409979b24724", 3400000, ["eman", "yongoq"], "eshik", { desc: "Joy tejovchi surma eshik, yashirin relsli tizim bilan.", dims: "90 × 210 sm" }),

    // Stol va stullar
    p("tulip-stul", "Tulip stuli", "stol-stul", "1592078615290-033ee584e267", 1200000, ["qora", "oq"], "stul", { badge: "Bestseller", desc: "Yumshoq o'rindiqli plastik qobiq va eman oyoqlar.", dims: "49 × 54 × 82 sm" }),
    p("mila-stul", "Mila stuli", "stol-stul", "1598300042247-d088f8ab3a91", 1650000, ["kulrang", "bej", "yashil"], "stul", { desc: "Baland orqali, yog'och oyoqli ovqat stuli.", dims: "50 × 56 × 92 sm" }),
    p("lark-stul", "Lark bar stuli", "stol-stul", "1503602642458-232111445657", 950000, ["oq", "eman", "qora"], "stul", { desc: "Oshxona oroli uchun yengil bar stuli.", dims: "40 × 40 × 75 sm" }),
    p("loft-kreslo", "Loft lounge kreslosi", "stol-stul", "1501045661006-fcebe0257c3f", 2400000, ["bej", "kulrang", "terrakota"], "stul", { desc: "Metall karkas va yumshoq o'rindiq — dam olish burchagi uchun.", dims: "62 × 74 × 78 sm" }),
    p("tavla-stol", "Tavla ovqat stoli", "stol-stul", "1615066390971-03e4e1c36ddf", 5800000, ["yongoq", "eman"], "stol", { desc: "Massiv yog'och stol va unga mos stullar to'plami.", dims: "180 × 90 × 75 sm" }),
    p("rondo-stol", "Rondo dumaloq stoli", "stol-stul", "1533090481720-856c6e3c1fdc", 3200000, ["oq", "qora"], "stol", { badge: "Yangi", desc: "Kichik oshxona uchun dumaloq stol, eman oyoqlar.", dims: "Ø 100 × 75 sm" }),

    // Shkaf va saqlash
    p("norra-shkaf", "Norra shkafi", "shkaflar", "1722349674028-a148f4364e43", 11800000, ["eman", "oq", "bej"], "shkaf", { badge: "Bestseller", desc: "Ko'zguli eshikli, ichki tortmali katta kiyim shkafi.", dims: "270 × 60 × 240 sm" }),
    p("atelier-garderob", "Atelier garderobi", "shkaflar", "1672137233327-37b0c1049e77", 16500000, ["kulrang", "bej", "oq"], "shkaf", { desc: "Surma eshikli garderob tizimi, LED yoritgich va ko'zgu bilan.", dims: "300 × 60 × 250 sm" }),
    p("vik-shkaf", "Vik ikki eshikli shkaf", "shkaflar", "1706734463726-0ed0e7de3e4e", 7400000, ["yongoq", "eman"], "shkaf", { desc: "Yong'oq shponli ixcham shkaf, ichida javon va ilgich.", dims: "120 × 58 × 210 sm" }),
    p("rib-komod", "Rib komodi", "shkaflar", "1767963758785-b9def36c13e3", 5600000, ["eman", "oq", "qora"], "shkaf", { badge: "Yangi", desc: "Reyka fasadli zamonaviy komod — mehmonxona va zal uchun.", dims: "180 × 45 × 75 sm" }),
    p("teak-komod", "Teak tortmali komod", "shkaflar", "1612908317776-a3afde8232fa", 4900000, ["yongoq"], "shkaf", { desc: "60-yillar uslubidagi oltita tortmali komod.", dims: "150 × 45 × 80 sm" }),
    p("lumo-tumba", "Lumo TV tumbasi", "shkaflar", "1618220048045-10a6dbdf83e0", 3800000, ["oq", "qora"], "shkaf", { desc: "Osma oq TV tumba, yashirin kabel yo'llari bilan.", dims: "160 × 40 × 45 sm" }),
    p("bibli-javon", "Bibli kitob javoni", "shkaflar", "1602722053020-af31042989d5", 4300000, ["oq", "eman"], "shkaf", { desc: "Katta oilaviy kutubxona uchun modulli javon.", dims: "160 × 35 × 200 sm" }),

    // Ofis
    p("atlas-stol", "Atlas ish stoli", "ofis", "1518455027359-f3f8164ba6bd", 4600000, ["oq", "kulrang"], "ofis", { desc: "Keng stoleshnitsa va kabel tashkilotchili ish stoli.", dims: "160 × 75 × 74 sm" }),
    p("flex-kreslo", "Flex ofis kreslosi", "ofis", "1580480055273-228ff5388ef8", 2800000, ["bej", "qora"], "ofis", { badge: "Bestseller", desc: "Aylanadigan, balandligi sozlanadigan yumshoq ofis kreslosi.", dims: "60 × 62 × 85 sm" }),
    p("azur-kreslo", "Azur kreslosi", "ofis", "1506898667547-42e22a46e125", 3300000, ["osmon", "qora", "kulrang"], "ofis", { desc: "Kutish zonasi va rahbar kabineti uchun dizayner kreslo.", dims: "72 × 70 × 95 sm" }),

    // Bolalar
    p("lilla-xona", "Lilla bolalar to'plami", "bolalar", "1721395288477-b546804ce392", 8900000, ["pushti", "oq"], "bolalar", { badge: "Yangi", desc: "Kravat, ish stoli va javonlardan iborat qizlar xonasi to'plami.", dims: "To'plam" }),
    p("mio-kravat", "Mio bolalar kravati", "bolalar", "1763478958800-3a2a6321f645", 3900000, ["eman"], "bolalar", { desc: "Qayin massividan to'siqli xavfsiz kravat.", dims: "80 × 160 sm" }),
    p("duo-kravat", "Duo tortmali kravat", "bolalar", "1771862956412-6ce9a725eb22", 4700000, ["bej", "oq", "kulrang"], "bolalar", { desc: "Ostida qo'shimcha tortma o'rin — mehmon kelganda qulay.", dims: "90 × 190 sm" }),
    p("sunny-kravat", "Sunny divan-kravat", "bolalar", "1723359724788-677dca927b8d", 4200000, ["oq"], "bolalar", { desc: "Kunduzi divan, kechasi kravat — kichik xonalar uchun.", dims: "90 × 190 sm" })
  ];

  /* Har bir rang — bitta asosiy suratning qayta bo'yalgan varianti: img/<id>-<rang>.webp */
  PRODUCTS.forEach(function (p) {
    p.imgs = {};
    p.colors.forEach(function (c) { p.imgs[c] = "img/" + p.id + "-" + c; });
    p.img = p.imgs[p.colors[0]];
  });

  return { COLORS: COLORS, CATEGORIES: CATEGORIES, OPTIONS: OPTIONS, PRODUCTS: PRODUCTS };
})();
