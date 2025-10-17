import { test, expect } from "@playwright/test";

test("consent flow" , async ({ page }) => {
  await page.goto("http://localhost:3000/");
  await page.getByRole("link", { name: "Begin survey" }).click();
  await page.getByLabel("I agree to participate").check();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page).toHaveURL(/survey/);
});
