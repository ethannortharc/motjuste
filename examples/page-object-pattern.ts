import { test, expect, type Page } from '@playwright/test';

class FerryPage {
  constructor(private readonly page: Page) {}

  // Locators live only here; the renamed button changed this one line.
  private readonly reserveButton = () => this.page.locator('#hold-seat'); // was '#book'
  private readonly sailings = () => this.page.locator('#sailings');

  // Tests see user-level actions, never selectors.
  open = () => this.page.goto('/crossings');
  pick = (time: string) => this.sailings().getByText(time).click();
  reserve = () => this.reserveButton().click();
  notice = () => this.page.locator('#notice');
}

let ferry: FerryPage;

test.beforeEach(async ({ page }) => {
  ferry = new FerryPage(page);
  await ferry.open();
});

test('holds a seat', async () => {
  await ferry.pick('09:40');
  await ferry.reserve();
  await expect(ferry.notice()).toHaveText('Seat held'); // assertions stay in the test
});

test('boat is full', async () => {
  await ferry.pick('18:15');
  await ferry.reserve();
  await expect(ferry.notice()).toHaveText('Boat full');
});

test('none picked', async () => {
  await ferry.reserve();
  await expect(ferry.notice()).toHaveText('Pick one');
});
