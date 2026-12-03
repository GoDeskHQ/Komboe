import { test, expect } from "@playwright/test";

async function shot(page, name) {
  await page.screenshot({
    path: `e2e/screenshots/${name}.png`,
    fullPage: false,
  });
}

test("home has a credited photo hero and the sign-in form at 1280", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator(".photo-hero")).toBeVisible();
  await expect(page.locator(".hero-credit")).toContainText("Carol M. Highsmith");
  await expect(page.locator(".hero-credit")).toContainText("2011635760");
  await expect(page.locator("#signin")).toBeVisible();
  await expect(page.locator("#email")).toBeVisible();
  await expect(page.locator("#login-submit")).toBeVisible();
  await expect(page.locator(".gate-logo, .hero-copy .logo").first()).toBeVisible();
  await shot(page, "home-desktop");
});

test("home stacks the hero and keeps sign-in reachable at 390", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".photo-hero")).toBeVisible();
  await expect(page.locator("#menu")).toBeVisible();
  await page.locator("#menu").click();
  await expect(page.locator(".links")).toBeVisible();
  await page.locator("#signin").scrollIntoViewIfNeeded();
  await expect(page.locator("#signin")).toBeVisible();
  await shot(page, "home-mobile");
});

test("login is a half-and-half logo page at 1280 and 390", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/login.html");
  await expect(page.locator(".auth-wrap, .split-auth").first()).toBeVisible();
  await expect(page.locator(".gate-logo")).toBeVisible();
  await expect(page.locator("#signin")).toBeVisible();
  await expect(page.locator("#email")).toBeVisible();
  await expect(page.locator("#master-password")).toBeVisible();
  await shot(page, "login-desktop");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/login.html");
  await expect(page.locator("#signin")).toBeVisible();
  await shot(page, "login-mobile");
});

test("vault dashboard has the frosted sidebar and feature links", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/vault/");
  await expect(page.getByRole("heading", { name: "Your vault" })).toBeVisible();
  await expect(page.locator("#sidebar")).toBeVisible();
  await expect(page.locator("#dashboard")).toBeVisible();
  await expect(page.locator("#sidebar a[href$='downloads/']")).toBeVisible();
  await expect(page.locator("#sidebar a[href='#email-interval']")).toBeVisible();
  await expect(page.locator("#sidebar a[href='#assistant']")).toBeVisible();
  await expect(page.locator("#assistant")).toBeVisible();
  await shot(page, "dashboard-desktop");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/vault/");
  await expect(page.locator("#sidebar-open")).toBeVisible();
  await page.locator("#sidebar-open").click();
  await expect(page.locator("#sidebar")).toBeVisible();
  await shot(page, "dashboard-mobile");
});
