const { test, expect } = require('@playwright/test');

test('Login and access protected API', async ({ request }) => {

    const loginResponse = await request.post(
        'https://dummyjson.com/auth/login',
        {
            data: {
                username: 'emilys',
                password: 'emilyspass'
            }
        }
    );

    expect(loginResponse.status()).toBe(200);

    const loginBody = await loginResponse.json();

    const token = loginBody.accessToken;
    expect(token).toBeTruthy();


    const profileResponse = await request.get(
        'https://dummyjson.com/auth/me',
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    expect(profileResponse.status()).toBe(200);

    const profileBody = await profileResponse.json();

    expect(profileBody.username).toBe('emilys');
    console.log(profileBody);
});


