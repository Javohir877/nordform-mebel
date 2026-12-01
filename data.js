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
    p("oslo-divan", "Oslo divani", "yumshoq", "1555041469-a586c61ea9bc", 9450000, ["yashil", "kulrang", "bej", "navy"], "divan", { imgs: { yashil: "1555041469-a586c61ea9bc", kulrang: "1698936061086-2bf99c7b9fc5", bej: "1672345158827-7f4aa9467b49", navy: "1734455945410-d5c232138dba" }, badge: "Bestseller", desc: "Yengil yog'och oyoqlardagi klassik skandinav siluet. Yumshoq velyur va chuqur o'tirish joyi.", dims: "218 × 92 × 84 sm" }),
    p("bergen-divan", "Bergen charm divani", "yumshoq", "1540574163026-643ea20ade25", 12900000, ["eman", "yongoq", "qora"], "divan", { imgs: { eman: "1540574163026-643ea20ade25", yongoq: "1680702699412-7df12ead8846", qora: "1647943499244-032308c2088a" }, desc: "Yillar o'tgan sari chiroyliroq bo'ladigan anilin charm, yong'oq oyoqlar.", dims: "226 × 95 × 80 sm" }),
    p("linnea-divan", "Linnea divani", "yumshoq", "1493663284031-b7e3aefcae8e", 8700000, ["kulrang", "bej", "osmon"], "divan", { imgs: { kulrang: "1493663284031-b7e3aefcae8e", bej: "1615800001964-5afd0ae8e49a", osmon: "1603192399946-8bbb0703cfc4" }, desc: "Kapitone orqa suyanchiq va olinadigan g'ilofli yostiqlar.", dims: "210 × 90 × 88 sm" }),
    p("terra-divan", "Terra divani", "yumshoq", "1567016432779-094069958ea5", 9900000, ["terrakota", "yashil", "bej"], "divan", { imgs: { terrakota: "1567016432779-094069958ea5", yashil: "1623353283172-2518d7e6f5ab", bej: "1775029676739-86443af4010d" }, badge: "Yangi", desc: "Iliq rangli, yumaloq qo'ltiqli zamonaviy divan.", dims: "205 × 88 × 82 sm" }),
    p("fjord-burchak", "Fjord burchak divani", "yumshoq", "1550581190-9c1c48d21d6c", 14500000, ["qora", "kulrang", "navy"], "divan", { imgs: { qora: "1550581190-9c1c48d21d6c", kulrang: "1759722665935-0967b4e0da93", navy: "1599619351208-3e6c839d6828" }, desc: "Katta oila uchun keng burchak divan, o'ng yoki chap tomonli.", dims: "290 × 180 × 82 sm" }),
    p("sola-kreslo", "Sola kreslosi", "yumshoq", "1586023492125-27b2c045efd7", 4200000, ["oltin", "kulrang", "yashil", "navy"], "kreslo", { imgs: { oltin: "1586023492125-27b2c045efd7", kulrang: "1619596662481-085e45d69762", yashil: "1689414126346-b21dfbc308de", navy: "1630903668894-f2def3c914a0" }, badge: "Bestseller", desc: "Baland orqali o'qish kreslosi. Har qanday xonaga yorqin urg'u.", dims: "78 × 82 × 98 sm" }),
    p("blanc-kreslo", "Blanc kreslosi", "yumshoq", "1567538096630-e0c55bd6374c", 3600000, ["oq", "pushti", "bej"], "kreslo", { imgs: { oq: "1567538096630-e0c55bd6374c", pushti: "1586158291800-2665f07bba79", bej: "1763279934323-edb3735f6a6e" }, desc: "Kapitone orqa va o'yma oyoqlar — yotoqxona va mehmonxona uchun.", dims: "68 × 70 × 90 sm" }),
    p("aura-kreslo", "Aura kreslosi", "yumshoq", "1634712282287-14ed57b9cc89", 3900000, ["osmon", "bej", "kulrang"], "kreslo", { imgs: { osmon: "1634712282287-14ed57b9cc89", bej: "1739980153522-23e9fbca080b", kulrang: "1652125015971-f1a90d7cb093" }, badge: "Yangi", desc: "Ixcham, yumaloq shakl va yengil eman oyoqlar.", dims: "72 × 74 × 86 sm" }),

    // Yotoqxona
    p("nord-kravat", "Nord kravati", "yotoqxona", "1505693416388-ac5ce068fe85", 6500000, ["bej", "kulrang", "oq"], "kravat", { imgs: { bej: "1505693416388-ac5ce068fe85", kulrang: "1742319096912-7bb94fdfeb03", oq: "1588046130717-0eb0c9a3ba15" }, badge: "Bestseller", desc: "Kapitone bosh qismi va mustahkam ortopedik asos.", dims: "160 × 200 sm" }),
    p("ari-kravat", "Ari kravati", "yotoqxona", "1616594039964-ae9021a400a0", 7800000, ["oq", "bej", "pushti"], "kravat", { imgs: { oq: "1616594039964-ae9021a400a0", bej: "1582582621959-48d27397dc69", pushti: "1738229985503-03c38e33fe28" }, badge: "Yangi", desc: "Vertikal tikuvli baland bosh qism — mehmonxona darajasidagi qulaylik.", dims: "180 × 200 sm" }),
    p("skog-kravat", "Skog kravati", "yotoqxona", "1617325247661-675ab4b64ae2", 5900000, ["eman", "yongoq"], "kravat", { imgs: { eman: "1617325247661-675ab4b64ae2", yongoq: "1646061142491-fc141798ba14" }, desc: "Past platformali massiv yog'och kravat. Sodda va abadiy.", dims: "160 × 200 sm" }),
    p("noir-kravat", "Noir kravati", "yotoqxona", "1586105251261-72a756497a11", 7200000, ["qora", "navy", "kulrang"], "kravat", { imgs: { qora: "1586105251261-72a756497a11", navy: "1521783988139-89397d761dce", kulrang: "1609587639086-b4cbf85e4355" }, desc: "To'q rangli yumshoq bosh qism va ko'tariladigan asos ostida saqlash joyi.", dims: "180 × 200 sm" }),
    p("halden-kravat", "Halden kravati", "yotoqxona", "1631049307264-da0ec9d70304", 6900000, ["kulrang", "bej"], "kravat", { imgs: { kulrang: "1631049307264-da0ec9d70304", bej: "1698517486200-e89403ea2738" }, desc: "Keng gorizontal bosh qismli, tinch va mustahkam dizayn.", dims: "160 × 200 sm" }),

    // Oshxona
    p("grafit-oshxona", "Grafit oshxonasi", "oshxona", "1600489000022-c2086d79f9d4", 25500000, ["qora", "kulrang", "navy"], "oshxona", { imgs: { qora: "1600489000022-c2086d79f9d4", kulrang: "1665507279638-5b48073c637b", navy: "1639150290415-b059bf94ec7f" }, badge: "Bestseller", desc: "Grafit fasadlar, oq kvars stoleshnitsa va ochiq javonlar. Burchak (L) shakli.", dims: "3,0 × 2,4 m" }),
    p("alba-oshxona", "Alba oshxonasi", "oshxona", "1600585152220-90363fe7e115", 28900000, ["oq", "eman"], "oshxona", { imgs: { oq: "1600585152220-90363fe7e115", eman: "1612769732688-b7d111799dca" }, desc: "Orolli oq oshxona, eman aksentlar va yashirin tutqichlar.", dims: "3,6 m + orol" }),
    p("verde-oshxona", "Verde oshxonasi", "oshxona", "1586208958839-06c17cacdf08", 24200000, ["yashil", "oq", "bej"], "oshxona", { imgs: { yashil: "1586208958839-06c17cacdf08", oq: "1610276173132-c47d148ab626", bej: "1774578341941-cd784a0d41eb" }, badge: "Yangi", desc: "Zumrad rangli ramkali fasadlar — klassika va zamonaviylik uyg'unligi.", dims: "2,4 m" }),
    p("marin-oshxona", "Marin oshxonasi", "oshxona", "1588854337236-6889d631faa8", 27400000, ["navy", "qora", "oq"], "oshxona", { imgs: { navy: "1588854337236-6889d631faa8", qora: "1696986681436-f5ee12981bc9", oq: "1582913130063-8318329a94a3" }, desc: "To'q ko'k fasadlar, marmar orol va o'rnatilgan texnika uchun modullar.", dims: "3,6 m + orol" }),
    p("klassik-oshxona", "Klassik oshxonasi", "oshxona", "1556912172-45b7abe8b7e1", 26800000, ["oq", "bej"], "oshxona", { imgs: { oq: "1556912172-45b7abe8b7e1", bej: "1759239572496-4ec13e7643d6" }, desc: "Ramkali oq fasadlar, baland oyna eshikli shkaflar va bar orol.", dims: "3,0 m + orol" }),
    p("sand-oshxona", "Sand oshxonasi", "oshxona", "1617228069096-4638a7ffc906", 23900000, ["bej", "oq", "kulrang"], "oshxona", { imgs: { bej: "1617228069096-4638a7ffc906", oq: "1638886043487-72d203fa66b6", kulrang: "1687946939402-a02bfa7af289" }, desc: "Qum rangli matli fasadlar va issiq, tabiiy kayfiyat.", dims: "3,0 m" }),

    // Eshiklar
    p("vega-eshik", "Vega eshigi", "eshiklar", "1537199322506-85bfd51c0601", 2650000, ["yongoq", "qora", "oq"], "eshik", { imgs: { yongoq: "1537199322506-85bfd51c0601", qora: "1709343660939-330a00d8a6f9", oq: "1513492503952-08111373606b" }, badge: "Bestseller", desc: "Matlangan shisha qo'yilgan zamonaviy eshik. Tutqich va oshiq-moshiqlar bilan.", dims: "80 × 200 sm" }),
    p("klassik-eshik", "Klassik 6 panelli eshik", "eshiklar", "1677457836930-3af51eb6e9a5", 2300000, ["oq", "bej", "kulrang"], "eshik", { imgs: { oq: "1677457836930-3af51eb6e9a5", bej: "1523734650021-75837a627245", kulrang: "1517442847530-9bfced8783cf" }, desc: "An'anaviy olti panelli eshik — har qanday interyerga mos.", dims: "80 × 200 sm" }),
    p("linea-eshik", "Linea eshigi", "eshiklar", "1603673298820-40d77252226d", 2500000, ["yongoq", "eman", "qora"], "eshik", { imgs: { yongoq: "1603673298820-40d77252226d", eman: "1677468678917-310526a5ab15", qora: "1522032742099-c80d5fdf1d8e" }, desc: "Silliq yong'oq shponli minimalistik eshik, yashirin oshiq-moshiq.", dims: "80 × 200 sm" }),
    p("palazzo-eshik", "Palazzo eshigi", "eshiklar", "1542354642-233af003db87", 2900000, ["oq", "bej"], "eshik", { imgs: { oq: "1542354642-233af003db87", bej: "1702675301228-b3291c1060bc" }, badge: "Yangi", desc: "Gumbazsimon frezerlangan panelli neoklassik eshik.", dims: "80 × 200 sm" }),
    p("duo-eshik", "Duo ikki tabaqali eshik", "eshiklar", "1759803545394-041ea7b71989", 4800000, ["yongoq", "qora"], "eshik", { imgs: { yongoq: "1759803545394-041ea7b71989", qora: "1537301636683-5ac98e0466a2" }, desc: "Mehmonxona va zal uchun matlangan shishali ikki tabaqali eshik.", dims: "140 × 210 sm" }),
    p("slide-eshik", "Slide surma eshigi", "eshiklar", "1585412727096-409979b24724", 3400000, ["eman", "yongoq"], "eshik", { imgs: { eman: "1585412727096-409979b24724", yongoq: "1489514327393-b96a39d2bf86" }, desc: "Joy tejovchi surma eshik, yashirin relsli tizim bilan.", dims: "90 × 210 sm" }),

    // Stol va stullar
    p("tulip-stul", "Tulip stuli", "stol-stul", "1592078615290-033ee584e267", 1200000, ["qora", "oq"], "stul", { imgs: { qora: "1592078615290-033ee584e267", oq: "1519947486511-46149fa0a254" }, badge: "Bestseller", desc: "Yumshoq o'rindiqli plastik qobiq va eman oyoqlar.", dims: "49 × 54 × 82 sm" }),
    p("mila-stul", "Mila stuli", "stol-stul", "1598300042247-d088f8ab3a91", 1650000, ["kulrang", "bej", "yashil"], "stul", { imgs: { kulrang: "1598300042247-d088f8ab3a91", bej: "1643867970405-b7f22695abae", yashil: "1749034924965-cc0f7f9144ac" }, desc: "Baland orqali, yog'och oyoqli ovqat stuli.", dims: "50 × 56 × 92 sm" }),
    p("lark-stul", "Lark bar stuli", "stol-stul", "1503602642458-232111445657", 950000, ["oq", "eman", "qora"], "stul", { imgs: { oq: "1503602642458-232111445657", eman: "1634798245965-03669c757183", qora: "1520043592792-f5e0e7734b14" }, desc: "Oshxona oroli uchun yengil bar stuli.", dims: "40 × 40 × 75 sm" }),
    p("loft-kreslo", "Loft lounge kreslosi", "stol-stul", "1501045661006-fcebe0257c3f", 2400000, ["bej", "kulrang", "terrakota"], "stul", { imgs: { bej: "1501045661006-fcebe0257c3f", kulrang: "1650304998598-a1cf68f07fdc", terrakota: "1790343434182-872b9d1539c3" }, desc: "Metall karkas va yumshoq o'rindiq — dam olish burchagi uchun.", dims: "62 × 74 × 78 sm" }),
    p("tavla-stol", "Tavla ovqat stoli", "stol-stul", "1615066390971-03e4e1c36ddf", 5800000, ["yongoq", "eman", "qora"], "stol", { imgs: { yongoq: "1615066390971-03e4e1c36ddf", eman: "1758977404038-8aa1845d6635", qora: "1723750290151-164cb19ebab7" }, desc: "Massiv yog'och stoleshnitsa va metall oyoqlar.", dims: "180 × 90 × 75 sm" }),
    p("rondo-stol", "Rondo dumaloq stoli", "stol-stul", "1533090481720-856c6e3c1fdc", 3200000, ["oq", "qora"], "stol", { imgs: { oq: "1533090481720-856c6e3c1fdc", qora: "1687291058463-b19f5a0d4081" }, badge: "Yangi", desc: "Kichik oshxona uchun dumaloq stol, eman oyoqlar.", dims: "Ø 100 × 75 sm" }),

    // Shkaf va saqlash
    p("norra-shkaf", "Norra shkafi", "shkaflar", "1722349674028-a148f4364e43", 11800000, ["eman", "oq", "bej"], "shkaf", { imgs: { eman: "1722349674028-a148f4364e43", oq: "1758975715211-3f56eb1056ab", bej: "1659196195121-502d77d35406" }, badge: "Bestseller", desc: "Ko'zguli eshikli, ichki tortmali katta kiyim shkafi.", dims: "270 × 60 × 240 sm" }),
    p("atelier-garderob", "Atelier garderobi", "shkaflar", "1672137233327-37b0c1049e77", 16500000, ["kulrang", "bej", "oq"], "shkaf", { imgs: { kulrang: "1672137233327-37b0c1049e77", bej: "1722764387679-998b2a0036ad", oq: "1720087448033-db1904db294b" }, desc: "Surma eshikli garderob tizimi, LED yoritgich va ko'zgu bilan.", dims: "300 × 60 × 250 sm" }),
    p("vik-shkaf", "Vik ikki eshikli shkaf", "shkaflar", "1706734463726-0ed0e7de3e4e", 7400000, ["yongoq", "eman"], "shkaf", { imgs: { yongoq: "1706734463726-0ed0e7de3e4e", eman: "1558997519-83ea9252edf8" }, desc: "Yong'oq shponli ixcham shkaf, ichida javon va ilgich.", dims: "120 × 58 × 210 sm" }),
    p("rib-komod", "Rib komodi", "shkaflar", "1767963758785-b9def36c13e3", 5600000, ["eman", "oq", "qora"], "shkaf", { imgs: { eman: "1767963758785-b9def36c13e3", oq: "1762280237536-90b449615e8e", qora: "1586731874389-30c7334a611c" }, badge: "Yangi", desc: "Reyka fasadli zamonaviy komod — mehmonxona va zal uchun.", dims: "180 × 45 × 75 sm" }),
    p("teak-komod", "Teak tortmali komod", "shkaflar", "1612908317776-a3afde8232fa", 4900000, ["yongoq"], "shkaf", { imgs: { yongoq: "1612908317776-a3afde8232fa" }, desc: "60-yillar uslubidagi oltita tortmali komod.", dims: "150 × 45 × 80 sm" }),
    p("lumo-tumba", "Lumo TV tumbasi", "shkaflar", "1618220048045-10a6dbdf83e0", 3800000, ["oq", "qora"], "shkaf", { imgs: { oq: "1618220048045-10a6dbdf83e0", qora: "1769836074212-7b449620ddf7" }, desc: "Osma oq TV tumba, yashirin kabel yo'llari bilan.", dims: "160 × 40 × 45 sm" }),
    p("bibli-javon", "Bibli kitob javoni", "shkaflar", "1602722053020-af31042989d5", 4300000, ["oq", "eman"], "shkaf", { imgs: { oq: "1602722053020-af31042989d5", eman: "1593430980369-68efc5a5eb34" }, desc: "Katta oilaviy kutubxona uchun modulli javon.", dims: "160 × 35 × 200 sm" }),

    // Ofis
    p("atlas-stol", "Atlas ish stoli", "ofis", "1518455027359-f3f8164ba6bd", 4600000, ["oq", "kulrang", "eman"], "ofis", { imgs: { oq: "1518455027359-f3f8164ba6bd", kulrang: "1582327267907-7634b769b06b", eman: "1683582448281-fb82b0fd803b" }, desc: "Keng stoleshnitsa va kabel tashkilotchili ish stoli.", dims: "160 × 75 × 74 sm" }),
    p("flex-kreslo", "Flex ofis kreslosi", "ofis", "1580480055273-228ff5388ef8", 2800000, ["bej", "qora"], "ofis", { imgs: { bej: "1580480055273-228ff5388ef8", qora: "1571055931484-22dce9d6c510" }, badge: "Bestseller", desc: "Aylanadigan, balandligi sozlanadigan yumshoq ofis kreslosi.", dims: "60 × 62 × 85 sm" }),
    p("azur-kreslo", "Azur kreslosi", "ofis", "1506898667547-42e22a46e125", 3300000, ["osmon", "qora", "kulrang"], "ofis", { imgs: { osmon: "1506898667547-42e22a46e125", qora: "1617364852223-75f57e78dc96", kulrang: "1588726506783-3da6cd3dbb30" }, desc: "Kutish zonasi va rahbar kabineti uchun dizayner kreslo.", dims: "72 × 70 × 95 sm" }),

    // Bolalar
    p("lilla-xona", "Lilla bolalar to'plami", "bolalar", "1721395288477-b546804ce392", 8900000, ["pushti", "oq"], "bolalar", { imgs: { pushti: "1721395288477-b546804ce392", oq: "1769690399035-2f4e60edf2ea" }, badge: "Yangi", desc: "Kravat, ish stoli va javonlardan iborat qizlar xonasi to'plami.", dims: "To'plam" }),
    p("mio-kravat", "Mio bolalar kravati", "bolalar", "1763478958800-3a2a6321f645", 3900000, ["eman", "oq"], "bolalar", { imgs: { eman: "1763478958800-3a2a6321f645", oq: "1590675960591-37b658440031" }, desc: "Qayin massividan to'siqli xavfsiz kravat.", dims: "80 × 160 sm" }),
    p("duo-kravat", "Duo tortmali kravat", "bolalar", "1771862956412-6ce9a725eb22", 4700000, ["bej", "oq", "kulrang"], "bolalar", { imgs: { bej: "1771862956412-6ce9a725eb22", oq: "1664999348418-f01c705871d7", kulrang: "1699799462235-53a0ca5a7a43" }, desc: "Ostida qo'shimcha tortma o'rin — mehmon kelganda qulay.", dims: "90 × 190 sm" }),
    p("sunny-kravat", "Sunny divan-kravat", "bolalar", "1723359724788-677dca927b8d", 4200000, ["eman", "oq", "osmon"], "bolalar", { imgs: { eman: "1723359724788-677dca927b8d", oq: "1788346905416-4eb221d0d3be", osmon: "1573170384001-5178b202b405" }, desc: "Kunduzi divan, kechasi kravat — kichik xonalar uchun.", dims: "90 × 190 sm" })
  ];

  return { COLORS: COLORS, CATEGORIES: CATEGORIES, OPTIONS: OPTIONS, PRODUCTS: PRODUCTS };
})();
