export const neonContent = {
  brand: {
    name: 'NEON',
    tagline: 'Global Trade & Logistics',
    deskStatus: '24/7 Operations Desk Active',
    phone: '+1 (800) 555-0194',
    email: 'desk@neongloballogistics.com',
  },

  // Section 1: Navbar
  navbar: {
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Industries', href: '#industries' },
      { label: 'Corridors', href: '#corridors' },
      { label: 'Compliance', href: '#compliance' },
      { label: 'Workflow', href: '#supply-chain' },
      { label: 'Network', href: '#warehousing' },
      { label: 'Contact', href: '#contact' },
    ],
    ctaLabel: 'Request Quote',
    ctaHref: '#contact',
  },

  // Section 2: Hero Banner + Transport Tabs
  hero: {
    eyebrow: 'Global Freight & Supply Chain Command',
    headline: 'Precision International Freight,',
    headlineHighlight: 'Engineered Without Delays.',
    subheadline:
      'End-to-end ocean, air, road, and customs brokerage across 140+ countries. Backed by real-time control tower telemetry, bonded warehousing, and first-pass trade compliance.',
    primaryCta: 'Calculate Route & Quote',
    secondaryCta: 'Explore 8-Stage Lifecycle',
    certifications: ['FIATA Member', 'IATA Cargo Accredited', 'ISO 9001:2015', 'AEO Tier-3 Certified'],
    metrics: [
      { value: '140+', label: 'Countries Connected' },
      { value: '420+', label: 'Port & Airport Gateways' },
      { value: '99.4%', label: 'First-Pass Customs Rate' },
      { value: '24/7', label: 'Live Control Tower' },
    ],
    transportTabs: [
      {
        id: 'ocean',
        label: 'Ocean Freight',
        icon: 'Ship',
        tagline: 'FCL, LCL & Breakbulk Maritime',
        transit: '14–32 Days Port-to-Port',
        capacity: '20’ / 40’ HC / 45’ / Reefer',
        frequency: 'Weekly Fixed-Day Sailings',
        description:
          'Contracted tier-1 carrier allocations across major alliances with guaranteed equipment availability and automated eBL issuance.',
        highlights: [
          'Guaranteed slot protection during peak season',
          'Buyer consolidation across multi-vendor POs',
          'Active -30°C to +25°C reefer monitoring',
        ],
      },
      {
        id: 'air',
        label: 'Air Cargo',
        icon: 'Plane',
        tagline: 'Next-Flight-Out & Charter Lift',
        transit: '24–72 Hours Airport-to-Door',
        capacity: 'LD3 / PMC Pallets / Main Deck',
        frequency: 'Daily Uplifts via 85+ Hubs',
        description:
          'Time-critical air freight for high-value electronics, automotive spares, and GDP-certified pharmaceuticals with tarmac supervision.',
        highlights: [
          'Priority belly & freighter capacity locks',
          'IATA Dangerous Goods & Pharma GDP lanes',
          '4-hour customs pre-clearance prior to touchdown',
        ],
      },
      {
        id: 'road',
        label: 'Road & Rail',
        icon: 'Truck',
        tagline: 'FTL, LTL & Cross-Border Rail',
        transit: '1–12 Days Overland Corridor',
        capacity: '53’ Dry Van / Flatbed / Intermodal',
        frequency: 'Daily Scheduled Linehauls',
        description:
          'GPS-sealed cross-border trucking and block-train rail links bridging ports, inland manufacturing clusters, and bonded dry ports.',
        highlights: [
          'GPS e-lock telemetry & geofenced security',
          'Drop-trailer & drayage port-turn optimization',
          'Out-of-gauge & heavy-lift lowboy routing',
        ],
      },
      {
        id: 'multimodal',
        label: 'Multimodal',
        icon: 'Layers',
        tagline: 'Sea-Air & Rail-Ocean Hybrid',
        transit: '9–18 Days Balanced Lead Time',
        capacity: 'Unified Single-Contract B/L',
        frequency: 'Custom Corridor Engineering',
        description:
          'Combine ocean cost efficiency with air speed via Dubai, Singapore, or Vancouver transshipment hubs—cutting transit by up to 45%.',
        highlights: [
          'Up to 50% cost savings vs. pure air freight',
          'Single Through Bill of Lading & unified liability',
          'Seamless hub transloading under bonded control',
        ],
      },
    ],
  },

  // Section 3: Core Global Freight Services
  coreServices: {
    eyebrow: 'Section 03 · Core Freight Capabilities',
    title: 'Multimodal Freight Built for Industrial Scale',
    subtitle:
      'Every shipment mode operates under unified SLA governance, contracted carrier capacity, and proactive exception management.',
    items: [
      {
        icon: 'Ship',
        badge: 'Maritime',
        title: 'FCL & LCL Ocean Freight',
        description:
          'Full-container load contracts and weekly less-than-container consolidations across every major maritime lane.',
        bullets: [
          'Multi-carrier tier-1 space protection',
          'Origin CFS stuffing & destination deconsolidation',
          'Demurrage & detention mitigation alerts',
        ],
      },
      {
        icon: 'Plane',
        badge: 'Aviation',
        title: 'Express & Charter Air Cargo',
        description:
          'Priority uplift for time-sensitive production lines, emergency AOG spares, and high-value product launches.',
        bullets: [
          'Next-Flight-Out (NFO) & part/full charter',
          'Tarmac supervision & security escort',
          'Direct airport-to-door express clearance',
        ],
      },
      {
        icon: 'Truck',
        badge: 'Overland',
        title: 'Cross-Border Road & Intermodal',
        description:
          'Scheduled FTL/LTL fleets and intermodal rail corridors linking port terminals directly to inland distribution hubs.',
        bullets: [
          'Port drayage with chassis pool access',
          'Bonded cross-border transit (TIR / T1)',
          'Live ELD & GPS route visibility',
        ],
      },
      {
        icon: 'Anchor',
        badge: 'Heavy Lift',
        title: 'Project & Out-of-Gauge Cargo',
        description:
          'Engineered transport for turbines, transformers, CNC machinery, and modular plant equipment requiring route surveys.',
        bullets: [
          'Breakbulk, Ro-Ro & flat-rack chartering',
          'Civil engineering & bridge load permits',
          'On-site crane & rigging coordination',
        ],
      },
      {
        icon: 'Thermometer',
        badge: 'Cold Chain',
        title: 'Temperature-Controlled Logistics',
        description:
          'Unbroken thermal integrity from -30°C frozen to +15°C–25°C controlled ambient with continuous IoT probe logging.',
        bullets: [
          'GDP-compliant pharma & biologics lanes',
          'Active & passive thermal packaging',
          'Real-time excursion escalation desk',
        ],
      },
      {
        icon: 'ShieldAlert',
        badge: 'Specialized',
        title: 'Hazardous & DG Compliance',
        description:
          'Certified end-to-end handling for Class 1–9 dangerous goods, lithium batteries, and specialty industrial chemicals.',
        bullets: [
          'IMDG, IATA DGR & ADR certified staff',
          'SDS verification & UN-certified packaging',
          'Dedicated hazardous cargo port clearances',
        ],
      },
    ],
  },

  // Section 4: Industry Verticals Served
  industries: {
    eyebrow: 'Section 04 · Industry Verticals',
    title: 'Domain-Specific Execution Across Global Sectors',
    subtitle:
      'Standard operating procedures tailored to the regulatory, thermal, and lead-time realities of six mission-critical industries.',
    items: [
      {
        icon: 'Car',
        badge: 'JIT / JIS',
        title: 'Automotive & EV Mobility',
        description:
          'Zero-stop linefeed logistics for OEMs, Tier-1 suppliers, EV battery packs, and aftermarket distribution centers.',
        bullets: [
          'Sequenced milk-runs & returnable racks',
          'UN 3480 / 3481 EV battery DG lanes',
        ],
      },
      {
        icon: 'HeartPulse',
        badge: 'GDP Certified',
        title: 'Healthcare & Pharmaceuticals',
        description:
          'Validated cold-chain corridors protecting vaccines, clinical trial kits, biologics, and diagnostic devices.',
        bullets: [
          '2°C–8°C & cryogenic dry-ice lanes',
          '21 CFR Part 11 audit-ready telemetry',
        ],
      },
      {
        icon: 'ShoppingBag',
        badge: 'Omnichannel',
        title: 'Retail, Apparel & Footwear',
        description:
          'Purchase-order consolidation at origin factories with garment-on-hanger (GOH) and DC-bypass fulfillment.',
        bullets: [
          'SKU-level pre-ticketing & RFID tagging',
          'Seasonal surge buffer warehousing',
        ],
      },
      {
        icon: 'Factory',
        badge: 'Heavy Industry',
        title: 'Industrial Machinery & Energy',
        description:
          'Door-to-jobsite logistics for power generation, mining, solar/wind infrastructure, and factory relocations.',
        bullets: [
          'Export crating & VCI corrosion protection',
          'Synchronized barge & heavy-haul delivery',
        ],
      },
      {
        icon: 'Cpu',
        badge: 'High Value',
        title: 'Electronics & Semiconductors',
        description:
          'TAPA-aligned high-security air and bonded corridors for wafers, data-center servers, and consumer tech.',
        bullets: [
          'Shock-monitored air-ride transport',
          'Tamper-evident seals & dual-driver escorts',
        ],
      },
      {
        icon: 'Wheat',
        badge: 'Perishables',
        title: 'Agri-Commodities & FMCG',
        description:
          'High-volume container flows and controlled-atmosphere reefers for food ingredients, beverages, and packaged goods.',
        bullets: [
          'Phytosanitary & health certificate desk',
          'Port-side fumigation & moisture control',
        ],
      },
    ],
  },

  // Section 5: Global Trade Corridors & Port Connectivity
  corridors: {
    eyebrow: 'Section 05 · Trade Corridors',
    title: 'High-Frequency Maritime & Air Trade Lanes',
    subtitle:
      'Direct contracted space on the world’s busiest commercial arteries with dedicated origin and destination port teams.',
    routeHubs: [
      { id: 'uslax', code: 'USLAX', name: 'Los Angeles', x: 130, y: 155, role: 'Trans-Pacific Gateway' },
      { id: 'usord', code: 'USORD', name: 'Chicago', x: 205, y: 128, role: 'IPI Rail & Air Hub' },
      { id: 'nlrtm', code: 'NLRTM', name: 'Rotterdam', x: 445, y: 105, role: 'Europe Mainline HQ' },
      { id: 'aedxb', code: 'AEDXB', name: 'Dubai JAFZA', x: 565, y: 175, role: 'Sea-Air Transshipment' },
      { id: 'inmun', code: 'INMUN', name: 'Mundra / IN', x: 625, y: 192, role: 'South Asia Export Gate' },
      { id: 'sgsin', code: 'SGSIN', name: 'Singapore', x: 705, y: 235, role: 'ASEAN Feeder Hub' },
      { id: 'cnsha', code: 'CNSHA', name: 'Shanghai', x: 765, y: 148, role: 'Asia Consolidation Hub' },
    ],
    items: [
      {
        id: 'asia-europe',
        fromHub: 'cnsha',
        toHub: 'nlrtm',
        arcPath: 'M 765 148 Q 610 52 445 105',
        icon: 'Compass',
        badge: '18–26 Days Ocean',
        title: 'Asia — Northern Europe & UK',
        description: 'Shanghai, Ningbo, Shenzhen & Busan direct to Rotterdam, Hamburg, Antwerp, and Felixstowe.',
        bullets: ['4 weekly mainline loop sailings', 'Daily widebody air via Frankfurt & Schiphol'],
      },
      {
        id: 'trans-pacific',
        fromHub: 'cnsha',
        toHub: 'uslax',
        arcPath: 'M 765 148 Q 450 28 130 155',
        icon: 'Globe',
        badge: '12–19 Days Ocean',
        title: 'Trans-Pacific Eastbound',
        description: 'Yantian, Ho Chi Minh & Kaohsiung to Los Angeles, Long Beach, Seattle, and Vancouver.',
        bullets: ['Fast-boat express & IPI rail inland', 'Automated ISF 10+2 & CBP Type 86'],
      },
      {
        id: 'mea-africa',
        fromHub: 'inmun',
        toHub: 'aedxb',
        arcPath: 'M 625 192 Q 595 162 565 175',
        icon: 'MapPin',
        badge: '7–14 Days Ocean',
        title: 'Middle East — Africa & Red Sea',
        description: 'Jebel Ali & Khalifa Port hub linking Mundra, Nhava Sheva, Mombasa, Durban, and Jeddah.',
        bullets: ['Sea-Air transshipment in under 8 hours', 'Bonded GCC cross-border trucking'],
      },
      {
        id: 'intra-asia',
        fromHub: 'cnsha',
        toHub: 'sgsin',
        arcPath: 'M 765 148 Q 760 205 705 235',
        icon: 'Navigation',
        badge: '3–8 Days Ocean',
        title: 'Intra-Asia Feeder & ASEAN',
        description: 'Singapore, Port Klang, Laem Chabang, Jakarta, and Tokyo integrated feeder network.',
        bullets: ['RCEP & ASEAN Form-D FTA optimization', 'Multi-country origin consolidation'],
      },
      {
        id: 'trans-atlantic',
        fromHub: 'nlrtm',
        toHub: 'usord',
        arcPath: 'M 445 105 Q 325 65 205 128',
        icon: 'ArrowLeftRight',
        badge: '8–13 Days Ocean',
        title: 'Trans-Atlantic Corridor',
        description: 'Rotterdam, Bremerhaven & Genoa to New York/NJ, Savannah, Houston, and Montreal.',
        bullets: ['Pharma & automotive priority loops', 'C-TPAT & AEO mutual recognition'],
      },
      {
        id: 'india-eu',
        fromHub: 'inmun',
        toHub: 'nlrtm',
        arcPath: 'M 625 192 Q 525 110 445 105',
        icon: 'Zap',
        badge: '4–10 Days Ocean',
        title: 'India — Europe & Americas',
        description: 'Mundra, Nhava Sheva & Chennai gateways connecting to Mediterranean, North Europe, and US East Coast.',
        bullets: ['ICD rail links from Delhi, Pune & Bangalore', 'Dedicated textile, auto & pharma desks'],
      },
    ],
  },

  // Section 6: Equipment Specs & Value-Added Freight Solutions
  equipmentSpecs: {
    eyebrow: 'Section 06 · Fleet & Equipment Matrix',
    title: 'Standardized Capacity & Value-Added Handling',
    subtitle:
      'Engineered container, air ULD, and consolidation specifications matched precisely to your cargo dimensions and payload.',
    specs: [
      {
        code: "20' GP",
        name: '20ft Standard Dry',
        volume: '33.2 CBM',
        payload: '28,200 kg',
        dimensions: '5.90m × 2.35m × 2.39m',
        bestFor: 'Dense machinery, metals, bagged commodities',
      },
      {
        code: "40' HC",
        name: '40ft High Cube',
        volume: '76.4 CBM',
        payload: '28,600 kg',
        dimensions: '12.03m × 2.35m × 2.69m',
        bestFor: 'Palletized retail, apparel, consumer electronics',
      },
      {
        code: "40' RF",
        name: '40ft Active Reefer',
        volume: '67.7 CBM',
        payload: '29,500 kg',
        dimensions: '-30°C to +30°C Controlled',
        bestFor: 'Biologics, specialty chemicals, fresh produce',
      },
      {
        code: 'PMC ULD',
        name: 'Air Main-Deck Pallet',
        volume: '11.5–21.0 CBM',
        payload: '4,626–6,800 kg',
        dimensions: '3.18m × 2.44m Base',
        bestFor: 'High-priority industrial & server hardware',
      },
    ],
  },

  // Sections 7, 8 & 9: ComplianceTabs (Documentation, Customs, QA)
  compliance: {
    eyebrow: 'Sections 07–09 · Trade Governance & Protection',
    title: 'Documentation, Customs Brokerage & Quality Assurance',
    subtitle:
      'Eliminate port holds, demurrage penalties, and compliance risks with integrated regulatory specialists.',
    tabs: [
      {
        id: 'documentation',
        sectionTag: 'Section 07',
        label: 'Export & Import Documentation',
        icon: 'FileText',
        headline: 'Zero-Error Commercial & Transport Documentation',
        summary:
          'Automated pre-audit of every shipping document before vessel or flight departure—preventing costly letter-of-credit discrepancies and customs rejections.',
        stats: [
          { value: '99.8%', label: 'Doc Accuracy Score' },
          { value: '< 2 hrs', label: 'eBL / AWB Issuance' },
          { value: '100%', label: 'LC Clause Audit' },
        ],
        checklist: [
          {
            title: 'Master & House Bill of Lading (eBL)',
            detail: 'Digital surrender, telex release, and switch B/L execution for triangular trade privacy.',
          },
          {
            title: 'Commercial Invoice & Packing List Audit',
            detail: 'Line-item SKU, net/gross weight, and Incoterms 2020 reconciliation against PO data.',
          },
          {
            title: 'Certificates of Origin & FTA Forms',
            detail: 'Chamber-endorsed COO, EUR.1, Form-E, and USMCA declarations to unlock zero-duty tariffs.',
          },
          {
            title: 'Letter of Credit & Bank Negotiation',
            detail: 'Strict UCP 600 verification ensuring clean document presentation and faster payment release.',
          },
        ],
      },
      {
        id: 'customs',
        sectionTag: 'Section 08',
        label: 'Customs Brokerage & Clearance',
        icon: 'Scale',
        headline: 'Licensed Customs Clearance Across 140+ Jurisdictions',
        summary:
          'In-house licensed customs brokers file pre-arrival electronic entries so cargo clears port gates before discharge.',
        stats: [
          { value: '99.4%', label: 'First-Pass Clearance' },
          { value: '4 hrs', label: 'Pre-Arrival Filing' },
          { value: 'AEO-3', label: 'Trusted Trader Tier' },
        ],
        checklist: [
          {
            title: 'HS Code Classification & Tariff Engineering',
            detail: 'Binding tariff rulings, multi-country duty benchmarking, and Section 301/FTA optimization.',
          },
          {
            title: 'Pre-Arrival EDI Customs Filings',
            detail: 'Automated ACE, ICS2, CDS, and ICEGATE transmissions eliminating terminal dwell time.',
          },
          {
            title: 'Bonded Transit & Duty Drawback',
            detail: 'In-bond T1/IT movements, FTZ admissions, temporary import ATA Carnets, and drawback recovery.',
          },
          {
            title: 'Denied Party & Export Control Screening',
            detail: 'Real-time OFAC, EU, BIS, and dual-use ECCN compliance screening on every counterparty.',
          },
        ],
      },
      {
        id: 'qa',
        sectionTag: 'Section 09',
        label: 'Quality Assurance & Cargo Care',
        icon: 'ShieldCheck',
        headline: 'Pre-Shipment Inspection & All-Risk Cargo Protection',
        summary:
          'Verify supplier quality at origin before freight spend occurs, backed by IoT cargo telemetry and comprehensive marine insurance.',
        stats: [
          { value: '0.02%', label: 'Claims Ratio' },
          { value: '100%', label: 'High-Value Seal Audit' },
          { value: '110%', label: 'CIF All-Risk Cover' },
        ],
        checklist: [
          {
            title: 'Pre-Shipment Inspection (PSI) & AQL',
            detail: 'On-site factory quantity verification, carton drop-tests, and defect sampling prior to dispatch.',
          },
          {
            title: 'Container Loading & Seal Supervision',
            detail: 'Moisture/odor container checks, photo-documented lashing, and ISO 17712 bolt-seal verification.',
          },
          {
            title: 'IoT Telemetry & Cold-Chain Validation',
            detail: 'Live GPS, door-open light sensors, shock/tilt accelerometers, and calibrated thermal loggers.',
          },
          {
            title: 'Instant All-Risk Marine Cargo Insurance',
            detail: 'Institute Cargo Clauses (A) door-to-door certificates issued digitally with 14-day claims SLA.',
          },
        ],
      },
    ],
  },

  // Sections 10 & 11: ProcessTimeline (8-Stage Supply Chain & 6-Step Trade Workflow)
  processes: {
    eyebrow: 'Sections 10 & 11 · Operational Blueprints',
    title: 'Synchronized Execution From Factory Floor to Final Mile',
    subtitle:
      'Explore both our physical 8-stage end-to-end supply chain lifecycle and our 6-step digital trade booking workflow.',
    supplyChain: {
      sectionTag: 'Section 10',
      title: '8-Stage End-to-End Supply Chain Lifecycle',
      subtitle: 'Physical custody, compliance checkpoints, and telemetry visibility across every handoff.',
      stages: [
        {
          step: '01',
          title: 'PO & Vendor Readiness',
          owner: 'Origin Desk',
          description: 'Purchase order ingestion, production milestone tracking, and cargo ready date (CRD) confirmation.',
        },
        {
          step: '02',
          title: 'Origin Consolidation',
          owner: 'CFS Hub',
          description: 'Multi-supplier pick-up, palletization, barcode labeling, and buyer-consolidation container stuffing.',
        },
        {
          step: '03',
          title: 'Pre-Shipment QA',
          owner: 'Inspection Team',
          description: 'AQL quality audit, weight/dimension verification, and photo-logged container sealing.',
        },
        {
          step: '04',
          title: 'Export Customs Filing',
          owner: 'Licensed Brokers',
          description: 'Export declaration, HS validation, certificate of origin issuance, and port gate-in release.',
        },
        {
          step: '05',
          title: 'Mainline Ocean / Air',
          owner: 'Carrier Ops',
          description: 'Guaranteed vessel sailing or air uplift with continuous AIS satellite and flight telemetry.',
        },
        {
          step: '06',
          title: 'Import Clearance',
          owner: 'Dest. Brokers',
          description: 'Pre-arrival customs entry, duty settlement, and port/airport agency release before discharge.',
        },
        {
          step: '07',
          title: 'Bonded Warehousing',
          owner: 'Fulfillment Hub',
          description: 'Deconsolidation, cross-dock sorting, temperature-controlled storage, and kitting/relabeling.',
        },
        {
          step: '08',
          title: 'Final-Mile & POD',
          owner: 'Fleet Delivery',
          description: 'Scheduled dock appointment delivery, e-signature proof of delivery, and returnable asset recovery.',
        },
      ],
    },
    tradeWorkflow: {
      sectionTag: 'Section 11',
      title: '6-Step Digital Trade & Booking Workflow',
      subtitle: 'How shippers go from instant landed-cost quotation to automated settlement in one workspace.',
      steps: [
        {
          step: '01',
          title: 'Instant Route & Landed-Cost Quote',
          metric: '< 15 mins SLA',
          description: 'Compare ocean, air, and multimodal transit times alongside estimated duties, surcharges, and CO2.',
        },
        {
          step: '02',
          title: 'Space Allocation & Booking Lock',
          metric: 'Guaranteed Slot',
          description: 'One-click carrier space reservation with automatic equipment release and pickup scheduling.',
        },
        {
          step: '03',
          title: 'Automated Document Verification',
          metric: 'AI + Broker Audit',
          description: 'Upload invoices and packing lists once; rules engine flags HS or LC mismatches immediately.',
        },
        {
          step: '04',
          title: 'Live Milestone Control Tower',
          metric: '24/7 Telemetry',
          description: 'Real-time gate-in, departure, transshipment, customs release, and predictive ETA updates.',
        },
        {
          step: '05',
          title: 'Proactive Exception Resolution',
          metric: 'Zero Surprises',
          description: 'Automated alerts on port congestion or customs holds with instant rerouting options.',
        },
        {
          step: '06',
          title: 'Digital POD & Automated Audit',
          metric: 'Consolidated Billing',
          description: 'Single reconciled invoice matching quoted rates, attached e-POD, and ERP accounting export.',
        },
      ],
    },
  },

  // Sections 12 & 13: NetworkSplit (Warehousing + Global Buyers/Suppliers CTA)
  network: {
    warehousing: {
      eyebrow: 'Section 12 · Warehousing & Distribution',
      title: '45+ Bonded & Free-Trade Zone Fulfillment Hubs',
      subtitle:
        'Position inventory closer to end customers with port-adjacent bonded storage, cross-docking, and real-time WMS sync.',
      features: [
        {
          icon: 'Warehouse',
          title: 'FTZ & Bonded Storage',
          detail: 'Defer import duties until goods enter domestic commerce; ideal for regional hub redistribution.',
        },
        {
          icon: 'Repeat',
          title: 'High-Speed Cross-Docking',
          detail: 'Transfer inbound ocean/air freight directly to outbound FTL/LTL trailers within 4 hours.',
        },
        {
          icon: 'PackageCheck',
          title: 'Pick, Pack, Kit & Relabel',
          detail: 'Value-added retail compliance labeling, bundling, assembly, and reverse logistics processing.',
        },
        {
          icon: 'Database',
          title: 'Real-Time WMS & ERP Sync',
          detail: 'SKU, batch, lot, and expiry-date visibility connected via EDI/API to SAP, NetSuite, and Oracle.',
        },
      ],
      hubStats: [
        { value: '2.4M sq.ft', label: 'Managed Warehouse Space' },
        { value: '99.95%', label: 'Inventory Pick Accuracy' },
        { value: '4 hrs', label: 'Cross-Dock Turnaround' },
      ],
    },
    partnership: {
      eyebrow: 'Section 13 · Global Trade Alliance',
      title: 'Built for Both Global Buyers & Export Suppliers',
      subtitle:
        'Whether you are sourcing across 30 origin factories or exporting finished goods worldwide, NEON aligns every link.',
      tracks: [
        {
          role: 'For Global Buyers & Importers',
          badge: 'Demand Side',
          headline: 'Consolidate Multi-Vendor POs & Cut Landed Costs',
          benefits: [
            'Single control tower across all overseas suppliers',
            'Origin consolidation turning LCL into cost-effective FCL',
            'Predictable landed-cost pricing with zero surprise demurrage',
            'Automated customs clearance & bonded buffer stock',
          ],
          ctaLabel: 'Start Importer Onboarding',
          ctaType: 'Buyer / Importer',
        },
        {
          role: 'For Exporters & Manufacturers',
          badge: 'Supply Side',
          headline: 'Win Overseas Buyers With Guaranteed Delivery SLAs',
          benefits: [
            'Priority carrier allocations during peak export seasons',
            'Fast export customs, COO, and UCP 600 LC document prep',
            'Door-to-door DDP/DAP quoting to help you close global deals',
            'Factory-gate pickup with export packing & PSI support',
          ],
          ctaLabel: 'Join Supplier Network',
          ctaType: 'Exporter / Supplier',
        },
      ],
    },
  },

  // Section 14: Digital Control Tower & Technology
  controlTower: {
    eyebrow: 'Section 14 · Visibility & Control Tower',
    title: 'Real-Time Supply Chain Intelligence at Every Mile',
    subtitle:
      'Replace fragmented spreadsheets and carrier portals with unified API integrations, predictive ETAs, and ESG carbon tracking.',
    pillars: [
      {
        icon: 'Radar',
        title: 'Predictive Vessel & Flight ETA',
        description:
          'Machine-learning port congestion models recalculate arrival windows 10 days ahead of carrier advisories.',
        bullets: ['AIS satellite & ADS-B live feed', 'Berth congestion & dwell benchmarking'],
      },
      {
        icon: 'Workflow',
        title: 'Plug-and-Play EDI & REST APIs',
        description:
          'Bi-directional integration with SAP, Oracle, Microsoft Dynamics, and NetSuite in under two weeks.',
        bullets: ['EDI X12 (204/214/315) & EDIFACT', 'Webhook milestone & document sync'],
      },
      {
        icon: 'Leaf',
        title: 'GLEC-Accredited Carbon Ledger',
        description:
          'Shipment-level Scope 3 emissions reporting with SAF and biofuel inset options for net-zero targets.',
        bullets: ['ISO 14083 aligned CO2e reporting', 'Route optimization for lower fuel burn'],
      },
      {
        icon: 'BellRing',
        title: 'Automated Exception Watch',
        description:
          '24/7 operations specialists intervene on customs holds, rollovers, or thermal alerts before delays cascade.',
        bullets: ['Sub-30-minute exception escalation', 'Pre-approved contingency rerouting'],
      },
    ],
    liveFeedSample: [
      {
        id: 'NEON-88412',
        lane: 'CNSHA → NLRTM',
        originPort: 'Shanghai Yangshan (CNSHA)',
        destPort: 'Rotterdam Maasvlakte (NLRTM)',
        mode: '40’ HC Ocean',
        vesselOrFlight: 'MV Nordic Horizon · V.418W',
        cargo: 'EV Powertrain Assemblies (18,400 kg)',
        telemetry: 'ISO Seal #SL-904812 · Dry 21°C',
        status: 'Customs Pre-Cleared',
        eta: 'On Schedule · 2d 14h',
        progress: 82,
        milestones: [
          { label: 'CFS Stuffed & Sealed', location: 'Shanghai, CN', time: 'Dec 02 · 14:20 UTC', done: true },
          { label: 'Vessel Departed Origin', location: 'Yangshan Terminal', time: 'Dec 04 · 06:45 UTC', done: true },
          { label: 'ICS2 & EU Customs Released', location: 'Rotterdam Port Desk', time: 'Dec 17 · 09:10 UTC', done: true },
          { label: 'Berth Arrival & Drayage', location: 'Rotterdam, NL', time: 'ETA Dec 20 · 08:00 UTC', done: false },
        ],
      },
      {
        id: 'NEON-59104',
        lane: 'DEFRA → USORD',
        originPort: 'Frankfurt Cargo City (DEFRA)',
        destPort: 'Chicago O’Hare (USORD)',
        mode: 'Air Pharma 2–8°C',
        vesselOrFlight: 'LH Cargo 8240 · PMC ULD',
        cargo: 'Biologics Cold-Chain Kits (2,150 kg)',
        telemetry: 'Active Thermal +4.2°C · 0 Excursions',
        status: 'In Transit · +4.2°C',
        eta: 'Landing in 03h 20m',
        progress: 68,
        milestones: [
          { label: 'GDP Tarmac Acceptance', location: 'Frankfurt, DE', time: 'Dec 18 · 22:10 UTC', done: true },
          { label: 'Airborne Main-Deck Uplift', location: 'DEFRA Runway 25C', time: 'Dec 19 · 02:30 UTC', done: true },
          { label: 'CBP & FDA Pre-Clearance', location: 'Chicago Broker Desk', time: 'Dec 19 · 05:15 UTC', done: true },
          { label: 'Cold-Room Dock Delivery', location: 'Chicago, US', time: 'ETA Dec 19 · 11:50 UTC', done: false },
        ],
      },
      {
        id: 'NEON-30945',
        lane: 'INMUN → AEDXB',
        originPort: 'Mundra Port (INMUN)',
        destPort: 'Dubai JAFZA Hub (AEDXB)',
        mode: 'Sea-Air Hybrid',
        vesselOrFlight: 'MV Arabian Link → EK SkyCargo',
        cargo: 'Precision Textile & Electronics (6,800 kg)',
        telemetry: 'GPS e-Lock Armed · Humidity 44%',
        status: 'Transloading Hub',
        eta: 'On Schedule · 1d 06h',
        progress: 54,
        milestones: [
          { label: 'Export Customs Cleared', location: 'Mundra, IN', time: 'Dec 15 · 11:05 UTC', done: true },
          { label: 'Feeder Vessel Discharged', location: 'Jebel Ali Terminal 2', time: 'Dec 18 · 18:40 UTC', done: true },
          { label: 'Bonded Sea-Air Transfer', location: 'JAFZA → DWC Airside', time: 'In Progress', done: false },
          { label: 'Final Air Uplift & POD', location: 'Destination Gateway', time: 'ETA Dec 20 · 14:30 UTC', done: false },
        ],
      },
    ],
  },

  // Section 15: Trust, Certifications & Client Impact
  trustSection: {
    eyebrow: 'Section 15 · Proven Enterprise Impact',
    title: 'Measurable Reliability Backed by Global Accreditations',
    subtitle:
      'Independent operational benchmarks verified across 180,000+ annual TEUs and 95,000+ metric tons of air cargo.',
    stats: [
      { value: '31%', label: 'Average Demurrage & Detention Reduction' },
      { value: '99.4%', label: 'Customs First-Pass Release Rate' },
      { value: '18.5%', label: 'LCL-to-FCL Consolidation Freight Savings' },
      { value: '< 12m', label: 'Average Operations Desk Response Time' },
    ],
    testimonials: [
      {
        quote:
          'Consolidating 14 Tier-2 Asian suppliers through NEON’s Shanghai CFS cut our ocean freight spend by 21% and eliminated production line stoppages.',
        author: 'Henrik Lindqvist',
        role: 'VP Global Supply Chain, Nordik Automotive Systems',
      },
      {
        quote:
          'Their pre-arrival customs team clears our temperature-controlled biologics in under four hours with zero thermal excursions across 400+ shipments.',
        author: 'Dr. Priya Nair',
        role: 'Director of Cold Chain QA, BioVantage Therapeutics',
      },
      {
        quote:
          'Moving oversized turbine assemblies from Pune to Rotterdam required seamless barge, crane, and customs choreography—NEON delivered two days early.',
        author: 'Marcus Vance',
        role: 'Head of Project Logistics, Helios Energy Infrastructure',
      },
    ],
  },

  // Section 16: Global Contact & Regional Hubs
  contact: {
    eyebrow: 'Section 16 · Global Operations Desk',
    title: 'Launch a Quote, Tender, or Trade Partnership',
    subtitle:
      'Speak directly with route engineers and licensed customs specialists. Receive a structured landed-cost proposal within 2 business hours.',
    hubs: [
      {
        region: 'Europe HQ',
        city: 'Rotterdam, Netherlands',
        address: 'Wilhelminakade 179, 3072 AP Rotterdam',
        phone: '+31 10 555 0140',
        focus: 'Maritime Mainline & EU Customs Hub',
      },
      {
        region: 'APAC HQ',
        city: 'Singapore',
        address: '10 Marina Boulevard, Tower 2, Singapore 018983',
        phone: '+65 6555 0182',
        focus: 'Trans-Pacific, Intra-Asia & Sea-Air Hub',
      },
      {
        region: 'MEA Hub',
        city: 'Dubai, UAE',
        address: 'Jebel Ali Free Zone (JAFZA), Plot S204, Dubai',
        phone: '+971 4 555 0129',
        focus: 'Sea-Air Transshipment & Red Sea Corridor',
      },
      {
        region: 'Americas Hub',
        city: 'Chicago, USA',
        address: '233 S Wacker Drive, Suite 4100, Chicago, IL 60606',
        phone: '+1 (312) 555 0175',
        focus: 'IPI Intermodal Rail & CBP Brokerage',
      },
    ],
  },

  // Section 17: Footer
  footer: {
    summary:
      'NEON Global Logistics delivers integrated ocean, air, overland freight, customs brokerage, and bonded warehousing across 140+ countries—engineered for speed, transparency, and regulatory precision.',
    columns: [
      {
        title: 'Freight Solutions',
        links: [
          { label: 'Ocean Freight (FCL / LCL)', href: '#services' },
          { label: 'Express & Charter Air', href: '#services' },
          { label: 'Cross-Border Road & Rail', href: '#services' },
          { label: 'Project & Heavy Lift', href: '#services' },
          { label: 'Cold Chain & DG Cargo', href: '#services' },
        ],
      },
      {
        title: 'Trade & Compliance',
        links: [
          { label: 'Export & Import Docs', href: '#compliance' },
          { label: 'Customs Brokerage', href: '#compliance' },
          { label: 'Pre-Shipment QA & PSI', href: '#compliance' },
          { label: '8-Stage Supply Chain', href: '#supply-chain' },
          { label: '6-Step Digital Workflow', href: '#trade-workflow' },
        ],
      },
      {
        title: 'Global Network',
        links: [
          { label: 'Trade Corridors', href: '#corridors' },
          { label: 'FTZ & Bonded Warehousing', href: '#warehousing' },
          { label: 'Buyers & Suppliers Alliance', href: '#partners' },
          { label: 'Control Tower Telemetry', href: '#control-tower' },
          { label: 'Regional Command Hubs', href: '#contact' },
        ],
      },
    ],
    legal: '© 2026 NEON Global Logistics Ltd. All rights reserved. FIATA · IATA · ISO 9001:2015 · AEO Tier-3.',
  },
};
