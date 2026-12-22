import { test, expect } from "../fixtures/ui.fixtures";

test("Home page displays shop information", async ({ page }) => {
  // Navigate to the storefront
  const response = await page.goto("/");

  // Verify successful HTTP response
  expect(response?.ok()).toBeTruthy();

  // Verify page heading
  await expect(
    page.getByRole("heading", {
      name: "Ecommerce Starter Template",
    }),
  ).toBeVisible();

  // Verify store navigation
  await expect(page.getByTestId("nav-store-link")).toBeVisible();
});

test("Store page displays product search", async ({ page, navigation, storePage }) => {
  await page.goto("/");

  // Navigate to the store using the UI
  await navigation.openStore();

  // Verify navigation to the store page
  await expect(page).toHaveURL(/\/[a-z]{2}\/store(?:[/?#]|$)/);

  // Verify store page content
  await expect(
    page.getByRole("heading", {
      name: "All products",
      exact: true,
    }),
  ).toBeVisible();

  await expect(storePage.searchInput).toBeVisible();
  await expect(storePage.searchInput).toHaveAttribute("placeholder", "Search products");
});
