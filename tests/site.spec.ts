import { expect, test, type Page } from "@playwright/test";

const routes = ["/", "/talks", "/vision", "/os", "/case-studies", "/contact"];

function watchRuntime(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`page: ${error.message}`));
  page.on("requestfailed", (request) => errors.push(`request: ${request.url()} ${request.failure()?.errorText ?? "failed"}`));
  return errors;
}

for (const route of routes) {
  test(`${route} renders without runtime failures`, async ({ page }) => {
    const errors = watchRuntime(page);
    const response = await page.goto(route, { waitUntil: "networkidle" });
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator("header.site-header")).toBeVisible();
    await expect(page.locator("#main-content")).toBeVisible();
    await expect(page.locator("footer.site-footer")).toBeVisible();
    await expect(page.locator("body")).not.toContainText(/Made in Framer|Lumora X/i);
    await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete), undefined, { timeout: 10_000 });
    const brokenImages = await page.locator("img").evaluateAll((images) => images
      .filter((image) => !(image as HTMLImageElement).complete || (image as HTMLImageElement).naturalWidth === 0)
      .map((image) => (image as HTMLImageElement).src));
    expect(brokenImages).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("home preserves the locked sales flow and source gates", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const text = await page.locator("#main-content").innerText();
  const ordered = [
    "AI THAT DELIVERS REAL ROI. RELIABLY.",
    "Looking to implement AI in You Biz, lemme warn you....",
    "So what makes us different",
    "Our Success across SMBs and ventures",
    "Damn sure you're thinking \"AI is Just a bubble\"",
    "It is FREE To try out",
    "Some more people vouching for us",
    "Explore our offerings",
    "C'mon Now",
  ];
  let cursor = -1;
  for (const phrase of ordered) {
    const next = text.indexOf(phrase);
    expect(next, `${phrase} is missing or out of order`).toBeGreaterThan(cursor);
    cursor = next;
  }
  expect(await page.locator(".source-gate").count()).toBeGreaterThanOrEqual(4);
});

test("dark source-template visual tokens are active", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const styles = await page.evaluate(() => {
    const body = getComputedStyle(document.body);
    const frame = getComputedStyle(document.querySelector(".site-frame")!);
    const stage = getComputedStyle(document.querySelector(".dot-stage")!);
    return { bodyBackground: body.backgroundColor, frameBackground: frame.backgroundColor, stageBackground: stage.backgroundColor };
  });
  expect(styles.bodyBackground).toMatch(/rgb\((5|0), (5|0), (5|0)\)/);
  expect(styles.frameBackground).toBe("rgb(0, 0, 0)");
  expect(styles.stageBackground).not.toBe("rgb(255, 255, 255)");
});

test("desktop navigation reaches all product routes", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  for (const [name, route] of [["TALKS", "/talks"], ["VISION", "/vision"], ["OS", "/os"], ["CASE STUDIES", "/case-studies"]] as const) {
    await nav.getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${route}$`));
  }
});

test("product routes have distinct visual systems and correct copy", async ({ page }) => {
  const expected = [
    { route: "/talks", mode: "voice", title: "Your phone should create momentum, not missed opportunities." },
    { route: "/vision", mode: "vision", title: "Do not wait for an incident to start paying attention." },
    { route: "/os", mode: "os", title: "Your business already has the demand. AIORA keeps it moving." },
  ];
  for (const item of expected) {
    await page.goto(item.route, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1, name: item.title })).toBeVisible();
    await expect(page.locator(`.route-signal-${item.mode}`).first()).toBeVisible();
    expect(await page.locator(".product-service-card").count()).toBeGreaterThanOrEqual(3);
  }
});

test("vision FAQ is interactive", async ({ page }) => {
  await page.goto("/vision");
  const question = page.getByRole("button", { name: "Does AIORA Vision replace our security team?" });
  await expect(question).toHaveAttribute("aria-expanded", "false");
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText(/It helps the team find moments to review faster/)).toBeVisible();
});

test("case records remain evidence gated and keyboard operable", async ({ page }) => {
  await page.goto("/case-studies", { waitUntil: "networkidle" });
  await expect(page.getByRole("tab")).toHaveCount(2);
  const first = page.getByRole("tab").first();
  await first.focus();
  await first.press("ArrowRight");
  await expect(page.getByRole("tab", { selected: true })).toContainText("Mehta Emporium");
  await expect(page.locator(".case-record-panel")).toContainText("SOURCE REQUIRED");
});

test("contact brief exposes the calendar handoff without transmitting data", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByLabel("Name")).toBeVisible();
  await expect(page.getByLabel("Work email")).toBeVisible();
  await expect(page.getByLabel("Company")).toBeVisible();
  await expect(page.getByLabel("What keeps breaking?")).toBeVisible();
  await expect(page.getByLabel("Best starting system")).toBeVisible();
  await expect(page.locator(".contact-form-note")).toContainText("does not transmit your answers");
});

test("routes receive unique metadata and unknown paths render 404", async ({ page }) => {
  const expectedTitles: Record<string, string> = {
    "/": "AIORA | Outcome-led AI systems",
    "/talks": "AIORA Talks | AI voice workflows",
    "/vision": "AIORA Vision | Reviewable camera alerts",
    "/os": "AIORA OS | Business workflow control",
    "/case-studies": "AIORA Case Studies | Workflow proof",
    "/contact": "Contact AIORA | Map one workflow",
  };
  const titles = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    await expect(page).toHaveTitle(expectedTitles[route]);
    titles.add(await page.title());
  }
  expect(titles.size).toBe(routes.length);
  await page.goto("/missing-route");
  await expect(page.getByRole("heading", { level: 1, name: "That page is not part of the system." })).toBeVisible();
});

test("mobile menu works and no route overflows horizontally", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "VISION", exact: true }).click();
  await expect(page).toHaveURL(/\/vision$/);
  await expect(page.locator("#main-content")).toBeFocused();
  for (const route of routes) {
    await page.goto(route, { waitUntil: "networkidle" });
    const size = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
    expect(size.scrollWidth, `${route} overflows horizontally`).toBeLessThanOrEqual(size.clientWidth + 1);
  }
});
