/* ==========================================================================
   LUMEN OPTICS — Interactive Storefront Logic (54-Product Catalog)
   ========================================================================== */

const PRODUCTS = [
  // === Cameras: Canon ===
  {
    id: 'canon-eos-r100',
    name: 'Canon EOS R100',
    brand: 'Canon',
    category: 'cameras',
    categoryLabel: 'Canon • Camera',
    badge: 'Entry Mirrorless',
    badgeAccent: false,
    recommended: false,
    price: 479,
    rating: '4.7',
    reviews: 92,
    image: 'assets/products/canon-eos-r100.svg',
    shortDesc: 'Compact 24.1MP APS-C RF-mount camera built for effortless everyday photography.',
    specs: ['24.1MP APS-C', 'Dual Pixel AF', '4K 24p'],
    fullSpecs: [
      'Sensor: 24.1MP APS-C CMOS',
      'Mount: Canon RF / RF-S',
      'Autofocus: Dual Pixel CMOS AF with Eye Detection',
      'Video: 4K 24p & Full HD 60p',
      'Weight: 356g ultra-compact body'
    ]
  },
  {
    id: 'canon-eos-r50',
    name: 'Canon EOS R50',
    brand: 'Canon',
    category: 'cameras',
    categoryLabel: 'Canon • Camera',
    badge: 'Creator Pick',
    badgeAccent: false,
    recommended: false,
    price: 679,
    rating: '4.8',
    reviews: 148,
    image: 'assets/products/canon-eos-r50.svg',
    shortDesc: '24.2MP APS-C mirrorless camera with vari-angle touchscreen and 15fps electronic shutter.',
    specs: ['24.2MP APS-C', '15fps Burst', '4K 30p'],
    fullSpecs: [
      'Sensor: 24.2MP APS-C CMOS + DIGIC X',
      'Burst Rate: 12fps mechanical / 15fps electronic',
      'Video: Uncropped 4K 30p oversampled from 6K',
      'Screen: 3.0" vari-angle touchscreen LCD',
      'Connectivity: USB-C webcam & Wi-Fi/Bluetooth'
    ]
  },
  {
    id: 'canon-eos-r50-v',
    name: 'Canon EOS R50 V',
    brand: 'Canon',
    category: 'cameras',
    categoryLabel: 'Canon • Camera',
    badge: 'Vlog Edition',
    badgeAccent: true,
    recommended: false,
    price: 749,
    rating: '4.8',
    reviews: 64,
    image: 'assets/products/canon-eos-r50-v.svg',
    shortDesc: 'Video-first RF-S mirrorless body with vertical mount, tally lamp, and 4K 60p recording.',
    specs: ['24.2MP APS-C', '4K 60p', 'Vertical Mount'],
    fullSpecs: [
      'Sensor: 24.2MP APS-C CMOS',
      'Video: 4K 60p + Canon Log 3 support',
      'Design: Front record button, tally lamp & tripod thread',
      'Audio: High-sensitivity 3-capsule stereo mic',
      'AF: Dual Pixel CMOS AF II with Product Demo mode'
    ]
  },
  {
    id: 'canon-powershot-v10',
    name: 'Canon PowerShot V10',
    brand: 'Canon',
    category: 'cameras',
    categoryLabel: 'Canon • Camera',
    badge: 'Pocket Vlog',
    badgeAccent: false,
    recommended: false,
    price: 429,
    rating: '4.6',
    reviews: 81,
    image: 'assets/products/canon-powershot-v10.svg',
    shortDesc: 'All-in-one pocketable 4K vlog camera with built-in retractable stand and 19mm wide lens.',
    specs: ['1.0" CMOS', '19mm f/2.8', 'Built-in Stand'],
    fullSpecs: [
      'Sensor: 1.0-inch 20.9MP Back-Illuminated CMOS',
      'Lens: Fixed 19mm equiv. f/2.8 wide-angle',
      'Stand: Integrated multi-angle kickstand',
      'Video: 4K UHD 30p with Movie Digital IS',
      'Weight: 211g vertical one-hand grip'
    ]
  },
  {
    id: 'canon-powershot-g7x-iii',
    name: 'Canon PowerShot G7 X Mark III',
    brand: 'Canon',
    category: 'cameras',
    categoryLabel: 'Canon • Camera',
    badge: 'Best Seller',
    badgeAccent: false,
    recommended: false,
    price: 799,
    rating: '4.8',
    reviews: 312,
    image: 'assets/products/canon-powershot-g7x-iii.svg',
    shortDesc: '20.1MP 1-inch stacked CMOS compact with bright 24-100mm f/1.8-2.8 zoom and live streaming.',
    specs: ['1.0" Stacked', 'f/1.8-2.8', '4K 30p'],
    fullSpecs: [
      'Sensor: 20.1MP 1.0-inch Stacked CMOS',
      'Lens: 24-100mm equiv. f/1.8-2.8 optical zoom',
      'Video: Uncropped 4K 30p + 3.5mm mic input',
      'Burst: Up to 30fps RAW burst mode',
      'Screen: 180° tilting touch LCD'
    ]
  },
  {
    id: 'canon-eos-r10',
    name: 'Canon EOS R10',
    brand: 'Canon',
    category: 'cameras',
    categoryLabel: 'Canon • Camera',
    badge: 'All-Rounder',
    badgeAccent: false,
    recommended: false,
    price: 979,
    rating: '4.8',
    reviews: 129,
    image: 'assets/products/canon-eos-r10.svg',
    shortDesc: '24.2MP APS-C hybrid camera with 23fps electronic shutter and Dual Pixel CMOS AF II.',
    specs: ['24.2MP APS-C', '23fps Burst', '4K 60p'],
    fullSpecs: [
      'Sensor: 24.2MP APS-C CMOS',
      'Burst: 15fps mechanical / 23fps electronic',
      'Autofocus: Dual Pixel CMOS AF II (people, animals, vehicles)',
      'Video: 4K 30p (6K oversampled) & 4K 60p',
      'Controls: Dual command dials + AF joystick'
    ]
  },
  {
    id: 'canon-eos-r7',
    name: 'Canon EOS R7',
    brand: 'Canon',
    category: 'cameras',
    categoryLabel: 'Canon • Camera',
    badge: 'Speed Flagship',
    badgeAccent: false,
    recommended: false,
    price: 1399,
    rating: '4.9',
    reviews: 164,
    image: 'assets/products/canon-eos-r7.svg',
    shortDesc: '32.5MP high-speed APS-C body with 7-stop IBIS, dual UHS-II slots, and 30fps burst.',
    specs: ['32.5MP APS-C', '7-Stop IBIS', '30fps'],
    fullSpecs: [
      'Sensor: 32.5MP APS-C CMOS',
      'Stabilization: Up to 7-stop 5-axis IBIS',
      'Burst: 15fps mechanical / 30fps electronic',
      'Storage: Dual UHS-II SD card slots',
      'Sealing: Weather-resistant magnesium chassis'
    ]
  },
  {
    id: 'canon-eos-r8',
    name: 'Canon EOS R8',
    brand: 'Canon',
    category: 'cameras',
    categoryLabel: 'Canon • Camera',
    badge: 'Light Full-Frame',
    badgeAccent: false,
    recommended: false,
    price: 1499,
    rating: '4.8',
    reviews: 118,
    image: 'assets/products/canon-eos-r8.svg',
    shortDesc: 'Ultra-light 461g full-frame mirrorless with 24.2MP sensor and uncropped 4K 60p.',
    specs: ['24.2MP Full-Frame', '40fps Burst', '4K 60p 10-Bit'],
    fullSpecs: [
      'Sensor: 24.2MP Full-Frame CMOS',
      'Video: 6K-oversampled 4K 60p 10-bit C-Log 3',
      'Burst: Up to 40fps electronic shutter',
      'Autofocus: Dual Pixel CMOS AF II',
      'Weight: 461g (lightest Canon full-frame body)'
    ]
  },
  {
    id: 'canon-eos-r6-ii',
    name: 'Canon EOS R6 Mark II',
    brand: 'Canon',
    category: 'cameras',
    categoryLabel: 'Canon • Camera',
    badge: "Editor's Pick",
    badgeAccent: true,
    recommended: true,
    price: 2199,
    rating: '4.9',
    reviews: 241,
    image: 'assets/products/canon-eos-r6-ii.svg',
    shortDesc: '24.2MP full-frame hybrid powerhouse with 8-stop IBIS, 40fps RAW, and 6K ProRes RAW out.',
    specs: ['24.2MP Full-Frame', '8-Stop IBIS', '40fps RAW'],
    fullSpecs: [
      'Sensor: 24.2MP Full-Frame CMOS',
      'Stabilization: 5-Axis IBIS up to 8.0 stops',
      'Burst: 40fps electronic / 12fps mechanical',
      'Video: 4K 60p 10-bit internal + 6K external RAW',
      'Storage: Dual UHS-II SD slots'
    ]
  },
  {
    id: 'canon-eos-r5-ii',
    name: 'Canon EOS R5 Mark II',
    brand: 'Canon',
    category: 'cameras',
    categoryLabel: 'Canon • Camera',
    badge: 'Flagship Pro',
    badgeAccent: true,
    recommended: true,
    price: 4299,
    rating: '5.0',
    reviews: 109,
    image: 'assets/products/canon-eos-r5-ii.svg',
    shortDesc: '45MP stacked BSI full-frame sensor with Eye Control AF, 8K 60p RAW, and 8.5-stop IBIS.',
    specs: ['45MP Stacked', '8K 60p RAW', 'Eye Control AF'],
    fullSpecs: [
      'Sensor: 45MP Back-Illuminated Stacked CMOS',
      'Video: 8K 60p 12-bit internal RAW & 4K 120p',
      'Autofocus: DIGIC Accelerator + Eye Control AF',
      'Stabilization: Up to 8.5-stop Coordinated IS',
      'Slots: CFexpress Type B + UHS-II SD'
    ]
  },

  // === Cameras: Sony ===
  {
    id: 'sony-zv-e10-ii',
    name: 'Sony ZV-E10 II',
    brand: 'Sony',
    category: 'cameras',
    categoryLabel: 'Sony • Camera',
    badge: 'Vlog Favorite',
    badgeAccent: false,
    recommended: false,
    price: 998,
    rating: '4.8',
    reviews: 134,
    image: 'assets/products/sony-zv-e10-ii.svg',
    shortDesc: '26MP APS-C Exmor R vlog camera with 4K 60p 10-bit, S-Cinetone, and NP-FZ100 battery.',
    specs: ['26MP APS-C', '4K 60p 10-Bit', 'S-Cinetone'],
    fullSpecs: [
      'Sensor: 26MP APS-C Exmor R CMOS + BIONZ XR',
      'Video: 4K 60p 10-bit 4:2:2 + Creative Looks',
      'Battery: High-capacity NP-FZ100',
      'Audio: Intelligent 3-capsule directional mic',
      'Mount: Sony E-Mount'
    ]
  },
  {
    id: 'sony-a6400',
    name: 'Sony A6400',
    brand: 'Sony',
    category: 'cameras',
    categoryLabel: 'Sony • Camera',
    badge: 'Classic Value',
    badgeAccent: false,
    recommended: false,
    price: 898,
    rating: '4.8',
    reviews: 410,
    image: 'assets/products/sony-a6400.svg',
    shortDesc: '24.2MP APS-C mirrorless with Real-time Eye AF, 11fps burst, and magnesium alloy body.',
    specs: ['24.2MP APS-C', '0.02s AF', '11fps'],
    fullSpecs: [
      'Sensor: 24.2MP APS-C Exmor CMOS',
      'Autofocus: 425-point phase/contrast Real-time Tracking',
      'Video: 4K HDR (HLG) & S-Log3',
      'Screen: 180° tiltable touch LCD',
      'EVF: 2.36M-dot XGA OLED Tru-Finder'
    ]
  },
  {
    id: 'sony-a6700',
    name: 'Sony A6700',
    brand: 'Sony',
    category: 'cameras',
    categoryLabel: 'Sony • Camera',
    badge: 'APS-C Pro',
    badgeAccent: false,
    recommended: false,
    price: 1398,
    rating: '4.9',
    reviews: 152,
    image: 'assets/products/sony-a6700.svg',
    shortDesc: '26MP APS-C flagship with dedicated AI processing unit, 5-axis IBIS, and 4K 120p.',
    specs: ['26MP APS-C', 'AI Autofocus', '4K 120p'],
    fullSpecs: [
      'Sensor: 26MP Back-Illuminated Exmor R CMOS',
      'AI Chip: Dedicated AI subject recognition processor',
      'Stabilization: 5-axis In-Body Image Stabilization',
      'Video: 4K 120p 10-bit 4:2:2 + S-Log3',
      'Ergonomics: Front dial + vari-angle LCD'
    ]
  },
  {
    id: 'sony-zv-1-ii',
    name: 'Sony ZV-1 II',
    brand: 'Sony',
    category: 'cameras',
    categoryLabel: 'Sony • Camera',
    badge: 'Ultra-Wide Vlog',
    badgeAccent: false,
    recommended: false,
    price: 898,
    rating: '4.6',
    reviews: 87,
    image: 'assets/products/sony-zv-1-ii.svg',
    shortDesc: 'Pocket 1-inch vlog camera with versatile 18-50mm f/1.8-4.0 wide zoom and Cinematic Vlog mode.',
    specs: ['1.0" Exmor RS', '18-50mm', 'Bokeh Switch'],
    fullSpecs: [
      'Sensor: 20.1MP 1.0-inch Stacked Exmor RS CMOS',
      'Lens: ZEISS Vario-Sonnar T* 18-50mm f/1.8-4.0',
      'ND Filter: Built-in 3-stop ND filter',
      'Audio: Intelligent 3-capsule mic + windscreen',
      'Weight: 292g pocket-ready chassis'
    ]
  },
  {
    id: 'sony-rx1r-iii',
    name: 'Sony RX1R III',
    brand: 'Sony',
    category: 'cameras',
    categoryLabel: 'Sony • Camera',
    badge: 'Compact Full-Frame',
    badgeAccent: true,
    recommended: false,
    price: 4498,
    rating: '4.9',
    reviews: 44,
    image: 'assets/products/sony-rx1r-iii.svg',
    shortDesc: 'Pocketable 61MP full-frame compact paired with a fixed ZEISS Sonnar T* 35mm f/2 lens.',
    specs: ['61MP Full-Frame', '35mm f/2 ZEISS', 'AI AF'],
    fullSpecs: [
      'Sensor: 61MP Full-Frame Exmor R BSI CMOS',
      'Lens: Fixed ZEISS Sonnar T* 35mm f/2 with macro ring',
      'Autofocus: Dedicated AI Processing Unit',
      'Shutter: Leaf shutter for high-speed flash sync',
      'Body: Precision-milled magnesium compact'
    ]
  },
  {
    id: 'sony-a7c-ii',
    name: 'Sony A7C II',
    brand: 'Sony',
    category: 'cameras',
    categoryLabel: 'Sony • Camera',
    badge: 'Travel Full-Frame',
    badgeAccent: false,
    recommended: false,
    price: 2198,
    rating: '4.9',
    reviews: 175,
    image: 'assets/products/sony-a7c-ii.svg',
    shortDesc: '33MP compact full-frame hybrid with 7-stop IBIS, AI subject tracking, and 4K 60p.',
    specs: ['33MP Full-Frame', '7-Stop IBIS', '514g Compact'],
    fullSpecs: [
      'Sensor: 33MP Full-Frame Exmor R CMOS',
      'Stabilization: 7.0-stop 5-axis IBIS',
      'Autofocus: 759-point AI Real-time Recognition AF',
      'Video: 4K 60p (Super 35) / 4K 30p (7K oversampled)',
      'Weight: 514g compact rangefinder-style body'
    ]
  },
  {
    id: 'sony-a7cr',
    name: 'Sony A7CR',
    brand: 'Sony',
    category: 'cameras',
    categoryLabel: 'Sony • Camera',
    badge: '61MP Compact',
    badgeAccent: false,
    recommended: false,
    price: 2998,
    rating: '4.9',
    reviews: 79,
    image: 'assets/products/sony-a7cr.svg',
    shortDesc: '61MP ultra-high-resolution sensor packed into a lightweight travel-friendly full-frame body.',
    specs: ['61MP Full-Frame', '7-Stop IBIS', 'Pixel Shift'],
    fullSpecs: [
      'Sensor: 61MP Full-Frame Exmor R BSI CMOS',
      'Resolution Mode: 240.8MP Pixel Shift Multi Shooting',
      'Stabilization: 7.0-stop 5-axis IBIS',
      'Video: 4K 60p 10-bit 4:2:2',
      'Included: Detachable grip extension GP-X2'
    ]
  },
  {
    id: 'sony-a7-iv',
    name: 'Sony A7 IV',
    brand: 'Sony',
    category: 'cameras',
    categoryLabel: 'Sony • Camera',
    badge: 'Best Seller',
    badgeAccent: true,
    recommended: true,
    price: 2498,
    rating: '4.9',
    reviews: 389,
    image: 'assets/products/sony-a7-iv.svg',
    shortDesc: 'The benchmark 33MP full-frame hybrid camera with 4K 60p 10-bit and dual CFexpress/SD slots.',
    specs: ['33MP Full-Frame', '4K 60p 10-Bit', '759 AF Points'],
    fullSpecs: [
      'Sensor: 33MP Full-Frame Exmor R CMOS',
      'Video: 4K 60p 10-bit 4:2:2 + S-Cinetone & S-Log3',
      'Autofocus: Real-time Eye AF for photo & video',
      'EVF: 3.68M-dot Quad-VGA OLED',
      'Slots: CFexpress Type A / SD + UHS-II SD'
    ]
  },
  {
    id: 'sony-a7s-iii',
    name: 'Sony A7S III',
    brand: 'Sony',
    category: 'cameras',
    categoryLabel: 'Sony • Camera',
    badge: 'Cinema Low-Light',
    badgeAccent: false,
    recommended: false,
    price: 3498,
    rating: '4.9',
    reviews: 215,
    image: 'assets/products/sony-a7s-iii.svg',
    shortDesc: 'Low-light cinema legend with 12.1MP full-frame sensor, ISO 409,600, and 4K 120p 10-bit.',
    specs: ['12.1MP Low-Light', '4K 120p 10-Bit', '15+ Stops DR'],
    fullSpecs: [
      'Sensor: 12.1MP Exmor R BSI CMOS (15+ stops dynamic range)',
      'ISO Range: Expandable up to ISO 409,600',
      'Video: 4K 120p 10-bit 4:2:2 + 16-bit RAW HDMI out',
      'EVF: 9.44M-dot QXGA OLED viewfinder',
      'Slots: Dual CFexpress Type A / UHS-II SD'
    ]
  },
  {
    id: 'sony-a7r-v',
    name: 'Sony A7R V',
    brand: 'Sony',
    category: 'cameras',
    categoryLabel: 'Sony • Camera',
    badge: 'Resolution King',
    badgeAccent: false,
    recommended: false,
    price: 3898,
    rating: '4.9',
    reviews: 147,
    image: 'assets/products/sony-a7r-v.svg',
    shortDesc: '61MP full-frame studio camera featuring 8-stop IBIS, 4-axis multi-angle LCD, and 8K video.',
    specs: ['61MP Full-Frame', '8-Stop IBIS', '8K 24p'],
    fullSpecs: [
      'Sensor: 61MP Full-Frame Exmor R CMOS',
      'Stabilization: 8.0-stop 5-axis IBIS',
      'Autofocus: Dedicated AI processing unit (pose estimation)',
      'Screen: 4-axis multi-angle 3.2" touch LCD',
      'Video: 8K 24p / 4K 60p 10-bit'
    ]
  },

  // === Cameras: Fujifilm ===
  {
    id: 'fujifilm-x-m5',
    name: 'Fujifilm X-M5',
    brand: 'Fujifilm',
    category: 'cameras',
    categoryLabel: 'Fujifilm • Camera',
    badge: 'Compact Creator',
    badgeAccent: false,
    recommended: false,
    price: 799,
    rating: '4.7',
    reviews: 76,
    image: 'assets/products/fujifilm-x-m5.svg',
    shortDesc: 'Featherweight 355g APS-C camera with Film Simulation dial and 6.2K open-gate video.',
    specs: ['26.1MP X-Trans', '6.2K Open Gate', '355g'],
    fullSpecs: [
      'Sensor: 26.1MP X-Trans CMOS 4 + X-Processor 5',
      'Video: 6.2K 30p 4:2:2 10-bit & 9:16 Short Movie mode',
      'Dials: Dedicated Film Simulation dial (20 profiles)',
      'Audio: 3 built-in directional microphones',
      'Weight: 355g compact body'
    ]
  },
  {
    id: 'fujifilm-x-t30-ii',
    name: 'Fujifilm X-T30 II',
    brand: 'Fujifilm',
    category: 'cameras',
    categoryLabel: 'Fujifilm • Camera',
    badge: 'Retro Classic',
    badgeAccent: false,
    recommended: false,
    price: 899,
    rating: '4.8',
    reviews: 192,
    image: 'assets/products/fujifilm-x-t30-ii.svg',
    shortDesc: 'Tactile analog-style dials paired with a 26.1MP X-Trans sensor and 18 Film Simulations.',
    specs: ['26.1MP X-Trans', '18 Film Sims', 'DCI 4K 30p'],
    fullSpecs: [
      'Sensor: 26.1MP APS-C X-Trans CMOS 4',
      'Controls: Mechanical shutter speed & exposure dials',
      'Burst: Up to 30fps electronic (1.25x crop) / 8fps mech',
      'Screen: 1.62M-dot tilting touchscreen',
      'Weight: 378g'
    ]
  },
  {
    id: 'fujifilm-x-s20',
    name: 'Fujifilm X-S20',
    brand: 'Fujifilm',
    category: 'cameras',
    categoryLabel: 'Fujifilm • Camera',
    badge: 'Hybrid Value',
    badgeAccent: false,
    recommended: false,
    price: 1299,
    rating: '4.9',
    reviews: 163,
    image: 'assets/products/fujifilm-x-s20.svg',
    shortDesc: 'Deep-grip 26.1MP hybrid body with 7-stop IBIS, Vlog mode, and 6.2K 30p 10-bit.',
    specs: ['26.1MP X-Trans', '7-Stop IBIS', '6.2K 10-Bit'],
    fullSpecs: [
      'Sensor: 26.1MP X-Trans CMOS 4 + X-Processor 5',
      'Stabilization: 7.0-stop 5-axis IBIS',
      'Battery: High-capacity NP-W235 (up to 750 shots)',
      'Video: 6.2K 30p 10-bit + F-Log2',
      'Audio: 3.5mm mic & headphone jacks'
    ]
  },
  {
    id: 'fujifilm-x-t50',
    name: 'Fujifilm X-T50',
    brand: 'Fujifilm',
    category: 'cameras',
    categoryLabel: 'Fujifilm • Camera',
    badge: '40MP Compact',
    badgeAccent: false,
    recommended: false,
    price: 1399,
    rating: '4.8',
    reviews: 94,
    image: 'assets/products/fujifilm-x-t50.svg',
    shortDesc: '40.2MP high-resolution X-Trans 5 HR sensor with 7-stop IBIS and Film Simulation dial.',
    specs: ['40.2MP X-Trans', '7-Stop IBIS', '6.2K 30p'],
    fullSpecs: [
      'Sensor: 40.2MP APS-C X-Trans CMOS 5 HR',
      'Stabilization: Up to 7.0-stop 5-axis IBIS',
      'Dials: Dedicated Film Simulation dial (Reala Ace)',
      'Video: 6.2K 30p & 4K 60p 10-bit',
      'Weight: 438g rounded vintage silhouette'
    ]
  },
  {
    id: 'fujifilm-x-t5',
    name: 'Fujifilm X-T5',
    brand: 'Fujifilm',
    category: 'cameras',
    categoryLabel: 'Fujifilm • Camera',
    badge: "Photographer's Pick",
    badgeAccent: true,
    recommended: true,
    price: 1699,
    rating: '4.9',
    reviews: 256,
    image: 'assets/products/fujifilm-x-t5.svg',
    shortDesc: 'Photography-first 40.2MP body with 3-way tilting LCD, 7-stop IBIS, and classic top dials.',
    specs: ['40.2MP X-Trans', '7-Stop IBIS', '1/180,000s'],
    fullSpecs: [
      'Sensor: 40.2MP X-Trans CMOS 5 HR',
      'Stabilization: 7.0-stop 5-axis IBIS',
      'Shutter: Up to 1/180,000s electronic shutter',
      'Screen: 3-way tilting 1.84M-dot LCD',
      'Slots: Dual UHS-II SD card slots'
    ]
  },
  {
    id: 'fujifilm-x-h2',
    name: 'Fujifilm X-H2',
    brand: 'Fujifilm',
    category: 'cameras',
    categoryLabel: 'Fujifilm • Camera',
    badge: '8K Studio',
    badgeAccent: false,
    recommended: false,
    price: 1999,
    rating: '4.9',
    reviews: 112,
    image: 'assets/products/fujifilm-x-h2.svg',
    shortDesc: '40.2MP flagship body delivering 8K 30p Apple ProRes internal recording and 160MP Pixel Shift.',
    specs: ['40.2MP X-Trans', '8K ProRes', 'CFexpress B'],
    fullSpecs: [
      'Sensor: 40.2MP X-Trans CMOS 5 HR',
      'Video: 8K 30p Apple ProRes 422 HQ internal',
      'Resolution: 160MP Pixel Shift Multi-Shot',
      'EVF: 5.76M-dot 120fps OLED viewfinder',
      'Slots: CFexpress Type B + UHS-II SD'
    ]
  },
  {
    id: 'fujifilm-x-h2s',
    name: 'Fujifilm X-H2S',
    brand: 'Fujifilm',
    category: 'cameras',
    categoryLabel: 'Fujifilm • Camera',
    badge: 'Stacked Speed',
    badgeAccent: false,
    recommended: false,
    price: 2499,
    rating: '4.9',
    reviews: 103,
    image: 'assets/products/fujifilm-x-h2s.svg',
    shortDesc: '26.1MP stacked BSI sensor built for 40fps blackout-free bursts and 6.2K ProRes cinema.',
    specs: ['26.1MP Stacked', '40fps No-Blackout', '4K 120p'],
    fullSpecs: [
      'Sensor: 26.1MP X-Trans CMOS 5 HS (Stacked)',
      'Burst: 40fps blackout-free electronic shutter',
      'Video: 6.2K 30p & 4K 120p ProRes + 14+ stops F-Log2',
      'Stabilization: 7.0-stop 5-axis IBIS',
      'Slots: CFexpress Type B + UHS-II SD'
    ]
  },
  {
    id: 'fujifilm-x100vi',
    name: 'Fujifilm X100VI',
    brand: 'Fujifilm',
    category: 'cameras',
    categoryLabel: 'Fujifilm • Camera',
    badge: 'Cult Icon',
    badgeAccent: true,
    recommended: true,
    price: 1599,
    rating: '4.9',
    reviews: 342,
    image: 'assets/products/fujifilm-x100vi.svg',
    shortDesc: '40.2MP fixed 23mm f/2 rangefinder-style compact now with 6-stop IBIS and 20 Film Sims.',
    specs: ['40.2MP X-Trans', '23mm f/2', '6-Stop IBIS'],
    fullSpecs: [
      'Sensor: 40.2MP X-Trans CMOS 5 HR',
      'Lens: Fujinon 23mm f/2 (35mm equiv.) + 4-stop ND filter',
      'Stabilization: 6.0-stop 5-axis IBIS',
      'Viewfinder: Hybrid Optical / 3.69M-dot OLED EVF',
      'Film Simulations: 20 modes including REALA ACE'
    ]
  },
  {
    id: 'fujifilm-gfx-100rf',
    name: 'Fujifilm GFX 100RF',
    brand: 'Fujifilm',
    category: 'cameras',
    categoryLabel: 'Fujifilm • Medium Format',
    badge: '102MP Rangefinder',
    badgeAccent: false,
    recommended: false,
    price: 4899,
    rating: '4.9',
    reviews: 38,
    image: 'assets/products/fujifilm-gfx-100rf.svg',
    shortDesc: '102MP medium-format fixed-lens rangefinder with 35mm f/4 optics and Aspect Ratio dial.',
    specs: ['102MP Medium Format', '35mm f/4', '735g'],
    fullSpecs: [
      'Sensor: 102MP 43.8×32.9mm Medium Format CMOS II',
      'Lens: Fixed Fujinon 35mm f/4 (28mm equiv.) w/ leaf shutter',
      'Controls: Dedicated Aspect Ratio dial + 4-stop ND',
      'Video: 4K 30p 10-bit 4:2:2',
      'Weight: 735g (lightest GFX ever made)'
    ]
  },
  {
    id: 'fujifilm-gfx-100s-ii',
    name: 'Fujifilm GFX 100S II',
    brand: 'Fujifilm',
    category: 'cameras',
    categoryLabel: 'Fujifilm • Medium Format',
    badge: 'Medium Format Pro',
    badgeAccent: false,
    recommended: false,
    price: 4999,
    rating: '5.0',
    reviews: 67,
    image: 'assets/products/fujifilm-gfx-100s-ii.svg',
    shortDesc: '102MP large-format studio & landscape camera with 8-stop IBIS and 400MP Pixel Shift.',
    specs: ['102MP Medium Format', '8-Stop IBIS', '16-Bit RAW'],
    fullSpecs: [
      'Sensor: 102MP GFX CMOS II (16-bit RAW)',
      'Stabilization: 8.0-stop 5-axis IBIS',
      'Resolution: 400MP Pixel Shift Multi-Shot',
      'Burst: Up to 7.0fps continuous shooting',
      'Weight: 883g weather-sealed magnesium body'
    ]
  },

  // === Accessories: Lenses ===
  {
    id: 'acc-prime-lens',
    name: 'Prime Lens',
    brand: 'Optics',
    category: 'lenses',
    categoryLabel: 'Lenses • เลนส์',
    badge: 'Fast Aperture',
    badgeAccent: true,
    recommended: true,
    price: 890,
    rating: '4.9',
    reviews: 124,
    image: 'assets/products/acc-prime-lens.svg',
    shortDesc: 'Fixed focal length lens (35mm/50mm/85mm f/1.4) for razor-sharp portraits and creamy bokeh.',
    specs: ['f/1.4 Aperture', 'Low-Light', 'Creamy Bokeh'],
    fullSpecs: [
      'Focal Options: 35mm / 50mm / 85mm fixed focal length',
      'Maximum Aperture: f/1.4 for shallow depth of field',
      'Coatings: Multi-layer nano anti-reflective glass',
      'Focus: Silent stepping/linear AF motor',
      'Build: Weather-sealed metal barrel'
    ]
  },
  {
    id: 'acc-zoom-lens',
    name: 'Zoom Lens',
    brand: 'Optics',
    category: 'lenses',
    categoryLabel: 'Lenses • เลนส์',
    badge: 'All-in-One Pro',
    badgeAccent: false,
    recommended: false,
    price: 1590,
    rating: '4.9',
    reviews: 156,
    image: 'assets/products/acc-zoom-lens.svg',
    shortDesc: '24-70mm f/2.8 constant-aperture standard zoom covering wide landscapes to tight portraits.',
    specs: ['24-70mm', 'f/2.8 Constant', 'Weather-Sealed'],
    fullSpecs: [
      'Zoom Range: 24-70mm standard focal range',
      'Aperture: Constant f/2.8 across all focal lengths',
      'Diaphragm: 11-blade circular aperture',
      'Minimum Focus: 0.21m close-up capability',
      'Filter Thread: 82mm'
    ]
  },
  {
    id: 'acc-wide-lens',
    name: 'Wide-Angle Lens',
    brand: 'Optics',
    category: 'lenses',
    categoryLabel: 'Lenses • เลนส์',
    badge: 'Landscape & Vlog',
    badgeAccent: false,
    recommended: false,
    price: 1190,
    rating: '4.8',
    reviews: 78,
    image: 'assets/products/acc-wide-lens.svg',
    shortDesc: '14-24mm f/2.8 ultra-wide rectilinear lens for architecture, astrophotography, and vlogging.',
    specs: ['14-24mm', '114° Field of View', 'Zero Distortion'],
    fullSpecs: [
      'Focal Range: 14-24mm ultra-wide angle',
      'Maximum Aperture: f/2.8 bright wide optics',
      'Elements: Dual aspherical + ED glass for edge sharpness',
      'Use Cases: Architecture, interiors, astro & travel',
      'Sealing: Dust- and moisture-resistant mount'
    ]
  },
  {
    id: 'acc-telephoto-lens',
    name: 'Telephoto Lens',
    brand: 'Optics',
    category: 'lenses',
    categoryLabel: 'Lenses • เลนส์',
    badge: 'Sports & Wildlife',
    badgeAccent: false,
    recommended: false,
    price: 2190,
    rating: '4.9',
    reviews: 91,
    image: 'assets/products/acc-telephoto-lens.svg',
    shortDesc: '70-200mm f/2.8 optical-stabilized telephoto zoom with tripod collar for distant action.',
    specs: ['70-200mm', 'f/2.8 OIS', 'Tripod Collar'],
    fullSpecs: [
      'Focal Range: 70-200mm telephoto reach',
      'Stabilization: 5.5-stop Optical Image Stabilizer',
      'AF Motors: Dual high-speed linear actuators',
      'Included: Removable Arca-compatible tripod foot',
      'Filter Size: 77mm'
    ]
  },

  // === Accessories: Stabilization & Support ===
  {
    id: 'acc-tripod',
    name: 'Tripod',
    brand: 'Support',
    category: 'stabilization',
    categoryLabel: 'Stabilization • กันสั่นและพยุงกล้อง',
    badge: 'Carbon Fiber',
    badgeAccent: true,
    recommended: true,
    price: 349,
    rating: '4.9',
    reviews: 205,
    image: 'assets/products/acc-tripod.svg',
    shortDesc: '10-layer carbon fiber travel tripod with 360° Arca-Swiss ball head and 16kg payload.',
    specs: ['1.24kg Carbon', '16kg Load', 'Arca-Swiss'],
    fullSpecs: [
      'Material: 10-layer woven carbon fiber',
      'Max Load: 16 kg (supports pro telephoto rigs)',
      'Height Range: 18 cm – 164 cm',
      'Folded Size: 41 cm carry-on friendly',
      'Head: Dual-panning Arca-Swiss ball head'
    ]
  },
  {
    id: 'acc-monopod',
    name: 'Monopod',
    brand: 'Support',
    category: 'stabilization',
    categoryLabel: 'Stabilization • กันสั่นและพยุงกล้อง',
    badge: 'Run & Gun',
    badgeAccent: false,
    recommended: false,
    price: 159,
    rating: '4.7',
    reviews: 68,
    image: 'assets/products/acc-monopod.svg',
    shortDesc: 'Lightweight 5-section carbon monopod with fluid base for sports, weddings, and events.',
    specs: ['540g Carbon', '18kg Load', 'Flip Locks'],
    fullSpecs: [
      'Sections: 5-section telescoping carbon column',
      'Max Height: 172 cm',
      'Payload: 18 kg heavy lens support',
      'Grip: Insulated foam handle + wrist strap',
      'Mount: Reversible 1/4"-20 & 3/8"-16 stud'
    ]
  },
  {
    id: 'acc-gimbal',
    name: 'Gimbal Stabilizer',
    brand: 'Support',
    category: 'stabilization',
    categoryLabel: 'Stabilization • กันสั่นและพยุงกล้อง',
    badge: 'Cinema Smooth',
    badgeAccent: false,
    recommended: false,
    price: 499,
    rating: '4.8',
    reviews: 141,
    image: 'assets/products/acc-gimbal.svg',
    shortDesc: '3-axis motorized camera gimbal with 3kg payload, Teflon-coated arms, and auto axis locks.',
    specs: ['3kg Payload', 'Auto Locks', '12hr Battery'],
    fullSpecs: [
      'Payload Capacity: Up to 3.0 kg full-frame rigs',
      'Axis Locks: Automated 3-axis fold & balance locks',
      'Control: Bluetooth wireless shutter & focus wheel',
      'Battery: 12-hour fast-charging USB-C grip',
      'Modes: Pan Follow, FPV, Sport & 360° Roll'
    ]
  },
  {
    id: 'acc-mini-tripod',
    name: 'Mini Tripod / Shooting Grip',
    brand: 'Support',
    category: 'stabilization',
    categoryLabel: 'Stabilization • กันสั่นและพยุงกล้อง',
    badge: 'Tabletop & Vlog',
    badgeAccent: false,
    recommended: false,
    price: 69,
    rating: '4.8',
    reviews: 189,
    image: 'assets/products/acc-mini-tripod.svg',
    shortDesc: 'Ergonomic handheld vlogging grip that converts instantly into a sturdy tabletop mini tripod.',
    specs: ['215g Compact', '360° Ball Head', '2-in-1 Grip'],
    fullSpecs: [
      'Design: Convertible handgrip + 3-leg tabletop stand',
      'Load Capacity: 2.5 kg mirrorless cameras',
      'Head: 360° mini ball head with 90° vertical notch',
      'Feet: Non-slip rubberized pads',
      'Length: 19 cm folded'
    ]
  },

  // === Accessories: Audio Gear ===
  {
    id: 'acc-shotgun-mic',
    name: 'Shotgun Mic',
    brand: 'Audio',
    category: 'audio',
    categoryLabel: 'Audio Gear • ระบบเสียง',
    badge: 'Broadcast Audio',
    badgeAccent: false,
    recommended: false,
    price: 199,
    rating: '4.9',
    reviews: 176,
    image: 'assets/products/acc-shotgun-mic.svg',
    shortDesc: 'Supercardioid on-camera condenser mic with Rycote shock mount, gain dial, and USB-C/3.5mm.',
    specs: ['Supercardioid', 'USB-C & 3.5mm', '40hr Battery'],
    fullSpecs: [
      'Polar Pattern: Directional supercardioid',
      'Frequency: 20 Hz – 20 kHz studio response',
      'Connectivity: 3.5mm TRS/TRRS + 24-bit USB-C',
      'Filters: 75Hz / 150Hz low-cut + safety channel',
      'Mount: Integrated Rycote Lyre cold-shoe shock mount'
    ]
  },
  {
    id: 'acc-wireless-mic',
    name: 'Wireless Lavalier Mic',
    brand: 'Audio',
    category: 'audio',
    categoryLabel: 'Audio Gear • ระบบเสียง',
    badge: 'Dual-Channel',
    badgeAccent: false,
    recommended: false,
    price: 249,
    rating: '4.9',
    reviews: 230,
    image: 'assets/products/acc-wireless-mic.svg',
    shortDesc: '2.4GHz dual-transmitter wireless mic system with 32-bit float internal recording and 250m range.',
    specs: ['250m Range', '32-Bit Float', '2x Transmitters'],
    fullSpecs: [
      'System: 2 Transmitters + 1 Camera/Phone Receiver',
      'Backup: 32-bit float onboard recording (never clips)',
      'Range: Up to 250m line-of-sight 2.4GHz digital',
      'Battery: 18 hours total with charging case',
      'Includes: Magnetic clips & furry windshields'
    ]
  },
  {
    id: 'acc-deadcat',
    name: 'Windshield / Deadcat',
    brand: 'Audio',
    category: 'audio',
    categoryLabel: 'Audio Gear • ระบบเสียง',
    badge: 'Outdoor Audio',
    badgeAccent: false,
    recommended: false,
    price: 29,
    rating: '4.7',
    reviews: 95,
    image: 'assets/products/acc-deadcat.svg',
    shortDesc: 'High-density synthetic fur windshield that eliminates wind rumble during outdoor shoots.',
    specs: ['Acoustic Fur', '-25dB Wind Cut', 'Universal Fit'],
    fullSpecs: [
      'Material: Acoustic-transparent synthetic fur + foam core',
      'Wind Reduction: Up to 25dB wind noise attenuation',
      'Compatibility: Fits standard 18–22mm shotgun mics',
      'Closure: Secure drawstring collar'
    ]
  },

  // === Accessories: Lighting ===
  {
    id: 'acc-speedlight',
    name: 'External Speedlight',
    brand: 'Lighting',
    category: 'lighting',
    categoryLabel: 'Lighting • แสงและไฟส่องสว่าง',
    badge: 'TTL + HSS',
    badgeAccent: false,
    recommended: false,
    price: 259,
    rating: '4.8',
    reviews: 112,
    image: 'assets/products/acc-speedlight.svg',
    shortDesc: '76Ws round-head TTL speedlight with 1/8000s High-Speed Sync and rechargeable Li-ion pack.',
    specs: ['76Ws Output', '1/8000s HSS', '1.5s Recycle'],
    fullSpecs: [
      'Power: 76Ws with 20–200mm zoom head',
      'Modes: TTL, Manual, 1/8000s High-Speed Sync',
      'Recycle Time: 1.5 seconds at full power',
      'Battery: 480 full-power flashes per charge',
      'Wireless: Built-in 2.4GHz radio transceiver'
    ]
  },
  {
    id: 'acc-led-light',
    name: 'Continuous LED Light',
    brand: 'Lighting',
    category: 'lighting',
    categoryLabel: 'Lighting • แสงและไฟส่องสว่าง',
    badge: 'Bi-Color 97+ CRI',
    badgeAccent: false,
    recommended: false,
    price: 189,
    rating: '4.8',
    reviews: 143,
    image: 'assets/products/acc-led-light.svg',
    shortDesc: 'Flicker-free bi-color 2700K–6500K studio LED panel with CRI 97+ and silent cooling.',
    specs: ['2700K-6500K', 'CRI 97+', 'App Control'],
    fullSpecs: [
      'Color Temp: Bi-color 2700K–6500K stepless tuning',
      'Accuracy: CRI 97+ / TLCI 98+',
      'Dimming: 0–100% flicker-free up to 120fps',
      'Power: AC adapter or dual NP-F batteries',
      'Mount: 5/8" light stand yoke + diffuser'
    ]
  },
  {
    id: 'acc-reflector',
    name: 'Reflector',
    brand: 'Lighting',
    category: 'lighting',
    categoryLabel: 'Lighting • แสงและไฟส่องสว่าง',
    badge: '5-in-1 Studio',
    badgeAccent: false,
    recommended: false,
    price: 39,
    rating: '4.7',
    reviews: 167,
    image: 'assets/products/acc-reflector.svg',
    shortDesc: '110cm collapsible 5-in-1 reflector (Silver, Gold, White, Black, Translucent) with carry pouch.',
    specs: ['110cm Diameter', '5-in-1 Surfaces', 'Collapsible'],
    fullSpecs: [
      'Surfaces: Silver, Gold, White, Black & Translucent Diffuser',
      'Size: 110 cm open / 38 cm folded',
      'Frame: High-tension spring steel rim',
      'Included: Zippered carry bag'
    ]
  },

  // === Accessories: Lens Filters ===
  {
    id: 'acc-uv-filter',
    name: 'Filter UV / Clear',
    brand: 'Filters',
    category: 'filters',
    categoryLabel: 'Filters • ฟิลเตอร์หน้าเลนส์',
    badge: 'Lens Armor',
    badgeAccent: false,
    recommended: false,
    price: 49,
    rating: '4.8',
    reviews: 218,
    image: 'assets/products/acc-uv-filter.svg',
    shortDesc: 'Japanese AGC optical glass multi-coated UV/Clear filter protecting front elements without color cast.',
    specs: ['99.6% Trans.', '28-Layer Coat', 'Ultra-Slim'],
    fullSpecs: [
      'Glass: High-purity Japanese AGC optical glass',
      'Coatings: 28-layer hydrophobic & scratch-resistant nano coat',
      'Frame: 3.3mm ultra-slim CNC aluminum ring',
      'Sizes Available: 58mm / 67mm / 77mm / 82mm'
    ]
  },
  {
    id: 'acc-nd-filter',
    name: 'Filters ND (Neutral Density)',
    brand: 'Filters',
    category: 'filters',
    categoryLabel: 'Filters • ฟิลเตอร์หน้าเลนส์',
    badge: 'ND2–ND400',
    badgeAccent: false,
    recommended: false,
    price: 89,
    rating: '4.8',
    reviews: 132,
    image: 'assets/products/acc-nd-filter.svg',
    shortDesc: 'True-color Variable ND (1–9 stops) with hard stops for 180° shutter video in bright daylight.',
    specs: ['1–9 Stops', 'No X-Cross', 'True Color'],
    fullSpecs: [
      'Range: Variable ND2 to ND400 (1 to 9 stops)',
      'Design: Hard mechanical stops prevent X-cross artifacts',
      'Color Neutrality: Zero green/magenta shift',
      'Coating: Water- and oil-repellent nano coating'
    ]
  },
  {
    id: 'acc-cpl-filter',
    name: 'Filters CPL (Circular Polarizer)',
    brand: 'Filters',
    category: 'filters',
    categoryLabel: 'Filters • ฟิลเตอร์หน้าเลนส์',
    badge: 'Glare Control',
    badgeAccent: false,
    recommended: false,
    price: 79,
    rating: '4.9',
    reviews: 109,
    image: 'assets/products/acc-cpl-filter.svg',
    shortDesc: 'Rotating circular polarizer that cuts reflections off water and glass while deepening sky contrast.',
    specs: ['99.9% Polarize', 'Rotating Ring', 'Anti-Glare'],
    fullSpecs: [
      'Effect: Eliminates non-metallic glare & boosts saturation',
      'Glass: Multi-coated high-definition optical glass',
      'Ring: Knurled rotating aluminum bezel',
      'Sizes Available: 58mm / 67mm / 77mm / 82mm'
    ]
  },

  // === Accessories: Power & Storage ===
  {
    id: 'acc-memory-card',
    name: 'Memory Card',
    brand: 'Power & Storage',
    category: 'power',
    categoryLabel: 'Power & Storage • พลังงานและหน่วยความจำ',
    badge: 'V90 300MB/s',
    badgeAccent: false,
    recommended: false,
    price: 129,
    rating: '4.9',
    reviews: 274,
    image: 'assets/products/acc-memory-card.svg',
    shortDesc: '128GB UHS-II V90 SDXC card rated for 300MB/s read and 8K/4K 120p high-bitrate video.',
    specs: ['128GB UHS-II', 'V90 300MB/s', 'Shockproof'],
    fullSpecs: [
      'Capacity: 128GB SDXC UHS-II',
      'Speed: Up to 300MB/s read, 260MB/s write',
      'Video Class: V90 guaranteed minimum 90MB/s write',
      'Durability: Waterproof, X-ray proof & temperature resistant'
    ]
  },
  {
    id: 'acc-battery-charger',
    name: 'Spare Batteries & Charger',
    brand: 'Power & Storage',
    category: 'power',
    categoryLabel: 'Power & Storage • พลังงานและหน่วยความจำ',
    badge: 'Dual USB-C',
    badgeAccent: false,
    recommended: false,
    price: 89,
    rating: '4.8',
    reviews: 188,
    image: 'assets/products/acc-battery-charger.svg',
    shortDesc: 'Two high-capacity Li-ion batteries plus a dual-bay USB-C PD fast charger with LCD status.',
    specs: ['2x Batteries', 'USB-C PD', 'LCD Meter'],
    fullSpecs: [
      'Included: 2x 2280mAh decoded Li-ion batteries + Dual Charger',
      'Input: USB-C Power Delivery fast charging',
      'Display: Backlit LCD percentage & voltage readout',
      'Safety: Overcharge, thermal & short-circuit protection'
    ]
  },
  {
    id: 'acc-dummy-battery',
    name: 'Dummy Battery',
    brand: 'Power & Storage',
    category: 'power',
    categoryLabel: 'Power & Storage • พลังงานและหน่วยความจำ',
    badge: 'Continuous Power',
    badgeAccent: false,
    recommended: false,
    price: 45,
    rating: '4.7',
    reviews: 83,
    image: 'assets/products/acc-dummy-battery.svg',
    shortDesc: 'USB-C PD regulated DC coupler for non-stop livestreaming, podcasts, and studio timelapses.',
    specs: ['USB-C PD', 'Zero Overheat', '2m Cable'],
    fullSpecs: [
      'Power Source: Regulated USB-C PD (9V/12V) or V-Mount D-Tap',
      'Cable Length: 2.0m braided flexible cord',
      'Protection: Built-in voltage regulator & surge guard',
      'Ideal For: Live streaming, studio tethering & long interviews'
    ]
  },

  // === Accessories: Carrying & Maintenance ===
  {
    id: 'acc-camera-bag',
    name: 'Camera Bag',
    brand: 'Carrying & Care',
    category: 'carrying',
    categoryLabel: 'Carrying & Care • การพกพาและดูแลรักษา',
    badge: 'Weatherproof',
    badgeAccent: false,
    recommended: false,
    price: 179,
    rating: '4.9',
    reviews: 196,
    image: 'assets/products/acc-camera-bag.svg',
    shortDesc: '18L weather-sealed sling/backpack with customizable padded dividers and 16" laptop sleeve.',
    specs: ['18L Capacity', 'Waterproof Zip', '16" Laptop'],
    fullSpecs: [
      'Capacity: 1 camera body + 3 lenses + tripod side carry',
      'Exterior: 900D recycled weatherproof ripstop nylon',
      'Access: Quick side-access hatch + magnetic latches',
      'Tech Pocket: Suspended 16-inch laptop compartment'
    ]
  },
  {
    id: 'acc-camera-strap',
    name: 'Camera Strap',
    brand: 'Carrying & Care',
    category: 'carrying',
    categoryLabel: 'Carrying & Care • การพกพาและดูแลรักษา',
    badge: 'Quick-Release',
    badgeAccent: false,
    recommended: false,
    price: 59,
    rating: '4.9',
    reviews: 261,
    image: 'assets/products/acc-camera-strap.svg',
    shortDesc: 'Seatbelt-weave crossbody strap with 90kg-rated quick-release anchors and one-hand adjuster.',
    specs: ['90kg Anchors', 'Quick Adjust', 'Crossbody'],
    fullSpecs: [
      'Anchors: Dyneema-core quick-release links (90kg rated)',
      'Adjusters: Dual anodized aluminum quick-slide buckles',
      'Webbing: Smooth 32mm nylon seatbelt weave',
      'Length: 99 cm – 145 cm adjustable'
    ]
  },
  {
    id: 'acc-cleaning-kit',
    name: 'Cleaning Kit',
    brand: 'Carrying & Care',
    category: 'carrying',
    categoryLabel: 'Carrying & Care • การพกพาและดูแลรักษา',
    badge: 'Sensor & Lens',
    badgeAccent: false,
    recommended: false,
    price: 35,
    rating: '4.8',
    reviews: 310,
    image: 'assets/products/acc-cleaning-kit.svg',
    shortDesc: 'Complete optical maintenance kit with silicone air blower, lens pen, swabs, and microfiber.',
    specs: ['Air Blower', 'Sensor Swabs', 'Alcohol-Free'],
    fullSpecs: [
      'Includes: One-way valve air blower, dual-tip lens pen',
      'Solution: 30ml alcohol-free anti-static optical cleaner',
      'Swabs: 6x vacuum-sealed full-frame sensor swabs',
      'Cloths: 4x ultra-fine washable microfiber cloths'
    ]
  },
  {
    id: 'acc-dry-cabinet',
    name: 'Dry Cabinet',
    brand: 'Carrying & Care',
    category: 'carrying',
    categoryLabel: 'Carrying & Care • การพกพาและดูแลรักษา',
    badge: 'Fungus Shield',
    badgeAccent: false,
    recommended: false,
    price: 219,
    rating: '4.9',
    reviews: 128,
    image: 'assets/products/acc-dry-cabinet.svg',
    shortDesc: '50L digital thermoelectric dry cabinet maintaining 35–55% RH to protect lenses from fungus.',
    specs: ['50L Capacity', '25–60% RH', 'Silent 5W'],
    fullSpecs: [
      'Volume: 50L (holds 2–3 bodies + 6–8 lenses)',
      'Control: Digital LED hygrometer (25%–60% RH)',
      'Cooling: Silent TE Peltier dehumidification (5W)',
      'Interior: 3 adjustable sliding shelves + foam pad + LED light'
    ]
  }
];

