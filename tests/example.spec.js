import { test, expect } from '@playwright/test';

test('TeamFlow dashboard has the correct title', async ({ page }) => {
    await page.goto('http://localhost:3000');

    await expect(page).toHaveTitle(/TeamFlow/);
});

test('TeamFlow brand is visible', async ({ page }) => {
    await page.goto('http://localhost:3000');

    await expect(
        page.locator('.brand')
    ).toBeVisible();
});
test('User can navigate to My Tasks page', async ({ page }) => {
    await page.goto('http://localhost:3000');

    await page.locator('[data-page="My Tasks"]').click();

    await expect(page.locator('#page-title')).toHaveText('My Tasks');
});
test('User can add a new task', async ({ page }) => {
    await page.goto('http://localhost:3000');

    // Navigate to My Tasks
    await page.locator('[data-page="My Tasks"]').click();

    // Enter task details
    await page.locator('#task-title').fill('Prepare QA Test Cases');

    await page.locator('#task-description').fill('Testing task creation using Playwright');

    await page.locator('#task-priority').selectOption('High');

    // Click Add Task
    await page.locator('button[type="submit"]').click();

    // Verify task is added
    await expect(page.locator('#task-list'))
        .toContainText('Prepare QA Test Cases');
});
test('User cannot add a task without a title', async ({ page }) => {
    await page.goto('http://localhost:3000');

    await page.locator('[data-page="My Tasks"]').click();

    await page.locator('button[type="submit"]').click();

    await expect(page.locator('#task-title'))
        .toHaveAttribute('required', '');

    await expect(page.locator('#task-list'))
        .not.toContainText('undefined');
});
test('User can edit an existing task', async ({ page }) => {
    await page.goto('http://localhost:3000');

    // Navigate to My Tasks
    await page.locator('[data-page="My Tasks"]').click();

    // Add a new task
    await page.locator('#task-title').fill('Original Task');
    await page.locator('button[type="submit"]').click();

    // Click Edit
    await page.locator('[data-action="edit"]').click();

    // Update task title
    await page.locator('#edit-title').fill('Updated Task');

    // Save changes
    await page.locator('#edit-task-form button[type="submit"]').click();

    // Verify updated task
    await expect(page.locator('#task-list'))
        .toContainText('Updated Task');

    await expect(page.locator('#task-list'))
        .not.toContainText('Original Task');
});