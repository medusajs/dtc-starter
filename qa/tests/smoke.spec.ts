import { test, expect } from "@playwright/test";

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

test("Store page displays product search", async ({ page }) => {
  await page.goto("/");

  // Navigate to the store using the UI
  await page.getByTestId('nav-menu-button').click();
  await page.getByTestId('store-link').click();

  // Verify navigation to the store page
  await expect(page).toHaveURL(/\/[a-z]{2}\/store(?:[/?#]|$)/);

  // Verify store page content
  await expect(
    page.getByRole('heading', {
      name: 'All products',
      exact: true,
    })
  ).toBeVisible();

  const searchInput = page.getByTestId('store-search-input');

  await expect(searchInput).toBeVisible();
  await expect(searchInput).toHaveAttribute(
    'placeholder',
    'Search products'
  );

});
