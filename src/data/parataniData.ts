export type Language = 'en' | 'id';

export type ProductCategory =
  | 'all'
  | 'spices'
  | 'coffee_herbs'
  | 'frozen'
  | 'oils';

export interface ProductShowcaseItem {
  id: string;
  category: Exclude<ProductCategory, 'all'>;
  name: string;
  nameId: string;
  origin: string;
  specifications: string;
  specificationsId: string;
  moq: string;
  fobPrice: string;
  fobPriceId?: string;
  image: string;
  imagePosition?: string;
  featured?: boolean;
  varieties?: string;
}

export interface PriceListRow {
  no: number;
  productName: string;
  specification: string;
  origin: string;
  priceFob: string;
  moq: string;
  category: Exclude<ProductCategory, 'all'>;
}

export const COMPANY_INFO = {
  name: 'PT Paratani Muda Indonesia',
  taglineEn: "Connecting Indonesia's Spice Heritage to the Global Market",
  taglineId: 'Menghubungkan Warisan Rempah Indonesia ke Pasar Global',
  owner: 'Dadi Firmansyah',
  email: 'rumahparatani@gmail.com',
  website: 'https://paratanimudaindonesia.com',
  whatsappDisplay: '+62 878-7962-5033',
  whatsappRaw: '6287879625033',
  address:
    'Jl. Jend. Sudirman No. 588, Dungus Cariang, Kec. Andir, Kota Bandung, Jawa Barat 40183, Indonesia',
  legality: {
    registeredName: 'PT Paratani Muda Indonesia',
    nib: '1612250027183',
    legalStatusEn: 'Limited Liability Company (PT)',
    legalStatusId: 'Perseroan Terbatas (PT)',
    taxNumber: '1000 0000 0731 6600',
  },
  documents: {
    pricelistPdf: '/assets/aistudio/PT_Paratani_Muda_Indonesia_Pricelist_3c7a7b43.pdf',
    comproPdf: '/assets/aistudio/Compro_paratani_bded8a85.pdf',
  },
};

