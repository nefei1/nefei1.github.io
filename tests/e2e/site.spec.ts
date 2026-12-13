import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage uses the compact editorial structure and exact metadata", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Kepp");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Kepp");
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute("content", "Kepp");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Selected work.");
  await expect(page.locator("main section")).toHaveCount(3);
  await expect(page.locator("#work, #about, #contact")).toHaveCount(3);
  await expect(page.locator(".hero-section, .hero-visual, .scroll-cue, .work-card")).toHaveCount(0);

  const entries = page.locator(".project-entry");
  await expect(entries).toHaveCount(2);
  await expect(entries.nth(0).getByRole("heading", { level: 2 })).toContainText("Shinu OS");
  await expect(entries.nth(1).getByRole("heading", { level: 2 })).toContainText("Who am I?");
  await expect(page.locator("#work .project-art")).toHaveCount(0);
  await expect(page.locator("#work .project-preview")).toHaveCount(2);
  await expect(
    entries.nth(0).getByRole("img", { name: "Shinu OS systems showcase" }),
  ).toBeVisible();
  await expect(
    entries.nth(1).getByRole("img", { name: "Who am I? multiplayer game showcase" }),
  ).toBeVisible();
  await expect(entries.nth(0).locator("figcaption")).toContainText("implementation status varies");
  await expect(entries.nth(1).locator("figcaption")).toContainText("not a live Telegram session");
  await expect(page.locator("#work .project-technologies li").first()).toBeVisible();

  await expect(entries.nth(0).getByRole("link", { name: "Case study" })).toHaveAttribute(
    "href",
    "/work/shinu-os/",
  );
  await expect(entries.nth(0).getByRole("link", { name: "Source code" })).toHaveAttribute(
    "href",
    "https://github.com/nefei1/shinu-OS",
  );
  await expect(entries.nth(1).getByRole("link", { name: "Case study" })).toHaveAttribute(
    "href",
    "/work/whoami/",
  );
  await expect(entries.nth(1).getByRole("link", { name: "Source code" })).toHaveAttribute(
    "href",
    "https://github.com/nefei1/whoami",
  );

  await expect(page.locator("#about h2")).toHaveText("Just clicking keys.");
  await expect(page.locator("#about > p:not(.eyebrow)")).toHaveText(
    "Building things, exploring ideas and figuring out how they work.",
  );
  await expect(page.locator("#contact h2")).toHaveText("Get in touch.");
  await expect(page.locator('#contact a[href="https://github.com/nefei1"]')).toHaveCount(1);
  await expect(page.locator('#contact a[href="https://t.me/Kepptix"]')).toHaveCount(1);
  await expect(page.locator("#contact .contact-action-primary")).toHaveAttribute(
    "href",
    "https://github.com/nefei1",
  );
  await expect(page.locator("#contact .contact-action-secondary")).toHaveAttribute(
    "href",
    "https://t.me/Kepptix",
  );
  await expect(page.locator("header .wordmark")).toHaveText("Kepp");
  await expect(page.locator("footer .wordmark")).toHaveText("Kepp");
  await expect(page.locator("footer")).toContainText(
    "Independent by curiosity. Intentional by design.",
  );
  await expect(page.locator("footer")).not.toContainText("Designed & built with care.");

  const person = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}",
  ) as { sameAs: string[] };
  expect(person.sameAs).toContain("https://github.com/nefei1");
  expect(person.sameAs).toContain("https://t.me/Kepptix");
});

test("homepage sections have no borders or decorative backgrounds", async ({ page }) => {
  await page.goto("/");
  const styles = await page.locator("#work, #about, #contact").evaluateAll((sections) =>
    sections.map((section) => {
      const style = getComputedStyle(section);
      return [style.borderTopWidth, style.borderBottomWidth, style.backgroundImage];
    }),
  );
  for (const [top, bottom, background] of styles) {
    expect(top).toBe("0px");
    expect(bottom).toBe("0px");
    expect(background).toBe("none");
  }
});

test("navigation reaches all homepage sections", async ({ page }) => {
  await page.goto("/");
  for (const id of ["work", "about", "contact"]) {
    await expect(page.locator("#" + id)).toHaveCount(1);
    await expect(page.locator('a[href="/#' + id + '"]').first()).toHaveAttribute("href", "/#" + id);
  }
  await expect(page.locator('#stack, a[href="/#stack"]')).toHaveCount(0);
});

test("case studies retain their artwork and repository links", async ({ page }) => {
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

test("mobile navigation remains keyboard and touch accessible", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    const menu = page.locator(".mobile-nav");
    await menu.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(menu).toHaveAttribute("open", "");
    for (const label of ["Work", "About", "Contact"]) {
      await expect(menu.getByRole("link", { name: label })).toBeVisible();
    }
    await page.keyboard.press("Enter");
    await expect(menu).not.toHaveAttribute("open", "");
  } else {
    await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
  }
});

