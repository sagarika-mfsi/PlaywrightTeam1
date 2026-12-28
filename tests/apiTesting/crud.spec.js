const { test, expect } = require('@playwright/test');

let userId;
test('get user', async ({ request }) => {
    const data = await request.get("https://reqres.in/api/users/2");
    console.log(await data.json());

    expect(data.status()).toBe(200);
    
})

test('create user', async ({ request }) => {
    const data = await request.post(
        'https://reqres.in/api/users',
        {
            data: {
                "name": "Sagarika",
                "job": "QA"
            },
            headers: {
                "Content-Type": "application/json"
            }
        });
    const userData = await data.json();
    console.log(userData);

    expect(data.status()).toBe(201);

    userId = data.id;
    await expect(data.id).toBe(userId);

})

test('update user', async ({ request }) => {
    const data = await request.put(
        'https://reqres.in/api/users/' + userId,
        {
            data: {
                "name": "ssTest updated",
                "job": "Test Engineer"
            },
            headers: {
                "Content-Type": "application/json"
            }
        });
    const userData = await data.json();
    console.log(userData);

    expect(data.status()).toBe(200);

    userId = await userData.name;
    expect(userId).toBe("ssTest updated");
})

test.only('delete user', async ({ request }) => {
    const data = await request.delete('https://reqres.in/api/users/' + userId);
    console.log('Response body:', await data.text());

    expect(data.status()).toBe(204);

})


