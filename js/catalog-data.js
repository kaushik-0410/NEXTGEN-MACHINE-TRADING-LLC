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
      shortDesc: 'DTF, UV DTF, UV flatbed, cylindrical UV, heat press, roll-to-roll and jumbo sublimation transfer, and rhinestone setting machines.',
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
        'assets/images/client-products/singer-4411-feature-story.png',
        'assets/images/client-products/Top-Loading Bobbin Close-Up-3.png',
        'assets/images/client-products/Four-Step Buttonhole Close-Up-4.png'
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
      video: 'assets/videos/juki-ddl-8000c-hook-drive.webm',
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
      id: 'battistella-saturnino',
      name: 'Battistella Saturnino Steam Generator',
      categoryId: 'laundry-machines',
      categoryLabel: 'Laundry & Finishing Machines',
      brand: 'Battistella',
      featured: true,
      badge: 'Battistella Product',
      image: 'assets/images/client-products/battistella-saturnino-01-steam-generator.webp',
      gallery: [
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
      ],
      video: 'assets/videos/battistella-saturnino-assembly.webm',
      shortSummary: 'Battistella Saturnino steam generator for garment finishing workflows.',
      hoverSpecs: [
        'Brand / Model: Battistella Saturnino',
        'Type: Steam generator',
        'Detailed specifications confirmed on quotation'
      ],
      cardSpecs: [
        'Brand / Model: Battistella Saturnino',
        'Steam generation for garment finishing'
      ],
      overview: 'Battistella Saturnino steam generator for garment finishing workflows. Contact our team to confirm configuration and availability.',
      specs: [
        { label: 'Brand / Model', value: 'Battistella Saturnino' },
        { label: 'Machine Type', value: 'Steam generator' },
        { label: 'Technical Specifications', value: 'Please confirm with our team' }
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
})();

