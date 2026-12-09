export type AppStatus =
  | "In Development"
  | "Prototype"
  | "Internal Tool"
  | "Released";

export interface AppFaq {
  question: string;
  answer: string;
}

export interface AppDownload {
  label: string;
  arch: "apple-silicon" | "intel" | "universal";
  url: string;
}

export interface AppScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface App {
  slug: string;
  name: string;
  iconSrc?: string;
  tagline: string;
  description: string;
  type: string;
  category: string;
  tags: string[];
  status: AppStatus;
  features: string[];
  homeHighlights: string[];
  faq: AppFaq[];
  /** @deprecated Prefer `downloads` for multi-arch macOS builds */
  downloadUrl?: string;
  downloads?: AppDownload[];
  downloadLabel?: string;
  storeUrl?: string;
  latestVersion?: string;
  releasedAt?: string;
  updatedAt?: string;
  macos: string;
  downloadFormat: string;
  dataLocation: string;
  networkAccess: string;
  releaseChannel?: string;
  repositoryUrl?: string;
  releaseUrl?: string;
  featured?: boolean;
  /** Visible on site listings and navigation */
  published?: boolean;
  screenshots?: AppScreenshot[];
  /** uniform = same frame for every slide (landscape); mixed = compact slides + large last (MMH) */
  screenshotLayout?: "uniform" | "mixed";
}

