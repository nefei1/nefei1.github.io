export const site = {
  name: "Kepp",
  title: "Kepp — Software Developer",
  description:
    "A personal portfolio by Kepp featuring Shinu OS and Who am I? — two independent software projects.",
  url: "https://nefei1.github.io",
  github: "https://github.com/nefei1",
  telegram: "https://t.me/Kepptix",
} as const;

export function absoluteUrl(pathname: string): string {
  return new URL(pathname, site.url).toString();
}
