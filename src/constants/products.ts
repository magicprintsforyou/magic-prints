import { Product } from '../types';

export const CATEGORIZED_PRODUCTS = {
  photoBoards: {
    title: "Premium Photo Boards & Panels",
    description: "Museum-grade rigid substrates for high-impact backdrops and displays. Indoor use, stand included — from $120.",
    image: "/images/photo-board-9856.jpg",
    items: [
      {
        id: "luxury-welcome-sign",
        name: "Luxury Event Welcome Sign",
        category: "Signage",
        image: "/images/welcome-sign-easel.jpg",
        description: "Bespoke acrylic or foam board welcome board with UV print and custom vinyl lettering.",
        themes: ["wedding", "corporate", "quinceanera", "birthday"],
        variants: [
          { size: "24 in. x 36 in.", price: 120.00 },
          { size: "30 in. x 40 in.", price: 160.00 },
          { size: "36 in. x 48 in.", price: 210.00 },
        ]
      },
      {
        id: "standard-photo-board",
        name: "Standard Photo Board",
        category: "Photo",
        image: "/images/photo-board-9856.jpg",
        description: "Museum-grade foam board or Sintra material with scratch-resistant matte finish.",
        themes: ["wedding", "birthday", "corporate", "graduation"],
        price: 120.00,
        variants: [
          { size: "5x4 ft", price: 120.00 },
          { size: "6x4 ft", price: 130.00 },
          { size: "7x4 ft", price: 150.00 },
          { size: "7x8 ft", price: 160.00 },
          { size: "6x6 ft", price: 260.00 },
          { size: "7x7 ft", price: 300.00 },
          { size: "8x8 ft", price: 320.00 },
          { size: "8x10 ft", price: 480.00 },
          { size: "10x10 ft", price: 490.00 },
          { size: "8x12 ft", price: 590.00 },
          { size: "8x20 ft", price: 950.00 },
        ]
      },
      {
        id: "accordion-photo-board-set",
        name: "Accordion Photo Board Set",
        category: "Photo",
        image: "/images/blog/accordion-welcome.jpg",
        description: "Seven-panel freestanding accordion photo board set that spells WELCOME with your favorite photographs. Each panel measures 22x84 in and the full set stands 7 ft tall — no wall, frame or hardware needed. Also available as a seating chart version. Built to order in Arlington, TX and shipped folded nationwide.",
        themes: ["wedding", "quinceanera", "corporate"],
        price: 950.00,
        variants: [
          { size: "7-Panel Set (22x84 in per panel) — Photos", price: 950.00 },
          { size: "7-Panel Set (22x84 in per panel) — Seating Chart", price: 950.00 },
        ]
      },
      {
        id: "foam-board-backdrop",
        name: "Foam Board Backdrop",
        category: "Backdrop",
        image: "/images/backdrop-8x4-size-reference.jpg",
        description: "Custom printed foam board backdrop with the stand included. For indoor use only. Printed with your photo or design and ready to display at weddings, quinceañeras, birthdays and corporate events.",
        themes: ["wedding", "birthday", "corporate", "quinceanera", "graduation"],
        price: 120.00,
        variants: [
          { size: "5x4 ft", price: 120.00 },
          { size: "6x4 ft", price: 130.00 },
          { size: "7x4 ft", price: 150.00 },
          { size: "7x8 ft", price: 160.00 },
          { size: "6x6 ft", price: 260.00 },
          { size: "7x7 ft", price: 300.00 },
          { size: "8x8 ft", price: 320.00 },
          { size: "8x10 ft", price: 480.00 },
          { size: "10x10 ft", price: 490.00 },
          { size: "8x12 ft", price: 590.00 },
          { size: "8x20 ft", price: 950.00 },
        ]
      },
      {
        id: "extra-large-foam-backdrop",
        name: "Extra Large Foam Board Backdrop",
        category: "Backdrop",
        image: "/images/extra-large-samoa-8x8.jpg",
        description: "A giant backdrop made from joined panels, printed with your own photo or design. Choose regular thin foam or thick foam in Regular or Premium for better colors and greater durability. Stand included, for indoor use, and it ships folded nationwide.",
        themes: ["wedding", "birthday", "corporate", "quinceanera", "graduation"],
        price: 240.00,
        variants: [
          { size: "5x5 ft", price: 240.00 },
          { size: "6x6 ft", price: 260.00 },
          { size: "7x7 ft", price: 300.00 },
          { size: "8x8 ft", price: 320.00 },
          { size: "8x12 ft", price: 590.00 },
          { size: "4x8 ft panel — Thick Foam Regular", price: 280.00 },
          { size: "4x8 ft panel — Thick Foam Premium", price: 307.00 },
          { size: "8x8 ft (2 panels) — Thick Foam Regular", price: 424.00 },
          { size: "8x8 ft (2 panels) — Thick Foam Premium", price: 605.00 },
          { size: "8x12 ft (3 panels) — Thick Foam Regular", price: 510.00 },
          { size: "8x12 ft (3 panels) — Thick Foam Premium", price: 663.00 },
          { size: "8x16 ft (4 panels) — Thick Foam Regular", price: 633.00 },
          { size: "8x16 ft (4 panels) — Thick Foam Premium", price: 837.00 },
        ]
      },
      {
        id: "rodeo-entrance-arch",
        name: "Rodeo Entrance Arch",
        category: "Backdrop",
        image: "/images/rodeo-entrance-arch.jpg",
        description: "A grand entrance arch made of two joined foam board panels with your rodeo or western design. It frames the doorway of the party and makes the perfect first photo spot for your guests. Stand included, for indoor use.",
        themes: ["birthday", "rodeo", "western", "kids party"],
        price: 300.00,
        variants: [
          { size: "7x7 ft", price: 300.00 },
          { size: "8x8 ft", price: 320.00 },
        ]
      },
      {
        id: "rodeo-barn-backdrop",
        name: "Rodeo Barn Backdrop",
        category: "Backdrop",
        image: "/images/rodeo-barn-backdrop.jpg",
        description: "A pink barn backdrop built from two joined foam board panels, personalized with the birthday name and age. A sweet western backdrop for rodeo, farm and cowgirl parties. Stand included, for indoor use.",
        themes: ["birthday", "rodeo", "western", "kids party"],
        price: 300.00,
        variants: [
          { size: "7x7 ft", price: 300.00 },
          { size: "8x8 ft", price: 320.00 },
        ]
      },
      {
        id: "folding-double-photo-panel",
        name: "Folding Double Photo Panel",
        category: "Photo",
        image: "/images/folding-double-panel.jpg",
        description: "Two tall photo boards joined together into one folding piece, printed on both sides with your photos. Upload your photo and see a preview of how it looks before you order. Folds flat for transport and stands tall at your event.",
        themes: ["birthday", "wedding", "corporate"],
        price: 300.00,
        variants: [
          { size: "7 ft (two joined boards)", price: 300.00 },
          { size: "8 ft (two joined boards)", price: 320.00 },
        ]
      },
      {
        id: "adhesive-vinyl-backdrop",
        name: "Adhesive Vinyl Backdrop",
        category: "Backdrop",
        image: "/images/backdrop-7x4-size-reference.jpg",
        description: "Self-adhesive vinyl backdrop printed with your design — applies directly to a smooth wall, no stand needed. Priced by size; larger sizes are quoted by size, so contact us for an exact quote on bigger walls.",
        themes: ["wedding", "birthday", "corporate", "quinceanera"],
        price: 120.00,
        variants: [
          { size: "5x4 ft", price: 120.00 },
          { size: "6x4 ft", price: 130.00 },
          { size: "7x4 ft", price: 150.00 },
          { size: "7x8 ft", price: 160.00 },
        ]
      },
      {
        id: "custom-seating-chart",
        name: "Custom Seating Chart",
        category: "Photo",
        image: "/images/photo-board-9856.jpg",
        description: "Elegant seating charts for weddings and quinceañeras. Design fee $20 additional — free if you already have your design.",
        themes: ["wedding", "quinceanera", "birthday", "corporate"],
        price: 120.00,
        variants: [
          { size: "5x4 ft", price: 120.00 },
          { size: "6x4 ft", price: 130.00 },
          { size: "7x4 ft", price: 150.00 },
          { size: "7x8 ft", price: 160.00 },
        ]
      },
      {
        id: "backdrop-panel",
        name: "Backdrop Rigid Panel",
        category: "Photo",
        image: "/images/backdrop-6x4-size-reference.jpg",
        description: "Perfect for vinyl decals or custom painting. Seamless high-density boards.",
        themes: ["safari", "barbie", "birthday"],
        variants: [
          { size: "6ft x 4ft Panel", price: 130.00 },
          { size: "7ft x 4ft Panel", price: 150.00 },
          { size: "8ft x 4ft Panel", price: 180.00 },
        ]
      },
      {
        id: "step-repeat-backdrop",
        name: "Step & Repeat Backdrop (Media Wall)",
        category: "Backdrop",
        image: "/images/covers/step-repeat-backdrop.jpg",
        description: "Premium polyester fabric or heavy-duty vinyl media wall with repeating logos. Matte finish prevents photo reflections. Includes free 5-7 day shipping. / Muro de prensa premium de tela poliéster o vinilo resistente con logos repetidos. Acabado mate antirreflejos. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "wedding", "quinceanera", "birthday", "expo"],
        materials: ["Premium Polyester Fabric", "Heavy-Duty 13oz Matte Vinyl"],
        variants: [
          { size: "8ft x 8ft (Banner Only)", price: 255.00 },
          { size: "8ft x 8ft (Banner + Stand)", price: 430.00 },
          { size: "10ft x 8ft (Banner Only)", price: 312.00 },
          { size: "10ft x 8ft (Banner + Stand)", price: 453.00 },
          { size: "10ft x 10ft (Banner Only)", price: 387.50 },
          { size: "10ft x 10ft (Banner + Stand)", price: 550.00 }
        ],
        rush_price: 60.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "non-lit-seg-display",
        name: "Non-Lit SEG Fabric Display",
        category: "Backdrop",
        image: "/images/covers/non-lit-seg-display.jpg",
        description: "Slim profile aluminum frame with silicone edge fabric graphics (SEG). Easy slide-in installation, wrinkle-free tension fabric. Standard 5-7 day shipping included. / Estructura de aluminio de perfil delgado con tela de borde de silicona (SEG). Instalación sin arrugas. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail"],
        materials: ["9oz Tension Fabric"],
        variants: [
          { size: "3ft (Non-Lit Slim Frame)", price: 290.00 },
          { size: "10ft (Non-Lit Slim Frame)", price: 735.00 },
          { size: "20ft (Non-Lit Slim Frame)", price: 1528.00 }
        ],
        rush_price: 150.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "slim-backlit-seg",
        name: "Slim Backlit SEG LED Display",
        category: "Backdrop",
        image: "/images/covers/slim-backlit-seg.jpg",
        description: "Ultra-thin aluminum light box with internal LED illumination. Seamless silicone edge fabric graphics (SEG) glow beautifully. Standard 5-7 day shipping included. / Caja de luz de aluminio ultra delgada con iluminación LED interna. Gráficos de tela SEG con brillo espectacular. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail"],
        materials: ["LED Backlit Tension Fabric"],
        variants: [
          { size: "10ft (Backlit Slim Frame)", price: 2099.00 }
        ],
        rush_price: 250.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "backlit-seg-popup",
        name: "Backlit SEG LED Popup Display",
        category: "Backdrop",
        image: "/images/covers/backlit-seg-popup.jpg",
        description: "Illuminated popup frame with graphics extending to the edges. Tool-free assembly with quick-connect LED bars. Standard 5-7 day shipping included. / Estructura popup retroiluminada con LEDs de conexión rápida. Gráficos de tela que cubren los bordes. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail"],
        materials: ["LED Backlit Tension Fabric"],
        variants: [
          { size: "8ft SEG Backlit Popup", price: 2006.00 },
          { size: "10ft SEG Backlit Popup", price: 2510.00 }
        ],
        rush_price: 300.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "curved-tension-fabric",
        name: "Curved Tension Fabric Display",
        category: "Backdrop",
        image: "/images/covers/curved-tension-fabric.jpg",
        description: "Premium curved aluminum tube frame with a pillowcase stretch fabric graphic. Easy tool-free assembly, travel bag included. Standard 5-7 day shipping included. / Estructura curva premium de tubos de aluminio con gráfico de tela elástica tipo funda. Armado rápido sin herramientas y bolsa de viaje incluida. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "wedding"],
        materials: ["8.8 oz. Tension Fabric"],
        variants: [
          { size: "6ft Curved Display (Frame + Graphic)", price: 549.00 },
          { size: "8ft Curved Display (Frame + Graphic)", price: 705.00 },
          { size: "10ft Curved Display (Frame + Graphic)", price: 733.00 }
        ],
        rush_price: 90.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      }
    ]
  },
  props: {
    title: "Foam Board Props & Cut-outs",
    description: "Life-size figures and character props for immersive event themes — from $40.",
    image: "/images/cutouts-princess.jpg",
    items: [
      {
        id: "themed-props",
        name: "Custom Life-Size Cutout",
        category: "Props",
        image: "/images/cutouts-princess.jpg",
        description: "Custom photo cutouts on durable coroplast with a matching stand. Perfect for birthdays, graduations, weddings and quinceañeras.",
        themes: ["kids birthday", "barbie", "safari", "superhero", "graduation", "wedding"],
        price: 40.00,
        variants: [
          { size: "2 ft", price: 40.00 },
          { size: "3 ft", price: 45.00 },
          { size: "4 ft", price: 65.00 },
          { size: "5 ft", price: 85.00 },
          { size: "6 ft", price: 95.00 },
        ]
      },
      {
        id: "custom-photo-booth-box",
        name: "Custom Photo Booth Box",
        category: "Props",
        image: "/images/photo-booth-box.jpg",
        description: "A life-size photo booth box customized with your name, theme and colors — the one in the photo was made for a Victoria's Secret style birthday. Made in Arlington, TX. LOCAL PICKUP OR DELIVERY ONLY: this product cannot be shipped. Delivery and installation available for an additional fee.",
        themes: ["birthday", "wedding", "quinceanera", "corporate"],
        price: 680.00,
      }
    ]
  },
  floorWraps: {
    title: "Luxury Floor Wraps",
    description: "Turn your event floor into a canvas with high-density non-slip vinyl. Design included; installation quoted separately — from $190.",
    image: "/images/events/wedding-floor-wrap-fort-worth.jpg",
    items: [
      {
        id: "custom-floor-wrap",
        name: "Custom Vinyl Floor Wrap",
        category: "Floor",
        image: "/images/events/wedding-floor-wrap-fort-worth.jpg",
        description: "Custom printed floor wraps with non-slip vinyl. Design included. Installation and delivery available at an additional cost.",
        themes: ["wedding", "corporate", "party", "dance"],
        price: 250.00,
        variants: [
          { size: "8x8 ft", price: 250.00 },
          { size: "9x9 ft", price: 280.00 },
          { size: "10x10 ft", price: 350.00 },
          { size: "12x12 ft", price: 510.00 },
          { size: "14x14 ft", price: 750.00 },
          { size: "15x15 ft", price: 780.00 },
          { size: "16x16 ft", price: 890.00 },
          { size: "18x18 ft", price: 1200.00 },
          { size: "20x20 ft", price: 1700.00 },
          { size: "12x24 ft", price: 1020.00 },
        ]
      }
    ]
  },
  themedKits: {
    title: "Signature Event Packages",
    description: "Curated kits with everything you need for a professional themed setup — from $240.",
    image: "/images/anand-karaj-combo.jpg",
    items: [
      {
        id: "anand-karaj-welcome-backdrop-combo",
        name: "Anand Karaj Welcome Sign & Backdrop Combo",
        category: "Signature",
        image: "/images/anand-karaj-combo.jpg",
        description: "A two-piece Sikh wedding set for your Anand Karaj: a personalized welcome sign with the Khanda symbol, the couple's names and wedding date, paired with a matching floral garden backdrop. Printed on premium foam board with stands included. For indoor use. Built to order in Arlington, TX and shipped folded nationwide.",
        price: 240.00,
        includes: ["1 Welcome Sign (5 ft tall x 3.5 ft wide)", "1 Backdrop (6x4 ft)", "Stands Included"],
        themes: ["wedding", "sikh wedding", "anand karaj"]
      },
      {
        id: "themed-party-panel-set",
        name: "Themed Party Panel Set",
        category: "Signature",
        image: "/images/party-panel-set.jpg",
        description: "A set of two shaped foam panels, one 6 ft and one 7 ft tall, plus a mini cut out on top. Fully personalized with the name and age, designed around your child's birthday theme.",
        price: 295.00,
        variants: [
          { size: "Set: 6 ft panel + 7 ft panel + mini cut out", price: 295.00 },
        ],
        themes: ["birthday"]
      },
      {
        id: "graduation-panel-set-6ft",
        name: "Graduation Panel Set",
        category: "Signature",
        image: "/images/graduation-panel-set.jpg",
        description: "A set of two 6 ft photo boards printed with your graduate's portraits, plus a matching mini board. A complete display for graduation parties and photo areas, ready to stand at the entrance or behind the cake table.",
        price: 250.00,
        variants: [
          { size: "Set of 2 boards, 6 ft each", price: 250.00 },
        ],
        themes: ["graduation"]
      },
      {
        id: "anand-karaj-welcome-set",
        name: "Anand Karaj Welcome Set",
        category: "Signature",
        image: "/images/anand-karaj-welcome-set.jpg",
        description: "A two-panel welcome set for your Anand Karaj ceremony: a 5 ft and a 6 ft board with elegant Sikh wedding artwork to greet your guests at the entrance. A beautiful first impression for your special day.",
        price: 250.00,
        variants: [
          { size: "Set of 2 boards, 5 ft and 6 ft", price: 250.00 },
        ],
        themes: ["wedding"]
      },
      {
        id: "boards-balloon-arch-set",
        name: "Boards and Organic Balloon Arch Set",
        category: "Signature",
        image: "/images/boards-balloon-arch-set.jpg",
        description: "A full event set: custom printed backdrop boards finished with an organic balloon arch in your colors. A complete, ready-made photo area for corporate events, awareness days and brand celebrations. Delivery and installation are additional.",
        price: 780.00,
        variants: [
          { size: "Backdrop boards with organic balloon arch", price: 780.00 },
        ],
        themes: ["corporate"]
      },
      {
        id: "essential-kit",
        name: "Essential Event Kit",
        category: "Signature",
        image: "/images/covers/essential-kit.jpg",
        description: "The perfect starting point for any small-to-medium event.",
        price: 320.00,
        includes: ["1 Rigid Backdrop Panel", "1 Custom Floor Mat (4x3)", "1 Life-size 2ft Prop"],
        themes: ["birthday", "baby shower", "kids party"]
      },
      {
        id: "deluxe-party-suite",
        name: "Deluxe Party Suite",
        category: "Signature",
        image: "/images/covers/deluxe-party-suite.jpg",
        description: "Our most popular package for high-impact birthdays and celebrations.",
        price: 550.00,
        includes: ["1 Large Backdrop (8x8)", "2 Character Props (3ft)", "1 Custom Name Decal"],
        themes: ["barbie", "safari", "graduation"]
      },
      {
        id: "grand-production-kit",
        name: "Grand Production Kit",
        category: "Signature",
        image: "/images/anand-karaj-combo.jpg",
        description: "A full museum-grade production for elite corporate and social events.",
        price: 850.00,
        includes: ["2 Giant Backdrop Panels", "3 Props of any size", "1 Large Floor Wrap (8x8)"],
        themes: ["corporate", "wedding", "luxury party"]
      }
    ]
  },
  essentials: {
    title: "Event Essentials & Banner Stands",
    description: "Professional banner displays, retractable stands, custom advertising flags, and premium signage. Standard 5-7 day shipping included.",
    image: "/images/covers/standard-retractable.jpg",
    items: [
      {
        id: "standard-retractable",
        name: "Standard Retractable Banner",
        category: "Essentials",
        image: "/images/covers/standard-retractable.jpg",
        description: "Economic and compact retractable banner stand. Easy assembly, perfect for exhibitions and store entryways. Includes free 5-7 day shipping. / Banner roll-up estándar económico y compacto. Fácil armado, ideal para ferias y entradas comerciales. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail", "wedding"],
        materials: ["13oz Matte Vinyl", "Premium Block-out Fabric"],
        variants: [
          { size: "33 in. x 81 in. (Standard)", price: 145.00 },
          { size: "47 in. x 81 in. (Grand)", price: 300.00 }
        ],
        rush_price: 45.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "deluxe-retractable",
        name: "Deluxe Retractable Banner",
        category: "Essentials",
        image: "/images/covers/deluxe-retractable.jpg",
        description: "Upgraded heavy-duty retractable banner hardware with a stylish wide base. Available in single or double-sided print. Includes free 5-7 day shipping. / Banner roll-up de lujo con base de aluminio pesada y elegante. Impresión a una o doble cara. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail"],
        materials: ["13oz Matte Vinyl", "Premium Block-out Fabric"],
        variants: [
          { size: "33 in. x 81 in. (Single Sided)", price: 205.00 },
          { size: "33 in. x 81 in. (Double Sided)", price: 466.00 }
        ],
        rush_price: 55.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "tension-fabric-stand",
        name: "Tension Fabric Banner Stand",
        category: "Essentials",
        image: "/images/covers/tension-fabric-stand.jpg",
        description: "Premium heavy-duty stand with a stretch fabric sleeve. Washable, dye-sublimated double-sided graphics for a seamless look. Includes free 5-7 day shipping. / Estructura premium de alta resistencia con funda de tela elástica. Gráfico lavable de doble cara sin costuras. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail"],
        materials: ["Stretch Fabric Sleeve"],
        variants: [
          { size: "36 in. x 90 in.", price: 362.00 },
          { size: "48 in. x 90 in.", price: 441.00 }
        ],
        rush_price: 70.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "x-stand-banner",
        name: "X-Frame Banner Stand",
        category: "Essentials",
        image: "/images/covers/x-stand-banner.jpg",
        description: "Ultra lightweight and economical banner stand. Features a flexible tripod mechanism for easy graphic changes. Includes free 5-7 day shipping. / Banner económico con estructura de trípode en X ligera. Sistema flexible para cambiar de gráfico de forma rápida. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail", "birthday"],
        materials: ["13oz Matte Vinyl"],
        variants: [
          { size: "24 in. x 63 in. (Standard)", price: 94.00 },
          { size: "32 in. x 71 in. (Large)", price: 117.00 }
        ],
        rush_price: 25.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "table-top-banner",
        name: "Table-Top Banner Stand (Mini)",
        category: "Essentials",
        image: "/images/covers/table-top-banner.jpg",
        description: "Mini retractable banner stand, perfect for registration desks, POS checkouts, restaurant menus, and table displays. Includes free 5-7 day shipping. / Mini banner roll-up para mesa, ideal para recepciones, cajas registradoras, menús y mostradores. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail", "wedding"],
        materials: ["13oz Matte Vinyl"],
        variants: [
          { size: "11.5 in. x 17.5 in. (Mini)", price: 74.00 }
        ],
        rush_price: 15.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "feather-angled-flag",
        name: "Feather Angled Flag",
        category: "Flags",
        image: "/images/covers/feather-angled-flag.jpg",
        description: "Premium angled feather flag for high visibility indoor and outdoor branding. Includes pole and ground spike for grass. Hard-surface bases available as extras: Cross Base +$34, Square Base +$42, Cross Base with Water Bag +$44. Standard 5-7 day shipping included. / Bandera pluma angular premium para publicidad de alto impacto en interiores y exteriores. Incluye poste y estaca para grama. Bases para piso duro disponibles como extra: Base en Cruz +$34, Base Cuadrada +$42, Base en Cruz con Bolsa de Agua +$44. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail"],
        materials: ["Premium Polyester Fabric"],
        variants: [
          { size: "Small 9 ft.", price: 171.00 },
          { size: "Medium 10.5 ft.", price: 171.00 },
          { size: "Large 14 ft. (Popular)", price: 181.00 },
          { size: "X-Large 18 ft.", price: 206.00 }
        ],
        rush_price: 35.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "feather-convex-flag",
        name: "Feather Convex Flag",
        category: "Flags",
        image: "/images/covers/feather-convex-flag.jpg",
        description: "Sleek convex bottom feather flag designed to stand out. Ideal for retail stores and outdoor corporate events. Includes pole and ground spike for grass. Hard-surface bases available as extras: Cross Base +$34, Square Base +$42, Cross Base with Water Bag +$44. Standard 5-7 day shipping included. / Bandera pluma convexa elegante diseñada para destacar. Ideal para tiendas y eventos corporativos al aire libre. Incluye poste y estaca para grama. Bases para piso duro disponibles como extra: Base en Cruz +$34, Base Cuadrada +$42, Base en Cruz con Bolsa de Agua +$44. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail"],
        materials: ["Premium Polyester Fabric"],
        variants: [
          { size: "Small 9 ft.", price: 171.00 },
          { size: "Medium 10.5 ft.", price: 171.00 },
          { size: "Large 14 ft.", price: 181.00 },
          { size: "X-Large 18 ft.", price: 206.00 }
        ],
        rush_price: 35.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "teardrop-flag",
        name: "Teardrop Advertising Flag",
        category: "Flags",
        image: "/images/covers/teardrop-flag.jpg",
        description: "Distinctive teardrop shape keeps the flag taut even in light wind. High-impact visibility for festivals, markets, and shopfronts. Includes pole and ground spike for grass. Hard-surface bases available as extras: Cross Base +$34, Square Base +$42, Cross Base with Water Bag +$44. Standard 5-7 day shipping included. / Bandera de gota publicitaria de alta resistencia. Mantiene la tela tensada con el viento. Ideal para festivales y fachadas. Incluye poste y estaca para grama. Bases para piso duro disponibles como extra: Base en Cruz +$34, Base Cuadrada +$42, Base en Cruz con Bolsa de Agua +$44. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail"],
        materials: ["Premium Polyester Fabric"],
        variants: [
          { size: "Small 7 ft.", price: 171.00 },
          { size: "Medium 9 ft.", price: 171.00 },
          { size: "Large 11.2 ft.", price: 181.00 },
          { size: "X-Large 13.5 ft.", price: 206.00 }
        ],
        rush_price: 35.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "rectangle-flag",
        name: "Rectangle Advertising Flag",
        category: "Flags",
        image: "/images/covers/rectangle-flag.jpg",
        description: "Large rectangular fabric flag offering maximum print space for company logos and messaging. Includes pole and ground spike for grass. Hard-surface bases available as extras: Cross Base +$34, Square Base +$42, Cross Base with Water Bag +$44. Standard 5-7 day shipping included. / Bandera rectangular de gran formato para máxima área de impresión de logos corporativos. Incluye poste y estaca para grama. Bases para piso duro disponibles como extra: Base en Cruz +$34, Base Cuadrada +$42, Base en Cruz con Bolsa de Agua +$44. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail"],
        materials: ["Premium Polyester Fabric"],
        variants: [
          { size: "Small 8.5 ft.", price: 287.00 },
          { size: "Medium 11.8 ft.", price: 312.00 },
          { size: "Large 15 ft.", price: 337.00 }
        ],
        rush_price: 45.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "econo-feather-flag",
        name: "Econo Feather Flag (16ft)",
        category: "Flags",
        image: "/images/covers/econo-feather-flag.jpg",
        description: "Economical outdoor feather flag. Single-sided print that flutters gracefully in the wind. Includes ground spike stand. Standard 5-7 day shipping included. / Bandera pluma económica para exteriores. Impresión a una cara que ondea con el viento. Incluye estaca para tierra. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail"],
        materials: ["Premium Polyester Fabric"],
        variants: [
          { size: "One Size 16 ft.", price: 229.00 }
        ],
        rush_price: 30.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      },
      {
        id: "custom-pole-flag",
        name: "Custom Pole Flag",
        category: "Flags",
        image: "/images/covers/custom-pole-flag.jpg",
        description: "Double-sided or single-sided custom flag with grommet strips for standard flagpole installations. Full color high-definition prints. Standard 5-7 day shipping included. / Bandera clásica para mástil con ojales metálicos. Impresión en alta definición a una o doble cara. Envío estándar gratis (5-7 días).",
        themes: ["corporate", "expo", "retail", "wedding"],
        materials: ["Premium Polyester Fabric"],
        variants: [
          { size: "3ft x 2ft", price: 69.00 },
          { size: "5ft x 3ft", price: 133.00 },
          { size: "6ft x 4ft", price: 198.00 }
        ],
        rush_price: 15.00,
        rush_label: "Express 2-Day Shipping",
        rush_desc: "Deliver in 2 business days instead of standard 5-7 days."
      }
    ]
  },
  printEssentials: {
    title: "Business Printing & Paper Products",
    description: "Business cards, flyers, menus, event programs, stickers and labels with wholesale trade printing and blind shipping — plus vinyl banners, yard signs, decals and table covers. Priced with production and delivery included.",
    image: "/images/print/business-cards.jpg",
    items: [
      {
        id: "business-cards",
        name: "Business Cards",
        category: "Print Essentials",
        image: "/images/print/business-cards.jpg",
        description: "Premium 14pt business cards, full color on both sides with a smooth matte finish. Printed through our trade partner and shipped blind — your clients only see your brand.",
        themes: ["corporate", "retail"],
        price: 36.00,
        variants: [
          { size: "500 Cards (14pt, Both Sides)", price: 36.00 },
          { size: "1,000 Cards (14pt, Both Sides)", price: 50.00 }
        ]
      },
      {
        id: "flyers",
        name: "Flyers",
        category: "Print Essentials",
        image: "/images/print/flyers.jpg",
        description: "Full color flyers on 100lb gloss text, printed on both sides. Perfect for promotions, events and menus to go.",
        themes: ["corporate", "retail", "expo"],
        price: 75.00,
        variants: [
          { size: "4x6 in — 500", price: 75.00 },
          { size: "4x6 in — 1,000", price: 95.00 },
          { size: "5x7 in — 500", price: 79.00 },
          { size: "5x7 in — 1,000", price: 99.00 }
        ]
      },
      {
        id: "postcards",
        name: "Postcards",
        category: "Print Essentials",
        image: "/images/print/postcards.jpg",
        description: "4x6 in postcards on 14pt matte stock, full color on both sides. Great for thank-you mailers, promotions and save the dates.",
        themes: ["corporate", "retail", "wedding"],
        price: 99.00,
        variants: [
          { size: "4x6 in — 500", price: 99.00 },
          { size: "4x6 in — 1,000", price: 105.00 }
        ]
      },
      {
        id: "invitations-thank-you",
        name: "Invitations & Thank You Cards",
        category: "Print Essentials",
        image: "/images/print/invitations.jpg",
        description: "5x7 in flat invitations and thank you cards, full color on both sides on premium gloss stock. Envelopes available on request.",
        themes: ["wedding", "quinceanera", "birthday", "corporate"],
        price: 95.00,
        variants: [
          { size: "5x7 in — 500", price: 95.00 },
          { size: "5x7 in — 1,000", price: 119.00 }
        ]
      },
      {
        id: "restaurant-menus",
        name: "Restaurant Menus",
        category: "Print Essentials",
        image: "/images/print/menus.jpg",
        description: "8.5x11 in flat menus, full color on both sides on 100lb gloss text. Sharp photos, easy-to-read layouts, fast turnaround for restaurants and food trucks.",
        themes: ["corporate", "retail"],
        price: 59.00,
        variants: [
          { size: "8.5x11 in — 100", price: 59.00 },
          { size: "8.5x11 in — 250", price: 119.00 }
        ]
      },
      {
        id: "event-programs",
        name: "Event Programs (Booklets)",
        category: "Print Essentials",
        image: "/images/print/event-programs.jpg",
        description: "Saddle-stitched 8-page program booklets for weddings, quinceañeras, church services and ceremonies. Full color throughout with a self cover.",
        themes: ["wedding", "quinceanera", "corporate"],
        price: 265.00,
        variants: [
          { size: "5.5x8.5 in, 8 Pages — 100", price: 265.00 },
          { size: "5.5x8.5 in, 8 Pages — 250", price: 345.00 },
          { size: "8.5x11 in, 8 Pages — 100", price: 397.00 },
          { size: "8.5x11 in, 8 Pages — 250", price: 643.00 }
        ]
      },
      {
        id: "paper-stickers",
        name: "Stickers (Paper)",
        category: "Print Essentials",
        image: "/images/print/stickers.jpg",
        description: "3x3 in paper stickers with UV coating, individually cut. Indoor use — perfect for packaging, seals and handouts.",
        themes: ["corporate", "retail"],
        price: 75.00,
        variants: [
          { size: "3x3 in — 250", price: 75.00 },
          { size: "3x3 in — 500", price: 99.00 }
        ]
      },
      {
        id: "vinyl-roll-labels",
        name: "Vinyl Roll Labels",
        category: "Print Essentials",
        image: "/images/print/roll-labels.jpg",
        description: "3x3 in white vinyl roll labels with clear gloss laminate — waterproof and made for indoor and outdoor use. Ideal for product packaging, jars and bottles.",
        themes: ["corporate", "retail"],
        price: 179.00,
        variants: [
          { size: "3x3 in — 250", price: 179.00 },
          { size: "3x3 in — 500", price: 269.00 }
        ]
      },
      {
        id: "vinyl-banners",
        name: "Vinyl Banners",
        category: "Signage",
        image: "/images/print/vinyl-banners.jpg",
        description: "13 oz vinyl banners with grommets, full color single-sided print. Made through our Texas trade partner with next-day production.",
        themes: ["corporate", "retail", "expo", "birthday"],
        price: 42.00,
        variants: [
          { size: "2x4 ft", price: 42.00 },
          { size: "3x6 ft", price: 63.00 },
          { size: "4x6 ft", price: 76.00 },
          { size: "4x8 ft", price: 94.00 }
        ]
      },
      {
        id: "yard-signs",
        name: "Yard Signs",
        category: "Signage",
        image: "/images/print/yard-signs.jpg",
        description: "24x18 in coroplast yard signs, full color. For birthdays, graduations, real estate and business promotions. H-stakes available on request.",
        themes: ["birthday", "graduation", "corporate", "retail"],
        price: 18.00,
        variants: [
          { size: "24x18 in — 1 Sign", price: 18.00 },
          { size: "24x18 in — Pack of 10", price: 179.00 }
        ]
      },
      {
        id: "window-vehicle-decals",
        name: "Window & Vehicle Decals",
        category: "Signage",
        image: "/images/print/decals.jpg",
        description: "Custom decals and lettering for storefront windows, vehicles and equipment. Printed vinyl or cut vinyl, made to your size — installation available in DFW.",
        themes: ["corporate", "retail"],
        price: 25.00,
        variants: [
          { size: "2x2 ft", price: 25.00 },
          { size: "3x3 ft", price: 55.00 },
          { size: "4x4 ft", price: 95.00 }
        ]
      },
      {
        id: "table-covers",
        name: "Custom Table Covers",
        category: "Signage",
        image: "/images/print/table-covers.jpg",
        description: "Full color table covers with your logo, made for standard folding tables. A must for expos, markets and corporate events.",
        themes: ["corporate", "expo", "retail"],
        price: 129.00,
        variants: [
          { size: "6 ft Table", price: 129.00 },
          { size: "8 ft Table", price: 149.00 }
        ]
      }
    ]
  }
};
