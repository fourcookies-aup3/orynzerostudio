export type ProjectCredits = {
  mainRecordingEditing: string;
  coFilmingDroneShots: string;
  formattedText: string;
};

export type Project = {
  slug: string;
  id: string;
  title: string;
  category: string;
  year: number;
  client: string;
  location: string;
  cover: string;
  video: string;
  overview: string;
  objective: string;
  exactRole: string;
  challenge: string;
  concept: string;
  production: string;
  result: string;
  services: string[];
  equipment?: string[];
  status?: "Pre-production" | "Production" | "Post-production" | "Released";
  featured?: boolean;
  credits?: ProjectCredits;
};

export const projects: Project[] = [
  {
    slug: "parkour-day-staefa",
    id: "01",
    title: "Parkour Day Stäfa",
    category: "Event Film",
    year: 2026,
    client: "Parkour Day Stäfa",
    location: "Switzerland",
    cover: "https://img.youtube.com/vi/4mwIvmZ5y7c/maxresdefault.jpg",
    video: "https://youtu.be/4mwIvmZ5y7c",
    exactRole: "Co-Filming & FPV Drone Cinematography",
    objective:
      "Document the kinetic energy, obstacle runs, and athletic flow of Parkour Day Stäfa through fluid proximity flight lines and synchronized ground angles.",
    credits: {
      mainRecordingEditing: "VISURE GMBH",
      coFilmingDroneShots: "Finn Ryf (ORYN ZERO)",
      formattedText: "Main Recording/Editing: VISURE GMBH · Co-Filming/Drone Shots: Finn Ryf",
    },
    overview:
      "A collaborative event film capturing the agility and community atmosphere of Parkour Day Stäfa. ORYN ZERO provided close-proximity FPV flight lines following athletes across outdoor obstacles in tandem with VISURE GMBH's ground camera team.",
    challenge:
      "Tracking agile athletes through outdoor structures with strict safety margins, matching camera velocity to physical jumps without interfering with participants or spectators.",
    concept:
      "Movement continuity. Matching camera flight paths with the physical momentum of athletes over rails, walls, and obstacles to keep the perspective grounded and dynamic.",
    production:
      "Collaborative production in Switzerland. Main recording, principal ground cinematography, edit, and color grading were carried out by VISURE GMBH. Finn Ryf (ORYN ZERO) operated agile flight cameras for close-pass athlete tracking and dynamic aerial coverage.",
    result:
      "A fast-paced event recap video published across social channels to showcase the local athlete community and promote upcoming editions of the event.",
    services: [
      "FPV Cinematography",
      "Dynamic Subject Tracking",
      "Aerial Coordination",
      "On-Site Co-Filming",
    ],
    status: "Released",
    featured: true,
  },
  {
    slug: "kinetic-perspectives-showreel",
    id: "02",
    title: "FPV Perspectives Reel",
    category: "Studio Showreel",
    year: 2026,
    client: "ORYN ZERO Studio",
    location: "Switzerland",
    cover: "https://img.youtube.com/vi/9ZlS3aqVbyM/maxresdefault.jpg",
    video: "https://youtu.be/9ZlS3aqVbyM",
    exactRole: "Direction, Flight Cinematography & Edit",
    objective:
      "Demonstrate the studio's movement-first visual identity across high-speed chases, continuous single-takes, and natural reveals.",
    overview:
      "A high-energy compilation showcasing kinetic camera flow, seamless indoor-to-outdoor transitions, and rhythmic post-production editing.",
    challenge:
      "Balancing high-speed subject tracking with subtle, elegant camera control in diverse architectural and outdoor spaces.",
    concept:
      "Camera motion that feels like an active participant in the story rather than an observer.",
    production:
      "In-house studio production filmed across Switzerland, with full post-production, custom sound design, and color grading.",
    result:
      "The definitive studio showreel capturing the speed, precision, and human-led storytelling of ORYN ZERO.",
    services: [
      "Dynamic Flight Lines",
      "Single-Take Choreography",
      "Rhythm-Based Editing",
      "Tactile Sound Design",
    ],
    status: "Released",
    featured: true,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
