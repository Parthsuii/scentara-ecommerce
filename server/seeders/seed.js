const { sequelize, connectDB } = require('../config/db');
const { Category, Brand, Product, ProductImage } = require('../models');

const seedDatabase = async () => {
  try {
    await connectDB();
    await sequelize.sync({ force: true });
    console.log('✅ Database reset');

    // ── Categories ──────────────────────────────────────────────────────────
    const categories = await Category.bulkCreate([
      { name: 'Men',    slug: 'men',    description: 'Bold and powerful fragrances crafted for men' },
      { name: 'Women',  slug: 'women',  description: 'Elegant and captivating fragrances for women' },
      { name: 'Unisex', slug: 'unisex', description: 'Gender-neutral fragrances for everyone' },
      { name: 'Niche',  slug: 'niche',  description: 'Rare, high-end artisan fragrances' },
      { name: 'Fresh',  slug: 'fresh',  description: 'Light and airy everyday fragrances' },
      { name: 'Oriental', slug: 'oriental', description: 'Warm, exotic, and sensual compositions' },
    ]);

    // ── Brands ───────────────────────────────────────────────────────────────
    const brands = await Brand.bulkCreate([
      { name: 'Tom Ford',           origin: 'USA' },
      { name: 'Creed',              origin: 'France' },
      { name: 'Chanel',             origin: 'France' },
      { name: 'Dior',               origin: 'France' },
      { name: 'Jo Malone',          origin: 'UK' },
      { name: 'Maison Margiela',    origin: 'France' },
      { name: 'Yves Saint Laurent', origin: 'France' },
      { name: 'Hermès',             origin: 'France' },
      { name: 'Amouage',            origin: 'Oman' },
      { name: 'Byredo',             origin: 'Sweden' },
    ]);

    // ── Products ─────────────────────────────────────────────────────────────
    const products = await Product.bulkCreate([
      // 0 – Tom Ford Oud Wood (MEN / UNISEX)
      {
        name: 'Oud Wood',
        slug: 'oud-wood',
        description:
          'A distinct, exotic, and deeply sensual fragrance from Tom Ford. Rare oud wood is blended with ' +
          'sandalwood and vetiver to create an unparalleled aromatic journey that lingers for hours.',
        price: 395.00,
        discount_price: null,
        stock: 50,
        sku: 'TF-OW-50',
        category_id: categories[0].id,
        brand_id: brands[0].id,
        gender: 'unisex',
        size_ml: 50,
        concentration: 'edp',
        notes_top: ['Rosewood', 'Cardamom', 'Chinese Pepper'],
        notes_heart: ['Oud Wood', 'Sandalwood', 'Vetiver'],
        notes_base: ['Tonka Bean', 'Vanilla', 'Amber'],
        is_featured: true,
        image_url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',
      },
      // 1 – Creed Aventus (MEN)
      {
        name: 'Aventus',
        slug: 'aventus',
        description:
          'Inspired by the dramatic life of a historic emperor, Aventus by Creed celebrates strength, power, ' +
          'and success. A complex yet balanced composition with fruity top notes and a woody-smoky base.',
        price: 495.00,
        discount_price: 450.00,
        stock: 30,
        sku: 'CR-AV-100',
        category_id: categories[0].id,
        brand_id: brands[1].id,
        gender: 'men',
        size_ml: 100,
        concentration: 'edp',
        notes_top: ['Pineapple', 'Bergamot', 'Blackcurrant', 'Apple'],
        notes_heart: ['Birch', 'Pink Berries', 'Patchouli', 'Jasmine'],
        notes_base: ['Ambergris', 'Sandalwood', 'Oakmoss', 'Vanilla'],
        is_featured: true,
        image_url: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop',
      },
      // 2 – Maison Margiela Baccarat Rouge 540 (UNISEX)
      {
        name: 'Baccarat Rouge 540',
        slug: 'baccarat-rouge-540',
        description:
          'Luminous and sophisticated, Baccarat Rouge 540 lays on the skin like an amber, floral, and woody ' +
          'breeze. Created for the iconic crystal house, it has become one of the most coveted scents in the world.',
        price: 325.00,
        discount_price: null,
        stock: 100,
        sku: 'MM-BR-70',
        category_id: categories[2].id,
        brand_id: brands[5].id,
        gender: 'unisex',
        size_ml: 70,
        concentration: 'parfum',
        notes_top: ['Jasmine', 'Saffron'],
        notes_heart: ['Cedarwood', 'Amberwood'],
        notes_base: ['Ambergris', 'Fir Resin'],
        is_featured: true,
        image_url: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop',
      },
      // 3 – Chanel Coco Mademoiselle (WOMEN)
      {
        name: 'Coco Mademoiselle',
        slug: 'coco-mademoiselle',
        description:
          'Irresistibly sexy, irrepressibly spirited. A sparkling oriental fragrance that recalls a daring ' +
          'young Coco Chanel. Fresh citrus top notes are seamlessly woven into a heart of rose and jasmine.',
        price: 135.00,
        discount_price: 119.00,
        stock: 200,
        sku: 'CH-CM-100',
        category_id: categories[1].id,
        brand_id: brands[2].id,
        gender: 'women',
        size_ml: 100,
        concentration: 'edp',
        notes_top: ['Orange', 'Mandarin', 'Bergamot'],
        notes_heart: ['Mimosa', 'Jasmine', 'Rose'],
        notes_base: ['Patchouli', 'Vanilla', 'Vetiver', 'White Musk'],
        is_featured: true,
        image_url: 'https://images.unsplash.com/photo-1595425970227-2c1a8436cd97?q=80&w=800&auto=format&fit=crop',
      },
      // 4 – Tom Ford Black Orchid (NICHE)
      {
        name: 'Black Orchid',
        slug: 'black-orchid',
        description:
          'A luxurious and sensual fragrance of rare black truffle & exotic orchid. Black Orchid is rich, ' +
          'dark and floral — an opulent and timeless scent that captures Tom Ford\'s provocative essence.',
        price: 165.00,
        discount_price: null,
        stock: 75,
        sku: 'TF-BO-100',
        category_id: categories[3].id,
        brand_id: brands[0].id,
        gender: 'unisex',
        size_ml: 100,
        concentration: 'edp',
        notes_top: ['Black Truffle', 'Ylang-Ylang', 'Bergamot'],
        notes_heart: ['Black Orchid', 'Freesia', 'Jasmine', 'Lotus'],
        notes_base: ['Patchouli', 'Vetiver', 'Sandalwood', 'Amber'],
        is_featured: true,
        image_url: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800&auto=format&fit=crop',
      },
      // 5 – Jo Malone Peony & Blush Suede (WOMEN)
      {
        name: 'Peony & Blush Suede',
        slug: 'peony-blush-suede',
        description:
          'The lush, opulent bloom of peony with the sensual softness of suede. Peony & Blush Suede is ' +
          'the quintessentially feminine fragrance from Jo Malone London, simultaneously lush and powdery.',
        price: 195.00,
        discount_price: 175.00,
        stock: 60,
        sku: 'JM-PBS-100',
        category_id: categories[1].id,
        brand_id: brands[4].id,
        gender: 'women',
        size_ml: 100,
        concentration: 'cologne',
        notes_top: ['Red Apple'],
        notes_heart: ['Peony', 'Jasmine', 'Gillyflower'],
        notes_base: ['Suede', 'Musk'],
        is_featured: false,
        image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
      },
      // 6 – Dior Sauvage (MEN)
      {
        name: 'Sauvage',
        slug: 'sauvage',
        description:
          'Sauvage by Dior is a raw and noble fragrance. Like a wide open space under a blue sky, this ' +
          'powerful freshness is drawn from the contrast between the bergamot-spiked freshness and the woody ' +
          'Ambroxan, giving the fragrance its signature strength and masculinity.',
        price: 120.00,
        discount_price: 105.00,
        stock: 150,
        sku: 'DR-SV-100',
        category_id: categories[0].id,
        brand_id: brands[3].id,
        gender: 'men',
        size_ml: 100,
        concentration: 'edt',
        notes_top: ['Bergamot', 'Pepper'],
        notes_heart: ['Sichuan Pepper', 'Lavender', 'Pink Pepper', 'Vetiver', 'Patchouli', 'Geranium', 'Elemi'],
        notes_base: ['Ambroxan', 'Cedar', 'Labdanum'],
        is_featured: true,
        image_url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop',
      },
      // 7 – YSL Black Opium (WOMEN)
      {
        name: 'Black Opium',
        slug: 'black-opium',
        description:
          'An intoxicating feminine fragrance from Yves Saint Laurent, Black Opium features addictive ' +
          'top notes of black coffee and white flowers, living in the contrasts of light and dark. ' +
          'Sporty yet rock chic, seductive but sensual.',
        price: 109.00,
        discount_price: null,
        stock: 180,
        sku: 'YSL-BO-90',
        category_id: categories[1].id,
        brand_id: brands[6].id,
        gender: 'women',
        size_ml: 90,
        concentration: 'edp',
        notes_top: ['Pink Pepper', 'Orange Blossom', 'Pear'],
        notes_heart: ['Coffee', 'Jasmine', 'Bitter Almond'],
        notes_base: ['Patchouli', 'Cedarwood', 'Cashmere Wood', 'Vanilla'],
        is_featured: false,
        image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
      },
      // 8 – Hermès Terre d'Hermès (MEN)
      {
        name: "Terre d'Hermès",
        slug: 'terre-dhermes',
        description:
          "Terre d'Hermès by Hermès is a contemplation of the earth. Designed by Jean-Claude Ellena, " +
          "this woody oriental fragrance captures the relationship between man and nature — raw, earthy " +
          "and sophisticated in equal measure.",
        price: 145.00,
        discount_price: 129.00,
        stock: 90,
        sku: 'HM-TH-100',
        category_id: categories[0].id,
        brand_id: brands[7].id,
        gender: 'men',
        size_ml: 100,
        concentration: 'edt',
        notes_top: ['Grapefruit', 'Orange'],
        notes_heart: ['Pepper', 'Iso E Super', 'Flint'],
        notes_base: ['Vetiver', 'Cedarwood', 'Benzoin'],
        is_featured: false,
        image_url: 'https://images.unsplash.com/photo-1563170350-2c567f7c26ee?q=80&w=800&auto=format&fit=crop',
      },
      // 9 – Amouage Interlude Man (ORIENTAL)
      {
        name: 'Interlude Man',
        slug: 'interlude-man',
        description:
          'Amouage Interlude Man is a powerful, smoky, and spicy fragrance that captures the silence ' +
          'between two moments of chaos. A masterful blend of oregano, amber, and oud make it one of ' +
          'the most complex and acclaimed masculine fragrances of the modern era.',
        price: 335.00,
        discount_price: null,
        stock: 25,
        sku: 'AM-IM-100',
        category_id: categories[5].id,
        brand_id: brands[8].id,
        gender: 'men',
        size_ml: 100,
        concentration: 'edp',
        notes_top: ['Oregano', 'Bergamot', 'Amber'],
        notes_heart: ['Sandalwood', 'Guaiac Wood', 'Patchouli', 'Cistus'],
        notes_base: ['Oud', 'Amber', 'Animal Notes'],
        is_featured: true,
        image_url: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop',
      },
      // 10 – Byredo Gypsy Water (UNISEX / NICHE)
      {
        name: 'Gypsy Water',
        slug: 'gypsy-water',
        description:
          'Inspired by the romantic life of the Romani people, Gypsy Water by Byredo translates their ' +
          'nomadic freedom into an ethereal, woody-fresh scent. Crisp pine and bergamot evolve into ' +
          'a creamy, sensual base of sandalwood and vanilla.',
        price: 210.00,
        discount_price: null,
        stock: 45,
        sku: 'BY-GW-100',
        category_id: categories[3].id,
        brand_id: brands[9].id,
        gender: 'unisex',
        size_ml: 100,
        concentration: 'edp',
        notes_top: ['Bergamot', 'Lemon', 'Pepper', 'Juniper Berries'],
        notes_heart: ['Incense', 'Orris', 'Pine Needles'],
        notes_base: ['Amber', 'Vanilla', 'Sandalwood'],
        is_featured: true,
        image_url: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2f86?q=80&w=800&auto=format&fit=crop',
      },
      // 11 – Chanel Chance Eau Tendre (WOMEN / FRESH)
      {
        name: 'Chance Eau Tendre',
        slug: 'chance-eau-tendre',
        description:
          'An invitation to chance — this intensely fresh, floral fragrance for women by Chanel opens ' +
          'with a burst of grapefruit and quince, evolving into a hyacinth and jasmine heart, before ' +
          'settling into a white musk and amber base.',
        price: 125.00,
        discount_price: 112.00,
        stock: 160,
        sku: 'CH-CET-100',
        category_id: categories[4].id,
        brand_id: brands[2].id,
        gender: 'women',
        size_ml: 100,
        concentration: 'edt',
        notes_top: ['Grapefruit', 'Quince'],
        notes_heart: ['Hyacinth', 'Jasmine', 'Iris'],
        notes_base: ['White Musk', 'Amber', 'Cedar', 'Vetiver'],
        is_featured: false,
        image_url: 'https://images.unsplash.com/photo-1528740561583-3e3d81abedf1?q=80&w=800&auto=format&fit=crop',
      },
      // 12 – Tom Ford Neroli Portofino (FRESH / UNISEX)
      {
        name: 'Neroli Portofino',
        slug: 'neroli-portofino',
        description:
          'Tom Ford escapes to the Italian Riviera with Neroli Portofino — a bright, citrus-rich ' +
          'fragrance that embodies coastal luxury. Bergamot, lemon, and bitter orange are lifted by ' +
          'neroli and jasmine, then anchored with amber and musk for a sun-drenched finish.',
        price: 210.00,
        discount_price: null,
        stock: 55,
        sku: 'TF-NP-50',
        category_id: categories[4].id,
        brand_id: brands[0].id,
        gender: 'unisex',
        size_ml: 50,
        concentration: 'edt',
        notes_top: ['Bergamot', 'Lemon', 'Bitter Orange', 'Mandarin'],
        notes_heart: ['Neroli', 'Jasmine', 'Pitosporo'],
        notes_base: ['Ambrette', 'Amber', 'Musk'],
        is_featured: false,
        image_url: 'https://images.unsplash.com/photo-1541643600914-78b084683702?q=80&w=800&auto=format&fit=crop',
      },
      // 13 – Creed Silver Mountain Water (MEN / FRESH)
      {
        name: 'Silver Mountain Water',
        slug: 'silver-mountain-water',
        description:
          'Inspired by the pristine silvery mountain streams of the Swiss Alps, this Creed masterpiece ' +
          'blends the freshness of green tea and bergamot with the clean, aquatic feel of spring water, ' +
          'finished with sandalwood and musk for a long-lasting, refined character.',
        price: 390.00,
        discount_price: 360.00,
        stock: 35,
        sku: 'CR-SMW-100',
        category_id: categories[4].id,
        brand_id: brands[1].id,
        gender: 'men',
        size_ml: 100,
        concentration: 'edt',
        notes_top: ['Green Tea', 'Bergamot', 'Blackcurrant'],
        notes_heart: ['Neroli', 'Galbanum', 'Sandalwood'],
        notes_base: ['Musk', 'Mineral Notes'],
        is_featured: false,
        image_url: 'https://images.unsplash.com/photo-1583467875263-d50b95f1781d?q=80&w=800&auto=format&fit=crop',
      },
      // 14 – Amouage Reflection Woman (WOMEN)
      {
        name: 'Reflection Woman',
        slug: 'reflection-woman',
        description:
          'Amouage Reflection Woman is a refined oriental floral fragrance — an ode to femininity, ' +
          'clarity and grace. The purity of Italian neroli unfolds into a heart of narcissus and rose, ' +
          'mellowed by sandalwood and woody musks into an unforgettable signature.',
        price: 320.00,
        discount_price: null,
        stock: 20,
        sku: 'AM-RW-100',
        category_id: categories[1].id,
        brand_id: brands[8].id,
        gender: 'women',
        size_ml: 100,
        concentration: 'edp',
        notes_top: ['Neroli', 'Rose', 'Rosewood'],
        notes_heart: ['Narcissus', 'Lily-of-the-Valley', 'Ylang-Ylang'],
        notes_base: ['Sandalwood', 'Musk', 'Amber'],
        is_featured: false,
        image_url: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=800&auto=format&fit=crop',
      },
    ]);

    // ── Product Images ────────────────────────────────────────────────────────
    await ProductImage.bulkCreate([
      // Oud Wood
      { product_id: products[0].id,  image_url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[0].id,  image_url: 'https://images.unsplash.com/photo-1545904057-e7f31e0c2bcf?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Aventus
      { product_id: products[1].id,  image_url: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[1].id,  image_url: 'https://images.unsplash.com/photo-1590156529773-17b14db7b9b8?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Baccarat Rouge 540
      { product_id: products[2].id,  image_url: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[2].id,  image_url: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Coco Mademoiselle
      { product_id: products[3].id,  image_url: 'https://images.unsplash.com/photo-1595425970227-2c1a8436cd97?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[3].id,  image_url: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Black Orchid
      { product_id: products[4].id,  image_url: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[4].id,  image_url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Peony & Blush Suede
      { product_id: products[5].id,  image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[5].id,  image_url: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Sauvage
      { product_id: products[6].id,  image_url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[6].id,  image_url: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Black Opium
      { product_id: products[7].id,  image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[7].id,  image_url: 'https://images.unsplash.com/photo-1528740561583-3e3d81abedf1?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Terre d'Hermès
      { product_id: products[8].id,  image_url: 'https://images.unsplash.com/photo-1563170350-2c567f7c26ee?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[8].id,  image_url: 'https://images.unsplash.com/photo-1583467875263-d50b95f1781d?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Interlude Man
      { product_id: products[9].id,  image_url: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[9].id,  image_url: 'https://images.unsplash.com/photo-1545904057-e7f31e0c2bcf?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Gypsy Water
      { product_id: products[10].id, image_url: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2f86?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[10].id, image_url: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Chance Eau Tendre
      { product_id: products[11].id, image_url: 'https://images.unsplash.com/photo-1528740561583-3e3d81abedf1?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[11].id, image_url: 'https://images.unsplash.com/photo-1595425970227-2c1a8436cd97?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Neroli Portofino
      { product_id: products[12].id, image_url: 'https://images.unsplash.com/photo-1541643600914-78b084683702?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[12].id, image_url: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2f86?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Silver Mountain Water
      { product_id: products[13].id, image_url: 'https://images.unsplash.com/photo-1583467875263-d50b95f1781d?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[13].id, image_url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop',  is_primary: false },

      // Reflection Woman
      { product_id: products[14].id, image_url: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=800&auto=format&fit=crop',  is_primary: true  },
      { product_id: products[14].id, image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',  is_primary: false },
    ]);

    console.log('✅ Seed data inserted successfully');
    console.log(`   ↳ ${categories.length} categories`);
    console.log(`   ↳ ${brands.length} brands`);
    console.log(`   ↳ ${products.length} products with 2 images each`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
};

seedDatabase();