export const PRODUCT_SHOWCASE: ProductShowcaseItem[] = [
  {
    id: 'vanilla-planifolia',
    category: 'spices',
    name: 'Vanilla planifolia (Gourmet Beans)',
    nameId: 'Vanila Planifolia (Gourmet Beans)',
    origin: 'Lombok, NTB, Indonesia',
    specifications:
      'Moisture Content 30% · Size 17cm up · Premium Aroma & High Vanillin Content (Planifolia & Tahitian varieties)',
    specificationsId:
      'Kadar Air 30% · Ukuran 17cm ke atas · Aroma Premium & Kandungan Vanilin Tinggi (Varietas Planifolia & Tahitian)',
    moq: '500 kg',
    fobPrice: 'USD 110 / kg',
    image: '/images/products/vanilla-planifolia.png',
    imagePosition: 'object-[center_42%]',
    featured: true,
  },
  {
    id: 'indonesian-cloves',
    category: 'spices',
    name: 'Indonesian Cloves (Grade AB6)',
    nameId: 'Cengkeh Indonesia (Grade AB6)',
    origin: 'Sulawesi & Manado, Indonesia',
    specifications:
      'Dry whole cloves, low stems, rich essential oil content · Sorted by color, size, and cleanliness (Grade AB6)',
    specificationsId:
      'Cengkeh utuh kering, tangkai rendah, kaya minyak atsiri · Disortir ketat berdasarkan warna, ukuran & kebersihan (Grade AB6)',
    moq: '1 Container (20ft / 40ft HQ)',
    fobPrice: 'USD 8,200 – 8,700 / MT',
    image: '/images/products/cloves.png',
    imagePosition: 'object-[center_42%]',
    featured: true,
  },
  {
    id: 'nutmeg-mace',
    category: 'spices',
    name: 'Nutmeg & Mace (Fulli)',
    nameId: 'Biji Pala & Fuli (Mace)',
    origin: 'Maluku / Sulawesi, Indonesia',
    specifications:
      'Grade A/B With Shell, Grade ABCD/SS No Shell & Bright Red Mace (Fulli) Grade A',
    specificationsId:
      'Grade A/B Dengan Cangkang, Grade ABCD/SS Tanpa Cangkang & Fuli Merah Cerah Grade A',
    moq: '1 Container (20ft / 40ft HQ)',
    fobPrice: 'USD 3,519 – 16,060 / MT',
    image: '/images/products/nutmeg-mace.png',
    imagePosition: 'object-[center_45%]',
    featured: true,
  },
  {
    id: 'turmeric',
    category: 'spices',
    name: 'Turmeric (Whole Finger, Slices & Powder)',
    nameId: 'Kunyit (Utuh, Irisan Kering & Bubuk)',
    origin: 'Indonesia',
    specifications:
      'High Curcumin Content · Available in Whole Finger, Dried Slices, and Fine Ground Powder',
    specificationsId:
      'Kandungan Kurkumin Tinggi · Tersedia dalam bentuk Whole Finger, Irisan Kering, dan Bubuk Halus',
    moq: '1 Container (20ft / 40ft HQ)',
    fobPrice: 'USD 1,930 – 2,545 / MT',
    image: '/images/products/turmeric.png',
    imagePosition: 'object-[center_42%]',
    featured: true,
  },
  {
    id: 'white-pepper-coffee',
    category: 'coffee_herbs',
    name: 'White Pepper Grade A & Robusta Coffee',
    nameId: 'Lada Putih Grade A & Kopi Robusta',
    origin: 'Sumatra & Java, Indonesia',
    specifications:
      'White Pepper Grade A (100% Purity) · Robusta Coffee Export Grade 1 (Arabica Gayo & Mandailing also available)',
    specificationsId:
      'Lada Putih Grade A (Kemurnian 100%) · Kopi Robusta Grade Ekspor 1 (Tersedia juga Arabika Gayo & Mandailing)',
    moq: '1 Container',
    fobPrice: 'Pepper USD 12,000 / MT · Coffee USD 5,563 / MT',
    fobPriceId: 'Lada USD 12.000 / MT · Kopi USD 5.563 / MT',
    image: '/images/products/white-pepper-coffee.png',
    imagePosition: 'object-[center_45%]',
    featured: true,
  },
  {
    id: 'coffee-beans',
    category: 'coffee_herbs',
    name: 'Indonesian Coffee Beans (Arabica & Robusta)',
    nameId: 'Biji Kopi Indonesia (Arabika & Robusta)',
    origin: 'Gayo, Mandailing, Sumatra & Java',
    specifications:
      'Grade 1 green & roasted export beans with distinctive regional flavor profiles from across Indonesia',
    specificationsId:
      'Biji kopi ekspor Grade 1 (Arabika Gayo, Mandailing & Robusta) dengan profil cita rasa khas Nusantara',
    moq: '1 Container',
    fobPrice: 'From USD 5,563 / MT',
    fobPriceId: 'Mulai USD 5.563 / MT',
    image: '/images/products/coffee-beans.png',
    imagePosition: 'object-[center_42%]',
  },
  {
    id: 'cinnamon-cassiavera',
    category: 'spices',
    name: 'Cinnamon Stick (Cassiavera)',
    nameId: 'Kayu Manis (Cassiavera)',
    origin: 'Indonesia',
    specifications:
      'Selected aromatic bark available in sticks (quills) or fine powder with a sweet, potent aroma',
    specificationsId:
      'Kulit kayu manis pilihan tersedia dalam bentuk batang (quills) atau bubuk halus dengan aroma manis yang kuat',
    moq: 'By Inquiry',
    fobPrice: 'FOB Upon Request',
    fobPriceId: 'Harga FOB via Penawaran',
    image: '/images/products/cinnamon-stick.png',
    imagePosition: 'object-[center_42%]',
  },
  {
    id: 'white-cardamom',
    category: 'coffee_herbs',
    name: 'White Cardamom',
    nameId: 'Kapulaga Putih',
    origin: 'Indonesia',
    specifications:
      'Clean, sun-dried whole white cardamom pods sorted for export packaging in bulk jute sacks',
    specificationsId:
      'Kapulaga putih utuh kering pilihan, disortir bersih untuk kemasan ekspor karung goni',
    moq: 'By Inquiry',
    fobPrice: 'FOB Upon Request',
    fobPriceId: 'Harga FOB via Penawaran',
    image: '/images/products/white-cardamom.jpg',
    imagePosition: 'object-[center_42%]',
  },
  {
    id: 'cp8-cp10-oil',
    category: 'oils',
    name: 'Refined Cooking Oil (CP8 & CP10)',
    nameId: 'Minyak Goreng Ekspor (CP8 & CP10)',
    origin: 'Indonesia',
    specifications:
      'Export-grade RBD Palm Olein CP8 & CP10 in jerrycans or bulk export packaging',
    specificationsId:
      'Minyak goreng RBD Palm Olein mutu ekspor CP8 & CP10 dalam kemasan jeriken maupun curah',
    moq: 'By Inquiry',
    fobPrice: 'FOB Upon Request',
    fobPriceId: 'Harga FOB via Penawaran',
    image: '/images/products/cp8-cp10-oil.jpg',
    imagePosition: 'object-[center_42%]',
  },
  {
    id: 'shrimp-frozen',
    category: 'frozen',
    name: 'Shrimp Frozen',
    nameId: 'Udang Beku (Shrimp Frozen)',
    origin: 'Indonesia',
    specifications:
      'Export-grade frozen shrimp, palletized and cold-chain packed for international seafood buyers',
    specificationsId:
      'Udang beku mutu ekspor dalam kemasan master carton berpalet rantai dingin internasional',
    moq: '1 Reefer Container',
    fobPrice: 'FOB Upon Request',
    fobPriceId: 'Harga FOB via Penawaran',
    image: '/images/products/shrimp-frozen.jpg',
    imagePosition: 'object-[center_42%]',
  },
  {
    id: 'yellowfin-frozen',
    category: 'frozen',
    name: 'Yellowfin Tuna Frozen',
    nameId: 'Ikan Tuna Sirip Kuning Beku',
    origin: 'Indonesia',
    specifications:
      'Whole frozen Yellowfin Tuna handled under strict cold-chain maritime export standards',
    specificationsId:
      'Ikan Tuna Yellowfin utuh beku yang ditangani sesuai standar rantai dingin ekspor laut',
    moq: '1 Reefer Container',
    fobPrice: 'FOB Upon Request',
    fobPriceId: 'Harga FOB via Penawaran',
    image: '/images/products/yellowfin-frozen.jpg',
    imagePosition: 'object-[center_42%]',
  },
  {
    id: 'durian-frozen',
    category: 'frozen',
    name: 'Durian Frozen',
    nameId: 'Durian Beku (Durian Frozen)',
    origin: 'Indonesia',
    specifications:
      'Vacuum-sealed frozen Indonesian durian pods & pulp preserving natural sweetness and texture',
    specificationsId:
      'Daging durian Indonesia beku kemasan vakum yang menjaga rasa manis dan tekstur alami',
    moq: 'By Inquiry',
    fobPrice: 'FOB Upon Request',
    fobPriceId: 'Harga FOB via Penawaran',
    image: '/images/products/durian-frozen.png',
    imagePosition: 'object-[center_42%]',
  },
  {
    id: 'strawberry-frozen',
    category: 'frozen',
    name: 'Strawberry Frozen',
    nameId: 'Stroberi Beku (Strawberry Frozen)',
    origin: 'Indonesia',
    specifications:
      'IQF frozen whole strawberries packed in sealed food-grade export pouches',
    specificationsId:
      'Stroberi utuh beku IQF dalam kemasan kantong food-grade siap ekspor',
    moq: 'By Inquiry',
    fobPrice: 'FOB Upon Request',
    fobPriceId: 'Harga FOB via Penawaran',
    image: '/images/products/strawberry-frozen.jpg',
    imagePosition: 'object-[center_42%]',
  },
  {
    id: 'chicken-frozen',
    category: 'frozen',
    name: 'Chicken Whole Frozen',
    nameId: 'Ayam Utuh Beku (Chicken Whole Frozen)',
    origin: 'Indonesia',
    specifications:
      'Vacuum-sealed whole frozen poultry processed under hygienic export cold-storage standards',
    specificationsId:
      'Ayam utuh beku kemasan vakum higienis sesuai standar ekspor rantai dingin',
    moq: 'By Inquiry',
    fobPrice: 'FOB Upon Request',
    fobPriceId: 'Harga FOB via Penawaran',
    image: '/images/products/chicken-frozen.jpg',
    imagePosition: 'object-[center_42%]',
  },
];

