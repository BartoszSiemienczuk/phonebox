// The Gitea widget with its Source set to GitLab: the merge requests from /api/gitlab (the demo makes up one waiting for a review and two of the
// user's own, with a pipeline state), "!" before the number, and the to-dos that only come with the widget's own option on.
const { test, expect } = require('@playwright/test');

const config = (options = {}, gitlab = { enabled: true }) => ({
  night: { enabled: false }, rules: [], shortcuts: [], display: { language: 'en' }, gitlab, gitea: { enabled: true, host: 'https://gitea.example.com' },
  pages: [{ id: 'one', title: 'One', widgets: [{ id: 'gl', type: 'gitea', x: 0, y: 0, w: 6, h: 6, options: { source: 'gitlab', ...options } }] }],
});

async function open(page, cfg) {
  await page.goto('/panel/');
  await page.evaluate((c) => {
    localStorage.clear();
    localStorage.setItem('pb-demo-config', JSON.stringify(c));
  }, cfg);
  await page.reload();
}

test('the merge requests come from the agent, with their pipeline state and the to-do count', async ({ page }) => {
  await open(page, config());
  const rows = page.locator('.w-gitea .gh-pr');
  await expect(rows).toHaveCount(3);
  // the project's last path segment, also in nested groups, and "!" as GitLab writes merge requests
  await expect(rows.locator('.rp')).toHaveText(['api!12', 'phonebox!1', 'phonebox!2']);
  await expect(rows.nth(0).locator('.ci')).toHaveClass(/none/);
  await expect(rows.nth(1).locator('.ci')).toHaveClass(/FAILURE/);
  await expect(rows.nth(2).locator('.ci')).toHaveClass(/PENDING/);
  await expect(rows.nth(2)).toHaveClass(/draft/);
  await expect(page.locator('.w-gitea .gh-bell')).toContainText('2');
  await expect(page.locator('.w-gitea .w-sum')).toHaveText('@jdoe');
  await expect(page.locator('.w-gitea .gh-sec').nth(2)).toContainText('My merge requests');
});

test('the to-do titles only come with the own option of the widget on', async ({ page }) => {
  await open(page, config());
  await expect(page.locator('.w-gitea .gh-pr')).toHaveCount(3);
  await expect(page.locator('.w-gitea .gh-sec').first()).toBeHidden();
  await open(page, config({ todos: true }));
  await expect(page.locator('.w-gitea .gh-sec').first()).toBeVisible();
  await expect(page.locator('.w-gitea .gh-sec').first()).toContainText('To-dos');
});

test('a turned-off GitLab says where to turn it on and shows nothing else', async ({ page }) => {
  await open(page, config({}, { enabled: false }));
  await expect(page.locator('.w-gitea .gh-err')).toHaveText('Turn on GitLab in Settings › Connections');
  await expect(page.locator('.w-gitea .gh-list .gh-pr')).toHaveCount(0);
});

test('without a Source the widget stays on Gitea, as pages saved before the option do', async ({ page }) => {
  await open(page, config({ source: undefined }));
  await expect(page.locator('.w-gitea .s-label')).toHaveText('Gitea');
  await expect(page.locator('.w-gitea .gh-sec').nth(2)).toContainText('My pull requests');
  await open(page, config());
  await expect(page.locator('.w-gitea .s-label')).toHaveText('GitLab');
});

test('a turned-off Gitea also says how to show GitLab instead', async ({ page }) => {
  await open(page, { ...config({ source: undefined }), gitea: { enabled: false } });
  await expect(page.locator('.w-gitea .gh-err'))
    .toHaveText("Turn on Gitea in Settings › Connections For GitLab, set this widget's Source to GitLab.");
});
