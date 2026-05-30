# 🛡️ GuardPro | Security Monitoring & Admin Control Dashboard

GuardPro is a high-performance, real-time proctoring security dashboard designed to provide seamless monitoring and deep analytical oversight of online assessments. Built for administrators, proctors, and security auditors, GuardPro identifies system behavior violations, compiles statistical metrics, and provides graphical trends for candidates taking examinations.

This project is tailored specifically for internship submission, focusing on modern aesthetics, responsiveness, full dark/light theme integration, and high code quality.

---

## 🚀 Key Features

1. **Analytical Header & Ticking Clock**: Real-time server status alerts, ticking timezone-aware digital clock, theme controller, and administrator profile display.
2. **Visual Statistical Indicators**: summary metric cards for Total Logs, Active Cases, Suspect aggregates, and Today's violations with dynamic percentage trends (+/-) and soft hover shadows.
3. **Advanced Filtering & Full Text Search**:
   - Autocomplete search queries that dynamically match candidate names, violation categories, or descriptive logs.
   - Customized selection dropdowns for Candidates (John Doe, Sarah Smith, etc.) and Violation Classifications.
   - Pill selector chips to filter immediately by Severity levels (*High, Medium, Low*) and Log Status (*Open, Resolved*).
   - Fast flush "Clear Filters" action.
4. **Interactive Log Sheet Table**:
   - Sortable columns (Ascending / Descending toggles) for ID, Candidate, Violation, Timestamp, Severity, and Status.
   - Severity badges with color-graded weights.
   - Interactive status widgets (flashing heartbeat glows for Open severe cases).
   - Interactive Actions: **Mark as Resolved** (persists directly), **Delete Log**, and **Detailed Inspection Drawer** (detailed slide-in modal).
   - Custom empty state layouts with vectors and inline error recovery (simulate REST failures with Retry mechanics).
5. **Recharts Analytics Engine**:
   - **Violation Distribution (Donut Pie Chart)**: Proportional analysis of incident classifications with custom legends.
   - **Daily Violations (Stacked Bar Chart)**: Tracks severity distribution chronologically over consecutive dates.
   - **Candidate Activity Trends (Spline Line Chart)**: Tracks cumulative infraction graphs to map candidate risk coefficients.
6. **Robust Local Mock API**: 
   - Powered by a dataset of **60 highly detailed candidate violation logs**.
   - Simulates 500ms network latency to demonstrate elegant shimmer and loading spinner transitions.
   - Persists state modifications (Resolving/Deleting) directly to the user's browser `localStorage` (so changes persist across reloads).
   - "Reset Database" trigger on the header wipes local caches and seeds original logs.
   - Checkbox to force simulated server API crashes and verify error recovery.

---

## 🛠️ Technology Stack

- **Framework**: [React.js](https://react.dev/) (via Vite compiler)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) (with custom gradients, glassmorphism filters, and transitions)
- **Data Visualizations**: [Recharts](https://recharts.org/) (fully responsive and custom-themed for Dark/Light transitions)
- **Icon Assets**: [React Icons](https://react-icons.github.io/react-icons/) (Feather icon packs)

---

## 📁 Workspace Folder Hierarchy

```text
src/
│
├── components/
│   ├── Header.jsx          # dynamic clock, quick db reset, profile, dark mode switcher
│   ├── Sidebar.jsx         # collapsible brand navbar, system health stats indicator
│   ├── StatsCard.jsx       # individual numeric cards with shimmer skeleton, colored glows
│   ├── Filters.jsx         # search bar, dropdown selectors, status/severity pills
│   ├── LogsTable.jsx       # sortable, paginated log sheet, inspection drawer, resolve/delete actions
│   └── ChartsSection.jsx   # Recharts Pie, Bar, and Line charts configured with dark themes
│
├── data/
│   └── logs.json           # database seed featuring 60 detailed security logs
│
├── pages/
│   └── Dashboard.jsx       # coordinator page (orchestrates API promises, toast feeds, metric calculations)
│
├── services/
│   └── logsApi.js          # REST simulation service using local storage persistence
│
├── App.jsx                 # global layout wrapper, notifications engine, view router
├── main.jsx                # strict-mode application entry point
├── index.css               # typography, animations, glassmorphism overlays, custom scrollbars
│
├── tailwind.config.js      # dark mode trigger keys, custom glow shadows, primary colors
├── postcss.config.js       # postcss autocompiles
├── vite.config.js          # vite react compiler config
└── index.html              # HTML core shell with optimized titles and meta descriptions
```

---

## ⚙️ Installation & Running Locally

Follow these commands to clone, install, and execute the dashboard:

### 1. Initialize and Install Dependencies
Navigate into the workspace directory and install all required modules:
```bash
# Navigate to project root
cd C:\Users\DELL\OneDrive\Desktop\inter_yash

# Install node dependencies
npm install
```

### 2. Run in Development Mode
Launch the local Vite server:
```bash
npm run dev
```
The console will display the local address (typically `http://localhost:5173`). Open this link in your browser!

### 3. Production Compilation & Packaging
Verify compilation or compile assets for distribution:
```bash
npm run build
```
This builds static compressed assets inside the `dist/` directory.

---

## 🎨 Design Systems and Aesthetics

- **Soft Glassmorphism**: Cards leverage `.glass-card` containing a light background opacity backdrop-blur which blends with dark mode backgrounds (`bg-slate-950`).
- **Smooth Color Transitions**: Toggling the theme triggers a `duration-300` transition that fades body, headers, border lines, text, and SVG icons.
- **Glowing Visual Elements**: High severity and system status alerts include double-ping heartbeat animation glows (`pulse-green`, `pulse-amber`).
- **Chronological Data**: Logs timestamps utilize current dates (May 28 to May 30, 2026), making the calculations for "Today's Violations" dynamically relevant to your local machine timezone.