// Client-supplied catalogue additions (Printing, UV, Heat Press, Sublimation, Rhinestone, Laser).
// Structured with upsertProduct() so future batches can be appended without creating duplicates.
(function () {
  const products = window.NEXTGEN_DATA.products;
  const ILLUSTRATIVE_NOTE = 'Illustrative render — official manufacturer photo pending confirmation';

  function upsertProduct(entry) {
    if (!entry || !entry.id) return;
    if (products.some(function (existing) { return existing.id === entry.id; })) return;
    products.push(entry);
  }

  function buildEntry(cfg) {
    const isPending = Boolean(cfg.pendingConfirmation);
    const specs = [
      { label: 'Brand', value: cfg.brand },
      { label: 'Category', value: cfg.subcategory }
    ];
    if (cfg.series) {
      specs.push({ label: 'Series', value: cfg.series + ' series (not a separate product)' });
    }
    if (cfg.model) {
      specs.push({ label: 'Model', value: cfg.model });
    }
    if (cfg.specRows && cfg.specRows.length) {
      cfg.specRows.forEach(function (row) {
        specs.push(row);
      });
    }
    specs.push({
      label: 'Full Technical Specifications',
      value: '[Editable Placeholder: Confirm verified specifications, power rating & pricing on enquiry]',
      placeholder: true
    });

    const cardSpecs = [
      'Brand: ' + cfg.brand,
      cfg.sizeLabel
    ];
    if (cfg.series) {
      cardSpecs.push('Series: ' + cfg.series);
    }
    if (cfg.extraSpec) {
      cardSpecs.push(cfg.extraSpec);
    }

    const hoverSpecs = cardSpecs.concat([
      isPending ? 'Size / specs pending confirmation' : 'Request full specifications on enquiry'
    ]);

    return {
      id: cfg.id,
      name: cfg.name,
      categoryId: cfg.categoryId || 'printing-machines',
      categoryLabel: cfg.categoryLabel || ('Printing · ' + cfg.subcategory),
      subcategory: cfg.subcategory,
      brand: cfg.brand,
      model: cfg.model || '',
      series: cfg.series || '',
      featured: false,
      badge: cfg.badge || cfg.subcategory,
      isIllustrative: true,
      pendingConfirmation: isPending,
      reviewFlag: isPending
        ? 'Size not provided · Pending confirmation · Illustrative image'
        : ILLUSTRATIVE_NOTE,
      image: cfg.image,
      gallery: [cfg.image],
      shortSummary: cfg.shortSummary,
      hoverSpecs: hoverSpecs,
      cardSpecs: cardSpecs,
      overview: cfg.overview,
      specs: specs,
      applications: cfg.applications,
      brochureAvailable: false
    };
  }

  const additions = [
    // 3.1 DTF Printing Machines
    {
      id: 'xinflying-a3-dtf-printer',
      name: 'Xinflying A3 DTF Printer (30 cm)',
      subcategory: 'DTF Printing',
      brand: 'Xinflying',
      sizeLabel: 'Width: 30 cm (A3)',
      image: 'assets/images/illustrative/xinflying-yinghe-dtf-a3-30cm.jpg',
      badge: 'DTF · 30 cm',
      shortSummary: 'Xinflying A3 Direct-to-Film (DTF) printer with 30 cm printing width.',
      overview: 'Xinflying A3 DTF Printer listed with a 30 cm printing width. Contact NextGen Machine Trading LLC to confirm full technical specifications, printhead configuration, and availability.',
      specRows: [{ label: 'Printing Width', value: '30 cm (A3)' }],
      applications: ['Apparel Printing', 'T-Shirts & Custom Garments', 'Small-to-Medium Workshops']
    },
    {
      id: 'xinflying-a1-dtf-printer',
      name: 'Xinflying A1 DTF Printer (60 cm)',
      subcategory: 'DTF Printing',
      brand: 'Xinflying',
      sizeLabel: 'Width: 60 cm (A1)',
      image: 'assets/images/illustrative/xinflying-yinghe-dtf-a1-60cm.jpg',
      badge: 'DTF · 60 cm',
      shortSummary: 'Xinflying A1 Direct-to-Film (DTF) printer with 60 cm printing width.',
      overview: 'Xinflying A1 DTF Printer listed with a 60 cm printing width. Contact NextGen Machine Trading LLC to confirm full technical specifications, printhead configuration, and availability.',
      specRows: [{ label: 'Printing Width', value: '60 cm (A1)' }],
      applications: ['High-Volume Apparel Printing', 'T-Shirts & Hoodies', 'Commercial Print Houses']
    },
    {
      id: 'yinghe-a3-dtf-printer',
      name: 'Yinghe A3 DTF Printer (30 cm)',
      subcategory: 'DTF Printing',
      brand: 'Yinghe',
      sizeLabel: 'Width: 30 cm (A3)',
      image: 'assets/images/illustrative/xinflying-yinghe-dtf-a3-30cm.jpg',
      badge: 'DTF · 30 cm',
      shortSummary: 'Yinghe A3 Direct-to-Film (DTF) printer with 30 cm printing width.',
      overview: 'Yinghe A3 DTF Printer listed with a 30 cm printing width. Contact NextGen Machine Trading LLC to confirm full technical specifications, printhead configuration, and availability.',
      specRows: [{ label: 'Printing Width', value: '30 cm (A3)' }],
      applications: ['Apparel Printing', 'T-Shirts & Custom Garments', 'Small-to-Medium Workshops']
    },
    {
      id: 'yinghe-a1-dtf-printer',
      name: 'Yinghe A1 DTF Printer (60 cm)',
      subcategory: 'DTF Printing',
      brand: 'Yinghe',
      sizeLabel: 'Width: 60 cm (A1)',
      image: 'assets/images/illustrative/xinflying-yinghe-dtf-a1-60cm.jpg',
      badge: 'DTF · 60 cm',
      shortSummary: 'Yinghe A1 Direct-to-Film (DTF) printer with 60 cm printing width.',
      overview: 'Yinghe A1 DTF Printer listed with a 60 cm printing width. Contact NextGen Machine Trading LLC to confirm full technical specifications, printhead configuration, and availability.',
      specRows: [{ label: 'Printing Width', value: '60 cm (A1)' }],
      applications: ['High-Volume Apparel Printing', 'T-Shirts & Hoodies', 'Commercial Print Houses']
    },

    // 3.2 UV Printing Machines
    {
      id: 'xinflying-a3-uv-dtf-printer',
      name: 'Xinflying A3 UV DTF Printer (30 cm)',
      subcategory: 'UV Printing',
      brand: 'Xinflying',
      sizeLabel: 'Size: 30 cm (A3 UV DTF)',
      image: 'assets/images/illustrative/xinflying-yinghe-uv-dtf-printer.jpg',
      badge: 'UV DTF · 30 cm',
      shortSummary: 'Xinflying A3 UV DTF printer listed at 30 cm width.',
      overview: 'Xinflying A3 UV DTF Printer listed with a 30 cm size. Confirm ink configuration, curing specs, and availability with our sales team.',
      specRows: [{ label: 'Size / Width', value: '30 cm (A3 UV DTF)' }],
      applications: ['UV DTF Film Transfers', 'Rigid Promotional Items', 'Signage & Branding']
    },
    {
      id: 'xinflying-a1-uv-dtf-printer',
      name: 'Xinflying A1 UV DTF Printer (60 cm)',
      subcategory: 'UV Printing',
      brand: 'Xinflying',
      sizeLabel: 'Size: 60 cm (A1 UV DTF)',
      image: 'assets/images/illustrative/xinflying-yinghe-uv-dtf-printer.jpg',
      badge: 'UV DTF · 60 cm',
      shortSummary: 'Xinflying A1 UV DTF printer listed at 60 cm width.',
      overview: 'Xinflying A1 UV DTF Printer listed with a 60 cm size. Confirm ink configuration, curing specs, and availability with our sales team.',
      specRows: [{ label: 'Size / Width', value: '60 cm (A1 UV DTF)' }],
      applications: ['Wide-Format UV DTF Transfers', 'Commercial Branding', 'Hard Surface Labels']
    },
    {
      id: 'xinflying-uv-flatbed-printer',
      name: 'Xinflying UV Flatbed Printer (40 × 60 cm)',
      subcategory: 'UV Printing',
      brand: 'Xinflying',
      sizeLabel: 'Size: 40 × 60 cm',
      image: 'assets/images/illustrative/xinflying-yinghe-uv-flatbed-40x60.jpg',
      badge: 'UV Flatbed',
      shortSummary: 'Xinflying UV flatbed printer with 40 × 60 cm print area.',
      overview: 'Xinflying UV Flatbed Printer listed with a 40 × 60 cm print size. Confirm substrate height, ink channels, and availability with our team.',
      specRows: [{ label: 'Print Size', value: '40 × 60 cm' }],
      applications: ['Flatbed UV Printing', 'Acrylic, Wood & Metal Gifts', 'Signage & Packaging']
    },
    {
      id: 'xinflying-cylindrical-uv-printer',
      name: 'Xinflying Cylindrical UV Printer',
      subcategory: 'UV Printing',
      brand: 'Xinflying',
      sizeLabel: 'Size: Not provided (pending confirmation)',
      pendingConfirmation: true,
      image: 'assets/images/illustrative/xinflying-yinghe-cylindrical-uv-printer.jpg',
      badge: 'Pending Size Confirmation',
      shortSummary: 'Xinflying cylindrical UV printer — size marked not provided in client catalogue and pending confirmation.',
      overview: 'Xinflying Cylindrical UV Printer listed from the client catalogue. Size/diameter specifications were marked "Not provided" and require confirmation from our team before quotation.',
      specRows: [{ label: 'Size / Print Area', value: 'Not provided — pending confirmation', placeholder: true }],
      applications: ['Cylindrical Bottles & Tumblers', 'Promotional Merchandise']
    },
    {
      id: 'yinghe-a3-uv-dtf-printer',
      name: 'Yinghe A3 UV DTF Printer (30 cm)',
      subcategory: 'UV Printing',
      brand: 'Yinghe',
      sizeLabel: 'Size: 30 cm (A3 UV DTF)',
      image: 'assets/images/illustrative/xinflying-yinghe-uv-dtf-printer.jpg',
      badge: 'UV DTF · 30 cm',
      shortSummary: 'Yinghe A3 UV DTF printer listed at 30 cm width.',
      overview: 'Yinghe A3 UV DTF Printer listed with a 30 cm size. Confirm ink configuration, curing specs, and availability with our sales team.',
      specRows: [{ label: 'Size / Width', value: '30 cm (A3 UV DTF)' }],
      applications: ['UV DTF Film Transfers', 'Rigid Promotional Items', 'Signage & Branding']
    },
    {
      id: 'yinghe-a1-uv-dtf-printer',
      name: 'Yinghe A1 UV DTF Printer (60 cm)',
      subcategory: 'UV Printing',
      brand: 'Yinghe',
      sizeLabel: 'Size: 60 cm (A1 UV DTF)',
      image: 'assets/images/illustrative/xinflying-yinghe-uv-dtf-printer.jpg',
      badge: 'UV DTF · 60 cm',
      shortSummary: 'Yinghe A1 UV DTF printer listed at 60 cm width.',
      overview: 'Yinghe A1 UV DTF Printer listed with a 60 cm size. Confirm ink configuration, curing specs, and availability with our sales team.',
      specRows: [{ label: 'Size / Width', value: '60 cm (A1 UV DTF)' }],
      applications: ['Wide-Format UV DTF Transfers', 'Commercial Branding', 'Hard Surface Labels']
    },
    {
      id: 'yinghe-uv-flatbed-printer',
      name: 'Yinghe UV Flatbed Printer (40 × 60 cm)',
      subcategory: 'UV Printing',
      brand: 'Yinghe',
      sizeLabel: 'Size: 40 × 60 cm',
      image: 'assets/images/illustrative/xinflying-yinghe-uv-flatbed-40x60.jpg',
      badge: 'UV Flatbed',
      shortSummary: 'Yinghe UV flatbed printer with 40 × 60 cm print area.',
      overview: 'Yinghe UV Flatbed Printer listed with a 40 × 60 cm print size. Confirm substrate height, ink channels, and availability with our team.',
      specRows: [{ label: 'Print Size', value: '40 × 60 cm' }],
      applications: ['Flatbed UV Printing', 'Acrylic, Wood & Metal Gifts', 'Signage & Packaging']
    },
    {
      id: 'yinghe-cylindrical-uv-printer',
      name: 'Yinghe Cylindrical UV Printer',
      subcategory: 'UV Printing',
      brand: 'Yinghe',
      sizeLabel: 'Size: Not provided (pending confirmation)',
      pendingConfirmation: true,
      image: 'assets/images/illustrative/xinflying-yinghe-cylindrical-uv-printer.jpg',
      badge: 'Pending Size Confirmation',
      shortSummary: 'Yinghe cylindrical UV printer — size marked not provided in client catalogue and pending confirmation.',
      overview: 'Yinghe Cylindrical UV Printer listed from the client catalogue. Size/diameter specifications were marked "Not provided" and require confirmation from our team before quotation.',
      specRows: [{ label: 'Size / Print Area', value: 'Not provided — pending confirmation', placeholder: true }],
      applications: ['Cylindrical Bottles & Tumblers', 'Promotional Merchandise']
    },

    // 3.3 Heat Press Machines
    {
      id: 'cheran-cf-2002',
      name: 'Cheran CF 2002 Heat Press (40 × 50 cm)',
      subcategory: 'Heat Press',
      brand: 'Cheran',
      model: 'CF 2002',
      sizeLabel: 'Press size: 40 × 50 cm',
      image: 'assets/images/illustrative/cheran-cf-series-heat-press.jpg',
      badge: 'Heat Press',
      shortSummary: 'Cheran CF 2002 heat press machine with 40 × 50 cm press size.',
      overview: 'Cheran CF 2002 heat press machine listed with a 40 × 50 cm press size. Contact NextGen for voltage, wattage, and delivery details.',
      specRows: [{ label: 'Press Size', value: '40 × 50 cm' }],
      applications: ['Garment Heat Transfer', 'DTF & Vinyl Curing', 'T-Shirts & Apparel']
    },
    {
      id: 'cheran-cf-2030',
      name: 'Cheran CF 2030 Heat Press (50 × 75 cm)',
      subcategory: 'Heat Press',
      brand: 'Cheran',
      model: 'CF 2030',
      sizeLabel: 'Press size: 50 × 75 cm',
      image: 'assets/images/illustrative/cheran-cf-series-heat-press.jpg',
      badge: 'Heat Press',
      shortSummary: 'Cheran CF 2030 heat press machine with 50 × 75 cm press size.',
      overview: 'Cheran CF 2030 heat press machine listed with a 50 × 75 cm press size. Contact NextGen for voltage, wattage, and delivery details.',
      specRows: [{ label: 'Press Size', value: '50 × 75 cm' }],
      applications: ['Garment Heat Transfer', 'Larger Apparel Panels', 'Commercial Printing Workshops']
    },
    {
      id: 'cheran-cf-2730',
      name: 'Cheran CF 2730 Heat Press (60 × 75 cm)',
      subcategory: 'Heat Press',
      brand: 'Cheran',
      model: 'CF 2730',
      sizeLabel: 'Press size: 60 × 75 cm',
      image: 'assets/images/illustrative/cheran-cf-series-heat-press.jpg',
      badge: 'Heat Press',
      shortSummary: 'Cheran CF 2730 heat press machine with 60 × 75 cm press size.',
      overview: 'Cheran CF 2730 heat press machine listed with a 60 × 75 cm press size. Contact NextGen for voltage, wattage, and delivery details.',
      specRows: [{ label: 'Press Size', value: '60 × 75 cm' }],
      applications: ['Wide-Area Heat Pressing', 'DTF & Sublimation Curing', 'Commercial Production']
    },

    // 3.4.1 Roll-to-Roll Sublimation Transfer (SWIFT series — series name only, not a separate product)
    {
      id: 'cheran-cfr-30',
      name: 'Cheran CFR 30 Roll-to-Roll Sublimation Transfer (30 in)',
      subcategory: 'Roll-to-Roll Sublimation',
      brand: 'Cheran',
      model: 'CFR 30',
      series: 'SWIFT',
      sizeLabel: 'Width: 30 inches',
      image: 'assets/images/illustrative/cheran-cfr-swift-roll-sublimation.jpg',
      badge: 'SWIFT Series · 30"',
      shortSummary: 'Cheran CFR 30 (SWIFT series) roll-to-roll sublimation transfer machine, 30 inches wide.',
      overview: 'Cheran CFR 30 roll-to-roll sublimation transfer machine in the SWIFT series with a 30-inch working width. Contact our team for drum, power, and production speed details.',
      specRows: [{ label: 'Working Width', value: '30 inches' }],
      applications: ['Roll-to-Roll Sublimation', 'Textile Fabrics', 'Sportswear & Ribbons']
    },
    {
      id: 'cheran-cfr-44',
      name: 'Cheran CFR 44 Roll-to-Roll Sublimation Transfer (44 in)',
      subcategory: 'Roll-to-Roll Sublimation',
      brand: 'Cheran',
      model: 'CFR 44',
      series: 'SWIFT',
      sizeLabel: 'Width: 44 inches',
      image: 'assets/images/illustrative/cheran-cfr-swift-roll-sublimation.jpg',
      badge: 'SWIFT Series · 44"',
      shortSummary: 'Cheran CFR 44 (SWIFT series) roll-to-roll sublimation transfer machine, 44 inches wide.',
      overview: 'Cheran CFR 44 roll-to-roll sublimation transfer machine in the SWIFT series with a 44-inch working width. Contact our team for drum, power, and production speed details.',
      specRows: [{ label: 'Working Width', value: '44 inches' }],
      applications: ['Roll-to-Roll Sublimation', 'Apparel & Sportswear', 'Custom Textile Rolls']
    },
    {
      id: 'cheran-cfr-65',
      name: 'Cheran CFR 65 Roll-to-Roll Sublimation Transfer (65 in)',
      subcategory: 'Roll-to-Roll Sublimation',
      brand: 'Cheran',
      model: 'CFR 65',
      series: 'SWIFT',
      sizeLabel: 'Width: 65 inches',
      image: 'assets/images/illustrative/cheran-cfr-swift-roll-sublimation.jpg',
      badge: 'SWIFT Series · 65"',
      shortSummary: 'Cheran CFR 65 (SWIFT series) roll-to-roll sublimation transfer machine, 65 inches wide.',
      overview: 'Cheran CFR 65 roll-to-roll sublimation transfer machine in the SWIFT series with a 65-inch working width. Contact our team for drum, power, and production speed details.',
      specRows: [{ label: 'Working Width', value: '65 inches' }],
      applications: ['Wide-Format Sublimation', 'Cut-and-Sew Sportswear', 'Soft Signage']
    },
    {
      id: 'cheran-cfr-72',
      name: 'Cheran CFR 72 Roll-to-Roll Sublimation Transfer (72 in)',
      subcategory: 'Roll-to-Roll Sublimation',
      brand: 'Cheran',
      model: 'CFR 72',
      series: 'SWIFT',
      sizeLabel: 'Width: 72 inches',
      image: 'assets/images/illustrative/cheran-cfr-swift-roll-sublimation.jpg',
      badge: 'SWIFT Series · 72"',
      shortSummary: 'Cheran CFR 72 (SWIFT series) roll-to-roll sublimation transfer machine, 72 inches wide.',
      overview: 'Cheran CFR 72 roll-to-roll sublimation transfer machine in the SWIFT series with a 72-inch working width. Contact our team for drum, power, and production speed details.',
      specRows: [{ label: 'Working Width', value: '72 inches' }],
      applications: ['Wide-Format Sublimation', 'Home Textiles & Flags', 'Continuous Roll Production']
    },

    // 3.4.2 Jumbo Sublimation Transfer – Double Tray
    {
      id: 'cheran-cfj-2436',
      name: 'Cheran CFJ 2436 Jumbo Sublimation Transfer (26 × 38 in)',
      subcategory: 'Jumbo Sublimation',
      brand: 'Cheran',
      model: 'CFJ 2436',
      sizeLabel: 'Transfer size: 26 × 38 inches',
      extraSpec: 'Double Tray',
      image: 'assets/images/illustrative/cheran-cfj-jumbo-double-tray.jpg',
      badge: 'Double Tray · 26×38"',
      shortSummary: 'Cheran CFJ 2436 double-tray jumbo sublimation transfer machine, 26 × 38 inches.',
      overview: 'Cheran CFJ 2436 jumbo sublimation transfer machine with double tray configuration and 26 × 38 inch transfer size. Contact NextGen for full power and pressure specifications.',
      specRows: [
        { label: 'Transfer Size', value: '26 × 38 inches' },
        { label: 'Configuration', value: 'Double Tray' }
      ],
      applications: ['All-Over Sublimation', 'Double-Tray Batch Production', 'Sportswear Panels']
    },
    {
      id: 'cheran-cfj-3040',
      name: 'Cheran CFJ 3040 Jumbo Sublimation Transfer (32 × 42 in)',
      subcategory: 'Jumbo Sublimation',
      brand: 'Cheran',
      model: 'CFJ 3040',
      sizeLabel: 'Transfer size: 32 × 42 inches',
      extraSpec: 'Double Tray',
      image: 'assets/images/illustrative/cheran-cfj-jumbo-double-tray.jpg',
      badge: 'Double Tray · 32×42"',
      shortSummary: 'Cheran CFJ 3040 double-tray jumbo sublimation transfer machine, 32 × 42 inches.',
      overview: 'Cheran CFJ 3040 jumbo sublimation transfer machine with double tray configuration and 32 × 42 inch transfer size. Contact NextGen for full power and pressure specifications.',
      specRows: [
        { label: 'Transfer Size', value: '32 × 42 inches' },
        { label: 'Configuration', value: 'Double Tray' }
      ],
      applications: ['All-Over Sublimation', 'Double-Tray Batch Production', 'Large Apparel Panels']
    },
    {
      id: 'cheran-cfj-3646',
      name: 'Cheran CFJ 3646 Jumbo Sublimation Transfer (38 × 48 in)',
      subcategory: 'Jumbo Sublimation',
      brand: 'Cheran',
      model: 'CFJ 3646',
      sizeLabel: 'Transfer size: 38 × 48 inches',
      extraSpec: 'Double Tray',
      image: 'assets/images/illustrative/cheran-cfj-jumbo-double-tray.jpg',
      badge: 'Double Tray · 38×48"',
      shortSummary: 'Cheran CFJ 3646 double-tray jumbo sublimation transfer machine, 38 × 48 inches.',
      overview: 'Cheran CFJ 3646 jumbo sublimation transfer machine with double tray configuration and 38 × 48 inch transfer size. Contact NextGen for full power and pressure specifications.',
      specRows: [
        { label: 'Transfer Size', value: '38 × 48 inches' },
        { label: 'Configuration', value: 'Double Tray' }
      ],
      applications: ['Jumbo Sublimation Transfer', 'High-Throughput Workshops', 'Home Textiles & Apparel']
    },
    {
      id: 'cheran-cfj-4050',
      name: 'Cheran CFJ 4050 Jumbo Sublimation Transfer (42 × 52 in)',
      subcategory: 'Jumbo Sublimation',
      brand: 'Cheran',
      model: 'CFJ 4050',
      sizeLabel: 'Transfer size: 42 × 52 inches',
      extraSpec: 'Double Tray',
      image: 'assets/images/illustrative/cheran-cfj-jumbo-double-tray.jpg',
      badge: 'Double Tray · 42×52"',
      shortSummary: 'Cheran CFJ 4050 double-tray jumbo sublimation transfer machine, 42 × 52 inches.',
      overview: 'Cheran CFJ 4050 jumbo sublimation transfer machine with double tray configuration and 42 × 52 inch transfer size. Contact NextGen for full power and pressure specifications.',
      specRows: [
        { label: 'Transfer Size', value: '42 × 52 inches' },
        { label: 'Configuration', value: 'Double Tray' }
      ],
      applications: ['Extra-Large Sublimation Panels', 'Double-Tray Production', 'Commercial Textile Printing']
    },

    // 3.5 Rhinestone Setting Machines
    {
      id: 'ds-tech-ds40-6c',
      name: 'DS Tech DS40-6C Rhinestone Setting Machine',
      subcategory: 'Rhinestone Setting',
      brand: 'DS Tech',
      model: 'DS40-6C',
      sizeLabel: 'Working area: 400 × 400 mm',
      extraSpec: '6-stone feeder',
      image: 'assets/images/illustrative/ds-tech-ds40-6c-rhinestone-setter.jpg',
      badge: '6-Stone Feeder',
      shortSummary: 'DS Tech DS40-6C rhinestone setting machine with 400 × 400 mm working area and six-stone feeder.',
      overview: 'DS Tech DS40-6C rhinestone setting machine featuring a 400 × 400 mm working area and a 6-stone feeder. Contact NextGen for speed, stone size compatibility, and commercial quotation.',
      specRows: [
        { label: 'Working Area', value: '400 × 400 mm' },
        { label: 'Feeder Configuration', value: '6-stone feeder' }
      ],
      applications: ['Garment Embellishment', 'Fashion & Apparel Decoration', 'Motif & Stone Setting']
    },

    // 4. Laser Cutting Machines
    {
      id: 'gbos-gh16107',
      name: 'GBOS GH16107 Laser Cutting Machine (1600 × 1000 mm)',
      categoryId: 'laser-cutting-machines',
      categoryLabel: 'Laser Cutting Machines',
      subcategory: 'Laser Cutting',
      brand: 'GBOS',
      model: 'GH16107',
      sizeLabel: 'Cutting area: 1600 × 1000 mm',
      image: 'assets/images/illustrative/gbos-gh16107-laser-cutter.jpg',
      badge: '1600 × 1000 mm',
      shortSummary: 'GBOS GH16107 laser cutting machine with 1600 × 1000 mm cutting area.',
      overview: 'GBOS GH16107 laser cutting machine listed with a 1600 × 1000 mm cutting area. Note: SWIFT is treated as a series name, not a separate product. Contact NextGen for laser power, supported materials, and availability.',
      specRows: [{ label: 'Cutting Area', value: '1600 × 1000 mm' }],
      applications: ['Industrial Laser Cutting', 'Garment & Textile Panels', 'Large-Format Sheet Processing']
    },

    // 5.1 Embroidery Machine Spare Parts & Accessories
    {
      id: 'embroidery-spare-parts-accessories',
      name: 'Embroidery Machine Spare Parts & Accessories',
      categoryId: 'spare-parts',
      categoryLabel: 'Spare Parts · Embroidery',
      subcategory: 'Embroidery Spare Parts',
      brand: 'Multi-Brand',
      sizeLabel: '12 listed components & frames',
      extraSpec: 'Needles, bobbins, hoops, frames & step motor',
      image: 'assets/images/illustrative/embroidery-spare-parts-accessories.jpg',
      badge: 'Embroidery Parts',
      shortSummary: 'Replacement spare parts and accessories for embroidery machines including needles, bobbins, hook shuttle, magnetic hoops, frames, and step motors.',
      overview: 'Client-listed embroidery machine spare parts and accessories: Embroidery Needles, Bobbins, Bobbin Cases, Presser Foot, Timing Belts, Hook Shuttle, Bobbin Winder, Magnetic Hoops and Hoop Station, Shoe Frame, Socks Frame, 18-in-1 Embroidery Frames, and Step Motor. Share machine model and part code to confirm stock.',
      specRows: [
        { label: 'Included Items', value: 'Embroidery Needles, Bobbins, Bobbin Cases, Presser Foot, Timing Belts, Hook Shuttle, Bobbin Winder, Magnetic Hoops & Hoop Station, Shoe Frame, Socks Frame, 18-in-1 Embroidery Frames, Step Motor' },
        { label: 'Ordering Method', value: 'Share machine model and part code via phone or WhatsApp (+971 50 734 6749)' }
      ],
      applications: ['Embroidery Machine Maintenance', 'Cap, Shoe & Sock Framing', 'Workshop Spares']
    },

    // 5.2 DTF Printing Machine Spare Parts & Consumables
    {
      id: 'dtf-spare-parts-consumables',
      name: 'DTF Printing Machine Spare Parts & Consumables',
      categoryId: 'spare-parts',
      categoryLabel: 'Spare Parts · DTF Printing',
      subcategory: 'DTF Spare Parts & Consumables',
      brand: 'Multi-Brand',
      sizeLabel: '9 listed parts & consumables',
      extraSpec: 'Print head, PET roll, fixer powder & sensors',
      image: 'assets/images/illustrative/dtf-spare-parts-consumables.jpg',
      badge: 'DTF Parts & Consumables',
      shortSummary: 'DTF printer spare parts and consumables including ink print head, PET roll, fixer powder, cables, step motor, and limit sensor.',
      overview: 'Client-listed DTF printing machine spare parts and consumables: Ink Print Head, Ink Pad, DTF PET Roll, DTF Fixer Powder, Nozzle, Print Head Cable, Harness Cable, Step Motor, and Limit Sensor. Share printer model to confirm compatibility and stock.',
      specRows: [
        { label: 'Included Items', value: 'Ink Print Head, Ink Pad, DTF PET Roll, DTF Fixer Powder, Nozzle, Print Head Cable, Harness Cable, Step Motor, Limit Sensor' },
        { label: 'Ordering Method', value: 'Share printer model and part code via phone or WhatsApp (+971 50 734 6749)' }
      ],
      applications: ['DTF Printer Maintenance', 'Transfer Film & Powder Supply', 'Printhead Replacement']
    }
  ];

  additions.forEach(function (cfg) {
    upsertProduct(buildEntry(cfg));
  });
})();


