# NEON Global Logistics — International Freight & Supply Chain Web App

A responsive 17-section React + Vite + Tailwind CSS v4 web application for international freight forwarding, customs brokerage, bonded warehousing, and supply chain visibility, styled with a crisp **Orange & White** design system.

📸 Screenshots
1. Landing Page
  ![Landing Page](<img width="1920" height="1080" alt="Screenshot (239)" src="https://github.com/user-attachments/assets/532953cd-c92a-4955-92c2-9e06d534fff4" />
)

2. Documentation,Customs Brokerage & Quality Assurance
  ![Documentation,Customs Brokerage & Quality Assurance](<img width="1920" height="1080" alt="Screenshot (241)" src="https://github.com/user-attachments/assets/f592b675-180d-4722-b917-f4a590db1b10" />
)

3. Global Freight & Trade Corridor Map
   ![Global Freight & Trade Corridor Map](<img width="1920" height="1080" alt="Screenshot (240)" src="https://github.com/user-attachments/assets/71177432-48a3-4496-bc8c-10ffaf6200f4" />
)

4. RFQ & Tender Enquiry Desk
   ![RFQ & Tender Enquiry Desk](<img width="1920" height="1080" alt="Screenshot (242)" src="https://github.com/user-attachments/assets/e9af4d3a-7faf-4d4a-a454-bad44befc4be" />
)

## Tech Stack
- **React 18** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons

## Key Interactive Features
- **Transport Mode Selector (`HeroSection.jsx`)**: Switching between Ocean Freight, Air Cargo, Road & Rail, and Multimodal dynamically updates transit benchmarks and pre-fills the instant quote form.
- **Interactive SVG Trade Route Map (`CorridorsSection.jsx`)**: Custom Orange & White global gateway map allowing users to click hubs or corridor lanes to inspect routes.
- **Compliance & QA Explorer (`ComplianceTabs.jsx`)**: Toggle between focused tabs and a 3-column comparison view across Export/Import Documentation, Customs Brokerage, and Quality Assurance.
- **8-Stage Lifecycle & 6-Step Workflow (`ProcessTimeline.jsx`)**: Interactive stage selector across the end-to-end physical supply chain and digital booking workflow.
- **Buyers & Suppliers Split (`NetworkSplit.jsx`)**: Role-aware CTAs that scroll to the global enquiry section and pre-select Buyer/Importer or Exporter/Supplier.
- **Searchable Control Tower (`ControlTowerSection.jsx`)**: Live tracking lookup (`NEON-88412`, `NEON-59104`, `NEON-30945`) displaying route progress, telemetry, and 4-step milestone logs.
- **Enquiry Form (`EnquiryForm.jsx`)**: Validated quote and trade partnership form generating an instant reference receipt (`NEON-XXXXXX`).

## Project Structure
```text
src/
├── data/
│   └── neonContent.js            # Content, specs, corridors, milestones & workflows
├── components/
│   ├── ui/
│   │   ├── SectionWrapper.jsx    # Alternating white / tinted / orange section shell
│   │   ├── SectionHeader.jsx     # Eyebrow badge, title, and subtitle
│   │   ├── FeatureCard.jsx       # Reusable icon + badge + description + bullet card
│   │   └── EnquiryForm.jsx       # Stateful quote & partnership enquiry form
│   ├── layout/
│   │   ├── Navbar.jsx            # Sticky header, operations strip & mobile drawer
│   │   └── Footer.jsx            # Corporate footer, quick links & accreditations
│   └── sections/
│       ├── HeroSection.jsx       # Hero banner + transport tabs + quick enquiry
│       ├── CorridorsSection.jsx  # Interactive SVG trade route map & corridor cards
│       ├── ComplianceTabs.jsx    # Documentation, Customs & QA tabs / 3-column toggle
│       ├── ProcessTimeline.jsx   # 8-stage supply chain & 6-step trade workflow
│       ├── NetworkSplit.jsx      # Warehousing hubs + Buyers/Suppliers CTA
│       ├── ControlTowerSection.jsx # Live shipment tracker & milestone timeline
│       └── ContactSection.jsx    # Regional command hubs & full enquiry form
├── App.jsx
└── main.jsx
```

## Getting Started
```bash
npm install
npm run dev
```

To build for production:
```bash
npm run build
npm run preview
```