export const apps: App[] = [
  {
    slug: "macclean",
    name: "MacClean",
    iconSrc: "/apps/icons/macclean.png",
    tagline: "Native macOS cleanup and app uninstaller",
    description:
      "A lightweight native macOS utility for fully uninstalling apps, finding leftovers, clearing caches and old installers, and reviewing startup items, extensions, and default file associations.",
    type: "macOS Cleanup Utility",
    category: "Utilities",
    tags: [
      "Mac cleanup",
      "macOS cleanup",
      "App uninstaller",
      "App leftover cleanup",
      "Cache cleanup",
      "Startup item management",
      "Apple Silicon",
      "Free Mac software",
    ],
    status: "Released",
    featured: true,
    published: true,
    updatedAt: "2026-12-07",
    macos: "macOS 12 Monterey or later · Apple Silicon & Intel",
    downloadFormat: "Universal DMG (3.00 MB)",
    dataLocation: "Scans local files; disabled launch items stay in your user Library",
    networkAccess: "No account or network service required",
    releaseChannel: "Direct download",
    downloads: [
      {
        label: "Universal",
        arch: "universal",
        url: "/downloads/MacClean-universal.dmg",
      },
    ],
    screenshotLayout: "uniform",
    screenshots: [
      {
        src: "/apps/macclean/overview.jpg",
        alt: "MacClean’s overview in Chinese, showing Quick Scan, Safe Mode, and scan categories",
        caption: "MacClean overview",
      },
    ],
    features: [
      "Completely uninstall apps together with related service files",
      "Find caches, preferences, containers, and saved state left by removed apps",
      "Clear user caches, logs, and old DMG, PKG, and XIP installers",
      "Find macOS installer applications",
      "Review user launch agents, system launch agents, and launch daemons",
      "Stop and safely disable user launch agents with a recoverable backup",
      "Inspect browser extensions, screen savers, preference panes, and system extensions",
      "Check and change the default app for a selected file type",
      "Show each result's path, disk usage, and protection status, with quick Finder access",
    ],
    homeHighlights: [
      "Complete app removal with related caches, preferences, containers, and launch agents",
      "Conservative cleanup that moves files to Trash only after confirmation",
      "Universal native build for Apple Silicon and Intel Macs",
    ],
    faq: [
      {
        question: "Does MacClean permanently delete files?",
        answer:
          "No. Every removal requires confirmation, and selected files are moved to Trash so they can be restored before Trash is emptied.",
      },
      {
        question: "Will MacClean modify protected system files?",
        answer:
          "No. It does not operate on protected system directories such as /System, /usr, or /bin. Items that require administrator access are shown for review but are not silently changed.",
      },
      {
        question: "Which Macs are supported?",
        answer:
          "The universal build supports Apple Silicon and Intel Macs running macOS 12 Monterey or later.",
      },
      {
        question: "What if macOS cannot verify the developer?",
        answer:
          "This build uses temporary signing and is not Apple-notarized. Open System Settings → Privacy & Security and choose Open Anyway after the first blocked launch.",
      },
    ],
  },
  {
    slug: "wubi",
    name: "Wubi",
    iconSrc: "/apps/icons/wubi-logo.png",
    tagline:
      "A native Wubi 86 input method for macOS with mixed Pinyin input, local typo suggestions, and numbered candidates",
    description:
      "Wubi is a Chinese input method for macOS with about 137,000 Wubi 86 character and phrase entries. Type full Pinyin whenever you are unsure of a character's Wubi code. With longer Pinyin input, you can select a complete result or work through it one character or phrase at a time. Input processing, preferences, and word frequency learning stay on your Mac. Everyday typing works offline without an account.",
    type: "macOS Chinese Input Method",
    category: "Productivity",
    tags: [
      "Wubi 86",
      "Chinese input method",
      "Pinyin",
      "Offline",
      "Apple Silicon",
      "Intel",
    ],
    status: "Released",
    featured: true,
    published: true,
    latestVersion: "1.4",
    releasedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    macos: "macOS 12.0 Monterey or later · Apple silicon & Intel",
    downloadFormat: "Universal DMG (10,810,009 bytes / 10.8 MB)",
    dataLocation:
      "Input processing, preferences, and word frequency learning stay on your Mac",
    networkAccess: "Works offline with no account or network service required",
    releaseChannel: "Direct download",
    downloads: [
      {
        label: "Universal",
        arch: "universal",
        url: "/downloads/Wubi-1.4-Universal.dmg",
      },
    ],
    downloadLabel: "Download for macOS (Universal DMG)",
    features: [
      "Type Wubi 86 codes and full Pinyin together. Wubi candidates come first by default, and mixed input can be turned off.",
      "Get suggestions for transposed letters, repeated keystrokes, adjacent keys, and similar nasal endings, marked with ≈.",
      "Press 1–9 for a numbered candidate, Space for the first candidate, or Return to insert the letters as typed.",
      "Use Chinese punctuation and paired quotation marks in Chinese mode, with an option to use English punctuation.",
      "Let Wubi learn from your selections locally, with controls to turn off learning or clear saved frequencies.",
      "Open the native settings window from the input menu without keeping an icon in the Dock.",
    ],
    homeHighlights: [
      "Wubi 86 and full Pinyin mixed input with about 137,000 entries",
      "Local typo suggestions, numbered candidates, and word frequency learning",
      "One universal DMG for Apple silicon and Intel Macs",
    ],
    faq: [
      {
        question: "Which Macs are supported?",
        answer:
          "Wubi 1.4 targets macOS 12.0 Monterey or later. The universal build is for Apple silicon and Intel. It has been confirmed to run on an Apple M4 Mac and on an Intel Mac running macOS Monterey 12.7.6.",
      },
      {
        question: "Does Wubi need an account or internet connection?",
        answer:
          "No. Input processing, preferences, and word frequency learning stay on your Mac, and everyday typing works offline.",
      },
      {
        question: "What if macOS cannot verify the developer?",
        answer:
          "This build is ad hoc signed and has not been notarized by Apple. Verify that the download is trusted, then use Open Anyway in Privacy & Security if macOS blocks the first launch.",
      },
      {
        question: "Where do the dictionaries come from?",
        answer:
          "The Wubi 86 table comes from Rime Wubi (LGPL-3.0), and the Pinyin dictionary comes from Rime's Simplified Chinese Pinyin dictionary (Apache-2.0). Their license files are included in the installer.",
      },
    ],
    screenshotLayout: "uniform",
    screenshots: [
      {
        src: "/apps/wubi/wubi-settings.png",
        alt: "The General pane of Wubi Settings showing installation status, defaults, and input options",
        caption:
          "The General pane of Wubi Settings showing installation status, defaults, and input options",
      },
    ],
  },
  {
    slug: "mmh",
    name: "MMH",
    iconSrc: "/apps/icons/mmh.png",
    tagline: "A local encrypted vault for Mac",
    description:
      "Protect private photos, videos, files, and folders with a password. MMH encrypts and decrypts everything on your Mac, with no account and no uploads.",
    type: "macOS Privacy Utility",
    category: "Privacy",
    tags: ["Encryption", "Local-first", "Media vault", "No account"],
    status: "Released",
    featured: true,
    published: true,
    latestVersion: "1.0.7",
    releasedAt: "2026-05-18",
    updatedAt: "2026-12-07",
    macos: "macOS 12 or later · Apple Silicon & Intel",
    downloadFormat: "Universal DMG (3.6 MB)",
    dataLocation: "Local encrypted .mmhvault package",
    networkAccess: "No account, server upload, or cloud sync",
    releaseChannel: "Direct download",
    repositoryUrl: "https://github.com/itouchgod/mmh",
    downloads: [
      {
        label: "Universal",
        arch: "universal",
        url: "/downloads/MMH-1.0.7-universal.dmg",
      },
    ],
    screenshots: [
      {
        src: "/apps/mmh/setup.png",
        alt: "MMH initial setup — select encrypted storage folder and create master password",
        caption: "First launch — choose vault folder and set master password",
      },
      {
        src: "/apps/mmh/unlock.png",
        alt: "MMH unlock screen with combination dial and master password field",
        caption: "Unlock your vault with the master password",
      },
      {
        src: "/apps/mmh/vault.png",
        alt: "MMH main window with encrypted folders, secure notes and sidebar navigation",
        caption: "Main vault — encrypted folders and secure notes",
      },
    ],
    features: [
      "Drag in files or encrypt an entire folder",
      "Preview photos and videos after unlocking, then export originals when needed",
      "Set an auto-lock delay for app switching, minimizing, or closing the main window",
      "Back up or move a vault as a complete .mmhvault package",
      "Optional cross-Mac unlock lets the same password open a copied vault on another Mac",
    ],
    homeHighlights: [
      "Password-protected local vault for photos, videos, files, and folders",
      "Configurable auto-lock when MMH leaves the foreground",
      "Universal build for Apple Silicon and Intel Macs",
    ],
    faq: [
      {
        question: "Which download should I choose?",
        answer:
          "Download the universal DMG. It supports both Apple Silicon and Intel Macs running macOS 12 or later.",
      },
      {
        question: "Does MMH upload my files?",
        answer:
          "No. MMH is designed as a local-first privacy tool. Your media never leaves your Mac.",
      },
      {
        question: "Which macOS versions are supported?",
        answer: "MMH supports macOS 12 or later on Apple Silicon and Intel Macs.",
      },
    ],
  },
  {
    slug: "filenest",
    name: "FileNest",
    iconSrc: "/apps/icons/filenest.png",
    tagline: "Collect, tag, and open your favorite folders on macOS",
    description:
      "A lightweight macOS desktop tool to manage and quickly access frequently used folders. Drag folders in, add tags and favorites, search, and open them in Finder from the app window or menu bar.",
    type: "macOS Folder Manager",
    category: "Productivity",
    tags: ["Folder launcher", "Tags", "Menu bar", "Local JSON"],
    status: "Released",
    featured: true,
    published: true,
    latestVersion: "0.1.3",
    releasedAt: "2026-05-29",
    updatedAt: "2026-05-29",
    macos: "macOS 13 Ventura or later",
    downloadFormat: ".zip app bundle",
    dataLocation: "Local JSON library on your Mac",
    networkAccess: "No login or cloud sync required",
    releaseChannel: "GitHub Releases",
    repositoryUrl: "https://github.com/itouchgod/filenest",
    releaseUrl: "https://github.com/itouchgod/filenest/releases/tag/v0.1.3",
    downloads: [
      {
        label: "Apple Silicon",
        arch: "apple-silicon",
        url: "https://github.com/itouchgod/filenest/releases/download/v0.1.3/FileNest-mac-arm64.zip",
      },
      {
        label: "Intel",
        arch: "intel",
        url: "https://github.com/itouchgod/filenest/releases/download/v0.1.3/FileNest-mac-x64.zip",
      },
    ],
    features: [
      "Drag folders in and organize with custom tags",
      "Favorites and fast search across your library",
      "Open any entry in Finder with one click",
      "Menu bar quick access and recent folders",
      "Import and export JSON backups — data stays local",
      "No account, no cloud sync required",
    ],
    homeHighlights: [
      "Fast access to the folders you use every day",
      "Search, tags and favorites without a cloud account",
      "Menu bar access plus JSON backup import/export",
    ],
    faq: [
      {
        question: "Which download should I choose?",
        answer:
          "Apple Silicon (M1/M2/M3/M4) or Intel — check About This Mac → Chip / Processor. Download the matching .zip, unzip, and open FileNest.app.",
      },
      {
        question: "Where is my data stored?",
        answer:
          "All folders, tags, and settings are saved locally on your Mac as JSON. FileNest does not require login and does not sync to the cloud.",
      },
      {
        question: "How is FileNest different from Finder?",
        answer:
          "Finder is great for browsing any path. FileNest keeps the folders you care about in one place — tagged, searchable, and reachable from the window or menu bar without digging through nested directories.",
      },
      {
        question: "Which macOS versions are supported?",
        answer: "FileNest targets macOS 13 Ventura and later.",
      },
    ],
    screenshotLayout: "uniform",
    screenshots: [
      {
        src: "/apps/filenest/main.png",
        alt: "FileNest main window — folder cards with paths, favorites, and search",
        caption: "Folder library — favorites, search, and grid layout",
      },
      {
        src: "/apps/filenest/grid.png",
        alt: "FileNest compact grid view with folder icons",
        caption: "Compact grid — quick visual scan of your folders",
      },
      {
        src: "/apps/filenest/edit.png",
        alt: "FileNest edit folder dialog with tags and display name",
        caption: "Edit folder — tags, favorites, and custom display name",
      },
    ],
  },
  {
    slug: "tab-x",
    name: "Tab X",
    iconSrc: "/apps/icons/tab-x.png",
    tagline: "Group tabs and close duplicates from your Chrome new tab page",
    description:
      "Tab X turns Chrome’s new tab page into a local dashboard for organizing open tabs, closing duplicates, opening favorite sites, and saving tabs for later. Install it from the Chrome Web Store.",
    type: "Chrome New Tab Extension",
    category: "Browser Productivity",
    tags: ["Chrome extension", "New tab", "Tab manager", "Chrome sync"],
    status: "Released",
    featured: true,
    published: true,
    latestVersion: "2.0.1",
    releasedAt: "2026-06-16",
    updatedAt: "2026-08-01",
    macos: "Google Chrome with Manifest V3 support",
    downloadFormat: "Chrome Web Store extension",
    dataLocation: "Chrome storage: sync for saved/archive records, local for shortcuts and preferences",
    networkAccess: "Google search suggestions; no Tab X server, app account, npm, or database",
    releaseChannel: "Chrome Web Store",
    repositoryUrl: "https://github.com/itouchgod/tab-x",
    storeUrl: "https://chromewebstore.google.com/detail/tab-x/mdpnfjjeclibnejfdcfnbclhdhjannac",
    features: [
      "Replaces Chrome's new tab page with an Apple-inspired local dashboard",
      "Shows Ganzhi time, a natural-language word clock, and an open-tab count badge",
      "Offers live Google search suggestions with keyboard and pointer navigation",
      "Groups open tabs by main domain, homepages, and localhost ports with expandable lists",
      "Finds and closes duplicate tabs in one click",
      "Sorts open tab groups by most tabs, domain name, or recent activity",
      "Shows top sites, manual shortcuts, drag-to-save shortcuts, and hidden automatic shortcuts",
      "Saves tabs for later and archives completed items with chrome.storage.sync",
      "Follows system dark mode and includes a manual footer theme toggle",
      "Uses a new hexagon-cube logo across the extension and new tab favicon",
      "Migrates legacy local deferred records into lightweight synced records",
      "Runs inside Chrome with no Tab X server, app account, build step, npm, or database",
    ],
    homeHighlights: [
      "Apple-inspired new tab dashboard for tab-heavy browsing",
      "Grouped tabs, live search suggestions, synced saved/archive lists, and theme switching",
      "No Tab X server, app account, build step, npm, or database",
    ],
    faq: [
      {
        question: "Is Tab X on the Chrome Web Store?",
        answer:
          "Yes. Open the Chrome Web Store listing, select Add to Chrome, then confirm Add extension. Open a new tab to start using Tab X.",
      },
      {
        question: "Does Tab X send my tabs to a server?",
        answer:
          "No. Tab X does not run a server or external database. Saved for later and Archived records use chrome.storage.sync with only url, title, and timestamp; shortcuts, hidden top sites, and sort preferences stay in chrome.storage.local.",
      },
      {
        question: "Why does it need tab and history permissions?",
        answer:
          "Tab permissions let Tab X count, group, focus, save, and close open tabs. History and topSites are used only to create local shortcut suggestions when Chrome provides them, and favicon permission is used for stable site icons.",
      },
    ],
    screenshotLayout: "uniform",
    screenshots: [
      {
        src: "/apps/tab-x/dashboard.png",
        alt: "Tab X Chrome new tab dashboard with top sites, grouped open tabs, saved-for-later panel, archived panel, and time",
        caption: "Dashboard — grouped tabs, top sites, saved and archived links, theme controls, and time at a glance",
      },
    ],
  },
  {
    slug: "lc-app",
    name: "LC App",
    tagline: "Quotation-to-invoice workflow system",
    description:
      "A custom workflow system for quotation, confirmation, invoice and document management.",
    type: "Business Workflow System",
    category: "Workflow",
    tags: ["Internal", "Documents", "PDF", "Accounting"],
    status: "Internal Tool",
    featured: false,
    published: false,
    macos: "Private deployment",
    downloadFormat: "Not public",
    dataLocation: "Private business workspace",
    networkAccess: "Deployment-specific",
    features: [
      "End-to-end quote → confirm → invoice pipeline",
      "PDF generation with branded templates",
      "Client and project document archive",
      "Status tracking dashboard",
      "Export for accounting workflows",
    ],
    homeHighlights: [
      "Quote-to-invoice workflow",
      "Branded document templates",
      "Private business deployment",
    ],
    faq: [
      {
        question: "Is LC App available publicly?",
        answer:
          "LC App is an internal tool built for specific business workflows and is not offered as a public product.",
      },
      {
        question: "Can I request a similar system?",
        answer:
          "Email ukluocn@gmail.com to discuss custom workflow tooling.",
      },
    ],
  },
];

export function getAppBySlug(slug: string): App | undefined {
  return apps.find((app) => app.slug === slug);
}

export function getPublishedAppBySlug(slug: string): App | undefined {
  const app = getAppBySlug(slug);
  return app?.published ? app : undefined;
}

export function getPublishedApps(): App[] {
  return apps.filter((app) => app.published);
}

export function getFeaturedApps(): App[] {
  return getPublishedApps();
}

export function getLatestReleasedApp(): App | undefined {
  return getPublishedApps().find((app) => app.status === "Released");
}

export function getAppDownloads(app: App): AppDownload[] {
  if (app.downloads?.length) return app.downloads;
  if (app.downloadUrl) {
    return [
      {
        label: "Download",
        arch: "universal",
        url: app.downloadUrl,
      },
    ];
  }
  return [];
}

export function canDownloadApp(app: App): boolean {
  return app.status === "Released" && Boolean(app.storeUrl || getAppDownloads(app).length);
}
