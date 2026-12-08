import { test, expect, playwright } from '@playwright/test';

test('Create API context', async () => {

    const apiContext = await playwright.request.newContext();

    const response = await apiContext.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    expect(response.status()).toBe(200);

    await apiContext.dispose();

});

test('Browser context API request', async ({ context }) => {

    const apiContext = context.request;

    const response = await apiContext.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    expect(response.status()).toBe(200);

});