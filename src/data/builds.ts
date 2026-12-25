export interface BuildLink {
  label: string;
  href: string;
}

export interface FeaturedBuild {
  id: string;
  navLabel: string;
  titleLines: string[];
  bg: string;
  ink: string;
  titleColor?: string;
  bodyColor?: string;
  subhead?: string;
  description: string;
  links: BuildLink[];
  image?: string;
  imageAlt?: string;
  imageHref?: string;
  variant: "phone" | "phone-rounded" | "wide" | "window" | "wordmark";
}

export interface MoreStop {
  name: string;
  label: string;
  href: string;
}

export const featuredBuilds: FeaturedBuild[] = [
  {
    id: "peekpick",
    navLabel: "PeekPick",
    titleLines: ["Peek", "Pick"],
    bg: "#fde8dc",
    ink: "#3a1518",
    titleColor: "#00704f",
    subhead: "Swap what you have for what you need. No money.",
    description:
      "A barter marketplace. I designed and built the swipe screens, the matching and the server behind them.",
    links: [
      { label: "Open the app", href: "https://peek-pick-final.vercel.app" },
      { label: "See the code", href: "https://github.com/Pangkik/PeekPick_MVP" },
    ],
    image: "/images/peek-phone.png",
    imageAlt: "Open PeekPick, shown here with a camera listed for swap",
    imageHref: "https://peek-pick-final.vercel.app",
    variant: "phone",
  },
  {
    id: "freshyo",
    navLabel: "FRESHyo",
    titleLines: ["FRESH", "yo"],
    bg: "#0f7a4a",
    ink: "#ffffff",
    subhead: "Compare grocery prices across Roxas City.",
    description:
      "Shoppers report what they paid and rate the store, so the next person can check before they go.",
    links: [
      { label: "Open the app", href: "https://freshyo.vercel.app" },
      { label: "See the code", href: "https://github.com/Pangkik/freshyo" },
    ],
    image: "/images/fresh-phone.png",
    imageAlt: "Open FRESHyo, shown here with its grocery categories",
    imageHref: "https://freshyo.vercel.app",
    variant: "phone-rounded",
  },
  {
    id: "ngino",
    navLabel: "ngino",
    titleLines: ["ngino"],
    bg: "#14181f",
    ink: "#f3f6f6",
    bodyColor: "#c4ced2",
    titleColor: "#35d6bd",
    subhead: "A Mac assistant with a cat on your desktop.",
    description:
      "Tasks and memory are stored on the Mac, and it asks before sending anything out. Working prototype in Swift.",
    links: [{ label: "See the code", href: "https://github.com/Pangkik/ngino" }],
    image: "/images/ngino.png",
    imageAlt: "The ngino window with a chat, and the tuxedo cat companion beside it",
    variant: "wide",
  },
  {
    id: "flowdictate",
    navLabel: "FlowDictate",
    titleLines: ["Flow", "Dictate"],
    bg: "#e7e8ec",
    ink: "#17181d",
    subhead: "Hold a key and speak. The text lands where you type.",
    description:
      "Voice dictation for Mac. Speech is turned into text on the computer itself.",
    links: [
      { label: "See the code", href: "https://github.com/Pangkik/FlowDictate" },
    ],
    image: "/images/flow-win.png",
    imageAlt: "The FlowDictate window with recent dictations and the recording pill",
    variant: "window",
  },
  {
    id: "tanglaw",
    navLabel: "TANGLAW",
    titleLines: ["TANGLAW"],
    bg: "#12308c",
    ink: "#ffffff",
    titleColor: "#ffcf1c",
    description: "Interface design and front-end build. Details under wraps for now.",
    links: [],
    variant: "wordmark",
  },
];

export const moreStops: MoreStop[] = [
  {
    name: "Agent Studio",
    label: "Pixel office",
    href: "https://github.com/Pangkik/agent-studio",
  },
  {
    name: "Content Forge",
    label: "SEO tools",
    href: "https://github.com/Pangkik/content-forge",
  },
  {
    name: "Marketing Flywheel",
    label: "Demo",
    href: "https://marketing-flywheel.vercel.app",
  },
  {
    name: "Bernardo's",
    label: "Bakery site",
    href: "https://bernardos-virid.vercel.app",
  },
  {
    name: "Vietnam 2026",
    label: "Travel story",
    href: "https://vn-2026-site.vercel.app",
  },
  {
    name: "Freelancr",
    label: "Portfolio builder",
    href: "https://freelancr.vercel.app",
  },
];