const BUNDLE_ITEM = {
  id: 'creator-bundle-kit',
  name: 'Canon EOS R6 Mark II Creator Bundle (4-Piece)',
  category: 'cameras',
  price: 4190,
  image: 'assets/products/canon-eos-r6-ii.svg'
};

function formatProductId(num) {
  return `PID${String(num).padStart(5, '0')}`;
}

PRODUCTS.forEach((product, index) => {
  product.productId = formatProductId(index + 1);
});
BUNDLE_ITEM.productId = formatProductId(PRODUCTS.length + 1);

const CART_STORAGE_KEY = 'lumen_optics_cart';
const NAV_TRANSITION_KEY = 'lumen_nav_transition';
const VALID_CATEGORIES = [
  'all',
  'cameras',
  'lenses',
  'stabilization',
  'audio',
  'lighting',
  'filters',
  'power',
  'carrying'
];

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

// State
let activeCategory = 'all';
let searchQuery = '';
let sortMode = 'featured';
let cart = loadCart();
let skeletonTimer = null;

// DOM Elements
const productGrid = document.getElementById('productGrid');
const emptyState = document.getElementById('emptyState');
const filterPills = document.querySelectorAll('.filter-pill');
const sortSelect = document.getElementById('sortSelect');
const catalogCountEl = document.getElementById('catalogCount');
const searchToggle = document.getElementById('searchToggle');
const searchDrawer = document.getElementById('searchDrawer');
const searchInput = document.getElementById('searchInput');
const searchClearBtn = document.getElementById('searchClearBtn');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

