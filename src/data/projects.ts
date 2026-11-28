import type { Project } from "./types";

// Add, remove, or reorder projects here. Filters on the Projects page are
// built automatically from each project's "category". Set featured: true to
// show a project on the home page.
export const projects: Project[] = [
  {
    "id": "mysticdeck",
    "name": "MysticDeck",
    "emoji": "🔮",
    "category": "Website",
    "badge": "Featured",
    "featured": true,
    "image": "/images/projects/mysticdeck.webp",
    "description": "A full-stack web application designed for daily intuitive self-reflection, mindfulness journaling, and personalized Tarot readings with 3D flip mechanics.",
    "homeBlurb": "Mindful Tarot Journaling & Intuitive Guidance App with 3D card flips, Firebase sync, and 3D shaders.",
    "tools": [
      "HTML5",
      "Tailwind CSS",
      "Vanilla JS",
      "Three.js",
      "Vanta.js",
      "Firebase",
      "Firestore"
    ],
    "details": [
      {
        "heading": "Project Overview",
        "items": []
      },
      {
        "heading": "Key Features & Highlights",
        "items": [
          {
            "label": "Interactive 1-Card Daily Draw with 3D Flip Animation:",
            "text": "Realistic 3D card flipping mechanics powered by CSS3 Perspective. Supports full 78 Major & Minor Arcana cards (Upright & Reversed orientation logic) with dual asset engine fallback."
          },
          {
            "label": "Multi-Pillar Intuitive Guidance:",
            "text": "Instant, contextual daily reflections tailored across 3 core life dimensions: Career & Academic Growth, Relationship & Emotional Dynamics, and Mental Health & Self-Care Mindfulness."
          },
          {
            "label": "Firebase Authentication & Cloud Storage:",
            "text": "Supports 1-Click Google Sign-In and Email/Password authentication. Cloud Firestore NoSQL Database sync for user journal reflections, mood metrics, and draw history (with automatic LocalStorage fallback for guests)."
          },
          {
            "label": "Mindful Journal & Mood Tracker:",
            "text": "Interactive mood selection (Peaceful, Reflective, Anxious, Energetic, Tired, Melancholic) with a dedicated Journal History Drawer to track emotional trends over time."
          },
          {
            "label": "Automated WhatsApp Private Reading Upsell Engine:",
            "text": "Integrated service package showcase (1-2 Cards, 3 Cards Standard, 6 Cards Deep, 9 Cards Ultimate) with a Unique Customer Code Generator (ARC-XXXX / MYSTIC-XXXX) that auto-populates structured WhatsApp booking messages directly to reader Earen (+62 812-8846-7698)."
          },
          {
            "label": "Immersive Shader Aesthetics:",
            "text": "Interactive 3D atmospheric background rendered using Vanta.js (Fog Shader) and Three.js with a custom dark-mystic color palette (#543A7E Royal Violet, #25291C Deep Forest, #FFE099 Gold, #C8ADC0 Soft Lavender)."
          }
        ]
      },
      {
        "heading": "Tech Stack & Architecture",
        "items": [
          {
            "label": "Frontend UI:",
            "text": "HTML5, Tailwind CSS, Modern JavaScript (ES6+), FontAwesome Icons, Poppins Typography"
          },
          {
            "label": "3D & Shader Graphics:",
            "text": "Three.js (r134), Vanta.js (Fog Shader Engine), Standalone SVG Vector Generator"
          },
          {
            "label": "Backend & Cloud Database:",
            "text": "Firebase Authentication (Google OAuth & Email/Password), Cloud Firestore NoSQL Database"
          },
          {
            "label": "Integrations & Hosting:",
            "text": "WhatsApp Deep Linking API, Git, GitHub, Vercel"
          }
        ]
      }
    ],
    "links": [
      {
        "label": "Live Site",
        "href": "https://mysticdeck.vercel.app",
        "kind": "live-site"
      },
      {
        "label": "GitHub",
        "href": "https://github.com/arendilo/MysticDeck",
        "kind": "github"
      }
    ]
  },
  {
    "id": "stokko",
    "name": "STOKKO",
    "category": "Website",
    "featured": true,
    "image": "/images/projects/stokko.webp",
    "description": "A data-driven grocery marketplace engineered to help buyers track real-world price trends and empower sellers with business analytics.",
    "homeBlurb": "A web-based marketplace built for UMKM sellers, with price insights and seller analytics.",
    "tools": [
      "Node.js",
      "Express",
      "MySQL",
      "JWT",
      "Google OAuth 2.0",
      "Frontend Architecture"
    ],
    "details": [
      {
        "heading": "Role & Contributions",
        "items": [
          {
            "text": "Served as the Lead Frontend & UI/UX Developer, spearheading the user-facing experience and interface architecture from conception to delivery."
          },
          {
            "text": "Designed intuitive user flows and responsive layouts tailored to two distinct user tiers: buyers seeking price transparency and sellers managing business metrics."
          }
        ]
      },
      {
        "heading": "Key Features & User Experience",
        "items": [
          {
            "label": "Buyer Experience & Price Insights:",
            "text": "Designed interactive interfaces for Premium subscribers to visualize historical price trends and receive predictive alerts, turning raw market data into actionable savings insights."
          },
          {
            "label": "Seller Analytics Dashboard:",
            "text": "Built streamlined data visualization components enabling merchants to track revenue streams, monitor product performance metrics, and optimize local product visibility."
          },
          {
            "label": "User-Centric Design:",
            "text": "Focused heavily on accessibility and clarity, ensuring complex data sets—such as dynamic price fluctuations and revenue tracking—remained digestible and easy to navigate."
          }
        ]
      },
      {
        "heading": "Outcomes & Impact",
        "items": [
          {
            "text": "Successfully translated a real-world problem into a fully realized, polished web platform centered on utility and transparent market data."
          },
          {
            "text": "Elevated personal expertise in product design, frontend architecture, and user experience strategy through end-to-end execution of a production-ready application."
          }
        ]
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/arendilo/stokko",
        "kind": "github"
      }
    ]
  },
  {
    "id": "swapify",
    "name": "Swapify",
    "category": "UI/UX Draft",
    "featured": true,
    "image": "/images/projects/swapify.webp",
    "description": "A peer-to-peer learning and skill-swapping platform concept designed to bridge academic struggles and combat student isolation.",
    "homeBlurb": "A peer-to-peer skill exchange platform concept designed to tackle student isolation.",
    "tools": [
      "Figma",
      "User Flows",
      "System Architecture",
      "UI/UX Case Study"
    ],
    "details": [
      {
        "heading": "Problem Statement & Insight",
        "items": [
          {
            "label": "Root Inspiration:",
            "text": "Identified a critical pain point from early university experiences where peer support was vital for academic recovery."
          },
          {
            "label": "Target Audience Pain Points:",
            "text": "Recognized that shy students or those without established social circles often struggle in silence, lacking safe avenues to ask questions or seek help outside formal lectures."
          },
          {
            "label": "Core Opportunity:",
            "text": "Created a solution to democratize peer assistance, helping students combat isolation while simultaneously improving academic performance and building meaningful social connections."
          }
        ]
      },
      {
        "heading": "Key Features & Solution",
        "items": [
          {
            "label": "Skill-Swapping Ecosystem:",
            "text": "Developed user flows that enable students to trade expertise across diverse domains—ranging from core coursework to foreign languages and personal hobbies."
          },
          {
            "label": "Inclusive Community Building:",
            "text": "Designed intuitive navigation and matching systems to make seeking help approachable, reducing the anxiety of reaching out to instructors or unfamiliar classmates."
          }
        ]
      },
      {
        "heading": "Outcomes & Impact",
        "items": [
          {
            "text": "Successfully translated a personal student challenge into a comprehensive UI/UX case study."
          },
          {
            "text": "Delivered a high-impact digital product concept focused on user empathy, community engagement, and accessible education."
          }
        ]
      }
    ],
    "links": [
      {
        "label": "Figma",
        "href": "https://www.figma.com/design/64H9O5mE4kNNsG8tUU0yGL/SWAPIFY?node-id=0-1&t=z79vp1LvUXba4fkx-1",
        "kind": "figma"
      }
    ]
  },
  {
    "id": "genshin-import",
    "name": "Genshin Import",
    "category": "UI/UX Draft",
    "featured": false,
    "image": "/images/projects/genshin.webp",
    "description": "A RPG-themed mobile e-commerce application built with Flutter and Node.js, featuring role-based weapon catalog management.",
    "tools": [
      "Flutter",
      "Node.js",
      "Express",
      "MySQL",
      "JWT Auth",
      "Figma"
    ],
    "details": [
      {
        "heading": "Architecture & Backend Engineering",
        "items": [
          {
            "text": "Engineered a robust backend infrastructure using Node.js, Express, and MySQL, managing complex database relations and building secure REST APIs."
          },
          {
            "text": "Implemented secure JWT (JSON Web Token) authentication and role-based access control (RBAC):",
            "sub": [
              {
                "text": "Equipped with full privileges to manage the weapon inventory, including inserting new data, updating existing entries, and deleting records.",
                "label": "Admin:"
              },
              {
                "text": "Granted full access to browse the catalog and purchase weapons without any quantity limits.",
                "label": "User:"
              }
            ]
          },
          {
            "text": "Defined core weapon data attributes requiring an ID, Name, Type, Description, Stock, Image, and Price."
          }
        ]
      },
      {
        "heading": "Frontend Development & UI/UX Design",
        "items": [
          {
            "text": "Developed the cross-platform mobile frontend using Flutter, overcoming the learning curve to successfully bridge the client-side interface with the Node.js backend."
          },
          {
            "text": "Designed an immersive RPG-inspired fantasy aesthetic featuring a deep dark background (#0F0820), mystical purple gradients, and signature gold accents (#D4AF37)."
          },
          {
            "text": "Configured classic Serif typography alongside optimized UI feedback elements including rarity star icons, \"SOLD OUT\" status badges, and gold Mora currency pricing text."
          },
          {
            "text": "Focused heavily on usability by integrating a horizontal category filter bar (Sword, Claymore, Polearm, Bow, Catalyst) and a real-time search bar for high contrast accessibility."
          }
        ]
      },
      {
        "heading": "Challenges & Outcomes",
        "items": [
          {
            "text": "Successfully troubleshot and resolved complex cross-platform integration hurdles, specifically configuring Google OAuth authentication for both Web and Android environments."
          },
          {
            "text": "Delivered a fully functional, end-to-end full-stack mobile application that provided invaluable hands-on experience in API connectivity, database administration, and hybrid mobile development."
          }
        ]
      }
    ],
    "links": [
      {
        "label": "Figma",
        "href": "https://www.figma.com/design/zefLWSlhVFM3aN9llj0kxO/Genshin-Import?node-id=0-1&t=cP61WL8ncRnap3Rg-1",
        "kind": "figma"
      }
    ]
  },
  {
    "id": "v-phone",
    "name": "V-Phone: Tech E-Commerce Concept",
    "category": "Website",
    "featured": false,
    "image": "/images/projects/vphone.webp",
    "description": "A complete product e-commerce website built from scratch with custom tech branding, original product photography, and Vanilla JS.",
    "tools": [
      "HTML5",
      "Custom CSS3",
      "Vanilla JavaScript",
      "Figma",
      "Photography"
    ],
    "details": [
      {
        "heading": "Design Process & Execution",
        "items": [
          {
            "label": "End-to-End Creative Ownership:",
            "text": "Managed all facets of the project lifecycle, from creating original branding elements (logo design, product posters) to capturing and editing product photography."
          },
          {
            "label": "UI/UX Prototyping:",
            "text": "Designed intuitive user interfaces and layouts within Figma, establishing a polished visual aesthetic tailored for tech consumers."
          },
          {
            "label": "Frontend Development:",
            "text": "Programmed the complete user-facing experience from scratch using semantic HTML, custom CSS styling, and Vanilla JavaScript, translating the core design vision into an interactive web platform."
          }
        ]
      },
      {
        "heading": "Outcomes & Impact",
        "items": [
          {
            "text": "Successfully delivered a complete, end-to-end web development project that bridged design concept with technical implementation."
          },
          {
            "text": "Gained hands-on experience balancing visual design, asset production, and native frontend coding as a solo developer."
          }
        ]
      }
    ],
    "links": [
      {
        "label": "Live Site",
        "href": "https://v-phones.netlify.app/",
        "kind": "live-site"
      }
    ]
  },
  {
    "id": "iwlyg",
    "name": "I Won't Let You Go",
    "category": "Songs",
    "badge": "Favorite Track",
    "featured": true,
    "image": "/images/projects/iwlyg.webp",
    "description": "\"i wont let you go\" is a deeply personal and vulnerable track that captures the quiet agony of loving an avoidant partner. Written from raw, lived experience, the song dives into the exhausting cycle of dealing with sudden silent treatments—knowing logically that they just need a moment of isolation to breathe, yet fighting off the crushing fear and late-night tears of feeling like they are slipping away. Balancing the exhaustion of overthinking with an unwavering devotion, the song serves as a stubborn, heartfelt promise: even if they pull away or try to walk out, the narrator refuses to let them go.",
    "homeBlurb": "A deeply personal track capturing the quiet agony and stubborn promise of loving an avoidant partner.",
    "tools": [
      "GarageBand",
      "Logic Pro",
      "Songwriting",
      "Vocals"
    ],
    "links": [
      {
        "label": "Spotify",
        "href": "https://open.spotify.com/track/2dgnJTEpVnGewsrbXoNxVw?si=2ec65ec2599f48df",
        "kind": "spotify"
      },
      {
        "label": "Apple Music",
        "href": "https://music.apple.com/gb/album/i-wont-let-you-go/1896096554?i=6765840722",
        "kind": "apple-music"
      }
    ],
    "audio": "/audio/IWLYG.mp3",
    "lyrics": "[Verse 1]\nYou texted me and said\nYou need time alone\nI shouldn’t be calling ur phone\nBut I feel so cold\n\nIt's freezing until my bone\nI curled into a ball\nEven when a time like this\nYou still the one that I ever miss\n\n[Pre-Chorus]\nI should've listened, that you just need time\nThat you were fine, but I get too worried, because\n\n[Chorus]\nEveryday I'm scared of losing you\nCrying late at night thinking how I live without you\nIf you go..\nI won't let you go\n\n[Verse 2]\nEvery little spark can burn\nInto something greater\nI just wished the reason was not\nMy dream turned reality\n\n[Bridge]\nYou keep me waiting while\nI’m about to go insane\nWe’ve been apart for quite a while\nAnd without you brings me pain\n\n[Chorus]\nEveryday I'm scared of losing you\nCrying late at night thinking how I live without you\nIf you go..\nI won't let you go\n\n[Outro]\nI hope you are the one\nUntil the end of time\nI don't need someone else to run\nCause you're enough to be mine"
  },
  {
    "id": "love",
    "name": "LOVE",
    "category": "Songs",
    "featured": false,
    "description": "The song is a heartfelt exploration of deep, unconditional affection and the vulnerability that comes with falling completely for someone. It captures the progression of quiet admiration into an overwhelming, all-encompassing love—highlighted by sweet, grounded imagery like taking late-night walks on the beach and finding comfort in someone's presence. Rather than holding back, the narrator embraces the emotional risk of falling fast and hard, expressing a raw commitment to love without limits (\"couldn't love you only halfway\"). It's a gentle, romantic dedication centered on genuine appreciation, quiet devotion, and a willingness to stay by someone's side through everything.",
    "tools": [
      "BandLab",
      "GarageBand",
      "Songwriting",
      "Vocals"
    ],
    "links": [
      {
        "label": "Spotify (Unreleased)",
        "disabled": true,
        "kind": "unreleased"
      },
      {
        "label": "Apple Music (Unreleased)",
        "disabled": true,
        "kind": "unreleased"
      }
    ],
    "audio": "/audio/Love-Song.mp3",
    "lyrics": "[Verse 1]\nDay by days i feel my love, growing even more stronger\nYour beautiful smile, your beautiful eyes, i fall into it, deep inside\nI cant look away, my heart keep beating faster, when you look at me and smile\nSuddenly I realize, Is this what they called, falling love at the first sight\n\n[Chorus]\nI dont know did you feel the same\nBut this is the risk that i would take\nDid you feel how much i fall in to you\nI just feel that i couldn’t love you only halfway\n\n[Verse 2]\nI take you for night walk on the beach, cause i know you love the sea\nYour eyes were sparkling, when you talk about your day, i hope i see it everyday\nYou had a charms that not everyone have, you the only perfect one i see\nAnd i’ll be here whenever you need me, whenever you felt so lonely\n\n[Chorus]\nI dont know did you feel the same\nBut this is the risk that i would take\nDid you feel how much i fall in to you\nI just feel that i couldn’t love you only halfway"
  },
  {
    "id": "we-have-ridden-the-stars",
    "imagePosition": "center",
    "name": "We Have Ridden The Stars",
    "category": "Graphic Design",
    "featured": false,
    "image": "/images/projects/ridden-the-stars.webp",
    "description": "A space-themed lyric poster inspired by Conan Gray's \"Astronomy\", crafted with custom vector typography in Figma.",
    "tools": [
      "Figma",
      "Vector Typography",
      "Visual Concept",
      "Print Layout"
    ],
    "details": [
      {
        "heading": "Design Process & Execution",
        "items": [
          {
            "label": "Inspiration & Concept Curation:",
            "text": "Conducted visual research on Pinterest to establish a celestial, space-oriented aesthetic aligned with the song’s lyrical themes."
          },
          {
            "label": "Prototyping & Layout Drafting:",
            "text": "Developed initial sketches and wireframed layout structures within Figma to balance typographic hierarchy with visual imagery."
          },
          {
            "label": "Custom Typography:",
            "text": "Hand-lettered key phrases—specifically \"Ridden,\" \"The,\" and \"Stars\"—using Figma’s native vector and pen tools to create unique, bespoke display typography."
          },
          {
            "label": "Client Collaboration & Customisation:",
            "text": "Managed client feedback loops by presenting early drafts, followed by a structured form process to seamlessly integrate specific personalization requests, text adjustments, and photo replacements."
          }
        ]
      },
      {
        "heading": "Outcomes & Impact",
        "items": [
          {
            "text": "Successfully delivered a fully customised, high-resolution graphic asset optimized for print production."
          },
          {
            "text": "Streamlined the end-to-end design pipeline within a single collaborative platform, significantly improving proficiency in Figma's vector networks and component management."
          }
        ]
      }
    ],
    "links": [
      {
        "label": "Behance",
        "href": "https://www.behance.net/gallery/255128229/We-Have-Ridden-The-Stars",
        "kind": "behance"
      }
    ]
  },
  {
    "id": "highschool-yearbook-design",
    "imagePosition": "center",
    "name": "Highschool Yearbook Design",
    "category": "Graphic Design",
    "featured": false,
    "image": "/images/projects/poster.webp",
    "description": "A medieval-themed high school yearbook design suite combining Renaissance textures, ornate framing, and multi-layered spreads.",
    "tools": [
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Layout Composition",
      "Typography"
    ],
    "details": [
      {
        "heading": "Design Process & Execution",
        "items": [
          {
            "label": "Thematic Curation & Asset Development:",
            "text": "Established a rich, historic visual language featuring aged parchment textures, ornate Renaissance-style carved frames, and classical botanical illustrations using Adobe Illustrator for vector framing and ornament arrangement."
          },
          {
            "label": "Layout Composition & Photo Manipulation:",
            "text": "Built multi-layered editorial layouts in Adobe Photoshop, harmonizing group photography, vintage oval frames, and custom typography to give each spread the authentic feel of a royal manuscript or classical gallery catalog."
          },
          {
            "label": "Typographic Hierarchy:",
            "text": "Integrated classic calligraphy and serif display fonts for section titles (such as class designations and faculty greetings) paired with clean, legible formatting for student bios, quotes, and social handles."
          }
        ]
      },
      {
        "heading": "Outcomes & Impact",
        "items": [
          {
            "text": "Delivered a cohesive, highly detailed yearbook design set that captured a distinct medieval narrative."
          },
          {
            "text": "Blended traditional historical motifs with modern graphic layout techniques, resulting in a memorable and visually striking keepsake for the graduating class."
          }
        ]
      }
    ],
    "links": [
      {
        "label": "Behance",
        "href": "https://www.behance.net/gallery/255128055/Highschool-Yearbook-Design",
        "kind": "behance"
      }
    ]
  }
];
