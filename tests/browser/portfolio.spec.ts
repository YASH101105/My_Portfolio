import { test, expect } from "@playwright/test";
test("layout, navigation, filters and interactive case studies", async ({
  page,
}, info) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Yash Rastogi." }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({ path: info.outputPath("home.png") });
  const toggle = page.getByRole("button", { name: "Toggle navigation" });
  if (await toggle.isVisible()) await toggle.click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Projects" })
    .click();
  await expect(page).toHaveURL(/#projects$/);
  await page
    .getByLabel("Filter projects")
    .getByRole("button", { name: "AI", exact: true })
    .click();
  await expect(page.locator(".card")).toHaveCount(1);
  await page.getByRole("button", { name: "Explore Sanskriti Connect" }).click();
  await page.getByRole("button", { name: "RAG assistant" }).click();
  await expect(page.locator(".node-note")).toContainText(
    "Proposed multilingual",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
test("theme persistence, palette, real PDF and safe terminal", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Use light theme" }).click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Use dark theme" }),
  ).toBeVisible();
  await page.keyboard.press("Control+k");
  const search = page.getByRole("textbox", { name: "Search the portfolio" });
  await search.fill("cinematch");
  await search.press("Enter");
  await expect(page.getByRole("dialog")).toContainText("TMDB");
  await expect(page.getByRole("dialog").locator("figure img")).toHaveCount(5);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "View résumé" }).click();
  await expect(page.locator("object")).toHaveAttribute(
    "type",
    "application/pdf",
  );
  await page.keyboard.press("Escape");
  const pdf = await page.request.get("/Yash-Rastogi-Resume.pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await page.getByRole("button", { name: "Developer terminal" }).click();
  const cmd = page.getByLabel("Portfolio command");
  await cmd.fill("projects");
  await cmd.press("Enter");
  await expect(page.getByRole("log")).toContainText("InvestX");
  await cmd.press("ArrowUp");
  await expect(cmd).toHaveValue("projects");
});
test("assistant, contact validation, fallback, and missing routes", async ({
  page,
}) => {
  await page.route("https://api.github.com/**", (r) =>
    r.fulfill({ status: 403, body: "{}" }),
  );
  await page.goto("/");
  await page.getByRole("button", { name: "Ask Yash’s Portfolio" }).click();
  await page
    .getByRole("button", { name: "Available for internships?" })
    .click();
  await expect(page.locator(".node-note")).toContainText("open to backend");
  await page.keyboard.press("Escape");
  await expect(
    page.getByText("Public activity is temporarily unavailable."),
  ).toBeAttached();
  await page.getByRole("button", { name: "Open email draft" }).click();
  await expect(
    page.getByRole("textbox", { name: "Name", exact: true }),
  ).toBeFocused();
  await expect(
    page.getByRole("link", { name: "rastogiy60@gmail.com" }),
  ).toHaveAttribute("href", "mailto:rastogiy60@gmail.com");
  await page.goto("/unknown-page");
  await expect(
    page.getByRole("heading", { name: "Page not found." }),
  ).toBeVisible();
});