const cartOpenBtn = document.getElementById('cartOpenBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartDrawer = document.getElementById('cartDrawer');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const checkoutBtn = document.getElementById('checkoutBtn');

const quickViewModal = document.getElementById('quickViewModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalBody = document.getElementById('modalBody');
const heroQuickViewBtn = document.getElementById('heroQuickViewBtn');
const addBundleBtn = document.getElementById('addBundleBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.querySelector('.main-nav');
const newsletterForm = document.getElementById('newsletterForm');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function formatPrice(amount) {
  return '$' + amount.toLocaleString('en-US');
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function renderSkeletonGrid(count = 6) {
  if (!productGrid) return;
  if (emptyState) emptyState.hidden = true;
  if (catalogCountEl) catalogCountEl.textContent = 'Loading products...';

  const cardMarkup = `
    <div class="skeleton-card" aria-hidden="true">
      <div class="skeleton-shimmer skeleton-media"></div>
      <div class="skeleton-body">
        <div class="skeleton-meta-row">
          <div class="skeleton-shimmer skeleton-line skeleton-cat"></div>
          <div class="skeleton-shimmer skeleton-line skeleton-rating"></div>
        </div>
        <div class="skeleton-shimmer skeleton-line skeleton-title"></div>
        <div class="skeleton-shimmer skeleton-line skeleton-desc-1"></div>
        <div class="skeleton-shimmer skeleton-line skeleton-desc-2"></div>
        <div class="skeleton-chips">
          <div class="skeleton-shimmer skeleton-chip"></div>
          <div class="skeleton-shimmer skeleton-chip"></div>
          <div class="skeleton-shimmer skeleton-chip"></div>
        </div>
        <div class="skeleton-footer">
          <div class="skeleton-shimmer skeleton-line skeleton-price"></div>
          <div class="skeleton-shimmer skeleton-btn"></div>
        </div>
      </div>
    </div>
  `;

  productGrid.setAttribute('aria-busy', 'true');
  productGrid.innerHTML = Array.from({ length: count }, () => cardMarkup).join('');
}

function renderProducts(animateReveal = false) {
  if (!productGrid) return;
  productGrid.removeAttribute('aria-busy');

  const isProductsPage = document.body.dataset.page === 'products';
  const query = searchQuery.trim().toLowerCase();

  let filtered = PRODUCTS.filter((item) => {
    // On the home page (when not searching), show curated recommended items
    if (!isProductsPage && !query && !item.recommended) {
      return false;
    }
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      !query ||
      (item.productId && item.productId.toLowerCase().includes(query)) ||
      item.name.toLowerCase().includes(query) ||
      item.brand.toLowerCase().includes(query) ||
      item.shortDesc.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query) ||
      item.specs.some((s) => s.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  if (sortMode === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortMode === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  if (catalogCountEl) {
    catalogCountEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'product' : 'products'}`;
  }

  if (filtered.length === 0) {
    productGrid.innerHTML = '';
    if (emptyState) emptyState.hidden = false;
    return;
  }

  if (emptyState) emptyState.hidden = true;
  productGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card${animateReveal ? ' is-entering' : ''}" data-id="${product.id}">
        <div class="product-media" data-quick-view="${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <span class="product-badge ${product.badgeAccent ? 'badge-accent' : ''}">${product.badge}</span>
          <span class="product-id-tag">${product.productId}</span>
          <span class="quick-inspect-chip">Quick Inspect</span>
        </div>
        <div class="product-body">
          <div class="product-meta-row">
            <span class="product-category">${product.categoryLabel}</span>
            <span class="product-rating">★ ${product.rating} (${product.reviews})</span>
          </div>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.shortDesc}</p>
          <div class="product-specs">
            ${product.specs.map((spec) => `<span class="spec-chip">${spec}</span>`).join('')}
          </div>
          <div class="product-footer">
            <span class="product-price">${formatPrice(product.price)}</span>
            <button class="add-to-cart-btn" data-add-cart="${product.id}">Add to Bag</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function renderWithSkeleton(durationMs = 460) {
  if (!productGrid) return;
  clearTimeout(skeletonTimer);
  renderSkeletonGrid(6);
  skeletonTimer = setTimeout(() => {
    renderProducts(true);
  }, durationMs);
}

function setCategory(category) {
  activeCategory = category;
  filterPills.forEach((pill) => {
    const isMatch = pill.dataset.category === category;
    pill.classList.toggle('active', isMatch);
    pill.setAttribute('aria-selected', String(isMatch));
  });
  renderProducts();
}

function addToCart(productObj) {
  const existing = cart.find((entry) => entry.id === productObj.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...productObj, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`Added ${productObj.name} to bag`);
}

function updateCartQty(id, delta) {
  const entry = cart.find((item) => item.id === id);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    cart = cart.filter((item) => item.id !== id);
  }
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = String(totalCount);
  cartSubtotalEl.textContent = formatPrice(subtotal);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Your gear bag is empty. Explore our cameras and accessories to get started.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
        <div>
          <h4 class="cart-item-title">${item.name}</h4>
          <span class="cart-item-price">${formatPrice(item.price)}</span>
          <div class="cart-qty">
            <button class="qty-btn" data-qty-minus="${item.id}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-qty-plus="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="remove-btn" data-remove="${item.id}">Remove</button>
      </div>
    `
    )
    .join('');
}

function openCart() {
  cartBackdrop.hidden = false;
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  cartBackdrop.hidden = true;
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  modalBody.innerHTML = `
    <div class="modal-visual">
      <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="modal-details">
      <span class="modal-product-id">${product.productId}</span>
      <span class="section-eyebrow">${product.categoryLabel} • ★ ${product.rating} (${product.reviews} reviews)</span>
      <h2 id="modalTitle">${product.name}</h2>
      <div class="modal-price">${formatPrice(product.price)}</div>
      <p class="modal-desc">${product.shortDesc}</p>
      <ul class="modal-specs-list">
        ${product.fullSpecs.map((spec) => `<li>${spec}</li>`).join('')}
      </ul>
      <button class="btn btn-primary btn-full" id="modalAddBtn">Add to Bag — ${formatPrice(product.price)}</button>
    </div>
  `;

  document.getElementById('modalAddBtn').addEventListener('click', () => {
    addToCart(product);
    closeQuickView();
    openCart();
  });

  quickViewModal.hidden = false;
}

function closeQuickView() {
  quickViewModal.hidden = true;
}

// Event Listeners
filterPills.forEach((pill) => {
  pill.addEventListener('click', () => setCategory(pill.dataset.category));
});

if (sortSelect) {
  sortSelect.addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderProducts();
  });
}

if (searchToggle && searchDrawer && searchInput) {
  searchToggle.addEventListener('click', () => {
    const isHidden = searchDrawer.hidden;
    searchDrawer.hidden = !isHidden;
    if (isHidden) {
      searchInput.focus();
    }
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });
}

if (searchClearBtn && searchInput) {
  searchClearBtn.addEventListener('click', () => {
    searchQuery = '';
    searchInput.value = '';
    renderProducts();
  });
}

if (resetFiltersBtn) {
  resetFiltersBtn.addEventListener('click', () => {
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    setCategory('all');
  });
}

if (productGrid) {
  productGrid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      const product = PRODUCTS.find((p) => p.id === addBtn.dataset.addCart);
      if (product) addToCart(product);
      return;
    }

    const quickViewTrigger = e.target.closest('[data-quick-view]');
    if (quickViewTrigger) {
      openQuickView(quickViewTrigger.dataset.quickView);
    }
  });
}

cartItemsEl.addEventListener('click', (e) => {
  const minus = e.target.closest('[data-qty-minus]');
  if (minus) return updateCartQty(minus.dataset.qtyMinus, -1);

  const plus = e.target.closest('[data-qty-plus]');
  if (plus) return updateCartQty(plus.dataset.qtyPlus, 1);

  const remove = e.target.closest('[data-remove]');
  if (remove) return removeFromCart(remove.dataset.remove);
});

cartOpenBtn.addEventListener('click', openCart);
cartCloseBtn.addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeQuickView);
}
if (quickViewModal) {
  quickViewModal.addEventListener('click', (e) => {
    if (e.target === quickViewModal) closeQuickView();
  });
}

