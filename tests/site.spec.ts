import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage exposes the portfolio and selected projects", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Kepp — Software Developer/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Ideas into");
  await expect(page.getByRole("link", { name: /Shinu OS/ })).toHaveAttribute("href", "/work/shinu-os/");
  await expect(page.getByRole("link", { name: /Who am I\?/ })).toHaveAttribute("href", "/work/whoami/");
});

test("project pages render their project-specific content", async ({ page }) => {
  await page.goto("/work/shinu-os/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Shinu OS");
  await expect(page.getByRole("link", { name: /View repository/ })).toHaveAttribute("href", "https://github.com/nefei1/shinu-OS");

  await page.goto("/work/whoami/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Who am I?");
  await expect(page.getByText("aiogram 3", { exact: true })).toBeVisible();
});

test("layout has no horizontal overflow on common viewport widths", async ({ page }) => {
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(hasOverflow, `horizontal overflow at ${width}px`).toBe(false);
  }
});

test("homepage has no automatically detectable accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(results.violations).toEqual([]);
});

test("project detail page has no automatically detectable accessibility violations", async ({ page }) => {
  await page.goto("/work/shinu-os/");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(results.violations).toEqual([]);
});