// Flag entries that still lack a real client reference photo or full 4-angle gallery.
(function () {
  window.NEXTGEN_DATA.products.forEach(function (item) {
    if (!item.image && (!Array.isArray(item.gallery) || !item.gallery.length)) {
      item.reviewFlag = 'Client photo needed — not yet supplied';
    }
  });
})();

// Map the 25 client-supplied product photos (restyled onto dark charcoal + orange studio backdrop).
// Slide 1 is the full supplied machine; Slides 2–4 are real detail views extracted from the same photo
// until additional multi-angle photographs or AI-rotated views (once generator quota resets) are supplied.
// Conflict entries (Image 05: 30 cm vs 26 cm; Image 16: CFR 30 vs CFR 50) are explicitly flagged.
(function () {
  const BASE = 'assets/images/client-products/rethemed/';
  const CLIENT_PHOTO_MAP = {
    'xinflying-a3-dtf-printer': '01-xinflying-a3-dtf-30cm',
    'xinflying-a1-dtf-printer': '02-xinflying-a1-dtf-60cm',
    'yinghe-a3-dtf-printer': '03-yinghe-a3-dtf-30cm',
    'yinghe-a1-dtf-printer': '04-yinghe-a1-dtf-60cm',
    'xinflying-a3-uv-dtf-printer': '05-xinflying-a3-uv-dtf-listed-30cm-image-label-26cm',
    'xinflying-a1-uv-dtf-printer': '06-xinflying-a1-uv-dtf-60cm',
    'xinflying-uv-flatbed-printer': '07-xinflying-uv-flatbed-40x60cm',
    'xinflying-cylindrical-uv-printer': '08-xinflying-cylindrical-uv',
    'yinghe-a3-uv-dtf-printer': '09-yinghe-a3-uv-dtf-30cm',
    'yinghe-a1-uv-dtf-printer': '10-yinghe-a1-uv-dtf-60cm',
    'yinghe-uv-flatbed-printer': '11-yinghe-uv-flatbed-40x60cm',
    'yinghe-cylindrical-uv-printer': '12-yinghe-cylindrical-uv',
    'cheran-cf-2002': '13-cheran-cf-2002-40x50cm',
    'cheran-cf-2030': '14-cheran-cf-2030-50x75cm',
    'cheran-cf-2730': '15-cheran-cf-2730-60x75cm',
    'cheran-cfr-30': '16-cheran-cfr-attached-label-cfr50-confirm-model',
    'cheran-cfr-44': '17-cheran-cfr-44in',
    'cheran-cfr-65': '18-cheran-cfr-65in',
    'cheran-cfr-72': '19-cheran-cfr-72in',
    'cheran-cfj-2436': '20-cheran-cfj-2436-26x38in',
    'cheran-cfj-3040': '21-cheran-cfj-3040-32x42in',
    'cheran-cfj-3646': '22-cheran-cfj-3646-38x48in',
    'cheran-cfj-4050': '23-cheran-cfj-4050-42x52in',
    'ds-tech-ds40-6c': '24-ds-tech-ds40-6c-400x400-6-feeder',
    'gbos-gh16107': '25-gbos-gh16107-1600x1000mm'
  };

  window.NEXTGEN_DATA.products.forEach(function (p) {
    const stem = CLIENT_PHOTO_MAP[p.id];
    if (!stem) return;

    p.image = BASE + stem + '-01-hero.jpg';
    p.gallery = [
      BASE + stem + '-01-hero.jpg',
      BASE + stem + '-02-upper-detail.jpg',
      BASE + stem + '-03-controls-detail.jpg',
      BASE + stem + '-04-workzone-detail.jpg'
    ];
    p.galleryCaptions = [
      p.name + ' — client-supplied photo (charcoal & orange studio backdrop)',
      p.name + ' — upper frame / head detail view',
      p.name + ' — control panel & interface detail view',
      p.name + ' — working zone / roller / bed detail view'
    ];
    p.isIllustrative = false;
    p.hasCropAngles = true;
    p.reviewFlag = p.pendingConfirmation
      ? 'Size / specification pending confirmation'
      : 'Client-supplied photo (restyled backdrop)';

    // Flag explicit label-vs-list conflicts (do not present conflicting labels as confirmed)
    if (p.id === 'xinflying-a3-uv-dtf-printer') {
      p.name = 'Xinflying A3 UV DTF Printer (Width Pending Confirmation)';
      p.badge = 'Confirm: 30 cm vs 26 cm';
      p.pendingConfirmation = true;
      p.conflictNote = 'Conflict flagged: catalogue list states 30 cm, while supplied image 05 reads "26cm". Confirm exact width before publishing.';
      p.reviewFlag = '⚠ Conflict: list says 30 cm, image reads 26 cm — pending confirmation';
      p.shortSummary = 'Xinflying A3 UV DTF printer — width conflict flagged (list says 30 cm; supplied image reads 26 cm).';
      p.overview = 'Xinflying A3 UV DTF Printer. IMPORTANT: The client catalogue list states 30 cm, whereas the supplied image (05) visibly reads 26 cm. Please confirm the exact width and specifications before publishing.';
      p.cardSpecs = ['Brand: Xinflying', 'Width pending confirmation (30 cm vs 26 cm)'];
      p.hoverSpecs = ['Brand: Xinflying', '⚠ List: 30 cm · Image 05: 26 cm', 'Confirm before publishing'];
      p.specs = [
        { label: 'Brand', value: 'Xinflying' },
        { label: 'Category', value: 'UV Printing' },
        { label: 'Size / Width', value: 'Pending confirmation (list states 30 cm; supplied image 05 reads 26 cm)', placeholder: true },
        { label: 'Full Technical Specifications', value: '[Editable Placeholder: Confirm verified specifications, printhead & pricing on enquiry]', placeholder: true }
      ];
    }

    if (p.id === 'cheran-cfr-30') {
      p.name = 'Cheran CFR Roll-to-Roll Sublimation Transfer (Model Pending Confirmation)';
      p.model = 'CFR (30 vs 50 pending confirmation)';
      p.badge = 'Confirm: CFR 30 vs CFR 50';
      p.pendingConfirmation = true;
      p.conflictNote = 'Conflict flagged: catalogue list states Cheran CFR 30 (30 in), while supplied image 16 reads "CFR 50". Confirm exact model before publishing.';
      p.reviewFlag = '⚠ Conflict: list says CFR 30, image reads CFR 50 — pending confirmation';
      p.shortSummary = 'Cheran CFR (SWIFT series) roll-to-roll sublimation transfer — model conflict flagged (list says CFR 30; supplied image reads CFR 50).';
      p.overview = 'Cheran CFR roll-to-roll sublimation transfer machine in the SWIFT series. IMPORTANT: The client catalogue list states CFR 30 (30 inches), whereas the supplied image (16) visibly reads CFR 50. Please confirm the exact model and width before publishing.';
      p.cardSpecs = ['Brand: Cheran', 'Series: SWIFT', 'Model pending confirmation (CFR 30 vs CFR 50)'];
      p.hoverSpecs = ['Brand: Cheran', 'Series: SWIFT', '⚠ List: CFR 30 · Image 16: CFR 50', 'Confirm before publishing'];
      p.specs = [
        { label: 'Brand', value: 'Cheran' },
        { label: 'Category', value: 'Roll-to-Roll Sublimation' },
        { label: 'Series', value: 'SWIFT series (not a separate product)' },
        { label: 'Model / Width', value: 'Pending confirmation (list states CFR 30 / 30 in; supplied image 16 reads CFR 50)', placeholder: true },
        { label: 'Full Technical Specifications', value: '[Editable Placeholder: Confirm verified specifications, drum size & pricing on enquiry]', placeholder: true }
      ];
    }
  });
})();