if (heroQuickViewBtn) {
  heroQuickViewBtn.addEventListener('click', () => openQuickView('canon-eos-r5-ii'));
}

if (addBundleBtn) {
  addBundleBtn.addEventListener('click', () => {
    addToCart(BUNDLE_ITEM);
    openCart();
  });
}

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('Your gear bag is empty');
    return;
  }
  const session = loadSession();
  if (!session) {
    closeCart();
    openAuthModal('login');
    showToast('Please sign in or create an account to checkout');
    return;
  }
  closeCart();
  openPaymentModal();
});

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    if (input && input.value) {
      showToast('Subscribed to Lumen Optics Field Notes');
      input.value = '';
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCart();
    closeQuickView();
    closeAuthModal();
    closePaymentModal();
    closeAccountDropdown();
  }
});

/* ==========================================================================
   Register / Login System (localStorage persistence across pages)
   ========================================================================== */

const USERS_STORAGE_KEY = 'lumen_optics_users';
const SESSION_STORAGE_KEY = 'lumen_optics_session';
const USER_SEQ_STORAGE_KEY = 'lumen_optics_user_seq';

// Deployed Google Apps Script Web App URL:
const GOOGLE_SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbxLuD_DcSjtgwsLEsf3S_V26YI7MOqUTO-QJ-7NsVyDaxMJjHdJYI29vCrYqxIWFh-7/exec';

