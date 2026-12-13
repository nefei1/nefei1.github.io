import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage shows the updated content and contact links", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Kepp — Software Developer");
  await expect(page.locator(".hero-section h1")).toHaveClass("sr-only");
  await expect(page.locator(".hero-visual")).toBeVisible();
  await expect(page.locator(".hero-art-index, .hero-art-note")).toHaveCount(0);
  await expect(
    page.locator(".section-intro, .work-more, .about-mark, .contact-index"),
  ).toHaveCount(0);
  await expect(page.locator("#about h2")).toHaveText("Just clicking keys.");
  await expect(page.locator(".about-copy p")).toHaveText(
    "Building things, exploring ideas and figuring out how they work.",
  );
  await expect(page.getByRole("link", { name: /Shinu OS/ })).toHaveAttribute(
    "href",
    "/work/shinu-os/",
  );
  await expect(page.getByRole("link", { name: /Who am I\?/ })).toHaveAttribute(
    "href",
    "/work/whoami/",
  );
  await expect(page.locator(".work-card")).toHaveCount(2);
  await expect(page.locator('#contact a[href="https://github.com/nefei1"]')).toHaveCount(1);
  await expect(page.locator('#contact a[href="https://t.me/Kepptix"]')).toHaveCount(1);
  await expect(page.locator("footer")).not.toContainText("Designed & built with care.");

  const person = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}",
  ) as { sameAs: string[] };
  expect(person.sameAs).toContain("https://github.com/nefei1");
  expect(person.sameAs).toContain("https://t.me/Kepptix");
});

test("primary navigation reaches every homepage section", async ({ page }) => {
  await page.goto("/");
  for (const section of ["work", "about", "contact"]) {
    await expect(page.locator("#" + section)).toHaveCount(1);
    await expect(page.locator('a[href="/#' + section + '"]').first()).toHaveAttribute(
      "href",
      "/#" + section,
    );
  }
  await expect(page.locator("#stack")).toHaveCount(0);
  await expect(page.locator('a[href="/#stack"]')).toHaveCount(0);
});

test("both case studies render accurate project information and source links", async ({ page }) => {
  await page.goto("/work/shinu-os/");
  await expect(page).toHaveTitle("Shinu OS — Kepp");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Shinu OS");
  await expect(page.getByText("Experimental · active development")).toBeVisible();
  await expect(page.getByRole("img", { name: "Shinu OS architecture overview" })).toBeVisible();
  await expect(page.getByRole("link", { name: /View repository/ })).toHaveAttribute(
    "href",
    "https://github.com/nefei1/shinu-OS",
  );

  await page.goto("/work/whoami/");
  await expect(page).toHaveTitle("Who am I? — Kepp");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Who am I?");
  await expect(page.getByRole("img", { name: "Who am I? game session flow" })).toBeVisible();
  await expect(page.getByText("APScheduler", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /View repository/ })).toHaveAttribute(
    "href",
    "https://github.com/nefei1/whoami",
  );
});

test("mobile navigation is keyboard and touch discoverable", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    const menu = page.locator(".mobile-nav");
    await expect(menu.locator("summary")).toBeVisible();
    await menu.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(menu).toHaveAttribute("open", "");
    await expect(menu.getByRole("link", { name: "Work" })).toBeVisible();
    await expect(menu.getByRole("link", { name: "About" })).toBeVisible();
    await expect(menu.getByRole("link", { name: "Contact" })).toBeVisible();
    await expect(menu.getByRole("link", { name: "Stack" })).toHaveCount(0);
    await page.keyboard.press("Enter");
    await expect(menu).not.toHaveAttribute("open", "");
    await menu.locator("summary").click();
    await expect(menu.getByRole("link", { name: "Contact" })).toBeVisible();
  } else {
    await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
  }
});

