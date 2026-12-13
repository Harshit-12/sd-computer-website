
// src/pages/blog/blogData.js

// --------------------------------------------------
// BLOG CATEGORIES
// Add or remove categories whenever required.
// --------------------------------------------------

export const blogCategories = [
  "All Articles",
  "Laptop Buying Guides",
  "Computer Tips",
  "Repair & Troubleshooting",
  "CCTV & Security",
  "Printers & Accessories",
  "Education Technology",
];

// --------------------------------------------------
// BLOG ARTICLES
// Add every new article as an object in this array.
// --------------------------------------------------

export const blogs = [
  {
    slug: "new-vs-refurbished-laptop",

    title: "New vs Refurbished Laptop: Which Should You Buy?",

    description:
      "Compare cost, condition, warranty and performance to choose a laptop that suits your budget and everyday needs.",

    category: "Laptop Buying Guides",

    coverImage:
      "/images/blogs/new-vs-refurbished-laptop.png",

    coverAlt:
      "New and refurbished business laptops displayed side by side",

    author: "SD COMPUTERS",

    publishedAt: "2026-12-13",

    updatedAt: "2026-12-13",

    readTime: "6 min read",

    featured: true,

    keywords: [
      "new vs refurbished laptop",
      "refurbished laptops Kanpur",
      "laptop buying guide",
      "best laptop for students",
    ],

    intro:
      "Choosing a laptop is easier when you compare the machine against the work you need it to do. A new laptop offers an unused device and manufacturer warranty terms, while a properly inspected refurbished laptop may offer stronger specifications for a lower price. The right choice depends on condition, warranty, configuration and your budget.",

    sections: [
      {
        heading: "What Is a New Laptop?",

        image: "/images/blogs/new-laptop.png",

        imageAlt: "New laptop on a clean desk",

        paragraphs: [
          "A new laptop is sold as unused and generally comes with the manufacturer's standard warranty, subject to the brand's terms.",

          "It can be a good choice when you want the latest platform, a fresh battery and a clear warranty route.",

          "Before buying, compare the processor generation, RAM, SSD capacity, display, ports and warranty coverage—not just the model name.",
        ],
      },

      {
        heading: "What Is a Refurbished Laptop?",

        image:
          "/images/blogs/refurbished-laptop-check.png",

        imageAlt:
          "Technician inspecting a refurbished laptop",

        paragraphs: [
          "A refurbished laptop is a previously owned, returned or pre-used device that has been inspected and may have been repaired or restored before resale.",

          "The word refurbished alone does not guarantee a particular grade or quality standard.",

          "Ask who inspected the device, what tests were completed, whether the battery was checked, what accessories are included and exactly what warranty or return terms apply.",
        ],
      },

      {
        heading: "New vs Refurbished: Key Differences",

        paragraphs: [
          "Compare the total value rather than price alone. Check the exact processor model and generation, memory, storage health, screen condition, keyboard, hinges, ports, webcam, Wi-Fi and battery performance.",
        ],

        comparison: [
          {
            factor: "Condition",
            new: "Unused",
            refurbished: "Previously owned or returned",
          },
          {
            factor: "Price",
            new: "Usually higher",
            refurbished: "Often lower",
          },
          {
            factor: "Warranty",
            new: "Manufacturer terms",
            refurbished: "Seller terms vary",
          },
          {
            factor: "Battery",
            new: "New battery",
            refurbished: "Health should be checked",
          },
        ],
      },

      {
        heading: "A Practical Checklist Before You Buy",

        paragraphs: [
          "1. Confirm the exact processor model—not only Core i5 or Core i7.",

          "2. Check RAM capacity and upgrade options.",

          "3. Confirm SSD capacity and storage health.",

          "4. Test display, keyboard, touchpad, camera, speakers and ports.",

          "5. Check battery and charging.",

          "6. Get the invoice and written warranty or return terms.",

          "7. Match the laptop to your actual workload.",
        ],
      },

      {
        heading: "Which Option Is Right for You?",

        paragraphs: [
          "Choose a new laptop when the latest hardware, unused condition and manufacturer warranty are your priorities.",

          "Consider a refurbished business laptop when you want to maximise specifications within a fixed budget and can verify its condition and seller support.",

          "Students, office users and home users should start with their software requirements, multitasking needs and budget.",
        ],
      },
    ],

    conclusion:
      "Need help comparing laptop configurations? SD COMPUTERS can help you understand the options available for your budget and usage. Ask for current availability, specifications and applicable warranty terms before making a decision.",

    faqs: [
      {
        question: "Are refurbished laptops reliable?",

        answer:
          "They can be a good-value option when properly inspected and sold with clear condition, testing, warranty and return information. Always check the individual device.",
      },

      {
        question: "What should I check first in a refurbished laptop?",

        answer:
          "Check the exact processor, RAM, SSD health, battery, display, keyboard, ports, charger, invoice and written warranty terms.",
      },

      {
        question: "Is a Core i7 always better than a Core i5?",

        answer:
          "Not necessarily. Processor generation and exact model matter. Compare full processor model numbers and the workload you need to run.",
      },
    ],
  },

  // --------------------------------------------------
  // ARTICLE 2
  // --------------------------------------------------

  {
    slug: "ssd-vs-hdd",

    title: "SSD vs HDD: Which Is Better for Your Laptop?",

    description:
      "Understand the difference between SSD and HDD, how storage affects everyday speed and when an upgrade may make sense.",

    category: "Computer Tips",

    coverImage: "/images/blogs/ssd-vs-hdd.jfif",

    coverAlt:
      "Solid state drive and hard disk drive storage devices",

    author: "SD COMPUTERS",

    publishedAt: "2026-12-13",

    updatedAt: "2026-12-13",

    readTime: "5 min read",

    featured: false,

    keywords: [
      "SSD vs HDD",
      "SSD upgrade Kanpur",
      "laptop slow solution",
    ],

    intro:
      "If your laptop takes a long time to start, open applications or load files, its storage drive may be one part of the problem. SSDs and HDDs store your data differently, and understanding the difference can help you choose the right upgrade.",

    sections: [
      {
        heading: "What Is an HDD?",

        paragraphs: [
          "A hard disk drive stores data on spinning magnetic platters and uses moving parts to read and write information.",

          "HDDs are commonly available in larger capacities and can be useful for storing large files economically.",
        ],
      },

      {
        heading: "What Is an SSD?",

        image: "/images/blogs/ssd-drive.jfif",

        imageAlt: "Solid state drive close-up",

        paragraphs: [
          "A solid state drive stores data in flash memory and has no spinning platters.",

          "It generally offers much faster everyday access, which can make startup, application launches and file operations feel more responsive.",
        ],
      },

      {
        heading: "SSD vs HDD Comparison",

        comparison: [
          {
            factor: "Everyday responsiveness",
            new: "Generally faster",
            refurbished: "Generally slower",
          },
          {
            factor: "Moving parts",
            new: "No",
            refurbished: "Yes",
          },
          {
            factor: "Noise",
            new: "Silent",
            refurbished: "May produce operating noise",
          },
          {
            factor: "Best suited for",
            new: "OS and applications",
            refurbished: "Bulk storage on a budget",
          },
        ],
      },

      {
        heading: "Will an SSD Make an Old Laptop Faster?",

        paragraphs: [
          "An SSD can significantly improve perceived responsiveness when an older laptop still uses a mechanical HDD.",

          "However, it cannot fix every performance issue. Low RAM, overheating, malware, failing components or an unsupported operating system may also affect speed.",

          "Before upgrading, confirm the laptop supports the required SATA or NVMe drive type, physical size and capacity. Keep a verified backup before any storage replacement.",
        ],
      },

      {
        heading: "Should You Upgrade?",

        paragraphs: [
          "An SSD upgrade is worth considering if your laptop is compatible and your current drive is a bottleneck.",

          "Ask a technician to check compatibility, migrate or reinstall the operating system correctly and verify the health of the new drive.",
        ],
      },
    ],

    conclusion:
      "If your laptop feels slow, SD COMPUTERS can help assess whether an SSD, RAM upgrade, maintenance or another repair is appropriate. The best solution depends on the laptop model and its condition.",

    faqs: [
      {
        question: "Can I replace my laptop HDD with an SSD?",

        answer:
          "Many laptops support this, but compatibility depends on the model, drive interface and physical form factor. Confirm before purchasing.",
      },

      {
        question: "Does an SSD increase RAM?",

        answer:
          "No. RAM and storage are different components. An SSD can improve storage access speed but does not increase memory capacity.",
      },
    ],
  },

  // --------------------------------------------------
  // ARTICLE 3
  // --------------------------------------------------

  {
    slug: "cctv-camera-planning-home",

    title: "How Many CCTV Cameras Does Your Home Need?",

    description:
      "Plan camera coverage around entrances, parking, corridors and blind spots instead of choosing a camera count at random.",

    category: "CCTV & Security",

    coverImage:
      "/images/blogs/cctv-home-security.jfif",

    coverAlt:
      "CCTV security camera mounted outside a residential property",

    author: "SD COMPUTERS",

    publishedAt: "2026-12-13",

    updatedAt: "2026-12-13",

    readTime: "7 min read",

    featured: false,

    keywords: [
      "CCTV camera installation Kanpur",
      "home CCTV camera setup",
      "CCTV planning",
    ],

    intro:
      "There is no single camera count that suits every home. The right number depends on the layout, entry points, parking, shared spaces, lighting and the areas you need to monitor. Start with a coverage plan rather than buying cameras first.",

    sections: [
      {
        heading: "Start With the Areas That Matter",

        image:
          "/images/blogs/cctv-camera-placement.jfif",

        imageAlt:
          "Outdoor CCTV camera positioned to monitor an entrance",

        paragraphs: [
          "Walk around the property and identify the main entrance, secondary doors, parking area, gate, staircase and other important access points.",

          "Note corners or walls that create blind spots. Prioritise useful views and clear identification over simply increasing the camera count.",
        ],
      },

      {
        heading: "Consider Indoor and Outdoor Coverage",

        paragraphs: [
          "Outdoor cameras should be selected for the installation environment, weather exposure and available lighting.",

          "Indoor cameras may be suitable for selected common areas, but privacy should always be respected.",

          "Avoid placing cameras in private spaces. Inform household members, staff and visitors where monitoring is used, as applicable.",
        ],
      },

      {
        heading: "Choose the Right Camera and Recording Setup",

        paragraphs: [
          "Consider resolution, night performance, field of view, weather rating, wired or wireless connectivity, recording duration, storage capacity and whether remote viewing is required.",

          "A complete setup may include cameras, a DVR or NVR, storage drive, cabling, power arrangements, network connectivity and a display or mobile app.",
        ],
      },

      {
        heading: "Get a Site-Specific Quotation",

        paragraphs: [
          "A site visit or a clear floor plan helps determine camera positions, cable routes and equipment.",

          "Share the property type, approximate layout, number of floors and key areas you want covered to request a practical quotation.",
        ],
      },
    ],

    conclusion:
      "SD COMPUTERS provides CCTV camera solutions and installation enquiries in Kanpur and nearby areas. Share your property requirements to discuss a suitable setup and quotation.",

    faqs: [
      {
        question: "Can I view CCTV cameras on my phone?",

        answer:
          "Many modern DVR/NVR and IP camera systems support remote viewing, subject to compatible equipment, network setup and app configuration.",
      },

      {
        question: "How long can CCTV footage be stored?",

        answer:
          "Retention depends on storage capacity, number of cameras, resolution, frame rate, recording settings and activity. The required duration should be considered when sizing storage.",
      },
    ],
  },

{
  slug: "how-to-check-laptop-battery-health",
  title: "How to Check Laptop Battery Health in Windows 10 and 11",
  description:
    "Learn how to check your laptop battery health, design capacity, full charge capacity and battery wear using built-in Windows tools.",
  category: "Repair & Troubleshooting",
  coverImage: "/images/blogs/laptop-battery-health.jfif",
  coverAlt: "Laptop showing battery health and power information",
  author: "SD COMPUTERS",
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-13",
  readTime: "6 min read",
  featured: false,
  keywords: [
    "check laptop battery health",
    "Windows battery report",
    "laptop battery capacity",
    "laptop battery draining fast",
    "battery health Windows 11"
  ],
  intro:
    "Does your laptop battery drain quickly, shut down unexpectedly or last much less than it used to? Your battery may have lost some of its original capacity. Windows includes a built-in battery report that helps you understand its condition without installing additional software.",
  sections: [
    {
      heading: "1. Generate a battery report in Windows",
      paragraphs: [
        "Windows 10 and Windows 11 include a useful battery diagnostic report. Press Windows + X and open Terminal or Command Prompt.",
        "Type the following command and press Enter:",
        "powercfg /batteryreport",
        "Windows will generate an HTML report and display its saved location. Open that file in your browser."
      ]
    },
    {
      heading: "2. Understand the important battery values",
      paragraphs: [
        "Look for Design Capacity and Full Charge Capacity in the Installed Batteries section.",
        "Design Capacity represents the battery's original rated capacity. Full Charge Capacity represents the amount of energy it can currently hold when fully charged.",
        "A large difference between these values indicates battery wear. Battery condition cannot be judged accurately from one number alone."
      ]
    },
    {
      heading: "3. Calculate approximate battery wear",
      paragraphs: [
        "You can estimate battery wear using this formula:",
        "Battery wear (%) = ((Design Capacity - Full Charge Capacity) / Design Capacity) × 100",
        "For example, if the design capacity is 50,000 mWh and the full charge capacity is 35,000 mWh, the estimated wear is 30%."
      ]
    },
    {
      heading: "4. Signs that your laptop battery may need attention",
      paragraphs: [
        "Watch for unusually fast battery drain, sudden shutdowns, inconsistent percentage readings, failure to charge or a battery that cannot hold power for long.",
        "A swollen battery is a safety concern. Stop using and charging the laptop, and arrange professional service. Do not press or puncture it."
      ]
    },
    {
      heading: "5. Tips to improve battery life",
      paragraphs: [
        "Reduce screen brightness, enable battery saver, close unnecessary background applications and avoid exposing the laptop to excessive heat.",
        "Use a compatible charger and follow the manufacturer's battery-care recommendations. These steps can improve runtime but cannot restore lost battery capacity."
      ]
    }
  ],
  conclusion:
    "Checking your battery report is a simple way to understand battery ageing. If your laptop drains unusually quickly, shuts down unexpectedly or shows signs of battery damage, get it professionally inspected before replacing parts.",
  faqs: [
    {
      question: "How do I check laptop battery health without installing software?",
      answer:
        "Open Command Prompt or Terminal and run powercfg /batteryreport. Open the generated HTML report to see battery capacity information."
    },
    {
      question: "What is a good laptop battery health percentage?",
      answer:
        "There is no universal cutoff for every laptop. Compare current full charge capacity with design capacity and consider runtime, age and the manufacturer's recommendations."
    },
    {
      question: "Can laptop battery health be restored?",
      answer:
        "Lost battery capacity generally cannot be restored through software. A worn battery may need replacement."
    }
  ]
},
{
  slug: "five-signs-laptop-is-running-slow",
  title: "5 Warning Signs Your Laptop Is Running Too Slowly",
  description:
    "Is your laptop taking forever to start or freezing during work? Discover five common causes of slow laptop performance and practical ways to improve it.",
  category: "Computer Tips",
  coverImage: "/images/blogs/laptop-running-slow.jfif",
  coverAlt: "Laptop displaying a slow performance warning on screen",
  author: "SD COMPUTERS",
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-13",
  readTime: "6 min read",
  featured: false,
  keywords: [
    "laptop running slow",
    "how to speed up laptop",
    "slow computer solutions",
    "laptop performance improvement",
    "SSD upgrade"
  ],
  intro:
    "A slow laptop can make even simple tasks frustrating. Whether you use your computer for office work, online classes, browsing or entertainment, poor performance can affect your productivity. Here are five warning signs and the steps you can take.",
  sections: [
    {
      heading: "1. Your laptop takes too long to start",
      paragraphs: [
        "If Windows takes several minutes to become usable after switching on your laptop, too many startup applications, an ageing hard drive or insufficient system resources may be responsible.",
        "Open Task Manager, select Startup apps and disable applications you do not need to launch automatically. Avoid disabling unfamiliar system or security components."
      ]
    },
    {
      heading: "2. Applications freeze or take too long to open",
      paragraphs: [
        "If your browser, office applications or other programs regularly freeze, your laptop may be struggling with memory, storage or background processes.",
        "Open Task Manager and check CPU, Memory and Disk usage. Identify applications consuming unusually high resources before deciding what to close or uninstall."
      ]
    },
    {
      heading: "3. Your laptop frequently hangs or becomes unresponsive",
      paragraphs: [
        "Repeated freezing can be related to insufficient RAM, storage problems, overheating, outdated drivers or software conflicts.",
        "Restart the system, install relevant updates and check whether the problem occurs with a particular application. Back up important data if storage failure is suspected."
      ]
    },
    {
      heading: "4. You notice unusually high fan noise and heat",
      paragraphs: [
        "A laptop that becomes very hot and runs its fan continuously may be struggling with demanding background tasks or poor cooling.",
        "Keep air vents clear, use the laptop on a hard surface and check Task Manager for unusually high CPU usage. Persistent overheating needs inspection."
      ]
    },
    {
      heading: "5. Everyday tasks feel slower than before",
      paragraphs: [
        "Slow browser tabs, delayed file transfers and sluggish multitasking can indicate that your hardware or software configuration is no longer meeting your needs.",
        "An SSD upgrade can significantly improve startup and application loading times on systems using a mechanical hard drive. Additional RAM can help when memory is consistently insufficient, provided the laptop supports an upgrade."
      ]
    },
    {
      heading: "When should you get your laptop checked?",
      paragraphs: [
        "If performance remains poor after basic cleanup, a technician can inspect storage health, memory usage, cooling, operating system issues and hardware compatibility.",
        "Do not assume that every slow laptop needs more RAM or an SSD. Proper diagnosis helps avoid unnecessary upgrades."
      ]
    }
  ],
  conclusion:
    "A slow laptop is not necessarily an old or unusable laptop. The right combination of software maintenance, storage upgrades, memory upgrades or repairs can improve performance. Get the actual cause diagnosed before spending money.",
  faqs: [
    {
      question: "Does installing an SSD make a laptop faster?",
      answer:
        "Replacing a mechanical hard drive with a compatible SSD can greatly improve boot times, file access and application loading."
    },
    {
      question: "How much RAM is enough for everyday laptop use?",
      answer:
        "The right amount depends on your applications and multitasking needs. Check your workload and laptop upgrade support before buying RAM."
    },
    {
      question: "Can a laptop become slow because of viruses?",
      answer:
        "Yes. Malware and unwanted software can consume system resources. Run a scan using a trusted security solution."
    }
  ]
},
{
  slug: "laptop-overheating-causes-and-solutions",
  title: "Laptop Overheating? Causes, Warning Signs and Solutions",
  description:
    "Learn why laptops overheat, how to recognise temperature problems and what you can safely do to keep your laptop cool.",
  category: "Repair & Troubleshooting",
  coverImage: "/images/blogs/laptop-overheating.jfif",
  coverAlt: "Laptop cooling fan and ventilation system",
  author: "SD COMPUTERS",
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-13",
  readTime: "6 min read",
  featured: false,
  keywords: [
    "laptop overheating",
    "laptop heating problem",
    "laptop fan noise",
    "laptop cooling solutions",
    "laptop overheating repair"
  ],
  intro:
    "Does your laptop become unusually hot while browsing, attending online meetings or playing games? Some warmth is normal, but persistent overheating can affect performance and may indicate a cooling problem.",
  sections: [
    {
      heading: "1. Why does a laptop overheat?",
      paragraphs: [
        "Dust accumulation, blocked air vents, demanding applications, poor ventilation and cooling-system problems are common causes.",
        "A laptop placed on a bed, pillow or blanket may not get enough airflow because its ventilation openings can become blocked."
      ]
    },
    {
      heading: "2. Common warning signs",
      paragraphs: [
        "Watch for unusually loud fans, excessive heat around the keyboard or underside, unexpected shutdowns, performance drops and frequent thermal warnings.",
        "These symptoms do not prove a particular component has failed, but they indicate that the system should be checked."
      ]
    },
    {
      heading: "3. What you can safely do at home",
      paragraphs: [
        "Place your laptop on a hard, flat surface and keep its air vents unobstructed.",
        "Close unnecessary applications and check Task Manager for unusually high CPU usage.",
        "Avoid using the laptop in direct sunlight or in a hot, poorly ventilated environment."
      ]
    },
    {
      heading: "4. When professional cleaning is needed",
      paragraphs: [
        "If the laptop continues overheating, its internal cooling system may need inspection and cleaning.",
        "A technician can inspect the fan, heatsink, vents and thermal interface material. Internal disassembly should be performed only by someone with the right tools and experience."
      ]
    },
    {
      heading: "5. Prevent future overheating",
      paragraphs: [
        "Clean the external vents periodically, use the laptop on a suitable surface and keep software and drivers updated.",
        "Avoid unverified cooling utilities and do not cover ventilation openings with decorative skins or accessories."
      ]
    }
  ],
  conclusion:
    "Overheating should not be ignored, especially when accompanied by sudden shutdowns or persistent performance problems. If basic airflow improvements do not help, arrange a professional inspection.",
  faqs: [
    {
      question: "Is it normal for a laptop to get warm?",
      answer:
        "Some warmth during normal use is expected. Persistent excessive heat, thermal warnings or unexpected shutdowns deserve attention."
    },
    {
      question: "Can a cooling pad fix laptop overheating?",
      answer:
        "A cooling pad may improve airflow in some situations, but it cannot fix blocked internal vents, a faulty fan or other hardware problems."
    },
    {
      question: "Should I open my laptop and clean the fan myself?",
      answer:
        "Only if you have the necessary experience and tools. Incorrect disassembly can damage connectors, fans or other components."
    }
  ]
},
{
  slug: "laptop-plugged-in-not-charging",
  title: "Laptop Plugged In but Not Charging? Here's What to Do",
  description:
    "Is your laptop connected to the charger but the battery percentage is not increasing? Understand common causes and safe troubleshooting steps.",
  category: "Repair & Troubleshooting",
  coverImage: "/images/blogs/laptop-not-charging.jfif",
  coverAlt: "Laptop connected to a power adapter but showing a charging issue",
  author: "SD COMPUTERS",
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-13",
  readTime: "5 min read",
  featured: false,
  keywords: [
    "laptop plugged in not charging",
    "laptop battery not charging",
    "laptop charger problem",
    "laptop charging issue",
    "laptop power port repair"
  ],
  intro:
    "Your laptop is connected to its charger, but the battery percentage stays the same or continues decreasing. This can happen because of a charger issue, battery wear, charging settings or a hardware fault.",
  sections: [
    {
      heading: "1. Check the charger and power outlet",
      paragraphs: [
        "Check whether the wall socket is working and whether the adapter and cable have visible damage.",
        "Use a compatible charger that meets your laptop manufacturer's power requirements. Avoid cheap or unsuitable replacement adapters."
      ]
    },
    {
      heading: "2. Inspect the charging port",
      paragraphs: [
        "A loose connection, damaged charging port or debris inside the connector can interrupt power delivery.",
        "Do not insert metal objects into the charging port. If the connector feels loose or gets unusually hot, stop using it and seek inspection."
      ]
    },
    {
      heading: "3. Check battery charging settings",
      paragraphs: [
        "Some laptop manufacturers provide battery conservation or charge-limit settings that intentionally stop charging around a selected percentage.",
        "Check the manufacturer's power management application or BIOS settings before assuming that the battery has failed."
      ]
    },
    {
      heading: "4. Check battery condition",
      paragraphs: [
        "Generate a Windows battery report using powercfg /batteryreport and compare Design Capacity with Full Charge Capacity.",
        "If the battery is worn, it may need replacement. A battery report is useful for diagnosis but does not identify every charging fault."
      ]
    },
    {
      heading: "5. When to seek professional repair",
      paragraphs: [
        "If the laptop does not recognise a known-good compatible charger, charges intermittently or has a damaged power connector, it may need hardware inspection.",
        "A technician can check the adapter, charging port, battery and motherboard charging circuit."
      ]
    }
  ],
  conclusion:
    "Do not immediately buy a new battery when your laptop stops charging. The charger, charging port, battery settings or internal charging hardware may be responsible. Diagnose the issue before replacing components.",
  faqs: [
    {
      question: "Why does my laptop show plugged in but not charging?",
      answer:
        "Possible reasons include a battery charge limit, worn battery, incompatible adapter, damaged charging port or internal power issue."
    },
    {
      question: "Can I use my laptop without its battery?",
      answer:
        "Some models can operate using a compatible power adapter without a battery, but this depends on the manufacturer's design."
    },
    {
      question: "Should I keep using a swollen laptop battery?",
      answer:
        "No. Stop using and charging the laptop and arrange professional battery removal and replacement. Never puncture or press the battery."
    }
  ]
},
{
  slug: "laptop-wifi-not-working-fixes",
  title: "Laptop Wi-Fi Not Working? 8 Ways to Fix It",
  description:
    "Can't find the Wi-Fi option or connect to your network? Try these practical troubleshooting steps for Windows laptops.",
  category: "Repair & Troubleshooting",
  coverImage: "/images/blogs/laptop-wifi-not-working.jfif",
  coverAlt: "Laptop displaying wireless network connectivity settings",
  author: "SD COMPUTERS",
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-13",
  readTime: "7 min read",
  featured: false,
  keywords: [
    "laptop WiFi not working",
    "WiFi option missing Windows 11",
    "laptop cannot connect to WiFi",
    "wireless driver problem",
    "Windows WiFi troubleshooting"
  ],
  intro:
    "A laptop that cannot connect to Wi-Fi can interrupt work, online classes and everyday browsing. Sometimes the issue is with your router; other times it may involve Windows settings, a wireless driver or the laptop's Wi-Fi hardware.",
  sections: [
    {
      heading: "1. Check whether Wi-Fi is enabled",
      paragraphs: [
        "Open Windows Quick Settings and confirm that Wi-Fi is switched on. Also check Airplane mode.",
        "If your laptop has a physical wireless switch or keyboard shortcut, make sure wireless connectivity has not been disabled."
      ]
    },
    {
      heading: "2. Restart your laptop and router",
      paragraphs: [
        "Restart the laptop and router. Wait for the router to reconnect before testing the laptop again.",
        "Try another phone or computer on the same network to determine whether the problem affects only one device."
      ]
    },
    {
      heading: "3. Run the Windows network troubleshooter",
      paragraphs: [
        "Open Settings, go to System, select Troubleshoot and open Other troubleshooters. Run the Network and Internet or Network Adapter troubleshooter if available."
      ]
    },
    {
      heading: "4. Check the wireless adapter in Device Manager",
      paragraphs: [
        "Right-click Start and open Device Manager. Expand Network adapters and look for your wireless adapter.",
        "A warning symbol, missing adapter or error code may indicate a driver or hardware problem. Note the exact error before changing anything."
      ]
    },
    {
      heading: "5. Update or reinstall the Wi-Fi driver",
      paragraphs: [
        "Download the correct wireless driver from your laptop manufacturer's official support website using your exact model number.",
        "If Wi-Fi is unavailable, use Ethernet or USB tethering from a phone to obtain the driver. Avoid random third-party driver download websites."
      ]
    },
    {
      heading: "6. Forget and reconnect to your network",
      paragraphs: [
        "Open Settings, select Network & Internet and manage known networks. Forget the affected network and connect again using the correct password."
      ]
    },
    {
      heading: "7. Check whether other networks are visible",
      paragraphs: [
        "If other devices can see networks but your laptop cannot, the laptop's adapter, driver or wireless settings may need attention.",
        "If no device can connect to your router, investigate the router or internet connection first."
      ]
    },
    {
      heading: "8. Consider hardware inspection",
      paragraphs: [
        "If the wireless adapter repeatedly disappears, shows persistent device errors or cannot detect any network after correct driver installation, the Wi-Fi card or its connection may need inspection.",
        "A technician can determine whether the issue is software-related or requires a hardware repair."
      ]
    }
  ],
  conclusion:
    "Start with simple checks before reinstalling drivers or replacing hardware. If your Wi-Fi option has disappeared or Device Manager shows an error, a proper diagnosis can help identify the actual cause.",
  faqs: [
    {
      question: "Why is the Wi-Fi option missing in Windows 11?",
      answer:
        "It may be disabled, affected by a driver issue or unavailable because the wireless adapter is not detected correctly."
    },
    {
      question: "Can I use USB tethering if laptop Wi-Fi is not working?",
      answer:
        "Yes. On supported Android phones, connect the phone using a USB cable and enable USB tethering in its network settings."
    },
    {
      question: "Does a yellow warning icon mean the Wi-Fi card is damaged?",
      answer:
        "Not necessarily. It can indicate a driver, configuration or hardware problem. Check the Device Manager error code before deciding."
    }
  ]
},
{
  slug: "printer-not-printing-common-fixes",
  title: "Printer Not Printing? Common Problems and Easy Fixes",
  description:
    "Troubleshoot printer offline errors, paper jams, blank pages, connectivity problems and poor print quality with these practical steps.",
  category: "Printers & Accessories",
  coverImage: "/images/blogs/printer-not-printing.png",
  coverAlt: "Desktop printer with paper tray and printed documents",
  author: "SD COMPUTERS",
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-13",
  readTime: "6 min read",
  featured: false,
  keywords: [
    "printer not printing",
    "printer offline fix",
    "printer paper jam",
    "printer blank pages",  
    "printer repair Kanpur"
  ],
  intro:
    "A printer that refuses to print can be frustrating, especially when you need documents urgently. The cause may be as simple as an empty paper tray or an offline status, but it can also involve drivers, connectivity or printer hardware.",
  sections: [
    {
      heading: "1. Check power, paper and connections",
      paragraphs: [
        "Confirm that the printer is switched on and has no error lights or warning messages.",
        "Check the paper tray, ink or toner level and USB or network connection. Make sure the paper is loaded correctly."
      ]
    },
    {
      heading: "2. Printer showing offline?",
      paragraphs: [
        "Check whether the printer and computer are connected to the same network if you use Wi-Fi printing.",
        "In Windows, open Settings, select Bluetooth & devices, then Printers & scanners. Select your printer and check its status."
      ]
    },
    {
      heading: "3. Clear stuck print jobs",
      paragraphs: [
        "A stuck document in the print queue can prevent later jobs from printing.",
        "Open the printer queue and cancel jobs that are no longer needed. Restart the printer and try a small test document."
      ]
    },
    {
      heading: "4. Printer producing blank pages",
      paragraphs: [
        "Blank pages can result from empty ink cartridges, depleted toner, blocked printheads, incorrect settings or a cartridge installation problem.",
        "Check ink or toner levels and use the manufacturer's maintenance utility where applicable."
      ]
    },
    {
      heading: "5. Fix paper jams carefully",
      paragraphs: [
        "Follow the printer manufacturer's instructions to remove jammed paper. Pull gently in the recommended direction and check for small torn pieces.",
        "Do not force internal parts or use sharp tools around rollers and sensitive components."
      ]
    },
    {
      heading: "6. Update or reinstall printer drivers",
      paragraphs: [
        "If Windows does not recognise the printer correctly, download the correct driver from the manufacturer's official support website.",
        "Confirm the exact printer model and operating system before installation."
      ]
    }
  ],
  conclusion:
    "Many printer problems can be resolved with basic checks, but repeated paper jams, poor print quality or hardware errors may need professional servicing. Correct diagnosis can save time and prevent unnecessary replacement.",
  faqs: [
    {
      question: "Why does my printer say offline even when it is switched on?",
      answer:
        "The computer may have lost its connection to the printer, the network may have changed or the printer may be in an error state."
    },
    {
      question: "Why is my printer printing blank pages?",
      answer:
        "Possible causes include empty ink or toner, blocked printheads, cartridge issues or incorrect print settings."
    },
    {
      question: "Can I fix a printer paper jam myself?",
      answer:
        "You can remove accessible jammed paper by following the manufacturer's instructions. Avoid forcing parts or dismantling the printer."
    }
  ]
},
{
  slug: "cctv-camera-not-recording-troubleshooting",
  title: "CCTV Camera Not Recording? Causes and Troubleshooting",
  description:
    "Find out why your CCTV system may not be recording footage and learn how to check storage, power, camera connections and recording settings.",
  category: "CCTV & Security",
  coverImage: "/images/blogs/cctv-not-recording.png",
  coverAlt: "CCTV security camera and video recording system",
  author: "SD COMPUTERS",
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-13",
  readTime: "6 min read",
  featured: false,
  keywords: [
    "CCTV camera not recording",
    "DVR not recording",
    "NVR recording problem",
    "CCTV hard disk issue",
    "CCTV troubleshooting"
  ],
  intro:
    "A CCTV camera may show a live video feed while failing to save recordings. This can leave important gaps in your security footage. Checking the recorder, storage device and recording settings can help identify the problem.",
  sections: [
    {
      heading: "1. Check the DVR or NVR recording status",
      paragraphs: [
        "Open the recorder's interface and check whether recording is enabled for the affected camera channels.",
        "Look for storage warnings, disk errors or recording schedule settings that may prevent footage from being saved."
      ]
    },
    {
      heading: "2. Check hard disk storage",
      paragraphs: [
        "CCTV systems generally store footage on a compatible surveillance hard drive or supported storage device.",
        "Check whether the recorder detects the drive and reports its condition correctly. A full, disconnected or failing drive may interrupt recording."
      ]
    },
    {
      heading: "3. Review recording schedules",
      paragraphs: [
        "Some systems are configured for continuous recording, while others record only during selected hours or when motion is detected.",
        "Review the schedule, date and time settings to ensure that footage is being recorded when required."
      ]
    },
    {
      heading: "4. Check camera power and connections",
      paragraphs: [
        "Inspect the camera's power supply, network or video connections and recorder channel status.",
        "A camera that repeatedly disconnects may create gaps in the footage even if the recording system is working."
      ]
    },
    {
      heading: "5. Check motion detection settings",
      paragraphs: [
        "For motion-based recording, check detection zones, sensitivity and event recording settings.",
        "Incorrect settings may cause missed events or unnecessary recordings. Test the system after making changes."
      ]
    },
    {
      heading: "6. When to call a CCTV technician",
      paragraphs: [
        "Persistent hard drive errors, repeated channel disconnections, damaged wiring or recorder faults require proper inspection.",
        "Avoid formatting or initializing a storage drive before checking whether important footage needs to be preserved. Such actions may erase recordings."
      ]
    }
  ],
  conclusion:
    "A CCTV system is useful only when it reliably records and preserves footage. Check the recording schedule, storage and connections regularly, and arrange professional inspection if the issue continues.",
  faqs: [
    {
      question: "Why is my CCTV showing live video but not recording?",
      answer:
        "Recording may be disabled, the storage drive may not be detected, the schedule may be incorrect or the recorder may have a fault."
    },
    {
      question: "How do I know if my CCTV hard disk is working?",
      answer:
        "Check the DVR or NVR storage status and health information. Persistent errors or missing storage require further inspection."
    },
    {
      question: "Will formatting my CCTV hard drive fix recording problems?",
      answer:
        "Formatting may erase stored footage. Back up or preserve important recordings and get the drive checked before taking this step."
    }
  ]
},
{
  slug: "best-computer-setup-for-students",
  title: "Best Computer Setup for Students: Laptop, RAM and Storage Guide",
  description:
    "Choosing a computer for school, college or online learning? Understand the important laptop specifications, memory and storage options before buying.",
  category: "Education Technology",
  coverImage: "/images/blogs/computer-setup-for-students.jfif",
  coverAlt: "Student using a laptop at a study desk",
  author: "SD COMPUTERS",
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-13",
  readTime: "7 min read",
  featured: false,
  keywords: [
    "best laptop for students",
    "student computer setup",
    "laptop buying guide students",
    "RAM for students",
    "SSD for students"
  ],
  intro:
    "A good computer can make assignments, online classes, research and projects easier. But students do not always need the most expensive laptop. The right choice depends on the course, software requirements and budget.",
  sections: [
    {
      heading: "1. Choose a laptop according to your course",
      paragraphs: [
        "For browsing, documents, presentations and online classes, a reliable everyday laptop is usually sufficient.",
        "Students working with programming tools, design software or engineering applications should check the recommended specifications for their actual software."
      ]
    },
    {
      heading: "2. Understand RAM requirements",
      paragraphs: [
        "RAM helps your computer handle multiple applications at the same time.",
        "More memory can help with programming environments, large documents and multitasking, but the right amount depends on the workload and laptop upgrade support."
      ]
    },
    {
      heading: "3. Why SSD storage matters",
      paragraphs: [
        "An SSD generally offers faster boot times and file access than a traditional mechanical hard drive.",
        "Check storage capacity as well as speed. Students working with large video, design or project files may need more storage."
      ]
    },
    {
      heading: "4. New or refurbished laptop?",
      paragraphs: [
        "A new laptop offers a new-device purchase experience and manufacturer warranty terms. A refurbished laptop may provide better specifications at a lower purchase price.",
        "Before choosing refurbished, check battery condition, display, keyboard, ports, storage health, charger, device condition and the seller's warranty and return policy."
      ]
    },
    {
      heading: "5. Accessories that improve your study setup",
      paragraphs: [
        "A comfortable mouse, laptop stand, headset, external keyboard and reliable internet connection can make everyday study more convenient.",
        "Consider a surge protector or suitable backup power solution where power interruptions are common."
      ]
    },
    {
      heading: "6. Plan for future needs",
      paragraphs: [
        "Check whether RAM and storage can be upgraded, whether the laptop supports your required operating system and whether it has the ports you need.",
        "A balanced computer that meets your course requirements is usually a better investment than paying for specifications you will never use."
      ]
    }
  ],
  conclusion:
    "The best student computer is the one that reliably handles your course requirements without stretching your budget unnecessarily. Compare specifications, check upgrade options and inspect refurbished devices carefully before purchasing.",
  faqs: [
    {
      question: "Is a refurbished laptop good for students?",
      answer:
        "It can be a cost-effective choice if it is properly tested, in good condition and sold with clear warranty and return terms."
    },
    {
      question: "Is an SSD important for college students?",
      answer:
        "An SSD improves everyday responsiveness, including startup and application loading, and is useful for most student workloads."
    },
    {
      question: "Should students buy a laptop with upgradeable RAM?",
      answer:
        "Upgradeable RAM can offer flexibility, but many modern laptops have soldered memory. Check the exact model specifications before buying."
    }
  ]
}

];

// --------------------------------------------------
// HELPER FUNCTION
// Finds one article using its URL slug.
// --------------------------------------------------

export const getBlogBySlug = (slug) => {
  return blogs.find((blog) => blog.slug === slug);
};