function syncUserToGoogleSheets(action, user) {
  if (
    !user ||
    !GOOGLE_SHEETS_WEBAPP_URL ||
    GOOGLE_SHEETS_WEBAPP_URL.includes('YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL')
  ) {
    return;
  }

  const payload = {
    action,
    userId: user.userId || '',
    firstName: user.firstName || '',
    surname: user.surname || '',
    name: user.name || '',
    email: user.email || '',
    gender: user.gender || '',
    dob: user.dob || '',
    age: user.age || '',
    phone: user.phone || '',
    address: user.address || '',
    timestamp: new Date().toISOString()
  };

  try {
    fetch(GOOGLE_SHEETS_WEBAPP_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(() => {});
  } catch {
    // Keep localStorage flow working even if offline or blocked
  }
}

/* ==========================================================================
   Payment & Checkout System (QR Code, PromPay, Mobile Banking, COD)
   ========================================================================== */

const ORDERS_STORAGE_KEY = 'lumen_optics_orders';
const SHIPPING_THRESHOLD = 250;
const STANDARD_SHIPPING_FEE = 15;

const PAYMENT_METHODS = {
  qr_code: {
    id: 'qr_code',
    label: 'QR Code',
    subtitle: 'Scan & pay with any Thai QR or e-wallet app',
    badge: 'Instant'
  },
  prompay: {
    id: 'prompay',
    label: 'PromPay',
    subtitle: 'Transfer via PromptPay ID 02-118-9942',
    badge: 'Zero Fee'
  },
  mobile_banking: {
    id: 'mobile_banking',
    label: 'Mobile Banking',
    subtitle: 'Direct transfer via KBank, SCB, BBL, Krungsri & more',
    badge: 'Bank App'
  },
  cash_on_delivery: {
    id: 'cash_on_delivery',
    label: 'Cash on Delivery',
    subtitle: 'Pay cash or scan when your courier arrives',
    badge: 'COD'
  }
};

const MOBILE_BANKS = [
  'Kasikornbank (KBank)',
  'Siam Commercial Bank (SCB)',
  'Bangkok Bank (BBL)',
  'Krungsri (BAY)',
  'Krungthai Bank (KTB)',
  'TTB (TMBThanachart)'
];

let selectedPaymentMethod = 'qr_code';
let currentPaymentRef = '';

function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage errors
  }
}

