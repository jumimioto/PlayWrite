import { test, expect } from '@playwright/test';

// Simple public API example using Playwright's APIRequestContext (`request` fixture)
// Tagged as @api so it can be filtered in CI and locally.

test.describe('@api Public JSONPlaceholder API', () => {
  test('GET /posts returns a list of posts', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('title');
  });

  test('GET /posts/1 returns a single post', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    expect(response.ok()).toBeTruthy();

    const post = await response.json();
    expect(post).toMatchObject({
      id: 1,
    });
    expect(typeof post.title).toBe('string');
    expect(typeof post.body).toBe('string');
  });
});

test.describe('@api WireMock.NET API (local mock)', () => {
  test('GET /api/health returns ok', async ({ request }) => {
    const response = await request.get('http://127.0.0.1:9091/api/health');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toEqual({ status: 'ok' });
  });

  test('GET /api/users/1 returns a mocked user', async ({ request }) => {
    const response = await request.get('http://127.0.0.1:9091/api/users/1');
    expect(response.ok()).toBeTruthy();

    const user = await response.json();
    expect(user).toEqual({ id: 1, name: 'Test User' });
  });
});