test("editorial columns adapt to mobile and desktop", async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const count = width < 761 ? 1 : 2;
    const entries = page.locator(".project-entry");
    const firstInfo = await entries.nth(0).locator(".project-entry-info").boundingBox();
    const firstPreview = await entries.nth(0).locator(".project-preview").boundingBox();
    const secondInfo = await entries.nth(1).locator(".project-entry-info").boundingBox();
    const secondPreview = await entries.nth(1).locator(".project-preview").boundingBox();
    const closing = await page
      .locator(".closing-layout")
      .evaluate((el) => getComputedStyle(el).gridTemplateColumns);
    expect(closing.trim().split(/\s+/)).toHaveLength(count);
    expect(firstInfo).not.toBeNull();
    expect(firstPreview).not.toBeNull();
    expect(secondInfo).not.toBeNull();
    expect(secondPreview).not.toBeNull();
    if (width < 761) {
      expect(firstPreview!.y).toBeGreaterThan(firstInfo!.y + firstInfo!.height - 2);
      expect(secondPreview!.y).toBeGreaterThan(secondInfo!.y + secondInfo!.height - 2);
    } else {
      expect(firstPreview!.x).toBeGreaterThan(firstInfo!.x + firstInfo!.width);
      expect(secondPreview!.x).toBeLessThan(secondInfo!.x);
    }
    for (const preview of [firstPreview!, secondPreview!]) {
      expect(preview.width / preview.height).toBeGreaterThan(1.5);
      expect(preview.width / preview.height).toBeLessThan(1.7);
    }
  }
});

test("mobile homepage typography and spacing are compact without shrinking artwork", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const metrics = await page.evaluate(() => {
    const fontSize = (selector: string) =>
      Number.parseFloat(getComputedStyle(document.querySelector(selector)!).fontSize);
    const preview = document.querySelector(".project-preview")!.getBoundingClientRect();

    return {
      workHeading: fontSize(".work-section h1"),
      projectHeading: fontSize(".project-entry-title"),
      aboutHeading: fontSize("#about h2"),
      contactHeading: fontSize("#contact h2"),
      projectListGap: Number.parseFloat(
        getComputedStyle(document.querySelector(".project-list")!).gap,
      ),
      closingPadding: Number.parseFloat(
        getComputedStyle(document.querySelector(".closing-layout")!).paddingTop,
      ),
      previewRatio: preview.width / preview.height,
    };
  });

  expect(metrics.workHeading).toBeLessThanOrEqual(40);
  expect(metrics.projectHeading).toBeLessThanOrEqual(36);
  expect(metrics.aboutHeading).toBeLessThanOrEqual(35);
  expect(metrics.contactHeading).toBeLessThanOrEqual(41);
  expect(metrics.projectListGap).toBeLessThan(65);
  expect(metrics.closingPadding).toBeLessThan(30);
  expect(metrics.previewRatio).toBeGreaterThan(1.5);
  expect(metrics.previewRatio).toBeLessThan(1.7);
});

test("homepage has no horizontal overflow at required widths", async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const sizes = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
    expect(sizes[0]).toBeLessThanOrEqual(sizes[1]);
  }
});

test("case-study layouts remain readable at required widths", async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/work/shinu-os/", "/work/whoami/"]) {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator(".project-hero-art")).toBeVisible();
      const diagram = page.locator(".architecture-figure");
      await diagram.focus();
      await expect(diagram).toBeFocused();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width,
      );
    }
  }
});

test("social metadata and generated assets remain available", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://nefei1.github.io/",
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Kepp");
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute("content", "Kepp");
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

test("homepage desktop and mobile visual snapshots are captured", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  await expect(page.locator(".project-preview")).toHaveCount(2);
  await page.screenshot({
    path: "test-results/homepage-visual.png",
    fullPage: true,
    animations: "disabled",
  });
});

test("homepage and case studies have no serious or critical axe violations", async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== "chromium");
  for (const route of ["/", "/work/shinu-os/", "/work/whoami/"]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations.filter((v) => ["serious", "critical"].includes(v.impact ?? "")),
      route,
    ).toEqual([]);
  }
});

test("pages load without runtime errors or missing first-party assets", async ({ page }) => {
  const errors: string[] = [];
  const failedAssets: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.url().startsWith("http://127.0.0.1:4173/") && response.status() >= 400) {
      failedAssets.push(response.url() + " (" + response.status() + ")");
    }
  });
  for (const route of ["/", "/work/shinu-os/", "/work/whoami/"]) {
    await page.goto(route);
  }
  expect(errors).toEqual([]);
  expect(failedAssets).toEqual([]);
});

test("content remains available without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: "http://127.0.0.1:4173",
    javaScriptEnabled: false,
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Selected work.");
  await expect(page.getByRole("link", { name: /Shinu OS/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Who am I\?/ })).toBeVisible();
  await page.goto("/work/whoami/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Who am I?");
  await context.close();
});

test("reduced motion does not hide content or animate the homepage", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Selected work.");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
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
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Selected work.");
});
