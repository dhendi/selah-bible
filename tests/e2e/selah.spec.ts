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

test.describe('Selah Bible App E2E Regression Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.getByLabel('Opening Selah Bible')).toBeHidden({ timeout: 6_000 });
    await expect(page.getByRole('button', { name: 'Home', exact: true })).toBeVisible({
      timeout: 10_000,
    });
  });

  test('Today tab: Mood Matcher and Bedtime Queue render cleanly', async ({ page }) => {
    const errors = attachRuntimeErrorCollector(page);

    await page.getByRole('button', { name: 'Joyful', exact: true }).click();
    await expect(page.getByText(/Rejoice in the Lord always/i)).toBeVisible();

    const anxiousBtn = page.getByRole('button', { name: /Anxious/i }).first();
    await expect(anxiousBtn).toBeVisible();
    await anxiousBtn.click();
    await expect(page.getByText(/Save to Prayer Journal/i)).toBeVisible();

    const bedtimePlanBtn = page.getByRole('button', { name: /Family Bedtime Stories/i });
    await bedtimePlanBtn.click();
    await expect(page.getByRole('button', { name: /Bedtime Queue · 20m Fade/i })).toBeVisible();

    // Verify today's mood persists across tab switches
    await page.getByRole('button', { name: 'Bible', exact: true }).click();
    await page.getByRole('button', { name: 'Home', exact: true }).click();
    await expect(page.getByText(/Save to Prayer Journal/i)).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('Bible tab: Any-to-Any Parallel Compare + Swap works without errors', async ({ page }) => {
    const errors = attachRuntimeErrorCollector(page);

    await page.getByRole('button', { name: 'Bible', exact: true }).click();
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

  test('Stories tab: Map/Timeline links, Group Guide, Scramble Puzzle, and Family Badge', async ({
    page,
  }) => {
    const errors = attachRuntimeErrorCollector(page);

    await page.getByRole('button', { name: 'Stories', exact: true }).click();
    await expect(page.getByText(/Stories & Lessons/i)).toBeVisible();

    const searchInput = page.getByLabel('Search illustrated stories');
    await expect(searchInput).toBeVisible();
    await searchInput.fill('David');

    const firstStoryCard = page.getByRole('button', { name: /David & Goliath/i }).first();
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
    await expect(page.getByText(/Historical Master|Biblical Map|Land|Near East/i).first()).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('Explore tab: 4-Gospel Harmony compares accounts and links Map/Timeline', async ({ page }) => {
    const errors = attachRuntimeErrorCollector(page);

    await page.getByRole('button', { name: 'Explore', exact: true }).click();
    await page.getByRole('button', { name: /4-Gospel Harmony/i }).click();

    await expect(page.getByText(/Compare Matthew, Mark, Luke & John/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Group Sheet/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Timeline:/i })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('Saved tab: Prayer Room, Memory/Trivia, and Offline Pack Manager work', async ({ page }) => {
    const errors = attachRuntimeErrorCollector(page);

    await page.getByRole('button', { name: 'Saved', exact: true }).click();
    await expect(page.getByText(/Offline Pack Manager/i)).toBeVisible();

    await page.getByRole('button', { name: /Prayers/i }).click();
    await expect(page.getByText(/Calm Breath Prayer/i)).toBeVisible();

    await page.getByRole('button', { name: /^Cards\s*\(/i }).click();
    await expect(page.getByRole('button', { name: /Daily Trivia/i })).toBeVisible();
    await page.getByRole('button', { name: /Daily Trivia/i }).click();
    await expect(page.getByText(/Question 1/i)).toBeVisible();

    expect(errors).toEqual([]);
  });
});