export const OFFICIAL_PRICE_LIST: PriceListRow[] = [
  {
    no: 1,
    productName: 'Turmeric Wholefinger',
    specification: 'Standard Export Grade',
    origin: 'Indonesia',
    priceFob: 'USD 1,930 / MT',
    moq: '1 Container',
    category: 'spices',
  },
  {
    no: 2,
    productName: 'Turmeric Slice',
    specification: 'Dried Slices',
    origin: 'Indonesia',
    priceFob: 'USD 1,960 / MT',
    moq: '1 Container',
    category: 'spices',
  },
  {
    no: 3,
    productName: 'Turmeric Powder',
    specification: 'Fine Ground Powder',
    origin: 'Indonesia',
    priceFob: 'USD 2,545 / MT',
    moq: '1 Container',
    category: 'spices',
  },
  {
    no: 4,
    productName: 'Cloves Grade AB6',
    specification: 'Sulawesi Origin',
    origin: 'Sulawesi',
    priceFob: 'USD 8,700 / MT',
    moq: '1 Container',
    category: 'spices',
  },
  {
    no: 5,
    productName: 'Cloves Grade AB6',
    specification: 'Manado Origin',
    origin: 'Manado',
    priceFob: 'USD 8,200 / MT',
    moq: '1 Container',
    category: 'spices',
  },
  {
    no: 6,
    productName: 'Nutmeg With Shell',
    specification: 'Grade A',
    origin: 'Indonesia',
    priceFob: 'USD 5,072 / MT',
    moq: '1 Container',
    category: 'spices',
  },
  {
    no: 7,
    productName: 'Nutmeg With Shell',
    specification: 'Grade B',
    origin: 'Indonesia',
    priceFob: 'USD 3,519 / MT',
    moq: '1 Container',
    category: 'spices',
  },
  {
    no: 8,
    productName: 'Nutmeg No Shell',
    specification: 'Grade ABCD',
    origin: 'Indonesia',
    priceFob: 'USD 7,936 / MT',
    moq: '1 Container',
    category: 'spices',
  },
  {
    no: 9,
    productName: 'Nutmeg No Shell',
    specification: 'Grade SS',
    origin: 'Indonesia',
    priceFob: 'USD 7,800 / MT',
    moq: '1 Container',
    category: 'spices',
  },
  {
    no: 10,
    productName: 'White Pepper',
    specification: 'Grade A',
    origin: 'Indonesia',
    priceFob: 'USD 12,000 / MT',
    moq: '1 Container',
    category: 'coffee_herbs',
  },
  {
    no: 11,
    productName: 'Mace / Fulli',
    specification: 'Grade A',
    origin: 'Indonesia',
    priceFob: 'USD 16,060 / MT',
    moq: '1 Container',
    category: 'spices',
  },
  {
    no: 12,
    productName: 'Robusta Coffee',
    specification: 'Export Grade',
    origin: 'Indonesia',
    priceFob: 'USD 5,563 / MT',
    moq: '1 Container',
    category: 'coffee_herbs',
  },
  {
    no: 13,
    productName: 'Vanilla planifolia',
    specification: 'Moisture 30%, Size 17cm up',
    origin: 'Lombok, NTB',
    priceFob: 'USD 110 / kg',
    moq: '500 kg',
    category: 'spices',
  },
];

