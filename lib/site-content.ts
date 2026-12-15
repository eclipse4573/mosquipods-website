// Every link, award and contact detail on the site lives here, so filling them in never means touching a component.
// Leave a value as "" until you have the real one: an empty link is not shown on the live site,
// and in `pnpm dev` it shows as a dashed slot so you can see where it goes.

export const contactEmail = "mosquipods@gmail.com"

export type SocialId = "linkedin" | "instagram" | "youtube"

export const socials: { id: SocialId; label: string; href: string }[] = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/mosquipods/" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/mosquipods/" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@mosquipods" },
]

// The team photo on About: the three of us with our teachers. Cropped wide from the original.
export const teamPhoto = {
  src: "/images/team-group.jpg",
  alt: "The three MosquiPods team members holding certificates, standing with their teachers in the school courtyard",
}

export type TeamMember = {
  name: string
  role: string
  linkedin: string
  site: string // a personal site or portfolio
}

export const team: TeamMember[] = [
  {
    name: "Tanishka Sehgal",
    role: "Chief Scientific Officer",
    linkedin: "https://www.linkedin.com/in/tanishka-sehgal-sood/",
    site: "",
  },
  {
    name: "Ishaan Malpani",
    role: "Chief Executive Officer",
    linkedin: "https://www.linkedin.com/in/ishaan-malpani-0857b1349/",
    site: "",
  },
  {
    name: "Aryan Chhabra",
    role: "Chief Business Officer",
    linkedin: "https://www.linkedin.com/in/aryanchh/",
    site: "",
  },
]

export type Award = {
  year: number
  title: string // the award or the placing
  event: string // the competition or programme
  by: string // who ran it, as their own page names them
  note?: string // one plain sentence, only facts from the organiser's page
  href?: string // the organiser's results page
  lead?: boolean // the one award shown large at the top of the page
}

// Real awards only. The lead award goes first; the rest show newest first.
export const awards: Award[] = [
  {
    year: 2026,
    title: "Winners, 1st place",
    event: "India Innovation Challenge 2026",
    by: "The University of Sydney",
    note: "A challenge for high school teams across India to design for SDG 3, Good Health and Wellbeing.",
    href: "https://www.sydney.edu.au/study/international-students/india-innovation-challenge.html",
    lead: true,
  },
  {
    year: 2026,
    title: "Top 100",
    event: "Youth Ideathon 2026, Open Innovation",
    by: "IIT Delhi, ThinkStartup and MEPSC",
    href: "https://youthideathon.in/yi26-top-100-result/",
  },
  {
    year: 2025,
    title: "Youngest finalists",
    event: "STEMathon 2025",
    by: "Imperial College London",
  },
]

export const showSlots = process.env.NODE_ENV !== "production"