function generateOrderId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${y}${m}${d}-${rand}`;
}

function calculateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const shipping = subtotal > SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
    itemCount
  };
}

/**
 * Send completed order and payment record to Google Sheets ("Order History" tab).
 */
function syncOrderToGoogleSheets(order) {
  if (
    !order ||
    !GOOGLE_SHEETS_WEBAPP_URL ||
    GOOGLE_SHEETS_WEBAPP_URL.includes('YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL')
  ) {
    return;
  }

  const payload = {
    action: 'createOrder',
    sheet: 'Order history',
    orderId: order.orderId,
    timestamp: order.timestamp,
    userId: order.userId || '',
    customerName: order.customerName || '',
    email: order.email || '',
    phone: order.phone || '',
    address: order.address || '',
    items: order.items || [],
    itemCount: order.itemCount || 0,
    subtotal: order.subtotal || 0,
    shipping: order.shipping || 0,
    total: order.total || 0,
    paymentMethod: order.paymentMethod || '',
    paymentDetails: order.paymentDetails || '',
    paymentStatus: order.paymentStatus || '',
    orderStatus: order.orderStatus || 'Placed'
  };

  try {
    fetch(GOOGLE_SHEETS_WEBAPP_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(() => {});
  } catch {
    // Keep local order flow working even if offline or blocked
  }
}

function buildQrSvgMarkup(seedText) {
  // Deterministic 11x11 visual QR pattern with 3 corner finder squares
  const size = 11;
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const cells = [];
  const isFinder = (r, c) =>
    (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      let filled = false;
      if (isFinder(r, c)) {
        const lr = r >= size - 3 ? r - (size - 3) : r;
        const lc = c >= size - 3 ? c - (size - 3) : c;
        filled = lr === 0 || lr === 2 || lc === 0 || lc === 2 || (lr === 1 && lc === 1);
      } else {
        hash ^= (r * 31 + c * 17) & 0xff;
        hash = Math.imul(hash, 16777619);
        filled = (hash >>> 0) % 2 === 0;
      }
      if (filled) {
        cells.push(`<rect x="${c + 1}" y="${r + 1}" width="0.9" height="0.9" rx="0.12" fill="currentColor" />`);
      }
    }
  }

  return `
    <svg class="payment-qr-svg" viewBox="0 0 ${size + 2} ${size + 2}" width="132" height="132" role="img" aria-label="Payment QR Code">
      <rect x="0" y="0" width="${size + 2}" height="${size + 2}" rx="0.6" fill="#ffffff" />
      ${cells.join('')}
    </svg>
  `;
}

function ensurePaymentModal() {
  let modal = document.getElementById('paymentModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.id = 'paymentModal';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'paymentModalTitle');

  modal.innerHTML = `
    <div class="modal-card payment-modal-card">
      <button class="icon-btn modal-close" id="paymentCloseBtn" aria-label="Close checkout">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>

      <div id="paymentCheckoutView">
        <div class="payment-header">
          <span class="section-eyebrow">SECURE CHECKOUT</span>
          <h2 id="paymentModalTitle">Complete Your Order</h2>
        </div>

        <div class="auth-error" id="paymentError" role="alert" hidden></div>

        <form id="paymentForm" class="payment-layout" novalidate>
          <div class="payment-main-col">
            <div class="payment-section">
              <h3>1. Contact &amp; Shipping Details</h3>
              <div class="payment-fields-grid">
                <div class="form-field">
                  <label for="payCustomerName">Full Name</label>
                  <input type="text" id="payCustomerName" readonly />
                </div>
                <div class="form-field">
                  <label for="payPhone">Phone Number</label>
                  <input type="tel" id="payPhone" placeholder="e.g. 081-234-5678" required />
                </div>
              </div>
              <div class="form-field">
                <label for="payAddress">Shipping Address</label>
                <textarea id="payAddress" rows="2" placeholder="Street, district, city, postal code" required></textarea>
              </div>
            </div>

            <div class="payment-section">
              <h3>2. Select Payment Method</h3>
              <div class="payment-methods-grid" id="paymentMethodGrid" role="radiogroup" aria-label="Payment method">
                ${Object.values(PAYMENT_METHODS)
                  .map(
                    (m) => `
                  <label class="payment-method-card" data-payment-card="${m.id}">
                    <input type="radio" name="paymentMethod" value="${m.id}" ${m.id === 'qr_code' ? 'checked' : ''} />
                    <div class="payment-method-top">
                      <strong>${m.label}</strong>
                      <span class="payment-method-badge">${m.badge}</span>
                    </div>
                    <span class="payment-method-sub">${m.subtitle}</span>
                  </label>
                `
                  )
                  .join('')}
              </div>

              <div class="payment-method-panel" id="paymentMethodPanel">
                <!-- Populated dynamically based on selected payment method -->
              </div>
            </div>
          </div>

          <aside class="payment-summary-col">
            <div class="payment-summary-box">
              <h3>Order Summary</h3>
              <div class="payment-items-list" id="paymentItemsList"></div>
              <div class="payment-totals">
                <div class="payment-total-row">
                  <span>Subtotal</span>
                  <span id="paySubtotal">$0</span>
                </div>
                <div class="payment-total-row">
                  <span>Insured Shipping</span>
                  <span id="payShipping">$0</span>
                </div>
                <div class="payment-total-row payment-total-grand">
                  <span>Total</span>
                  <strong id="payTotal">$0</strong>
                </div>
              </div>
              <button type="submit" class="btn btn-primary btn-full" id="confirmPaymentBtn">Confirm &amp; Place Order</button>
              <p class="payment-sync-note">Order details are recorded to your Order History.</p>
            </div>
          </aside>
        </form>
      </div>

      <div id="paymentSuccessView" class="payment-success-view" hidden>
        <div class="payment-success-icon" aria-hidden="true">✓</div>
        <span class="section-eyebrow">ORDER CONFIRMED</span>
        <h2>Thank You for Your Order</h2>
        <p class="payment-success-sub">Your order has been placed and sent to our Order History system.</p>
        <div class="payment-receipt" id="paymentReceipt"></div>
        <button type="button" class="btn btn-primary" id="paymentDoneBtn">Back to Store</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closePaymentModal();
  });
  document.getElementById('paymentCloseBtn').addEventListener('click', closePaymentModal);
  document.getElementById('paymentDoneBtn').addEventListener('click', closePaymentModal);

  const methodGrid = document.getElementById('paymentMethodGrid');
  methodGrid.addEventListener('change', (e) => {
    if (e.target.name === 'paymentMethod') {
      selectedPaymentMethod = e.target.value;
      updatePaymentMethodCards();
      renderPaymentMethodPanel();
    }
  });

  document.getElementById('paymentForm').addEventListener('submit', handlePaymentSubmit);

  return modal;
}

function updatePaymentMethodCards() {
  document.querySelectorAll('[data-payment-card]').forEach((card) => {
    card.classList.toggle('active', card.dataset.paymentCard === selectedPaymentMethod);
  });
}

