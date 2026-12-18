export const profile = {
  eyebrow: "INDEPENDENT BUILDER · SOFTWARE · SYSTEMS",
  headline: "Building systems. Creating products. Turning ideas into reality.",
  summary: "I work across software development, automation and digital infrastructure — building and operating systems designed to solve real problems.",
  introduction: "I like working at the intersection of engineering and execution: understanding what needs to exist, shaping how it should work, and building the systems that bring it to life.",
  focus: ["Software engineering", "Automation & tooling", "Product development", "Systems operations"],
  philosophy: "Good technology should feel clear on the surface and dependable underneath. I care about the decisions behind a product as much as the experience people see."
};

export const projects = [
  {
    slug: "bonfiremc",
    number: "01",
    name: "BonfireMC",
    category: "GAME SERVER · ENGINEERING & OPERATIONS",
    summary: "Building and maintaining systems for a multiplayer game network, with a focus on gameplay, reliability and launch readiness.",
    description: "A long-running engineering and operations effort across a Minecraft network. Work has included gameplay systems, bug fixing, launch preparation and the practical details that keep a live community experience running.",
    role: "Development contributor · Systems & operations",
    status: "Ongoing",
    tags: ["Golang", "Dragonfly", "Game systems", "Operations"],
    highlights: ["Gameplay systems and feature development", "Bug fixing and stability work", "SkyBlock launch preparation", "Operational workflows and coordination"],
    challenge: "Live game systems need to balance player experience with reliability. Changes must be practical to operate and safe to roll out.",
    approach: "Work is prioritised around maintenance, targeted fixes and launch-critical improvements rather than unnecessary infrastructure changes.",
    outcome: "An ongoing contribution to the network's engineering and operational work. This case study describes contributions, not sole ownership of the platform."
  },
  {
    slug: "discord-systems",
    number: "02",
    name: "Discord Systems",
    category: "AUTOMATION · BOT DEVELOPMENT",
    summary: "Custom Discord bots and workflow systems for ticketing, moderation, staff operations and community support.",
    description: "A collection of bot systems designed to make community operations more structured: clear permissions, predictable workflows, useful staff tooling and operational visibility.",
    role: "Bot developer · Systems design",
    status: "Ongoing",
    tags: ["Python", "discord.py", "Components V2", "APIs"],
    highlights: ["Ticketing and transcript workflows", "Role-aware command permissions", "Moderation and staff tooling", "Rate-limit aware API operations"],
    challenge: "Community bots often grow into operational infrastructure. Permission boundaries, retries and API limits become as important as command features.",
    approach: "Separate command interfaces from infrastructure, centralise permission rules and design workflows around explicit state transitions.",
    outcome: "Reusable patterns and practical bot systems for real community operations."
  },
  {
    slug: "web-experiments",
    number: "03",
    name: "Web Experiences",
    category: "WEB · INTERFACE ENGINEERING",
    summary: "Responsive web interfaces, portfolio work and experiments in interaction, motion and visual systems.",
    description: "An evolving set of web projects and experiments focused on clean structure, responsive behaviour and considered visual details.",
    role: "Independent developer",
    status: "Exploration",
    tags: ["React", "JavaScript", "CSS", "Motion"],
    highlights: ["Responsive interface development", "Reusable component systems", "Motion and interaction experiments", "Performance-aware visual design"],
    challenge: "Rich interfaces can become difficult to maintain or slow on mobile when visual effects are not treated as part of the system.",
    approach: "Keep content, UI, animation and configuration separate. Use motion to clarify hierarchy and load expensive visuals only where they add value.",
    outcome: "A growing practice in building polished, maintainable digital experiences."
  }
];

export const principles = [
  { number: "01", title: "Clarity over cleverness", description: "The right system should be understandable, operable and easy to extend." },
  { number: "02", title: "Reliability is a feature", description: "Performance, permissions, edge cases and operational details are part of the product." },
  { number: "03", title: "Build with intent", description: "Every feature, dependency and interaction should earn its place." }
];

export const experience = [
  { period: "ONGOING", title: "Software & systems development", area: "Engineering", detail: "Building and maintaining Discord automation, game systems and web experiences through practical project work." },
  { period: "ONGOING", title: "Technical operations & coordination", area: "Operations", detail: "Working across launch readiness, issue prioritisation, team workflows and the operational needs of online communities." },
  { period: "FOUNDATION", title: "Community platform management", area: "Leadership", detail: "Experience coordinating staff workflows, support operations and platform teams in online communities." }
];

export const labItems = [
  { title: "Interface systems", type: "UI / MOTION", status: "Exploring", detail: "Testing navigation, transitions, responsive layouts and interaction patterns." },
  { title: "Automation patterns", type: "WORKFLOW", status: "Ongoing", detail: "Small tools and repeatable workflows that reduce manual operational work." },
  { title: "3D web experiments", type: "REAL-TIME GRAPHICS", status: "Exploring", detail: "Learning where real-time 3D can add depth without making an interface harder to use." }
];