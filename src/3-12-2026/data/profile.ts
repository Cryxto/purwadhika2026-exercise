export type Line = { readonly text: string; readonly href?: string; readonly note?: string };
export type Detail = { readonly label: string; readonly lines: readonly Line[] };

export type Profile = {
  readonly name: string;
  readonly handle: string;
  readonly title: string;
  readonly company: { readonly name: string; readonly focus: string };
  readonly tagline: string;
  readonly site: Line;
  readonly github: Line;
  readonly linkedin: Line;
  readonly details: readonly Detail[];
};

const site: Line = { text: "cryxto.my.id", href: "https://cryxto.my.id" };
const github: Line = { text: "github.com/Cryxto", href: "https://github.com/Cryxto" };
const linkedin: Line = {
  text: "linkedin.com/in/yohanes-bagas-ari-widatama",
  href: "https://www.linkedin.com/in/yohanes-bagas-ari-widatama",
};

export const profile: Profile = {
  name: "Yohanes Bagas Ari WIDATAMA",
  handle: "Cryxto",
  title: "Fullstack Developer",
  company: { name: "Datapinter.com", focus: "Backend, Infrastructure & DevOps" },
  tagline:
    "Passionate about backend development, infrastructure, and devops, also interested in full-stack development too.",
  site,
  github,
  linkedin,
  details: [
    { label: "Now", lines: [{ text: "Fullstack Software Developer at Datapinter.com, since Oct 2024" }] },
    { label: "Stack", lines: [{ text: "TypeScript, Effect, React, Node.js, PostgreSQL, Docker" }] },
    {
      label: "Study",
      lines: [{ text: "Informatics Engineering, Universitas Esa Unggul (Cum Laude)" }],
    },
    { label: "Site", lines: [{ ...site, note: "(portfolio and blog)" }] },
    { label: "Online", lines: [github, linkedin] },
  ],
};
