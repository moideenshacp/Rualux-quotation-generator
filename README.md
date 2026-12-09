# RUALUX Design & Build — Quotation Studio

A pure-frontend React + TypeScript application for creating, customizing, previewing, and exporting branded A4 PDF interior design quotations for **RUALUX Design and Build LLP**—replacing manual Word document editing with structured, live-editable templates and instant vector PDF generation.

## Features

- **Dynamic Client & Quotation Metadata**: Edit client name, salutation prefix, relation (`S/o`), address lines, phone, project location, quotation date, quotation number (`Qt No`), and document title—with one-click sync into the Cover Letter and Description.
- **Fully Editable Predefined Sections**:
  - **Cover Page**: Branded header contact bar, centered RUALUX logo, title divider, Prepared To / Prepared By blocks, date/number row, and corporate tagline.
  - **Cover Letter**: Editable heading, attention line, salutation, subject, paragraphs (add, remove, reorder), closing, and signatory.
  - **Description, Scope of Work & Execution**: Editable proposal summary, bold lead-in + body bullet lists, and project schedule footnote.
  - **Project in Detail (Areas & Specifications)**: Add, rename, duplicate, reorder, hide/show, or delete room/area headings (e.g., `SIT-OUT AREA`, `LIVING AREA`, `TV UNIT`, `DINING AREA`, `MODULAR KITCHEN`, `BEDROOM – A/B/C`) and their work points, plus one-click room presets.
  - **Total Budget & GST**: Configurable base amount, GST toggle & rate (`18%` default), Indian comma formatting toggle, `RS:` / `₹` prefix, automatic Indian Rupees-in-words conversion (with optional override).
  - **Terms, Payment Schedule & Signatories**: Editable clauses, signatory labels, and Date & Place fields.
  - **Company Branding & Stationery**: Editable phone numbers, address, email, and toggleable centered `R` monogram watermark on inner pages.
- **Responsive Split Workspace**: Side-by-side editor and scaled live A4 preview on desktop (`lg+`), with a tab switcher (`Edit Details` / `Live A4 Preview`) on mobile and tablet screens.
- **Vector PDF Export**: Client-side multi-page A4 PDF generation using `@react-pdf/renderer` with bundled Lato fonts, crisp selectable text, official RUALUX letterhead/watermark, and automatic `Page X of N` pagination.
- **Local Draft Persistence & Backup**: Automatic `localStorage` draft saving, JSON export/import (`Save JSON` / `Import`), and one-click reset to the default RUALUX template.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 + `lucide-react`
- **PDF Engine**: `@react-pdf/renderer` (with bundled `Lato` TrueType fonts)

## Project Structure

```text
Quotation/
├── public/
│   ├── brand/                 # RUALUX light/dark logos & A4 letterhead watermark
│   └── fonts/                 # Bundled Lato Regular, Bold, and Italic .ttf fonts
├── src/
│   ├── components/
│   │   ├── editor/            # Section-specific forms (Client, Cover, Overview, Areas, Budget, Terms, Branding)
│   │   ├── pdf/               # @react-pdf/renderer document, styles, and export helpers
│   │   ├── preview/           # Responsive scaled A4 HTML preview components
│   │   └── ui/                # Shared reusable UI components (SectionCard, FormField, EditableList, ConfirmModal)
│   ├── data/                  # Default RUALUX quotation template & room presets
│   ├── hooks/                 # localStorage state persistence & client sync hook
│   ├── types/                 # TypeScript interfaces for quotation data
│   ├── utils/                 # Indian currency formatting, GST math & number-to-words converter
│   ├── App.tsx                # Main responsive workspace & toolbar
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22+
- npm 10+

### Installation & Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```
