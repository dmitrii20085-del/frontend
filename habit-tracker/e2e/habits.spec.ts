import { test, expect } from '@playwright/test';

test('сквозной сценарий: создание привычки и отметка выполнения с обновлением прогресса', async ({ page }) => {
  // Подменяем GET /habits (начальный пустой список)
  await page.route('**/habits', async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({ json: [] });
    } else if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON();
      await route.fulfill({
        status: 201,
        json: {
          id: 'test-101',
          title: body.title,
          targetMinutes: body.targetMinutes,
          completed: false,
        },
      });
    }
  });

  // Подменяем PATCH /habits/test-101/toggle
  await page.route('**/habits/test-101/toggle', async (route) => {
    await route.fulfill({
      json: {
        id: 'test-101',
        title: 'Выучить Playwright',
        targetMinutes: 25,
        completed: true,
      },
    });
  });

  await page.goto('/');

  // 1. Заполняем форму и создаём новую привычку
  await page.getByPlaceholder('Новая привычка...').fill('Выучить Playwright');
  await page.getByPlaceholder('Мин.').fill('25');
  await page.getByRole('button', { name: 'Добавить' }).click();

  // Проверяем, что привычка появилась, а прогресс равен 0%
  const habitItem = page.getByText('Выучить Playwright (25 мин.)');
  await expect(habitItem).toBeVisible();
  await expect(page.getByText('Выполнено сегодня: 0 из 1 (0% | 0 мин.)')).toBeVisible();

  // 2. Кликаем по привычке для отметки выполнения
  await habitItem.click();

  // Проверяем, что прогресс обновился до 100%
  await expect(page.getByText('Выполнено сегодня: 1 из 1 (100% | 25 мин.)')).toBeVisible();
});
