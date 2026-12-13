export const site = {
  name: "Kepp",
  title: "Kepp — Software Developer",
  description:
    "I build Python applications and explore low-level systems programming with Rust — from user-facing interactions to the foundations underneath.",
  url: "https://nefei1.github.io",
  github: "https://github.com/nefei1",
} as const;

export function absoluteUrl(pathname: string): string {
  return new URL(pathname, site.url).toString();
}
