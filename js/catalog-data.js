/* ==========================================================================
   NextGen Machine Trading LLC — Verified Catalogue Data & Editable Placeholders
   NOTE: Only client-verified information and supplied specifications are included.
   Missing technical values are explicitly flagged as editable placeholders.
   ========================================================================== */

window.NEXTGEN_DATA = {
  company: {
    name: 'NextGen Machine Trading LLC',
    tagline: 'Create more, produce smarter.',
    phoneDisplay: '+971 50 734 6749',
    phoneHref: 'tel:+971507346749',
    whatsappHref: 'https://wa.me/971507346749',
    email: 'info@nextgensewingmachines.com',
    website: 'nextgenmachines.ae',
    websiteHref: 'https://nextgenmachines.ae',
    socialHandle: '@nextgenmachines',
    instagramHandle: '@nextgen_sewing_machines_uae',
    location: 'UAE Base · Serving GCC, India & African Region'
  },

  categories: [
    {
      id: 'sewing-machines',
      name: 'Sewing machines',
      shortDesc: 'Industrial and domestic stitching equipment including lockstitch, overlock, and specialized garment machines.',
      icon: 'sewing'
    },
    {
      id: 'embroidery-machines',
      name: 'Embroidery machines',
      shortDesc: 'Single-head and multi-head tubular embroidery systems built for cap, garment, and fabric embroidery.',
      icon: 'embroidery'
    },
    {
      id: 'printing-machines',
      name: 'Printing machines',
      shortDesc: 'DTF printing systems (A3 and 60 cm), DTG printers, and heat press equipment for garment decoration.',
      icon: 'printing'
    },
    {
      id: 'laser-cutting-machines',
      name: 'Laser cutting machines',
      shortDesc: 'CO₂ laser cutting and engraving systems for fabric, leather, acrylic, wood, MDF, and rubber.',
      icon: 'laser'
    },
    {
      id: 'laundry-machines',
      name: 'Laundry machines',
      shortDesc: 'Commercial laundry, industrial washing, and garment ironing & fusing press systems.',
      icon: 'laundry'
    },
    {
      id: 'threads',
      name: 'Threads',
      shortDesc: 'Industrial sewing and embroidery threads for garment workshops. [Editable placeholder: add thread brands & weights]',
      icon: 'threads'
    },
    {
      id: 'spare-parts',
      name: 'Spare parts',
      shortDesc: 'Replacement components, needles, hooks, belts, and attachments supporting garment and printing lines.',
      icon: 'parts'
    },
    {
      id: 'software',
      name: 'Software',
      shortDesc: 'Embroidery digitizing, RIP printing, and pattern software. [Editable placeholder: confirm supported software titles]',
      icon: 'software'
    }
  ],

  products: [
    {
      id: 'galaxy-multi-head-embroidery',
      name: 'Galaxy Multi-Head Tubular Embroidery Machine',
      categoryId: 'embroidery-machines',
      categoryLabel: 'Embroidery Machines',
      featured: false,
      badge: 'Ready Stock in UAE',
      image: 'assets/images/machine-embroidery-galaxy.jpg',
      gallery: [
        'assets/images/machine-embroidery-galaxy.jpg',
        'assets/images/machine-embroidery-closeup.jpg'
      ],
      shortSummary: 'Multi-head tubular series (GX1206–GX1218) with 6 to 18 heads and 400 × 450 mm embroidery field for cap, garment, and fabric production.',
      hoverSpecs: [
        'Models: GX1206, GX1208, GX1210, GX1212, GX1218',
        'Heads: 6, 8, 10, 12, or 18 heads',
        'Needles: 9 / 12 / 15 needles per head',
        'Embroidery area: 400 × 450 mm (15.7" × 17.7")'
      ],
      cardSpecs: [
        '6 to 18 heads (GX1206–GX1218)',
        '9 / 12 / 15 needle configurations',
        '400 × 450 mm embroidery area'
      ],
      overview: 'Built for industrial cap, garment, and fabric embroidery operations. Supplied under the Galaxy Multi-Head Series across 6-head to 18-head configurations with ready stock availability in the UAE.',
      specs: [
        { label: 'Series', value: 'Galaxy Multi Head Series' },
        { label: 'Available Models', value: 'GX1206, GX1208, GX1210, GX1212, GX1218' },
        { label: 'Head Configurations', value: '6 / 8 / 10 / 12 / 18 Heads' },
        { label: 'Needle Options', value: '9 / 12 / 15 Needles' },
        { label: 'Embroidery Area', value: '400 × 450 mm (15.7" × 17.7")' },
        { label: 'Power & Stitch Speed (RPM)', value: '[Editable Placeholder: Add verified max RPM, power rating, and controller model]', placeholder: true }
      ],
      variantsTable: {
        headers: ['Model', 'Heads', 'Needles', 'Emb. Area (mm)', 'N.W / G.W (kg)', 'Packing Size (mm)'],
        rows: [
          ['GX1206', '6', '9 / 12 / 15', '400 × 450', '1000 / 1200', '3485 × 1220 × 1440'],
          ['GX1208', '8', '9 / 12 / 15', '400 × 450', '1200 / 1400', '4285 × 1220 × 1440'],
          ['GX1210', '10', '9 / 12 / 15', '400 × 450', '1400 / 1700', '5085 × 1220 × 1440'],
          ['GX1212', '12', '9 / 12 / 15', '400 × 450', '1800 / 2200', '5885 × 1220 × 1440'],
          ['GX1218', '18', '9 / 12 / 15', '400 × 450', '2700 / 3300', '9000 × 2050 × 1440']
        ]
      },
      applications: ['Cap Embroidery', 'Finished Garments', 'Flat Fabric Embroidery', 'Commercial Embroidery Workshops'],
      brochureAvailable: false
    },
    {
      id: 'co2-laser-cutting-machine',
      name: 'CO₂ Laser Cutting & Engraving Machine',
      categoryId: 'laser-cutting-machines',
      categoryLabel: 'Laser Cutting Machines',
      featured: false,
      badge: 'Cutting & Engraving',
      image: 'assets/images/machine-co2-laser.jpg',
      gallery: [
        'assets/images/machine-co2-laser.jpg'
      ],
      shortSummary: 'CO₂ laser system for cutting and engraving fabric, leather, acrylic, wood, MDF, and rubber across apparel and signage workflows.',
      hoverSpecs: [
        'Processes: Cutting & engraving',
        'Materials: Fabric, leather, acrylic, wood, MDF, rubber',
        'Applications: Fabric & apparel, sign making, industrial use',
        'Supported by UAE sales, service & spare parts'
      ],
      cardSpecs: [
        'Cuts & engraves fabric, leather & acrylic',
        'Suited for apparel, signage & craft production',
        'Sales, service & spare parts support'
      ],
      overview: 'Industrial CO₂ laser cutting and engraving machine configured for multi-material production across textile, apparel, signage, and light manufacturing environments.',
      specs: [
        { label: 'Laser Type', value: 'CO₂ Laser Cutting & Engraving' },
        { label: 'Supported Materials', value: 'Acrylic, Wood, Fabric, Leather, MDF, Rubber & more' },
        { label: 'Working Bed Size', value: '[Editable Placeholder: Add verified cutting area in mm]', placeholder: true },
        { label: 'Laser Tube Wattage', value: '[Editable Placeholder: Add verified laser power options (W)]', placeholder: true },
        { label: 'Controller & Cooling', value: '[Editable Placeholder: Add controller type, chiller & exhaust specs]', placeholder: true }
      ],
      applications: ['Fabric & Apparel', 'Sign Making', 'Leather Goods', 'Acrylic Products', 'Wood Crafts', 'Industrial Use'],
      brochureAvailable: false
    },
    {
      id: 'hashima-hp-fusing-press',
      name: 'Hashima HP-Series Ironing & Fusing Press',
      categoryId: 'laundry-machines',
      categoryLabel: 'Laundry & Finishing Machines',
      featured: false,
      badge: 'Garment Finishing',
      image: 'assets/images/machine-hashima-press.jpg',
      gallery: [
        'assets/images/machine-hashima-press.jpg'
      ],
      shortSummary: 'Hashima HP-Series industrial ironing and fusing press designed for structured garment pressing and interlining fusing operations.',
      hoverSpecs: [
        'Brand / Series: Hashima HP-Series',
        'Function: Industrial ironing & fusing press',
        'Supplied via NextGen UAE operations',
        'Exact model specs available on quotation'
      ],
      cardSpecs: [
        'Hashima HP-Series finishing unit',
        'Industrial ironing & fusing press',
        'UAE operations & technical support'
      ],
      overview: 'Industrial garment pressing and fusing press from the Hashima HP-Series, built for consistent finishing quality in garment factories, tailoring units, and commercial pressing rooms.',
      specs: [
        { label: 'Brand & Series', value: 'Hashima HP-Series' },
        { label: 'Machine Type', value: 'Industrial Ironing & Fusing Press' },
        { label: 'Pressing Area / Platen Size', value: '[Editable Placeholder: Add exact HP-Series model & platen dimensions]', placeholder: true },
        { label: 'Temperature & Pressure Range', value: '[Editable Placeholder: Add verified operating temperature & pressure]', placeholder: true },
        { label: 'Power Supply', value: '[Editable Placeholder: Add voltage / kW rating]', placeholder: true }
      ],
      applications: ['Garment Finishing', 'Collar & Cuff Fusing', 'Tailoring Workshops', 'Commercial Laundry Pressing'],
      brochureAvailable: false
    },
    {
      id: 'singer-4411',
      name: 'Singer Heavy Duty 4411',
      categoryId: 'sewing-machines',
      categoryLabel: 'Sewing Machines',
      featured: true,
      badge: 'Heavy Duty',
      image: 'assets/images/client-products/Singer4411-Technical.webp',
      gallery: [
        'assets/images/client-products/Singer4411-Technical.webp',
        'assets/images/machine-singer-4411.jpg'
      ],
      shortSummary: 'The Heavy Duty 4411 sewing machine is designed with your heavy duty projects in mind, from denim to canvas.',
      hoverSpecs: [
        'Model: Singer Heavy Duty 4411',
        'Use: Heavy duty projects, from denim to canvas',
        'Additional specifications confirmed on quotation'
      ],
      cardSpecs: [
        'Model: Singer Heavy Duty 4411',
        'Designed for heavy-duty sewing from denim to canvas'
      ],
      overview: 'The Heavy Duty 4411 sewing machine is designed with your heavy duty projects in mind, from denim to canvas.',
      specs: [
        { label: 'Model', value: 'Singer Heavy Duty 4411' },
        { label: 'Intended Use', value: 'Heavy duty projects, from denim to canvas' },
        { label: 'Technical Specifications', value: '[Editable Placeholder: Add verified Singer Heavy Duty 4411 specifications]', placeholder: true }
      ],
      applications: ['Heavy Duty Sewing', 'Denim', 'Canvas', 'Tailoring Workshops'],
      brochureAvailable: false
    },
    {
      id: 'juki-ddl-8000c',
      name: 'Juki DDL-8000C',
      categoryId: 'sewing-machines',
      categoryLabel: 'Sewing Machines',
      featured: true,
      badge: 'DDL 8000 C Series',
      image: 'assets/images/client-products/juki-ddl-8000c-01-industrial-lockstitch.webp',
      gallery: [
        'assets/images/client-products/juki-ddl-8000c-01-industrial-lockstitch.webp',
        'assets/images/client-products/juki-ddl-8000c-02-sewing-speed.webp',
        'assets/images/client-products/juki-ddl-8000c-03-electric-feed.webp',
        'assets/images/client-products/juki-ddl-8000c-04-touchscreen.webp',
        'assets/images/client-products/juki-ddl-8000c-05-short-thread-trim.webp',
        'assets/images/client-products/juki-ddl-8000c-06-shirt-cuff.webp',
        'assets/images/client-products/juki-ddl-8000c-07-hand-switches.webp',
        'assets/images/client-products/juki-ddl-8000c-08-power-usb.webp',
        'assets/images/client-products/juki-ddl-8000c-09-thread-tension.webp',
        'assets/images/client-products/juki-ddl-8000c-10-rotary-hook.webp',
        'assets/images/client-products/juki-ddl-8000c-11-trimming-area.webp',
        'assets/images/client-products/juki-ddl-8000c-12-hook-drive-diagram.webp'
      ],
      shortSummary: 'Direct-drive, high-speed, 1-needle lockstitch machine with automatic thread trimmer (Electric Feed Length Control System).',
      hoverSpecs: [
        'Series: JUKI DDL 8000 C Series',
        'Type: Direct-drive, high-speed, 1-needle lockstitch',
        'System: Automatic thread trimmer & electric feed length control'
      ],
      cardSpecs: [
        'Direct-drive, high-speed, 1-needle lockstitch',
        'Automatic thread trimmer & electric feed length control'
      ],
      overview: 'Direct-drive, High-speed, 1-needle, Lockstitch Machine with Automatic Thread Trimmer (Electric Feed Length Control System).',
      specs: [
        { label: 'Series / Model', value: 'Juki DDL-8000C' },
        { label: 'Machine Type', value: 'Direct-drive, High-speed, 1-needle, Lockstitch Machine' },
        { label: 'Thread & Feed System', value: 'Automatic Thread Trimmer (Electric Feed Length Control System)' },
        { label: 'Additional Specifications', value: '[Editable Placeholder: Add verified Juki DDL-8000C specifications]', placeholder: true }
      ],
      applications: ['Garment Factories', 'High-Speed Lockstitch Sewing', 'Tailoring Units'],
      brochureAvailable: false
    },
    {
      id: 'jack-f6',
      name: 'Jack F6',
      categoryId: 'sewing-machines',
      categoryLabel: 'Sewing Machines',
      featured: true,
      badge: 'Lockstitch Machine',
      image: 'assets/images/client-products/jack-f6-01-direct-drive-lockstitch.webp',
      gallery: [
        'assets/images/client-products/jack-f6-01-direct-drive-lockstitch.webp',
        'assets/images/client-products/jack-f6-02-sewing-speed.webp',
        'assets/images/client-products/jack-f6-03-integrated-motor.webp',
        'assets/images/client-products/jack-f6-04-needle-position.webp',
        'assets/images/client-products/jack-f6-05-folded-denim.webp',
        'assets/images/client-products/jack-f6-06-shirt-pocket.webp',
        'assets/images/client-products/jack-f6-07-stitch-length-dial.webp',
        'assets/images/client-products/jack-f6-08-thread-tension.webp',
        'assets/images/client-products/jack-f6-09-handwheel.webp',
        'assets/images/client-products/jack-f6-10-presser-foot.webp',
        'assets/images/client-products/jack-f6-11-thread-take-up.webp',
        'assets/images/client-products/jack-f6-12-component-guide.webp'
      ],
      shortSummary: 'Jack F6 Energy Saver Lockstitch Machine.',
      hoverSpecs: [
        'Model: Jack F6',
        'Type: Energy Saver Lockstitch Machine',
        'Additional specifications confirmed on quotation'
      ],
      cardSpecs: [
        'Model: Jack F6',
        'Energy Saver Lockstitch Machine'
      ],
      overview: 'Jack F6 Energy Saver Lockstitch Machine supplied by NextGen Machine Trading LLC.',
      specs: [
        { label: 'Model', value: 'Jack F6' },
        { label: 'Machine Type', value: 'Energy Saver Lockstitch Machine' },
        { label: 'Technical Specifications', value: '[Editable Placeholder: Add verified Jack F6 specifications]', placeholder: true }
      ],
      applications: ['Garment Factories', 'Tailoring Workshops', 'Lockstitch Production'],
      brochureAvailable: false
    },
    {
      id: 'galaxy-gx1201-single-head',
      name: 'Galaxy GX1201 Single-Head Embroidery Machine',
      categoryId: 'embroidery-machines',
      categoryLabel: 'Embroidery Machines',
      featured: true,
      badge: 'Single-Head',
      image: 'assets/images/client-products/galaxy-gx1201-01-hero.webp',
      gallery: [
        'assets/images/client-products/galaxy-gx1201-01-hero.webp',
        'assets/images/client-products/galaxy-gx1201-02-speed.webp',
        'assets/images/client-products/galaxy-gx1201-03-automatic-colour-change.webp',
        'assets/images/client-products/galaxy-gx1201-04-lcd-touchscreen.webp',
        'assets/images/client-products/galaxy-gx1201-05-embroidery-field.webp',
        'assets/images/client-products/galaxy-gx1201-06-uniform-embroidery.webp',
        'assets/images/client-products/galaxy-gx1201-07-thread-guides.webp',
        'assets/images/client-products/galaxy-gx1201-08-tension-controls.webp',
        'assets/images/client-products/galaxy-gx1201-09-thread-cones.webp',
        'assets/images/client-products/galaxy-gx1201-10-needle-bank.webp',
        'assets/images/client-products/galaxy-gx1201-11-stitched-badges.webp',
        'assets/images/client-products/galaxy-gx1201-12-external-components.webp'
      ],
      shortSummary: 'Galaxy GX1201 single-head embroidery machine.',
      hoverSpecs: [
        'Model: Galaxy GX1201',
        'Type: Single-head embroidery machine',
        'Additional specifications confirmed on quotation'
      ],
      cardSpecs: [
        'Model: Galaxy GX1201',
        'Single-head embroidery machine'
      ],
      overview: 'Galaxy GX1201 single-head embroidery machine supplied by NextGen Machine Trading LLC.',
      specs: [
        { label: 'Model', value: 'Galaxy GX1201 Single-Head Embroidery Machine' },
        { label: 'Configuration', value: 'Single-head embroidery machine' },
        { label: 'Technical Specifications', value: '[Editable Placeholder: Add verified GX1201 specifications]', placeholder: true }
      ],
      applications: ['Custom Embroidery', 'Apparel & Flat Fabric', 'Embroidery Workshops'],
      brochureAvailable: false
    },
    {
      id: 'comel-pratika-steam-iron',
      name: 'Comel Pratika Steam Iron Machine',
      categoryId: 'laundry-machines',
      categoryLabel: 'Laundry & Finishing Machines',
      featured: true,
      badge: 'Steam Iron Machine',
      image: 'assets/images/machine-comel-pratika.jpg',
      gallery: [
        'assets/images/machine-comel-pratika.jpg'
      ],
      shortSummary: 'Comel Pratika commercial steam iron machine.',
      hoverSpecs: [
        'Brand / Model: Comel Pratika',
        'Type: Steam iron machine',
        'Detailed specifications confirmed on quotation'
      ],
      cardSpecs: [
        'Brand / Model: Comel Pratika',
        'Commercial steam iron machine'
      ],
      overview: 'Comel Pratika steam iron machine supplied by NextGen Machine Trading LLC.',
      specs: [
        { label: 'Model', value: 'Comel Pratika Steam Iron Machine' },
        { label: 'Machine Type', value: 'Steam Iron Machine' },
        { label: 'Technical Specifications', value: '[Editable Placeholder: Add verified Comel Pratika specifications]', placeholder: true }
      ],
      applications: ['Garment Finishing', 'Commercial Pressing', 'Tailoring Workshops', 'Laundry Operations'],
      brochureAvailable: false
    },
    {
      id: 'dtf-printing-machine',
      name: 'DTF Printing Machine (A3 & 60 cm)',
      categoryId: 'printing-machines',
      categoryLabel: 'Printing Machines',
      featured: false,
      badge: 'A3 & 60 cm Available',
      image: 'assets/images/machine-dtf-printer.jpg',
      gallery: [
        'assets/images/machine-dtf-printer.jpg'
      ],
      shortSummary: 'Direct-to-Film (DTF) printing line available in A3 (297 × 420 mm) and 60 cm (600 mm) widths with powder curing shaker unit.',
      hoverSpecs: [
        'Formats: A3 (297 × 420 mm) & 60 cm (600 mm)',
        'Paired with inline powder shaker & curing unit',
        'Suitable for T-shirts, hoodies, bags & caps',
        'Ready stock & technical support in UAE'
      ],
      cardSpecs: [
        'Available in A3 (297×420 mm) & 60 cm (600 mm)',
        'Printer + powder shaker curing setup',
        'Ready stock in UAE'
      ],
      overview: 'Complete Direct-to-Film (DTF) garment transfer printing solution offered in compact A3 and commercial 60 cm roll-fed configurations for apparel decorators and print houses.',
      specs: [
        { label: 'Available Widths', value: 'A3 (297 × 420 mm) and 60 cm (600 mm)' },
        { label: 'Printhead Configuration', value: '[Editable Placeholder: Add verified printhead model & count]', placeholder: true },
        { label: 'Ink Channels', value: '[Editable Placeholder: Add CMYK+W configuration details]', placeholder: true },
        { label: 'RIP Software & Power', value: '[Editable Placeholder: Add included RIP software & electrical requirements]', placeholder: true }
      ],
      applications: ['T-Shirts & Apparel', 'Hoodies & Sportswear', 'Canvas Bags & Caps', 'Custom Gifts & Pillows'],
      brochureAvailable: false
    },
    {
      id: 'industrial-sewing-systems',
      name: 'Industrial Sewing Machine Range',
      categoryId: 'sewing-machines',
      categoryLabel: 'Sewing Machines',
      featured: false,
      badge: 'Multi-Brand Lineup',
      image: 'assets/images/about-machinery.jpg',
      gallery: [
        'assets/images/about-machinery.jpg'
      ],
      shortSummary: 'Industrial lockstitch, overlock, and specialty sewing equipment sourced from established brands for garment production.',
      hoverSpecs: [
        'Types: Lockstitch, overlock, specialized stitching',
        'Brands referenced: Juki, Pegasus, Kingtex, Singer',
        'Full model list available on enquiry'
      ],
      cardSpecs: [
        'Lockstitch, overlock & specialty machines',
        'Established global brand options',
        '[Editable placeholder: select specific models]'
      ],
      overview: 'Industrial and domestic sewing machinery covering single-needle lockstitch, overlock, interlock, and specialized garment assembly stations. Contact our team for current UAE stock models.',
      specs: [
        { label: 'Machine Types', value: 'Lockstitch, Overlock, Specialized Stitching Configurations' },
        { label: 'Brands Supplied', value: 'Juki, Pegasus, Kingtex, Singer & NextGen lines (subject to model availability)' },
        { label: 'Specific Model Numbers', value: '[Editable Placeholder: Add specific in-stock model codes & motor types]', placeholder: true },
        { label: 'Stitch Speed & Needle System', value: '[Editable Placeholder: Add verified model specifications]', placeholder: true }
      ],
      applications: ['Garment Factories', 'Tailoring Units', 'Uniform Manufacturing', 'Upholstery & Workwear'],
      brochureAvailable: false
    },
    {
      id: 'commercial-laundry-equipment',
      name: 'Commercial Laundry & Pressing Systems',
      categoryId: 'laundry-machines',
      categoryLabel: 'Laundry Machines',
      featured: false,
      badge: 'Catalogue Placeholder',
      image: 'assets/images/machine-hashima-press.jpg',
      gallery: [
        'assets/images/machine-hashima-press.jpg'
      ],
      shortSummary: 'Industrial washing machines, laundry equipment, and pressing tools for commercial laundry and garment care facilities.',
      hoverSpecs: [
        'Scope: Laundry & industrial washing machines',
        'Pressing tools & dry-cleaning equipment',
        'Detailed model specs confirmed upon enquiry'
      ],
      cardSpecs: [
        'Industrial washing & laundry systems',
        'Dry-cleaning & pressing configurations',
        '[Editable placeholder: add model capacities]'
      ],
      overview: 'Commercial laundry and dry-cleaning equipment alongside industrial washing machines and pressing tables for garment plants and hospitality laundry operations.',
      specs: [
        { label: 'Equipment Scope', value: 'Laundry Machines, Industrial Washing Machines, Pressing Tools' },
        { label: 'Capacity & Drum Volume', value: '[Editable Placeholder: Add kg capacities & washer/dryer models]', placeholder: true },
        { label: 'Heating & Utilities', value: '[Editable Placeholder: Add electric/steam specs & dimensions]', placeholder: true }
      ],
      applications: ['Commercial Laundries', 'Garment Finishing Plants', 'Dry Cleaning Units'],
      brochureAvailable: false
    },
    {
      id: 'industrial-threads-supply',
      name: 'Industrial Sewing & Embroidery Threads',
      categoryId: 'threads',
      categoryLabel: 'Threads',
      featured: false,
      badge: 'Editable Catalogue Entry',
      image: 'assets/images/hero-embroidery.jpg',
      gallery: [
        'assets/images/hero-embroidery.jpg'
      ],
      shortSummary: 'Sewing and embroidery threads supplied for continuous garment and multi-head embroidery production.',
      hoverSpecs: [
        'Category: Threads & sewing consumables',
        'Suitable for industrial sewing & embroidery',
        'Color cards & cone sizes on request'
      ],
      cardSpecs: [
        'Industrial stitching & embroidery threads',
        'Brands including Durak (as listed)',
        '[Editable placeholder: add denier & cone specs]'
      ],
      overview: 'Production-grade threads compatible with high-speed industrial lockstitch machines and multi-head embroidery equipment.',
      specs: [
        { label: 'Category', value: 'Sewing & Embroidery Threads' },
        { label: 'Material & Ticket / Denier', value: '[Editable Placeholder: Add polyester/viscose counts, cone length, and color shade count]', placeholder: true },
        { label: 'Available Brands', value: '[Editable Placeholder: Confirm exact stocked thread brands and MOQ]', placeholder: true }
      ],
      applications: ['Multi-Head Embroidery', 'Garment Assembly', 'Cap & Logo Stitching'],
      brochureAvailable: false
    },
    {
      id: 'genuine-spare-parts',
      name: 'Machinery Spare Parts & Attachments',
      categoryId: 'spare-parts',
      categoryLabel: 'Spare Parts',
      featured: false,
      badge: 'UAE Stock Support',
      image: 'assets/images/machine-embroidery-closeup.jpg',
      gallery: [
        'assets/images/machine-embroidery-closeup.jpg'
      ],
      shortSummary: 'Replacement spare parts, attachments, and consumables supporting sewing, embroidery, printing, laser, and laundry equipment.',
      hoverSpecs: [
        'Coverage: Sewing, embroidery, DTF, laser & laundry',
        'Part matching by machine model & serial',
        'Backed by NextGen technical support'
      ],
      cardSpecs: [
        'Spare parts & auxiliary attachments',
        'Cross-machine maintenance support',
        'Verify part numbers with our UAE team'
      ],
      overview: 'Dedicated spare parts supply and technical support to minimize workshop downtime across industrial sewing, embroidery, laser cutting, DTF printing, and finishing lines.',
      specs: [
        { label: 'Supported Equipment', value: 'Sewing, Embroidery, DTF/DTG, CO₂ Laser & Laundry Machines' },
        { label: 'Common Stock Items', value: '[Editable Placeholder: List stocked hooks, bobbins, needles, laser optics, printheads, belts]', placeholder: true },
        { label: 'Ordering Method', value: 'Share machine model and part code via phone or WhatsApp (+971 50 734 6749)' }
      ],
      applications: ['Preventive Maintenance', 'Emergency Repairs', 'Workshop Attachments'],
      brochureAvailable: false
    },
    {
      id: 'production-software-solutions',
      name: 'Embroidery & Production Software',
      categoryId: 'software',
      categoryLabel: 'Software',
      featured: false,
      badge: 'Editable Catalogue Entry',
      image: 'assets/images/machine-embroidery-galaxy.jpg',
      gallery: [
        'assets/images/machine-embroidery-galaxy.jpg'
      ],
      shortSummary: 'Workflow software for embroidery digitizing, DTF print RIP management, and laser cutting file preparation.',
      hoverSpecs: [
        'Category: Production & design software',
        '[Editable placeholder: confirm licensed packages]',
        'Compatibility check with your machines'
      ],
      cardSpecs: [
        'Embroidery, printing & cutting workflows',
        '[Editable placeholder: add supported software titles]',
        'Licensing & setup enquiry available'
      ],
      overview: '[Editable Placeholder: Add verified overview of the CAD, embroidery digitizing, or RIP software packages supplied or supported by NextGen Machine Trading LLC.]',
      specs: [
        { label: 'Software Packages', value: '[Editable Placeholder: Add exact software names and versions]', placeholder: true },
        { label: 'Supported Machine Formats', value: '[Editable Placeholder: Add DST, DSB, DXF, PDF, or RIP format details]', placeholder: true },
        { label: 'Licensing & OS Support', value: '[Editable Placeholder: Add Windows compatibility & license type]', placeholder: true }
      ],
      applications: ['Embroidery Digitizing', 'DTF Color Management', 'Laser Path Preparation'],
      brochureAvailable: false
    }
  ]
};