export const UI_COPY = {
  en: {
    nav: {
      about: 'About',
      products: 'Products',
      pricelist: 'Price List',
      terms: 'Terms',
      contact: 'Contact',
      cta: 'Request Quote',
    },
    hero: {
      kicker: 'Indonesian Spice & Agricultural Exporter · Bandung, West Java',
      title: 'Indonesian Spices & Agro Commodities for Global Trade',
      subtitle:
        'PT Paratani Muda Indonesia bridges the rich agricultural heritage of the Indonesian archipelago directly to international buyers with strict export grading, reliable container logistics, and fair farmer partnerships.',
      primaryCta: 'Request Export Quote',
      secondaryCta: 'Download Price List PDF',
      lobbyCaption: 'Corporate Headquarters · PT Paratani Muda Indonesia',
    },
    metrics: [
      { label: 'Registered NIB', value: '1612250027183' },
      { label: 'Priced FOB Commodities', value: '13 Export Grades' },
      { label: 'Standard Container MOQ', value: '20ft / 40ft HQ' },
      { label: 'Payment Options', value: 'T/T + L/C at Sight' },
    ],
    about: {
      sectionTitle: 'Corporate Profile & Brand Identity',
      summaryTitle: 'Executive Summary',
      summaryText:
        'PT Paratani Muda Indonesia is a premier Indonesian spice exporter dedicated to bridging the rich agricultural treasures of the Indonesian archipelago with the global market. We specialize in sourcing, processing, and distributing high-quality spices, ensuring international food safety and export standards alongside sustainable trade practices. Our commitment lies in the empowerment of local farmers and the satisfaction of our international clientele.',
      visionTitle: 'Company Vision',
      visionText:
        "To become the world's most trusted Indonesian spice exporter, recognized for our integrity, premium quality, and significant contribution to environmental and economic sustainability for farmers.",
      logoNoteTitle: 'Official Brand Emblem',
      logoNoteText:
        'Two cupped hands cradling a rising botanical grain stalk represent our founding promise: nurturing Indonesian farmers from harvest while safeguarding global supply reliability.',
      missionTitle: 'Company Mission',
      missions: [
        {
          code: '01. Quality',
          text: 'Ensure every exported commodity meets the highest international quality and food safety standards.',
        },
        {
          code: '02. Farmer Partnership',
          text: 'Build long-term, fair, and mutually beneficial partnerships with local farmers across Indonesia.',
        },
        {
          code: '03. Global Reach',
          text: 'Expand our distribution network across major global markets with dependable FOB shipments.',
        },
        {
          code: '04. Sustainability',
          text: 'Implement responsible and eco-friendly agricultural and supply chain practices.',
        },
      ],
      valuesLabel: 'Core Values',
      values: ['Integrity', 'Quality Excellence', 'Sustainability', 'Innovation', 'Partnership'],
    },
    catalog: {
      title: 'Export Product Showcase',
      subtitle:
        'Sustainably harvested spices, specialty coffee beans, refined palm olein, and export-grade frozen commodities managed from harvest to shipment.',
      searchPlaceholder: 'Search commodity, origin, or grade...',
      filters: [
        { id: 'all', label: 'All Commodities' },
        { id: 'spices', label: 'Spices & Vanilla' },
        { id: 'coffee_herbs', label: 'Coffee & Herbs' },
        { id: 'frozen', label: 'Frozen Seafood & Fruit' },
        { id: 'oils', label: 'Cooking Oil' },
      ] as { id: ProductCategory; label: string }[],
      moqLabel: 'MOQ',
      fobLabel: 'FOB',
      addQuote: 'Add to Inquiry',
      addedQuote: 'Added to Inquiry',
      emptyResult: 'No commodities match your current filter or search term.',
      resetFilter: 'Show All Commodities',
    },
    pricelist: {
      title: 'Complete Commodity FOB Price List',
      subtitle:
        'Official export specification sheet and FOB pricing schedule. Prices are negotiable based on order volume and contract length.',
      downloadCompro: 'Company Profile PDF',
      downloadPricelist: 'Official Price List PDF',
      cols: {
        no: 'No',
        product: 'Product Name',
        spec: 'Specification / Grade',
        origin: 'Origin',
        price: 'Price (FOB)',
        moq: 'MOQ',
        action: 'Action',
      },
      quoteRow: 'Quote',
    },
    terms: {
      title: 'Commercial Terms & Export Logistics',
      items: [
        {
          code: '01. Price Flexibility',
          detail: 'All listed FOB prices are negotiable based on order volume and contract length.',
        },
        {
          code: '02. Export Packaging',
          detail: 'Standard export packaging or customized packaging tailored to buyer requirements.',
        },
        {
          code: '03. Payment Terms',
          detail: '(1) 30% T/T Advance + 70% L/C at sight, OR (2) 100% L/C at sight.',
        },
        {
          code: '04. Compliance & Grading',
          detail: 'Rigorous sorting by moisture, size, essential oil content, and international food safety.',
        },
      ],
    },
    contact: {
      title: 'Corporate Legality & Export Inquiries',
      subtitle:
        'Connect directly with our export desk in Bandung for container quotes, sample requests, or long-term supply contracts.',
      legalityTitle: 'Verified Corporate Legality',
      directTitle: 'Direct Executive Contact',
      ownerLabel: 'Owner / Director',
      emailLabel: 'Official Email',
      websiteLabel: 'Website',
      whatsappLabel: 'WhatsApp Export Desk',
      officeLabel: 'Head Office',
      nibLabel: 'Business ID (NIB)',
      taxLabel: 'Tax Number (NPWP)',
      legalStatusLabel: 'Legal Status',
      formTitle: 'Send Export Request for Quotation (RFQ)',
      nameLabel: 'Full Name / Buyer Name',
      companyLabel: 'Company Name & Country',
      emailInputLabel: 'Business Email',
      phoneLabel: 'WhatsApp / Phone Number',
      selectedLabel: 'Selected Commodities',
      noItemsSelected: 'No items selected yet — select from catalog or describe below.',
      notesLabel: 'Order Volume, Destination Port & Packaging Notes',
      notesPlaceholder:
        'e.g. 1x 20ft container Indonesian Cloves Grade AB6 or 500 kg Vanilla planifolia CIF/FOB destination port...',
      sendWhatsapp: 'Send via WhatsApp',
      sendEmail: 'Send via Email',
      submitSuccess:
        'Inquiry prepared! Your selected commodities and specifications are ready to be sent directly to PT Paratani Muda Indonesia.',
    },
    footer: {
      rights: 'All rights reserved.',
      tagline: "Connecting Indonesia's Spice Heritage to the Global Market",
    },
  },
  id: {
    nav: {
      about: 'Tentang',
      products: 'Produk',
      pricelist: 'Daftar Harga',
      terms: 'Ketentuan',
      contact: 'Kontak',
      cta: 'Minta Penawaran',
    },
    hero: {
      kicker: 'Eksportir Rempah & Hasil Bumi Indonesia · Bandung, Jawa Barat',
      title: 'Rempah & Komoditas Agrikultur Indonesia untuk Pasar Global',
      subtitle:
        'PT Paratani Muda Indonesia menjembatani kekayaan hasil bumi Nusantara ke pasar internasional melalui seleksi mutu ketat, logistik kontainer terpercaya, serta kemitraan adil bersama petani lokal.',
      primaryCta: 'Ajukan Penawaran Ekspor',
      secondaryCta: 'Unduh Katalog & Harga PDF',
      lobbyCaption: 'Kantor Pusat · PT Paratani Muda Indonesia',
    },
    metrics: [
      { label: 'Nomor Induk Berusaha (NIB)', value: '1612250027183' },
      { label: 'Komoditas Harga FOB Resmi', value: '13 Varian Ekspor' },
      { label: 'Standar Muatan Kontainer', value: '20ft / 40ft HQ' },
      { label: 'Skema Pembayaran Ekspor', value: 'T/T + L/C at Sight' },
    ],
    about: {
      sectionTitle: 'Profil Perusahaan & Identitas Merek',
      summaryTitle: 'Ringkasan Eksekutif',
      summaryText:
        'PT Paratani Muda Indonesia adalah eksportir rempah dan komoditas agrikultur terkemuka di Indonesia yang berdedikasi menghubungkan kekayaan alam Nusantara ke pasar global. Kami berfokus pada pengadaan, pengolahan, dan distribusi rempah berkualitas tinggi dengan standar keamanan pangan internasional serta praktik perdagangan berkelanjutan demi pemberdayaan petani lokal.',
      visionTitle: 'Visi Perusahaan',
      visionText:
        'Menjadi eksportir rempah Indonesia paling terpercaya di dunia yang diakui atas integritas, kualitas premium, serta kontribusi nyata bagi keberlanjutan lingkungan dan ekonomi petani.',
      logoNoteTitle: 'Filosofi Logo Resmi',
      logoNoteText:
        'Dua tangan menengadah yang menjaga tunas bulir rempah melambangkan komitmen kami: merawat kesejahteraan petani Indonesia sejak panen sekaligus menjaga keandalan pasokan bagi pembeli global.',
      missionTitle: 'Misi Perusahaan',
      missions: [
        {
          code: '01. Kualitas',
          text: 'Memastikan setiap komoditas ekspor memenuhi standar kualitas dan keamanan pangan internasional tertinggi.',
        },
        {
          code: '02. Kemitraan Petani',
          text: 'Membangun kemitraan jangka panjang yang adil dan saling menguntungkan dengan petani lokal Indonesia.',
        },
        {
          code: '03. Jangkauan Global',
          text: 'Memperluas jaringan distribusi ke pasar utama dunia dengan pengiriman FOB yang handal.',
        },
        {
          code: '04. Keberlanjutan',
          text: 'Menerapkan praktik rantai pasok yang bertanggung jawab dan ramah lingkungan.',
        },
      ],
      valuesLabel: 'Nilai Inti',
      values: ['Integritas', 'Keunggulan Mutu', 'Keberlanjutan', 'Inovasi', 'Kemitraan'],
    },
    catalog: {
      title: 'Katalog Produk Ekspor Unggulan',
      subtitle:
        'Rempah panen berkelanjutan, biji kopi pilihan, minyak goreng ekspor CP8/CP10, dan komoditas beku yang dikelola ketat dari panen hingga pengapalan.',
      searchPlaceholder: 'Cari komoditas, asal daerah, atau grade...',
      filters: [
        { id: 'all', label: 'Semua Komoditas' },
        { id: 'spices', label: 'Rempah & Vanila' },
        { id: 'coffee_herbs', label: 'Kopi & Herbal' },
        { id: 'frozen', label: 'Produk Beku & Seafood' },
        { id: 'oils', label: 'Minyak Goreng' },
      ] as { id: ProductCategory; label: string }[],
      moqLabel: 'MOQ',
      fobLabel: 'FOB',
      addQuote: 'Tambah ke RFQ',
      addedQuote: 'Masuk Daftar RFQ',
      emptyResult: 'Tidak ada komoditas yang sesuai dengan kata kunci atau filter.',
      resetFilter: 'Tampilkan Semua Produk',
    },
    pricelist: {
      title: 'Daftar Harga FOB & Spesifikasi Resmi',
      subtitle:
        'Lembar spesifikasi dan harga FOB ekspor resmi. Harga bersifat fleksibel dan dapat dinegosiasikan berdasarkan volume pesanan dan durasi kontrak.',
      downloadCompro: 'Unduh Company Profile PDF',
      downloadPricelist: 'Unduh Pricelist Resmi PDF',
      cols: {
        no: 'No',
        product: 'Nama Produk',
        spec: 'Spesifikasi / Grade',
        origin: 'Asal',
        price: 'Harga (FOB)',
        moq: 'MOQ',
        action: 'Aksi',
      },
      quoteRow: 'Minta Harga',
    },
    terms: {
      title: 'Ketentuan Komersial & Logistik Ekspor',
      items: [
        {
          code: '01. Fleksibilitas Harga',
          detail: 'Seluruh harga FOB dapat dinegosiasikan sesuai volume pesanan dan kontrak jangka panjang.',
        },
        {
          code: '02. Kemasan Ekspor',
          detail: 'Tersedia kemasan standar ekspor maupun kustom sesuai kebutuhan pembeli internasional.',
        },
        {
          code: '03. Syarat Pembayaran',
          detail: '(1) 30% T/T Advance + 70% L/C at sight, ATAU (2) 100% L/C at sight.',
        },
        {
          code: '04. Seleksi & Standar Mutu',
          detail: 'Sortasi ketat kadar air, ukuran, kandungan minyak atsiri, dan kepatuhan standar pangan global.',
        },
      ],
    },
    contact: {
      title: 'Legalitas Perusahaan & Kontak Ekspor',
      subtitle:
        'Hubungi tim ekspor kami di Bandung untuk penawaran kontainer, permintaan sampel produk, maupun kontrak pasokan jangka panjang.',
      legalityTitle: 'Legalitas Resmi Perusahaan',
      directTitle: 'Kontak Langsung Manajemen',
      ownerLabel: 'Pemilik / Direktur',
      emailLabel: 'Email Resmi',
      websiteLabel: 'Situs Web',
      whatsappLabel: 'WhatsApp Tim Ekspor',
      officeLabel: 'Alamat Kantor',
      nibLabel: 'NIB',
      taxLabel: 'NPWP / TAX',
      legalStatusLabel: 'Badan Hukum',
      formTitle: 'Formulir Permintaan Penawaran Ekspor (RFQ)',
      nameLabel: 'Nama Lengkap / Pembeli',
      companyLabel: 'Nama Perusahaan & Negara',
      emailInputLabel: 'Email Bisnis',
      phoneLabel: 'Nomor WhatsApp / Telepon',
      selectedLabel: 'Komoditas Dipilih',
      noItemsSelected: 'Belum ada produk dipilih — pilih dari katalog atau tulis kebutuhan di bawah.',
      notesLabel: 'Volume Pesanan, Pelabuhan Tujuan & Catatan Kemasan',
      notesPlaceholder:
        'Contoh: 1 kontainer 20ft Cengkeh Grade AB6 atau 500 kg Vanilla planifolia ke pelabuhan tujuan...',
      sendWhatsapp: 'Kirim via WhatsApp',
      sendEmail: 'Kirim via Email',
      submitSuccess:
        'Ringkasan permintaan penawaran siap dikirim langsung ke tim ekspor PT Paratani Muda Indonesia.',
    },
    footer: {
      rights: 'Hak cipta dilindungi.',
      tagline: 'Menghubungkan Warisan Rempah Indonesia ke Pasar Global',
    },
  },
} as const;