function renderPaymentMethodPanel() {
  const panel = document.getElementById('paymentMethodPanel');
  if (!panel) return;
  const { total } = calculateCartTotals();

  if (selectedPaymentMethod === 'qr_code') {
    panel.innerHTML = `
      <div class="payment-detail-box payment-qr-box">
        ${buildQrSvgMarkup(currentPaymentRef)}
        <div class="payment-qr-info">
          <strong>Lumen Optics Studio — Thai QR Payment</strong>
          <p>Scan this QR code with any supported banking or e-wallet app to pay <strong>${formatPrice(total)}</strong>.</p>
          <span class="payment-ref-chip">Ref: ${currentPaymentRef}</span>
          <div class="form-field payment-inline-field">
            <label for="payTxRef">Transfer Reference (Optional)</label>
            <input type="text" id="payTxRef" placeholder="Last 4 digits or slip ref" />
          </div>
        </div>
      </div>
    `;
  } else if (selectedPaymentMethod === 'prompay') {
    panel.innerHTML = `
      <div class="payment-detail-box payment-qr-box">
        ${buildQrSvgMarkup(`PROMPAY-${currentPaymentRef}`)}
        <div class="payment-qr-info">
          <strong>PromPay (PromptPay)</strong>
          <p>Transfer <strong>${formatPrice(total)}</strong> to PromptPay ID <code>02-118-9942</code> (Lumen Optics Co., Ltd.).</p>
          <span class="payment-ref-chip">Ref: ${currentPaymentRef}</span>
          <div class="form-field payment-inline-field">
            <label for="payTxRef">PromptPay Slip / Reference (Optional)</label>
            <input type="text" id="payTxRef" placeholder="e.g. PP-94821" />
          </div>
        </div>
      </div>
    `;
  } else if (selectedPaymentMethod === 'mobile_banking') {
    panel.innerHTML = `
      <div class="payment-detail-box">
        <div class="payment-fields-grid">
          <div class="form-field">
            <label for="payBankSelect">Select Bank App</label>
            <select id="payBankSelect" required>
              <option value="">Choose your bank...</option>
              ${MOBILE_BANKS.map((bank) => `<option value="${bank}">${bank}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="payTxRef">Transfer Reference (Optional)</label>
            <input type="text" id="payTxRef" placeholder="e.g. MB-204918" />
          </div>
        </div>
        <p class="payment-bank-account">
          Destination Account: <strong>Lumen Optics Co., Ltd.</strong> — <code>748-2-91045-8</code> (Amount: <strong>${formatPrice(total)}</strong>)
        </p>
      </div>
    `;
  } else {
    panel.innerHTML = `
      <div class="payment-detail-box">
        <strong>Cash on Delivery (COD)</strong>
        <p>Pay <strong>${formatPrice(total)}</strong> in cash or mobile scan directly to the courier upon delivery. No extra COD surcharge.</p>
        <span class="payment-ref-chip">COD Ref: ${currentPaymentRef}</span>
      </div>
    `;
  }
}

function showPaymentError(msg) {
  const errEl = document.getElementById('paymentError');
  if (!errEl) return;
  errEl.textContent = msg;
  errEl.hidden = false;
}

function clearPaymentError() {
  const errEl = document.getElementById('paymentError');
  if (!errEl) return;
  errEl.textContent = '';
  errEl.hidden = true;
}

function openPaymentModal() {
  const session = loadSession();
  if (!session || cart.length === 0) return;

  const modal = ensurePaymentModal();
  const users = loadUsers();
  const userRecord = users.find((u) => u.email === session.email) || {};

  currentPaymentRef = `LO-${Math.floor(100000 + Math.random() * 900000)}`;
  selectedPaymentMethod = 'qr_code';

  document.getElementById('paymentCheckoutView').hidden = false;
  document.getElementById('paymentSuccessView').hidden = true;
  clearPaymentError();

  document.getElementById('payCustomerName').value = session.name || userRecord.name || '';
  document.getElementById('payPhone').value = userRecord.phone || '';
  document.getElementById('payAddress').value = userRecord.address || '';

  const defaultRadio = modal.querySelector('input[name="paymentMethod"][value="qr_code"]');
  if (defaultRadio) defaultRadio.checked = true;
  updatePaymentMethodCards();
  renderPaymentMethodPanel();

  const { subtotal, shipping, total } = calculateCartTotals();
  document.getElementById('paymentItemsList').innerHTML = cart
    .map(
      (item) => `
      <div class="payment-summary-item">
        <div>
          <strong>${item.name}</strong>
          <span>Qty ${item.qty} × ${formatPrice(item.price)}</span>
        </div>
        <span>${formatPrice(item.price * item.qty)}</span>
      </div>
    `
    )
    .join('');

  document.getElementById('paySubtotal').textContent = formatPrice(subtotal);
  document.getElementById('payShipping').textContent = shipping === 0 ? 'FREE' : formatPrice(shipping);
  document.getElementById('payTotal').textContent = formatPrice(total);

  modal.hidden = false;
}

function closePaymentModal() {
  const modal = document.getElementById('paymentModal');
  if (modal) modal.hidden = true;
}

function handlePaymentSubmit(e) {
  e.preventDefault();
  clearPaymentError();

  const session = loadSession();
  if (!session || cart.length === 0) {
    closePaymentModal();
    return;
  }

  const phone = document.getElementById('payPhone').value.trim();
  const address = document.getElementById('payAddress').value.trim();
  if (!phone) {
    showPaymentError('Please enter a contact phone number for delivery.');
    return;
  }
  if (!address) {
    showPaymentError('Please enter your shipping address.');
    return;
  }

  const methodInfo = PAYMENT_METHODS[selectedPaymentMethod] || PAYMENT_METHODS.qr_code;
  const txRefInput = document.getElementById('payTxRef');
  const txRef = txRefInput ? txRefInput.value.trim() : '';

  let paymentDetails = `Ref: ${currentPaymentRef}`;
  if (selectedPaymentMethod === 'mobile_banking') {
    const bankSelect = document.getElementById('payBankSelect');
    const selectedBank = bankSelect ? bankSelect.value : '';
    if (!selectedBank) {
      showPaymentError('Please select a bank for Mobile Banking payment.');
      return;
    }
    paymentDetails = txRef ? `${selectedBank} (Ref: ${txRef})` : `${selectedBank} (Ref: ${currentPaymentRef})`;
  } else if (selectedPaymentMethod === 'prompay') {
    paymentDetails = txRef ? `PromptPay ID 02-118-9942 (Ref: ${txRef})` : `PromptPay ID 02-118-9942 (Ref: ${currentPaymentRef})`;
  } else if (selectedPaymentMethod === 'qr_code') {
    paymentDetails = txRef ? `Thai QR (Ref: ${txRef})` : `Thai QR (Ref: ${currentPaymentRef})`;
  } else if (selectedPaymentMethod === 'cash_on_delivery') {
    paymentDetails = `Pay upon delivery (Ref: ${currentPaymentRef})`;
  }

  const users = loadUsers();
  const userIndex = users.findIndex((u) => u.email === session.email);
  const userRecord = userIndex !== -1 ? users[userIndex] : {};

  // Persist phone/address back to local user profile if updated
  if (userIndex !== -1 && (users[userIndex].phone !== phone || users[userIndex].address !== address)) {
    users[userIndex].phone = phone;
    users[userIndex].address = address;
    saveUsers(users);
  }

  const { subtotal, shipping, total, itemCount } = calculateCartTotals();
  const orderId = generateOrderId();
  const isCod = selectedPaymentMethod === 'cash_on_delivery';

  const order = {
    orderId,
    timestamp: new Date().toISOString(),
    userId: userRecord.userId || '',
    customerName: session.name || userRecord.name || '',
    email: session.email || '',
    phone,
    address,
    items: cart.map((item) => ({
      id: item.id,
      productId: item.productId || '',
      name: item.name,
      qty: item.qty,
      price: item.price
    })),
    itemCount,
    subtotal,
    shipping,
    total,
    paymentMethod: methodInfo.label,
    paymentDetails,
    paymentStatus: isCod ? 'Cash on Delivery' : 'Pending Verification',
    orderStatus: 'Placed'
  };

  const orders = loadOrders();
  orders.unshift(order);
  saveOrders(orders);
  syncOrderToGoogleSheets(order);

  cart = [];
  saveCart();
  renderCart();

  document.getElementById('paymentCheckoutView').hidden = true;
  document.getElementById('paymentSuccessView').hidden = false;
  document.getElementById('paymentReceipt').innerHTML = `
    <div class="payment-receipt-row"><span>Order ID</span><strong>${order.orderId}</strong></div>
    <div class="payment-receipt-row"><span>Payment Method</span><strong>${order.paymentMethod}</strong></div>
    <div class="payment-receipt-row"><span>Payment Status</span><strong>${order.paymentStatus}</strong></div>
    <div class="payment-receipt-row"><span>Total Paid / Due</span><strong>${formatPrice(order.total)}</strong></div>
  `;

  showToast(`Order ${order.orderId} placed via ${order.paymentMethod}`);
}

const accountBtn = document.getElementById('accountBtn');
const accountBtnLabel = document.getElementById('accountBtnLabel');
const accountDropdown = document.getElementById('accountDropdown');
const accountNameDisplay = document.getElementById('accountNameDisplay');
const accountEmailDisplay = document.getElementById('accountEmailDisplay');
const accountUserIdDisplay = document.getElementById('accountUserIdDisplay');
const signOutBtn = document.getElementById('signOutBtn');

const authModal = document.getElementById('authModal');
const authCloseBtn = document.getElementById('authCloseBtn');
const authModalTitle = document.getElementById('authModalTitle');
const authErrorEl = document.getElementById('authError');
const authTabs = document.querySelectorAll('[data-auth-tab]');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

function hashPassword(pw) {
  let hash = 5381;
  for (let i = 0; i < pw.length; i += 1) {
    hash = (hash * 33) ^ pw.charCodeAt(i);
  }
  return (hash >>> 0).toString(36);
}

function formatUserId(num) {
  return `A${String(num).padStart(5, '0')}`;
}

function parseUserIdNumber(userId) {
  const match = typeof userId === 'string' ? userId.match(/^A(\d+)$/) : null;
  return match ? Number.parseInt(match[1], 10) : 0;
}

function loadUserSeq() {
  try {
    const raw = localStorage.getItem(USER_SEQ_STORAGE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveUserSeq(seq) {
  try {
    localStorage.setItem(USER_SEQ_STORAGE_KEY, String(seq));
  } catch {
    // Ignore storage errors
  }
}

function generateNextUserId(users) {
  const maxExisting = users.reduce((max, u) => Math.max(max, parseUserIdNumber(u.userId)), 0);
  const nextSeq = Math.max(maxExisting, loadUserSeq()) + 1;
  saveUserSeq(nextSeq);
  return formatUserId(nextSeq);
}

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    const users = raw ? JSON.parse(raw) : [];
    let updated = false;
    users.forEach((user) => {
      if (!user.userId) {
        user.userId = generateNextUserId(users);
        updated = true;
      }
    });
    if (updated) {
      saveUsers(users);
    }
    return users;
  } catch {
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage errors
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(user) {
  try {
    if (user) {
      localStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify({ name: user.name, email: user.email })
      );
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function showAuthError(msg) {
  if (!authErrorEl) return;
  authErrorEl.textContent = msg;
  authErrorEl.hidden = false;
}

function clearAuthError() {
  if (!authErrorEl) return;
  authErrorEl.textContent = '';
  authErrorEl.hidden = true;
}

function switchAuthTab(tab) {
  clearAuthError();
  const isRegister = tab === 'register';
  if (loginForm) loginForm.hidden = isRegister;
  if (registerForm) registerForm.hidden = !isRegister;
  if (authModalTitle) {
    authModalTitle.textContent = isRegister
      ? 'Create Your Studio Account'
      : 'Sign In to Your Studio';
  }
  document.querySelectorAll('.auth-tab').forEach((btn) => {
    const active = btn.dataset.authTab === tab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function openAuthModal(tab = 'login') {
  if (!authModal) return;
  switchAuthTab(tab);
  authModal.hidden = false;
  const focusTarget =
    tab === 'register'
      ? document.getElementById('regFirstName')
      : document.getElementById('loginEmail');
  if (focusTarget) focusTarget.focus();
}

function closeAuthModal() {
  if (!authModal) return;
  authModal.hidden = true;
  clearAuthError();
}

function closeAccountDropdown() {
  if (!accountDropdown || !accountBtn) return;
  accountDropdown.hidden = true;
  accountBtn.setAttribute('aria-expanded', 'false');
}

function renderAccountUI() {
  const session = loadSession();
  if (accountBtn && accountBtnLabel) {
    if (session) {
      const firstName = session.name.trim().split(/\s+/)[0] || 'Account';
      accountBtnLabel.textContent = firstName;
      accountBtn.classList.add('signed-in');
      if (accountNameDisplay) accountNameDisplay.textContent = session.name;
      if (accountEmailDisplay) accountEmailDisplay.textContent = session.email;
      if (accountUserIdDisplay) {
        const users = loadUsers();
        const currentUser = users.find((u) => u.email === session.email);
        const resolvedId = session.userId || (currentUser ? currentUser.userId : '');
        accountUserIdDisplay.textContent = resolvedId ? `ID: ${resolvedId}` : '';
      }
    } else {
      accountBtnLabel.textContent = 'Sign In';
      accountBtn.classList.remove('signed-in');
      closeAccountDropdown();
    }
  }

  if (typeof renderProfilePage === 'function') {
    renderProfilePage();
  }
}

if (accountBtn) {
  accountBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const session = loadSession();
    if (!session) {
      openAuthModal('login');
      return;
    }
    const isHidden = accountDropdown.hidden;
    accountDropdown.hidden = !isHidden;
    accountBtn.setAttribute('aria-expanded', String(isHidden));
  });
}

if (signOutBtn) {
  signOutBtn.addEventListener('click', () => {
    saveSession(null);
    renderAccountUI();
    showToast('Signed out of Lumen Optics');
  });
}

document.addEventListener('click', (e) => {
  if (accountDropdown && !accountDropdown.hidden && !e.target.closest('.account-menu-wrap')) {
    closeAccountDropdown();
  }
});

if (authCloseBtn) {
  authCloseBtn.addEventListener('click', closeAuthModal);
}

if (authModal) {
  authModal.addEventListener('click', (e) => {
    if (e.target === authModal) closeAuthModal();
  });
}

authTabs.forEach((btn) => {
  btn.addEventListener('click', () => switchAuthTab(btn.dataset.authTab));
});

document.querySelectorAll('[data-toggle-pw]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.togglePw);
    if (!input) return;
    const isPw = input.type === 'password';
    input.type = isPw ? 'text' : 'password';
    btn.textContent = isPw ? 'Hide' : 'Show';
  });
});

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearAuthError();

    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
      showAuthError('Please enter both your email and password.');
      return;
    }

    const users = loadUsers();
    const match = users.find((u) => u.email === email && u.passwordHash === hashPassword(password));
    if (!match) {
      showAuthError('Invalid email or password. Please try again or create an account.');
      return;
    }

    saveSession(match);
    renderAccountUI();
    loginForm.reset();
    closeAuthModal();
    showToast(`Welcome back, ${match.name.split(' ')[0]}!`);
  });
}

if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearAuthError();

    const firstName = document.getElementById('regFirstName').value.trim();
    const surname = document.getElementById('regSurname').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;

    if (!firstName || !surname) {
      showAuthError('Please enter your first name and surname.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAuthError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      showAuthError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      showAuthError('Passwords do not match.');
      return;
    }

    const users = loadUsers();
    if (users.some((u) => u.email === email)) {
      showAuthError('An account with this email already exists. Try signing in.');
      return;
    }

    const name = `${firstName} ${surname}`.trim();
    const userId = generateNextUserId(users);
    const newUser = {
      userId,
      firstName,
      surname,
      name,
      email,
      gender: '',
      dob: '',
      age: '',
      phone: '',
      address: '',
      passwordHash: hashPassword(password)
    };
    users.push(newUser);
    saveUsers(users);
    saveSession(newUser);
    syncUserToGoogleSheets('upsert', newUser);
    renderAccountUI();
    registerForm.reset();
    closeAuthModal();
    showToast(`Welcome to Lumen Optics, ${firstName}!`);
  });
}

/* ==========================================================================
   User Profile Page & Personal Information System
   ========================================================================== */

const profileGuestCard = document.getElementById('profileGuestCard');
const profileWorkspace = document.getElementById('profileWorkspace');
const profileSignInBtn = document.getElementById('profileSignInBtn');
const profileRegisterBtn = document.getElementById('profileRegisterBtn');

const profileAvatar = document.getElementById('profileAvatar');
const profileHeadingName = document.getElementById('profileHeadingName');
const profileHeadingEmail = document.getElementById('profileHeadingEmail');
const profileUserIdBadge = document.getElementById('profileUserIdBadge');
const profileForm = document.getElementById('profileForm');
const profileFirstNameInput = document.getElementById('profileFirstName');
const profileSurnameInput = document.getElementById('profileSurname');
const profileEmailInput = document.getElementById('profileEmail');

const passwordForm = document.getElementById('passwordForm');
const deleteAccountBtn = document.getElementById('deleteAccountBtn');

const personalInfoList = document.getElementById('personalInfoList');
const personalInfoCompletion = document.getElementById('personalInfoCompletion');
const editAllPersonalInfoBtn = document.getElementById('editAllPersonalInfoBtn');

const personalInfoModal = document.getElementById('personalInfoModal');
const personalInfoCloseBtn = document.getElementById('personalInfoCloseBtn');
const personalInfoCancelBtn = document.getElementById('personalInfoCancelBtn');
const personalInfoModalTitle = document.getElementById('personalInfoModalTitle');
const personalInfoForm = document.getElementById('personalInfoForm');
const piGenderInput = document.getElementById('piGender');
const piDobInput = document.getElementById('piDob');
const piAgeInput = document.getElementById('piAge');
const piPhoneInput = document.getElementById('piPhone');
const piAddressInput = document.getElementById('piAddress');

const PERSONAL_INFO_FIELDS = [
  { key: 'gender', label: 'Gender', input: piGenderInput, format: (v) => v },
  { key: 'dob', label: 'Date of Birth', input: piDobInput, format: (v) => v },
  { key: 'age', label: 'Age', input: piAgeInput, format: (v) => `${v} years old` },
  { key: 'phone', label: 'Phone Number', input: piPhoneInput, format: (v) => v },
  { key: 'address', label: 'Address', input: piAddressInput, format: (v) => v, fullWidth: true }
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function calculateAgeFromDob(dobStr) {
  if (!dobStr) return '';
  const dobDate = new Date(dobStr);
  if (Number.isNaN(dobDate.getTime())) return '';
  const today = new Date();
  let age = today.getFullYear() - dobDate.getFullYear();
  const monthDiff = today.getMonth() - dobDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dobDate.getDate())) {
    age -= 1;
  }
  return age >= 0 && age <= 120 ? String(age) : '';
}

function renderPersonalInfo(user) {
  if (!personalInfoList) return;

  let completedCount = 0;
  personalInfoList.innerHTML = PERSONAL_INFO_FIELDS.map((field) => {
    const rawValue = user && user[field.key] != null ? String(user[field.key]).trim() : '';
    const hasValue = rawValue !== '';
    if (hasValue) completedCount += 1;

    const itemClasses = [
      'personal-info-item',
      hasValue ? '' : 'is-missing',
      field.fullWidth ? 'is-full' : ''
    ]
      .filter(Boolean)
      .join(' ');

    const valueHtml = hasValue
      ? `<span class="personal-info-value">${escapeHtml(field.format(rawValue))}</span>`
      : `<span class="personal-info-missing">Not provided</span>`;

    const actionHtml = hasValue
      ? `<button type="button" class="personal-info-edit-btn" data-pi-field="${field.key}">Edit</button>`
      : `<button type="button" class="personal-info-enter-btn" data-pi-field="${field.key}">Enter ${escapeHtml(field.label)}</button>`;

    return `
      <div class="${itemClasses}">
        <div class="personal-info-meta">
          <span class="personal-info-label">${escapeHtml(field.label)}</span>
          ${valueHtml}
        </div>
        ${actionHtml}
      </div>
    `;
  }).join('');

  if (personalInfoCompletion) {
    personalInfoCompletion.textContent = `${completedCount} of ${PERSONAL_INFO_FIELDS.length} completed`;
  }
}

function renderProfilePage() {
  if (!profileWorkspace || !profileGuestCard) return;

  const session = loadSession();
  if (!session) {
    profileGuestCard.hidden = false;
    profileWorkspace.hidden = true;
    return;
  }

  const users = loadUsers();
  const currentUser = users.find((u) => u.email === session.email) || session;

  profileGuestCard.hidden = true;
  profileWorkspace.hidden = false;

  const initial = (currentUser.name || 'L').trim().charAt(0).toUpperCase();
  if (profileAvatar) profileAvatar.textContent = initial;
  if (profileHeadingName) profileHeadingName.textContent = currentUser.name;
  if (profileHeadingEmail) profileHeadingEmail.textContent = currentUser.email;
  if (profileUserIdBadge) profileUserIdBadge.textContent = currentUser.userId || '—';

  const nameParts = (currentUser.name || '').trim().split(/\s+/);
  const firstName = currentUser.firstName ?? (nameParts[0] || '');
  const surname = currentUser.surname ?? nameParts.slice(1).join(' ');

  if (profileFirstNameInput) profileFirstNameInput.value = firstName;
  if (profileSurnameInput) profileSurnameInput.value = surname;
  if (profileEmailInput) profileEmailInput.value = currentUser.email || '';

  renderPersonalInfo(currentUser);
}

function openPersonalInfoModal(focusFieldKey = '') {
  if (!personalInfoModal) return;
  const session = loadSession();
  if (!session) {
    openAuthModal('login');
    return;
  }

  const users = loadUsers();
  const currentUser = users.find((u) => u.email === session.email) || session;

  if (piGenderInput) piGenderInput.value = currentUser.gender || '';
  if (piDobInput) piDobInput.value = currentUser.dob || '';
  if (piAgeInput) piAgeInput.value = currentUser.age || '';
  if (piPhoneInput) piPhoneInput.value = currentUser.phone || '';
  if (piAddressInput) piAddressInput.value = currentUser.address || '';

  const targetField = PERSONAL_INFO_FIELDS.find((f) => f.key === focusFieldKey);
  if (personalInfoModalTitle) {
    personalInfoModalTitle.textContent = targetField
      ? `Enter ${targetField.label}`
      : 'Edit Personal Details';
  }

  personalInfoModal.hidden = false;
  document.body.style.overflow = 'hidden';

  if (targetField && targetField.input) {
    setTimeout(() => targetField.input.focus(), 50);
  }
}

function closePersonalInfoModal() {
  if (!personalInfoModal) return;
  personalInfoModal.hidden = true;
  document.body.style.overflow = '';
}

if (personalInfoList) {
  personalInfoList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pi-field]');
    if (!btn) return;
    openPersonalInfoModal(btn.dataset.piField);
  });
}

if (editAllPersonalInfoBtn) {
  editAllPersonalInfoBtn.addEventListener('click', () => openPersonalInfoModal());
}

if (personalInfoCloseBtn) {
  personalInfoCloseBtn.addEventListener('click', closePersonalInfoModal);
}

if (personalInfoCancelBtn) {
  personalInfoCancelBtn.addEventListener('click', closePersonalInfoModal);
}

if (personalInfoModal) {
  personalInfoModal.addEventListener('click', (e) => {
    if (e.target === personalInfoModal) closePersonalInfoModal();
  });
}

if (piDobInput && piAgeInput) {
  piDobInput.addEventListener('change', () => {
    const computed = calculateAgeFromDob(piDobInput.value);
    if (computed && !piAgeInput.value.trim()) {
      piAgeInput.value = computed;
    }
  });
}

if (personalInfoForm) {
  personalInfoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const session = loadSession();
    if (!session) return;

    const gender = piGenderInput ? piGenderInput.value.trim() : '';
    const dob = piDobInput ? piDobInput.value : '';
    const age = piAgeInput ? piAgeInput.value.trim() : '';
    const phone = piPhoneInput ? piPhoneInput.value.trim() : '';
    const address = piAddressInput ? piAddressInput.value.trim() : '';

    if (age && (Number(age) < 1 || Number(age) > 120 || !Number.isInteger(Number(age)))) {
      showToast('Please enter a valid age between 1 and 120');
      return;
    }

    const users = loadUsers();
    const idx = users.findIndex((u) => u.email === session.email);
    if (idx !== -1) {
      users[idx] = { ...users[idx], gender, dob, age, phone, address };
      saveUsers(users);
      saveSession(users[idx]);
      syncUserToGoogleSheets('upsert', users[idx]);
    }

    closePersonalInfoModal();
    renderAccountUI();
    showToast('Personal information saved');
  });
}

if (profileSignInBtn) {
  profileSignInBtn.addEventListener('click', () => openAuthModal('login'));
}

if (profileRegisterBtn) {
  profileRegisterBtn.addEventListener('click', () => openAuthModal('register'));
}

if (profileForm) {
  profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const session = loadSession();
    if (!session) return;

    const firstName = profileFirstNameInput ? profileFirstNameInput.value.trim() : '';
    const surname = profileSurnameInput ? profileSurnameInput.value.trim() : '';
    if (!firstName || !surname) {
      showToast('First name and surname cannot be empty');
      return;
    }

    const name = `${firstName} ${surname}`.trim();
    const users = loadUsers();
    const idx = users.findIndex((u) => u.email === session.email);
    if (idx !== -1) {
      users[idx] = { ...users[idx], firstName, surname, name };
      saveUsers(users);
      saveSession(users[idx]);
      syncUserToGoogleSheets('upsert', users[idx]);
    }

    renderAccountUI();
    showToast('Account name saved');
  });
}

if (passwordForm) {
  passwordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const session = loadSession();
    if (!session) return;

    const currentPw = document.getElementById('currentPw').value;
    const newPw = document.getElementById('newPw').value;
    const confirmNewPw = document.getElementById('confirmNewPw').value;

    const users = loadUsers();
    const idx = users.findIndex((u) => u.email === session.email);
    if (idx === -1) return;

    if (users[idx].passwordHash !== hashPassword(currentPw)) {
      showToast('Current password is incorrect');
      return;
    }
    if (newPw.length < 6) {
      showToast('New password must be at least 6 characters');
      return;
    }
    if (newPw !== confirmNewPw) {
      showToast('New passwords do not match');
      return;
    }

    users[idx].passwordHash = hashPassword(newPw);
    saveUsers(users);
    passwordForm.reset();
    showToast('Password updated successfully');
  });
}

if (deleteAccountBtn) {
  deleteAccountBtn.addEventListener('click', () => {
    const session = loadSession();
    if (!session) return;

    const allUsers = loadUsers();
    const deletedUser = allUsers.find((u) => u.email === session.email) || session;
    const users = allUsers.filter((u) => u.email !== session.email);
    saveUsers(users);
    saveSession(null);
    syncUserToGoogleSheets('delete', deletedUser);
    renderAccountUI();
    showToast('Account deleted from this browser');
  });
}

renderAccountUI();

// Intercept navigation between Home and All Products to trigger skeleton transitions
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === '_blank') return;

  const href = link.getAttribute('href') || '';
  const isProductsPage = document.body.dataset.page === 'products';
  const goingToProducts = !isProductsPage && href.includes('products.html');
  const returningHome = isProductsPage && (href === 'index.html' || href.startsWith('index.html#'));

  if (goingToProducts || returningHome) {
    e.preventDefault();
    try {
      sessionStorage.setItem(NAV_TRANSITION_KEY, returningHome ? 'returning' : 'to-products');
    } catch {
      // Ignore storage errors
    }
    renderSkeletonGrid(6);
    setTimeout(() => {
      window.location.href = link.href;
    }, 140);
  }
});

// Apply ?category=... query param on All Products page if present
const urlParams = new URLSearchParams(window.location.search);
const initialCategory = urlParams.get('category');
const isProductsPage = document.body.dataset.page === 'products';

let navTransition = null;
try {
  navTransition = sessionStorage.getItem(NAV_TRANSITION_KEY);
  sessionStorage.removeItem(NAV_TRANSITION_KEY);
} catch {
  navTransition = null;
}

const shouldShowSkeletonOnLoad =
  isProductsPage ||
  navTransition === 'returning' ||
  document.referrer.includes('products.html');

if (initialCategory && VALID_CATEGORIES.includes(initialCategory)) {
  activeCategory = initialCategory;
  filterPills.forEach((pill) => {
    const isMatch = pill.dataset.category === initialCategory;
    pill.classList.toggle('active', isMatch);
    pill.setAttribute('aria-selected', String(isMatch));
  });
}

if (shouldShowSkeletonOnLoad) {
  renderWithSkeleton(480);
} else {
  renderProducts();
}

// Replay skeleton animation when returning via browser Back/Forward (bfcache)
window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    renderWithSkeleton(420);
  }
});

renderCart();