// Client-supplied embroidery configurations (26 configurations total).
// Add approved image paths here as photos arrive, keyed by listing ID.
(function () {
  const photos = {
    'galaxy-single-flatbed': 'assets/images/client-products/galaxy-gx1201-01-hero.webp'
  };
  const galleries = {
    'galaxy-single-flatbed': [
      'assets/images/client-products/galaxy-gx1201-01-hero.webp',
      'assets/images/client-products/galaxy-gx1201-02-speed.webp',
      'assets/images/client-products/galaxy-gx1201-03-automatic-colour-change.webp',
      'assets/images/client-products/galaxy-gx1201-04-lcd-touchscreen.webp',
      'assets/images/client-products/galaxy-gx1201-05-embroidery-field.webp',
      'assets/images/client-products/galaxy-gx1201-06-uniform-embroidery.webp',
      'assets/images/client-products/galaxy-gx1201-07-thread-guides.webp',
      'assets/images/client-products/galaxy-gx1201-08-tension-controls.webp',
      'assets/images/client-products/galaxy-gx1201-09-thread-cones.webp',
      'assets/images/client-products/galaxy-gx1201-10-needle-bank.webp',
      'assets/images/client-products/galaxy-gx1201-11-stitched-badges.webp',
      'assets/images/client-products/galaxy-gx1201-12-external-components.webp'
    ]
  };
  const heads = [
    [1, 'Single'], [2, 'Double'], [4, 'Four'], [6, 'Six'],
    [8, 'Eight'], [10, 'Ten'], [12, 'Twelve']
  ];
  const brands = [
    { name: 'Galaxy', heads: heads },
    { name: 'Fuja', heads: heads.slice(0, 2) },
    { name: 'Fortever', heads: heads.slice(0, 2) },
    { name: 'Ricoma', heads: heads.slice(0, 2) }
  ];
  const listings = [];
  brands.forEach(function (brand) {
    brand.heads.forEach(function (head) {
      ['Tubular', 'Flatbed'].forEach(function (type) {
        const id = brand.name.toLowerCase() + '-' + head[1].toLowerCase() + '-' + type.toLowerCase();
        const isGalaxyGx1201 = id === 'galaxy-single-flatbed';
        const name = isGalaxyGx1201
          ? 'Galaxy GX1201 Single Head – Flatbed Embroidery Machine'
          : brand.name + ' ' + head[1] + ' Head – ' + type + ' Embroidery Machine';
        const application = type === 'Tubular'
          ? 'Suitable for exploring embroidery work on garments and tubular items, subject to hoop compatibility.'
          : 'Designed for flat fabric embroidery workflows; confirm hoop sizes for your material with our team.';
        const image = photos[id] || '';
        listings.push({
          id: id,
          name: name,
          categoryId: 'embroidery-machines',
          categoryLabel: 'Embroidery Machines',
          brand: brand.name,
          heads: head[0],
          machineType: type,
          featured: false,
          badge: 'Embroidery',
          image: image,
          gallery: galleries[id] || (image ? [image] : []),
          shortSummary: isGalaxyGx1201
            ? 'Galaxy GX1201 single-head flatbed embroidery machine configuration.'
            : brand.name + ' ' + head[1].toLowerCase() + '-head ' + type.toLowerCase() + ' embroidery configuration.',
          hoverSpecs: isGalaxyGx1201
            ? ['Brand: Galaxy', 'Model: GX1201', 'Heads: 1', 'Type: Flatbed']
            : ['Brand: ' + brand.name, 'Heads: ' + head[0], 'Type: ' + type],
          cardSpecs: isGalaxyGx1201
            ? ['Model: Galaxy GX1201', 'Single head · Flatbed embroidery']
            : [head[1] + ' head configuration', type + ' embroidery'],
          overview: brand.name + ' ' + head[1].toLowerCase() + '-head ' + type.toLowerCase() +
            ' embroidery machine configuration. ' + application + ' Contact NextGen for current specifications and availability.',
          specs: [
            { label: 'Brand', value: brand.name },
            { label: 'Number of heads', value: String(head[0]) },
            { label: 'Machine type', value: type },
            { label: 'Technical specifications', value: 'Confirm with our team' }
          ],
          applications: type === 'Tubular' ? ['Garment embroidery', 'Tubular work'] : ['Flat fabric embroidery'],
          brochureAvailable: false
        });
      });
    });
  });
  const products = window.NEXTGEN_DATA.products;
  // Preserve legacy/featured embroidery entries on the homepage & direct URLs while keeping the catalogue category at 26 configurations.
  ['galaxy-multi-head-embroidery', 'galaxy-gx1201-single-head'].forEach(function (legacyId) {
    const idx = products.findIndex(function (p) { return p.id === legacyId; });
    if (idx >= 0) products[idx].catalogueLegacy = true;
  });
  const firstIdx = products.findIndex(function (p) { return p.id === 'galaxy-multi-head-embroidery'; });
  if (firstIdx >= 0) {
    products.splice.apply(products, [firstIdx + 1, 0].concat(listings));
  } else {
    Array.prototype.push.apply(products, listings);
  }
  // Client-supplied laundry/finishing unit (not already listed in main catalogue).
  if (!products.some(function (existing) { return existing.id === 'battistella-saturnino'; })) {
    const battistellaGallery = [
      'assets/images/client-products/battistella-saturnino-01-steam-generator.webp',
      'assets/images/client-products/battistella-saturnino-02-ironing-time.webp',
      'assets/images/client-products/battistella-saturnino-03-boiler-power.webp',
      'assets/images/client-products/battistella-saturnino-04-controls.webp',
      'assets/images/client-products/battistella-saturnino-05-steam-on-demand.webp',
      'assets/images/client-products/battistella-saturnino-06-shirt-finishing.webp',
      'assets/images/client-products/battistella-saturnino-07-cork-grip.webp',
      'assets/images/client-products/battistella-saturnino-08-braided-cable.webp',
      'assets/images/client-products/battistella-saturnino-09-iron-rest.webp',
      'assets/images/client-products/battistella-saturnino-10-safety-plug.webp',
      'assets/images/client-products/battistella-saturnino-11-rocker-switches.webp',
      'assets/images/client-products/battistella-saturnino-12-exploded-view.webp'
    ];
    products.push({
      id: 'battistella-saturnino',
      name: 'Battistella Saturnino Steam Generator',
      categoryId: 'laundry-machines',
      categoryLabel: 'Laundry & Finishing Machines',
      brand: 'Battistella',
      featured: false,
      badge: 'Battistella Product',
      image: battistellaGallery[0],
      gallery: battistellaGallery,
      shortSummary: 'Battistella Saturnino steam generator for garment finishing workflows. Contact our team to confirm configuration, availability and specifications.',
      hoverSpecs: [
        'Brand: Battistella',
        'Ask us to confirm current specifications'
      ],
      cardSpecs: [
        'Product photos supplied by client',
        'Contact us for availability'
      ],
      overview: 'Battistella Saturnino steam generator for garment finishing workflows. Contact our team to confirm configuration, availability and specifications.',
      specs: [
        { label: 'Brand', value: 'Battistella' },
        { label: 'Model', value: 'Battistella Saturnino Steam Generator' },
        { label: 'Configuration', value: 'Please confirm with our team' }
      ],
      applications: ['Garment and textile production'],
      brochureAvailable: false
    });
  }
})();