export function buildWhatsAppSyncUrl(
  lang: Language,
  selectedProducts: string[],
  details?: {
    buyerName?: string;
    companyCountry?: string;
    email?: string;
    phone?: string;
    notes?: string;
  }
): string {
  const greeting =
    lang === 'id'
      ? `Halo *${COMPANY_INFO.name}*, saya ingin meminta penawaran ekspor (RFQ):`
      : `Hello *${COMPANY_INFO.name}*, I would like to request an export quotation (RFQ):`;

  const lines: string[] = [greeting, ''];

  if (details?.buyerName?.trim()) {
    lines.push(`${lang === 'id' ? 'Nama' : 'Name'}: ${details.buyerName.trim()}`);
  }
  if (details?.companyCountry?.trim()) {
    lines.push(
      `${lang === 'id' ? 'Perusahaan & Negara' : 'Company & Country'}: ${details.companyCountry.trim()}`
    );
  }
  if (details?.email?.trim()) {
    lines.push(`Email: ${details.email.trim()}`);
  }
  if (details?.phone?.trim()) {
    lines.push(`${lang === 'id' ? 'Telepon/WA' : 'Phone/WA'}: ${details.phone.trim()}`);
  }
  if (
    details?.buyerName?.trim() ||
    details?.companyCountry?.trim() ||
    details?.email?.trim() ||
    details?.phone?.trim()
  ) {
    lines.push('');
  }

  lines.push(lang === 'id' ? '*Komoditas Pilihan:*' : '*Selected Commodities:*');
  if (selectedProducts.length > 0) {
    selectedProducts.forEach((item, index) => {
      lines.push(`${index + 1}. ${item}`);
    });
  } else {
    lines.push(
      lang === 'id'
        ? '- Konsultasi Katalog & Harga FOB Ekspor'
        : '- General Export Catalog & FOB Price Inquiry'
    );
  }

  if (details?.notes?.trim()) {
    lines.push('');
    lines.push(lang === 'id' ? '*Catatan Volume & Tujuan:*' : '*Volume & Destination Notes:*');
    lines.push(details.notes.trim());
  }

  return `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
}

