import { Project, Award, Testimonial, Blog, Service, Experience } from "./types";

export const SERVICES: Service[] = [
  {
    id: "data-scientist",
    title: "Data Scientist at Amazon",
    icon: "Database",
    description: "Becoming a Data Scientist at Amazon Development Center, researching, designing, and optimizing highly scalable machine learning systems.",
    details: [
      "Advanced neural networks & large language models",
      "Large-scale forecasting & supply chain optimization",
      "Designing predictive engines for prime users",
      "Working on distributed clusters & big data systems",
      "Contributing to Amazon's core development centers"
    ]
  },
  {
    id: "movie-director",
    title: "Direct a Feature Movie",
    icon: "Film",
    description: "Orchestrating, writing, and directing an immersive feature film that blends captivating narratives with artistic cinematography.",
    details: [
      "Screenwriting & conceptual storyboarding",
      "Directing talented actors & visual designers",
      "Blending technical VFX with naturalistic lighting",
      "Crafting deep atmospheric soundscapes & music scores",
      "Bringing original cinematic worlds to life"
    ]
  },
  {
    id: "hardware-startup",
    title: "Teenage Engineering‑Inspired Startup",
    icon: "Sliders",
    description: "Co-founding an ultra-premium tech studio that designs breathtakingly tactile, functional, and artistic hardware and software objects.",
    details: [
      "Premium, tactile materials (aluminum, custom keys)",
      "High-fidelity synthesizers, music samplers, and speakers",
      "Minimalist design with incredibly playful interactions",
      "Bridging the physical and digital with pure analog feel",
      "Creating functional art pieces for creators worldwide"
    ]
  }
];

export const EXPERIENCE_TIMELINE: Experience[] = [
  {
    id: "exp1",
    year: "2025 - Present",
    role: "B.Tech in Artificial Intelligence and Data Science",
    company: "Dhanalakshmi Srinivasan University",
    description: "Joined Dhanalakshmi Srinivasan University to pursue a Bachelor of Technology in AI and Data Science, exploring cutting-edge neural architectures and analytical modeling."
  },
  {
    id: "exp2",
    year: "2024 - 2025",
    role: "Studied 11th Computer Science",
    company: "Secondary School Education",
    description: "Focused on core programming modules, database paradigms, and foundational algorithms."
  },
  {
    id: "exp3",
    year: "2012 - 2023",
    role: "Continued classes from Grade 1 to Grade 10",
    company: "School Education",
    description: "Built a strong fundamental academic foundation while spending hours in computer labs and hands-on technological environments."
  },
  {
    id: "exp4",
    year: "2008 (Sept 17)",
    role: "Born",
    company: "Kerala, India",
    description: "Started my journey on September 17, 2008, in Kerala, India."
  }
];