test("homepage sections use compact vertical spacing on desktop and mobile", async ({ page }) => {
  for (const [width, maximumPadding] of [
    [1440, 80],
    [390, 56],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const paddings = await page.locator("#work, #about, #contact").evaluateAll((sections) =>
      sections.map((section) => Number.parseFloat(getComputedStyle(section).paddingBlockStart)),
    );
    expect(paddings).toHaveLength(3);
    for (const padding of paddings) {
      expect(padding, "section padding at " + width + "px").toBeLessThanOrEqual(
        maximumPadding,
      );
    }
  }
});

test("the built site has no horizontal overflow at required viewport widths", async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const dimensions = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
    }));
    expect(dimensions.document, "horizontal overflow at " + width + "px").toBeLessThanOrEqual(
      dimensions.viewport,
    );
  }
});

test("case-study layouts remain readable at every required viewport width", async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/work/shinu-os/", "/work/whoami/"]) {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator(".project-hero-art")).toBeVisible();
      const diagram = page.locator(".architecture-figure");
      await diagram.focus();
      await expect(diagram).toBeFocused();
      const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(documentWidth, route + " overflow at " + width + "px").toBeLessThanOrEqual(width);
    }
  }
});

test("social metadata and generated raster assets are present", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://nefei1.github.io/",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://nefei1.github.io/og/portfolio.png",
  );
  for (const asset of [
    "/og/portfolio.png",
    "/og/shinu-os.png",
    "/og/whoami.png",
    "/apple-touch-icon.png",
  ]) {
    const response = await page.request.get(new URL(asset, "http://127.0.0.1:4173").toString());
    expect(response.ok(), asset).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("image/png");
  }
});

test("custom 404 page provides a route home", async ({ page }) => {
  const response = await page.goto("/not-a-real-route/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("This path doesn't");
  await expect(page.getByRole("link", { name: /Return to the homepage/ })).toHaveAttribute(
    "href",
    "/",
  );
});

test("home and case-study pages have no serious or critical axe violations", async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== "chromium");
  for (const route of ["/", "/work/shinu-os/", "/work/whoami/"]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const serious = results.violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact ?? ""),
    );
    expect(serious, route + " accessibility violations").toEqual([]);
  }
});

test("the built pages load without runtime errors or missing first-party assets", async ({
  page,
}) => {
  const pageErrors: string[] = [];
  const failedAssets: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") pageErrors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.url().startsWith("http://127.0.0.1:4173/") && response.status() >= 400) {
      failedAssets.push(response.url() + " (" + response.status() + ")");
    }
  });
  for (const route of ["/", "/work/shinu-os/", "/work/whoami/"]) {
    await page.goto(route);
  }
  expect(pageErrors).toEqual([]);
  expect(failedAssets).toEqual([]);
});

test("the content remains available when JavaScript is disabled", async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: "http://127.0.0.1:4173",
    javaScriptEnabled: false,
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator(".hero-section h1")).toHaveClass("sr-only");
  await expect(page.locator(".hero-visual")).toBeVisible();
  await expect(page.getByRole("link", { name: /Shinu OS/ })).toBeVisible();
  await page.goto("/work/whoami/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Who am I?");
  await context.close();
});

test("reduced-motion preference keeps content visible without entrance animation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-visual")).toBeVisible();
  const animationName = await page
    .locator(".hero-art-wrap")
    .evaluate((element) => getComputedStyle(element).animationName);
  expect(animationName).toBe("none");
});

test("internal navigation uses the client router and browser history", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    const state = window as Window & { __astroRouteChanges?: number };
    state.__astroRouteChanges = 0;
    document.addEventListener("astro:page-load", () => {
      state.__astroRouteChanges = (state.__astroRouteChanges ?? 0) + 1;
    });
  });

  await page
    .getByRole("link", { name: /Shinu OS/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/work\/shinu-os\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Shinu OS" })).toBeVisible();
  expect(
    await page.evaluate(
      () => (window as Window & { __astroRouteChanges?: number }).__astroRouteChanges,
    ),
  ).toBe(1);

  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".hero-section h1")).toHaveClass("sr-only");
  await expect(page.locator(".hero-visual")).toBeVisible();
});
