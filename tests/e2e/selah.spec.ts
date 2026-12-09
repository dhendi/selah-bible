import { expect, test, type Page } from '@playwright/test';

function attachRuntimeErrorCollector(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (err) => {
    errors.push(`pageerror: ${err.message}`);
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      if (!text.includes('Failed to load resource') && !text.includes('net::ERR_')) {
        errors.push(`console.error: ${text}`);
      }
    }
  });
  return errors;
}

test.describe('Bituin Bible App E2E Regression Suite (4-Tab Architecture)', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.getByLabel('Opening Bituin Bible')).toBeHidden({ timeout: 6_000 });
    const footer = page.locator('footer');
    await expect(footer.getByRole('button', { name: 'Read', exact: true })).toBeVisible({
      timeout: 10_000,
    });
    await expect(footer.getByRole('button', { name: 'Study', exact: true })).toBeVisible();
    await expect(footer.getByRole('button', { name: 'Discover', exact: true })).toBeVisible();
    await expect(footer.getByRole('button', { name: 'You', exact: true })).toBeVisible();
  });

  test('Read tab opens directly to Scripture and Today sub-view persists mood', async ({
    page,
  }) => {
    const errors = attachRuntimeErrorCollector(page);

    // Bible-first: opens directly into Reader without extra taps
    await expect(page.getByText(/In the beginning/i).first()).toBeVisible();

    // Switch to Today sub-view inside Read
    await page.getByRole('button', { name: 'Today', exact: true }).click();
    await expect(page.getByRole('heading', { name: /Welcome to Bituin/i })).toBeVisible();

    await page.getByRole('button', { name: 'Joyful', exact: true }).click();
    await expect(page.getByText(/Rejoice in the Lord always/i)).toBeVisible();

    const anxiousBtn = page.getByRole('button', { name: /Anxious/i }).first();
    await expect(anxiousBtn).toBeVisible();
    await anxiousBtn.click();
    await expect(page.getByText(/Save to Prayer Journal/i)).toBeVisible();

    const bedtimePlanBtn = page.getByRole('button', { name: /Family Bedtime Stories/i });
    await bedtimePlanBtn.click();
    await expect(page.getByRole('button', { name: /Bedtime Queue · 20m Fade/i })).toBeVisible();

    // Verify Today's mood persists across switching back to Bible and returning
    await page.getByRole('button', { name: 'Bible', exact: true }).click();
    await page.getByRole('button', { name: 'Today', exact: true }).click();
    await expect(page.getByText(/Save to Prayer Journal/i)).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('Read tab: Any-to-Any Parallel Compare + Swap works without errors', async ({ page }) => {
    const errors = attachRuntimeErrorCollector(page);

    await expect(page.getByText(/In the beginning/i).first()).toBeVisible();

    await page.getByRole('button', { name: 'Compare', exact: true }).click();
    const leftSelect = page.getByLabel('Left comparison translation');
    const rightSelect = page.getByLabel('Right comparison translation');
    await expect(leftSelect).toBeVisible();
    await expect(rightSelect).toBeVisible();

    await leftSelect.selectOption('WEB');
    await rightSelect.selectOption('KJV');
    await page.getByRole('button', { name: 'Swap comparison translations' }).click();

    await expect(leftSelect).toHaveValue('KJV');
    await expect(rightSelect).toHaveValue('WEB');

    await page.getByText('v.1', { exact: true }).click();
    await expect(page.getByRole('button', { name: /Copy Both/i })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('Study tab: Stories, People collections, and Atlas / 4-Gospel Harmony work', async ({
    page,
  }) => {
    const errors = attachRuntimeErrorCollector(page);

    await page.locator('footer').getByRole('button', { name: 'Study', exact: true }).click();
    await expect(page.getByRole('heading', { name: /Study Library/i })).toBeVisible();
    await page.getByRole('button', { name: 'Stories', exact: true }).click();

    const searchInput = page.getByLabel('Search illustrated stories');
    await expect(searchInput).toBeVisible();
    await searchInput.fill('Noah');

    const firstStoryCard = page.getByRole('button', { name: /Noah & the Great Flood/i }).first();
    await firstStoryCard.click();

    await expect(page.getByRole('button', { name: /Group Guide/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Timeline:/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Map:/i }).first()).toBeVisible();

    const badgeBtn = page.getByRole('button', { name: /We Talked About This!/i });
    await badgeBtn.scrollIntoViewIfNeeded();
    await badgeBtn.click();
    await expect(page.getByRole('button', { name: /Badge Earned!/i })).toBeVisible();

    await page.getByRole('button', { name: /All Stories/i }).click();
    await expect(page.getByText(/Continue Reading Story/i)).toBeVisible();
    await page.getByRole('button', { name: /Continue Reading Story/i }).click();

    // Verify Map jump works directly from story geo pill
    const mapBtn = page.getByRole('button', { name: /^Map:/i }).first();
    await mapBtn.scrollIntoViewIfNeeded();
    await mapBtn.click();
    await expect(page.getByText(/Ancient Near East & Sinai Atlas/i)).toBeVisible();

    // Verify 4-Gospel Harmony inside Atlas
    await page.getByRole('button', { name: /4-Gospel Harmony/i }).click();
    await expect(page.getByText(/Compare Matthew, Mark, Luke & John/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Group Sheet/i })).toBeVisible();

    // Verify People tab shows era collections instead of 180-item wall
    await page.getByRole('button', { name: 'People', exact: true }).click();
    await expect(page.getByText(/People of the Bible \(180\)/i)).toBeVisible();
    await page.getByRole('button', { name: /Gospels & Early Church/i }).click();
    await expect(page.getByRole('button', { name: /All Collections/i })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('Discover tab: Church Finder, Partners & Events render with sponsorship disclosure', async ({
    page,
  }) => {
    const errors = attachRuntimeErrorCollector(page);

    await page.locator('footer').getByRole('button', { name: 'Discover', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Discover', exact: true })).toBeVisible();
    await expect(
      page.getByText(/kept separate from Scripture reading/i)
    ).toBeVisible();

    await page.getByRole('button', { name: 'Churches', exact: true }).first().click();
    await expect(page.getByRole('heading', { name: /Find a Church Nearby/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Turn On Location/i })).toBeVisible();

    await page.getByRole('button', { name: /Partners & Studies/i }).click();
    await expect(page.getByRole('button', { name: 'Events', exact: true })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('You tab: Prayer Room, Cards, Worship Hymnals, Offline Packs, and Encrypted Sync', async ({
    page,
  }) => {
    const errors = attachRuntimeErrorCollector(page);

    await page.locator('footer').getByRole('button', { name: 'You', exact: true }).click();
    await expect(page.getByText(/Offline Pack Manager/i)).toBeVisible();
    await expect(page.getByText(/Encrypted Cloud Sync/i)).toBeVisible();

    await page.getByRole('button', { name: /Prayers/i }).click();
    await expect(page.getByText(/Calm Breath Prayer/i)).toBeVisible();

    await page.getByRole('button', { name: /^Cards\s*\(/i }).click();
    await expect(page.getByRole('button', { name: /Daily Trivia/i })).toBeVisible();
    await page.getByRole('button', { name: /Daily Trivia/i }).click();
    await expect(page.getByText(/Question 1/i)).toBeVisible();

    await page.getByRole('button', { name: 'Worship', exact: true }).click();
    await expect(page.getByText(/Hymnal|Public Domain/i).first()).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('Quick language switcher updates UI strings and persists selection', async ({ page }) => {
    const errors = attachRuntimeErrorCollector(page);

    const langBtn = page.getByTestId('quick-language-button');
    await expect(langBtn).toBeVisible();
    await langBtn.click();

    await expect(page.getByText('Choose App Language')).toBeVisible();
    await page.getByRole('button', { name: /Tagalog/i }).click();

    await expect(page.locator('footer').getByRole('button', { name: 'Basahin', exact: true })).toBeVisible();
    await expect(page.locator('footer').getByRole('button', { name: 'Mag-aral', exact: true })).toBeVisible();

    await langBtn.click();
    await page.getByRole('button', { name: /^English/i }).click();
    await expect(page.locator('footer').getByRole('button', { name: 'Read', exact: true })).toBeVisible();

    expect(errors).toEqual([]);
  });
});