export const AWARDS: Award[] = [
  {
    id: "aw1",
    name: "Best Portfolio of the Year",
    organization: "Awwwards Winners",
    year: "2025",
    description: "Recognized for exceptional digital storytelling, visual layout hierarchy, and immersive user experiences in luxury creative portfolios."
  },
  {
    id: "aw2",
    name: "Gold Award - Automotive Fine Art",
    organization: "International Photography Awards",
    year: "2024",
    description: "Awarded for the 'Legacy on the Road' collection depicting 1950s SL Gullwings framed in brutalist architectural spaces."
  },
  {
    id: "aw3",
    name: "Red Dot Award: Best of the Best",
    organization: "Red Dot Design Museum",
    year: "2023",
    description: "Awarded to the editorial photography book 'Spokes and Shadows' for innovative material, printing, and typography curation."
  },
  {
    id: "aw4",
    name: "Outstanding Achievement in Art Direction",
    organization: "European Design Association",
    year: "2022",
    description: "Recognized for the brand launch visual system of the custom-restored classic Alpine sports collection."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote: "Abhinav has an incredible ability to bridge advanced data modeling with pristine visual designs. His neural network implementations are as elegant as his front-end layouts.",
    clientName: "Dr. Rajesh Kumar",
    clientRole: "Professor of Artificial Intelligence",
    company: "Dhanalakshmi Srinivasan University",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "t2",
    quote: "He prototypes faster than anyone I know. During our tech projects, he not only designed a gorgeous interface inspired by Teenage Engineering but also integrated a complete operational database in record time.",
    clientName: "Siddharth Nair",
    clientRole: "Hackathon Teammate & Lead Developer",
    company: "NextGen Tech Studio",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "t3",
    quote: "His visual aesthetic is pristine. He has a rare gift for understanding complex computer science problems, simplifying them, and wrapping them in beautiful, intuitive user experiences.",
    clientName: "Ananya Iyer",
    clientRole: "UI/UX Researcher & Peer",
    company: "Creative Coders Community",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj1",
    title: "LEGACY ON THE ROAD",
    category: "Automotive",
    year: "2025",
    location: "Berlin, Germany",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "An editorial deep dive into the legendary 1950s Mercedes SL Gullwing, framed beautifully within the dramatic grid geometries of Berlin's brutalist architecture. This series highlights the contrast between organic metallic curves and rigid concrete forms.",
    creativeProcess: "Utilizing Phase One 150MP digital backs paired with custom softboxes to precisely highlight the iconic shoulder lines of the Gullwing. The shooting took place over three days during early twilight hours to secure diffuse sky reflections on the silver-metallic finish.",
    results: "Featured as a double-spread layout in Heritage Drive Magazine, resulting in a gold medal at the International Photography Awards and three gallery exhibitions in Berlin and London.",
    technologies: ["Phase One IQ4 150MP", "Broncolor Scoro 3200G", "Schneider Kreuznach Blue Ring Lenses", "Custom Silver Pola Filters"],
    client: "Mercedes Heritage Foundation",
    featured: true
  },
  {
    id: "proj2",
    title: "SILVER BULLET",
    category: "Automotive",
    year: "2024",
    location: "Munich, Germany",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "A celebration of classic air-cooled German engineering. This minimal photographic study isolates the iconic silhouette of the vintage silver Porsche 911 Coupe against a stark, high-contrast, pure-white backdrop.",
    creativeProcess: "Shot inside a custom studio with an overhead 20-meter light diffuser bank to isolate the car's body lines. We focused strictly on high-contrast lighting to let the natural reflections define the shape without environmental noise.",
    results: "Published in Satoshi Design Digest and sold as an exclusive series of 50 museum-grade fine art prints, which sold out in under 48 hours.",
    technologies: ["Hasselblad H6D-100c", "Bespoke Overhead Diffuser Sails", "Leica M11 (for secondary close-ups)", "Profoto D2 Industrial Strobes"],
    client: "Private Porsche Collector, Munich",
    featured: true
  },
  {
    id: "proj3",
    title: "CRIMSON SPEEDSTER",
    category: "Cinematic",
    year: "2025",
    location: "California, USA",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "The classic American dream immortalized under the warm golden hour sun of the Pacific Coast Highway. Featuring a pristine vintage red Chevrolet Corvette, this series evokes nostalgia, speed, and timeless freedom.",
    creativeProcess: "Shot using tracking chase-vehicles mounted with stabilized gymbals, during sunrise and sunset. We captured the car at high speeds to freeze the motion of wheels while blurring the dramatic coastal background.",
    results: "Selected for the national branding campaign of the Pebble Beach Concourse, generating over 1.2M organic impressions across social networks.",
    technologies: ["Sony FX9 Cinema Rig", "DJI Ronin 2 Stabilizer", "Zeiss Supreme Prime Lenses", "Arri Skypanel Reflector"],
    client: "Pebble Beach Classic Club",
    featured: true
  },
  {
    id: "proj4",
    title: "CHROME & COUTURE",
    category: "Art Direction",
    year: "2024",
    location: "New York, USA",
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "A high-fashion editorial campaign blending luxury avant-garde styling with the chrome details of a mid-century classic Cadillac. This project bridges the gap between automotive sculpture and human tailoring.",
    creativeProcess: "Collaborated with New York based fashion designers and stylists to match fabrics with the chrome reflections and color scheme of the vehicle. We used deep, directional studio strobes to cast dramatic editorial shadows.",
    results: "Published in Obys Editorial & Vogue Italia (Digital), lauded as an outstanding example of modern fashion-automotive crossover.",
    technologies: ["Leica S3 Medium Format", "Elinchrom ELB 1200 Packs", "Leica Summarit-S 70mm Lens", "Capture One Pro Realtime Tethering"],
    client: "Vanguard Fashion Group",
    featured: true
  },
  {
    id: "proj5",
    title: "BRUTALIST GRILLE",
    category: "Automotive",
    year: "2025",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1494976388531-d1058094e2fd?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "An intensive graphic design and architectural exploration of classic muscle car grilles, juxtaposed with the geometric concrete layers of the Paris Banlieues.",
    creativeProcess: "High-contrast architectural framing. We isolated the horizontal bars of the classic Ford Mustang's grille with shadows cast from brutalist architectural projections. This required precise timing during high noon.",
    results: "Displayed as a large-scale print installation at the Paris Photo Exhibition, receiving high praises for structural minimalism.",
    technologies: ["Phase One 150MP", "Schneider 120mm Macro Lens", "Natural Shadow Casting Reflector Sails", "Phase One Trichromatic Sensor"],
    client: "Parisian Museum of Contemporary Art",
    featured: false
  },
  {
    id: "proj6",
    title: "MONOCHROME APEX",
    category: "Minimalist",
    year: "2024",
    location: "Milan, Italy",
    image: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "An ultra-minimalist black and white study focusing strictly on headlights and front grilles of historically valuable pre-war vintage race cars.",
    creativeProcess: "Captured in deep darkness inside an industrial hangar, illuminated only by a single handheld neon light stick moved during an 8-second exposure to paint custom white light ribbons across the steel body.",
    results: "Won the European Design Association Merit Certificate in Milan and became the permanent digital background of the Italian Historic Racing Club.",
    technologies: ["Hasselblad 907X 50C", "XCD 45mm F3.5 Lens", "Bespoke Long Exposure Light Bars", "Handheld Neon Sticks"],
    client: "Milano Vintage Racing Club",
    featured: false
  },
  {
    id: "proj7",
    title: "COCKPIT NOSTALGIA",
    category: "Details",
    year: "2025",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "An intimate macro study of the inner cockpits of classic luxury vintage sports cars, featuring real leather stitching, hand-polished wood trim, and timeless Swiss clock dials.",
    creativeProcess: "Shot using specialized macro-focusing bellows and extreme depth-of-field stacking. We captured the complex layers of glass dials, metal gauges, and grain structures of leather panels.",
    results: "Featured in Obys Agency's premium publication and showcased at the London Design Festival in the micro-luxury pavilion.",
    technologies: ["Phase One XF System", "120mm LS Macro Lens", "Cognisys StackShot rail system", "Profoto B10X Strobes"],
    client: "The London Restoration Guild",
    featured: false
  },
  {
    id: "proj8",
    title: "DESERT HORIZON",
    category: "Cinematic",
    year: "2024",
    location: "Nevada Desert, USA",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Capturing a cinematic drive of a classic dark muscle car kicking up sand across the vast, empty salt flats of Nevada under an orange and purple desert sky.",
    creativeProcess: "Utilized dynamic drone cameras flying at 80mph matched with ground-based high-speed tracking rigs. The primary goal was to capture the sheer speed, dust clouds, and expansive horizontal lines of the desert.",
    results: "Featured in international automotive commercials and nominated for Best Cinematic Photography at the LA Short Media Awards.",
    technologies: ["DJI Inspire 3 Drone", "Zenmuse X9-8K Air", "Red V-Raptor Cinematic Camera", "Anamorphic Cooke Lenses"],
    client: "Nevada Desert Tourism Board",
    featured: false
  },
  {
    id: "proj9",
    title: "MIDNIGHT CRUISER",
    category: "Automotive",
    year: "2025",
    location: "Tokyo, Japan",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "A dark vintage Aston Martin DB5 navigating Tokyo's rain-slicked streets under neon lights. This series plays with reflections of pink and blue glowing signage across wet metallic body panels.",
    creativeProcess: "Shot completely hand-held during midnight rainstorms, leveraging ultra-fast f/1.2 prime lenses and extremely high ISO performance to capture natural ambient city lights without strobe interference.",
    results: "Presented as a multimedia digital exhibition at the Tokyo Ginza Art Gallery with over 45k physical attendees over two weeks.",
    technologies: ["Sony A1 Camera", "Sony FE 50mm f/1.2 GM Lens", "Kase Circular Magnetic Polarizer", "Lightweight Handheld LED panels"],
    client: "Aston Martin Japan Club",
    featured: true
  },
  {
    id: "proj10",
    title: "STEEL & SHADOW",
    category: "Automotive",
    year: "2024",
    location: "Chicago, USA",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "An underground garage photoshoot featuring a classic Dodge Charger. We highlighted the sharp, aggressive angles of this American classic using intense chiaroscuro shadows.",
    creativeProcess: "Used the concrete columns of the underground garage to fragment the light sources, throwing parts of the vehicle's body into complete darkness while highlighting select chrome accents and badges.",
    results: "Won first prize at the Chicago Fine Art Automotive Exposition and was published in Gear and Oil Magazine.",
    technologies: ["Leica M11 Rangefinder", "Leica Summilux-M 35mm f/1.4 Lens", "Godox AD600 Pro Strobes", "Aputure Spotlight Mounts"],
    client: "Chicago Restoration Atelier",
    featured: false
  },
  {
    id: "proj11",
    title: "REFINED SPEED",
    category: "Fine Art",
    year: "2025",
    location: "Rome, Italy",
    image: "https://images.unsplash.com/photo-1562591176-b2915593c2a4?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "A macro study of complex wire-spoke vintage wheels and polished wheel nuts, showcasing the meticulous craftsmanship and precision of mid-century racing builders.",
    creativeProcess: "Utilizing custom macro tilt-shift bellows to control the focal plane precisely across the diagonal axes of the wire wheels, isolating individual spokes in crystal clarity against blurred backdrops.",
    results: "Sold as limited edition prints in fine art galleries in Florence and Venice, praised for capturing 'mechanic watchmaking on a vehicular scale.'",
    technologies: ["Hasselblad H6D-100c", "Hasselblad HTS 1.5 Tilt Shift Adapter", "Profoto Pro-11 Generators", "Bespoke White Foil Reflectors"],
    client: "Scuderia Historical Collection",
    featured: false
  },
  {
    id: "proj12",
    title: "AERO DYNAMICS",
    category: "Fine Art",
    year: "2024",
    location: "Los Angeles, USA",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    secondaryImages: [
      "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "A graphic, high-contrast visual exploration of the iconic 1959 Cadillac Eldorado's massive rear tailfins and red bullet taillights, shot against the palm-lined sky of Beverly Hills.",
    creativeProcess: "High-contrast dynamic low-angle composition. We captured the sharp fins cutting into the sky using deep polarized blue filters to enhance the sky saturation and minimize body-reflection glares.",
    results: "Featured on the cover of the luxury design magazine 'Curve & Chrome' and purchased by a private museum for permanent wall display.",
    technologies: ["Phase One IQ4 150MP", "Schneider Blue Ring 80mm Lens", "B+W Polarizing Filters", "Natural Sun-Dappled Shadows"],
    client: "Beverly Hills Vintage Motors",
    featured: false
  }
];

export const GALLERY_IMAGES = [
  {
    id: "gal1",
    url: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80",
    title: "Mercedes 300SL Side Profiles",
    category: "Vintage",
    aspect: "portrait", // aspect ratio class suggestion
  },
  {
    id: "gal2",
    url: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80",
    title: "Minimalist Gullwing Frontal Profile",
    category: "Minimalist",
    aspect: "landscape",
  },
  {
    id: "gal3",
    url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    title: "Silver Porsche 911 Coast Drive",
    category: "Action",
    aspect: "square",
  },
  {
    id: "gal4",
    url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
    title: "Air-cooled Rear Grill Details",
    category: "Details",
    aspect: "portrait",
  },
  {
    id: "gal5",
    url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
    title: "Corvette Stingray Rear Tailfins",
    category: "Vintage",
    aspect: "landscape",
  },
  {
    id: "gal6",
    url: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?auto=format&fit=crop&w=800&q=80",
    title: "High-Gloss Crimson Reflections",
    category: "Details",
    aspect: "portrait",
  },
  {
    id: "gal7",
    url: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80",
    title: "Couture Fashion meets Classic Metal",
    category: "Fashion",
    aspect: "square",
  },
  {
    id: "gal8",
    url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    title: "Chrome Silhouette and Silk Fabrics",
    category: "Fashion",
    aspect: "portrait",
  },
  {
    id: "gal9",
    url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80",
    title: "Classic Wooden Nardi Steering Wheel",
    category: "Details",
    aspect: "landscape",
  },
  {
    id: "gal10",
    url: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
    title: "Tokyo Neon Reflections on Dark Aston",
    category: "Action",
    aspect: "portrait",
  },
  {
    id: "gal11",
    url: "https://images.unsplash.com/photo-1562591176-b2915593c2a4?auto=format&fit=crop&w=800&q=80",
    title: "Vintage Italian Racing Wire Spokes",
    category: "Minimalist",
    aspect: "square",
  },
  {
    id: "gal12",
    url: "https://images.unsplash.com/photo-1494976388531-d1058094e2fd?auto=format&fit=crop&w=800&q=80",
    title: "Ford Mustang Brutalist Profile",
    category: "Vintage",
    aspect: "landscape",
  }
];

export const BLOG_POSTS: Blog[] = [
  {
    id: "b1",
    title: "The Geometry of Shadows in Post-War Car Design",
    category: "Insights",
    readTime: "6 Min Read",
    image: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=600&q=80",
    date: "June 18, 2026",
    excerpt: "Exploring how post-war automotive designers utilized aeronautical geometries, and how to capture these harsh metal intersections using modern medium-format digital sensors."
  },
  {
    id: "b2",
    title: "Medium Format vs. 120mm Film: An Editorial Dialogue",
    category: "Technical",
    readTime: "9 Min Read",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80",
    date: "May 24, 2026",
    excerpt: "A deeply technical comparison between the clinical precision of 150-megapixel digital phase sensors and the organic, rich grain of analog high-speed monochrome films."
  },
  {
    id: "b3",
    title: "Sculpting Chrome: The Art of Light-Painting in Hangar Environments",
    category: "Art Direction",
    readTime: "5 Min Read",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80",
    date: "April 11, 2026",
    excerpt: "How to eliminate unwanted environmental reflections on high-gloss chrome curves. A detailed guide on managing light banks and setting up long-exposure sweeps."
  }
];
