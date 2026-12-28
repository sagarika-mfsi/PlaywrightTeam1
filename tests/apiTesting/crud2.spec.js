const { test, expect } = require('@playwright/test');

test('get request', async ({ request }) => {
    const data = await request.get('https://jsonplaceholder.typicode.com/users');

    const dataBody = await data.json();
    console.log(dataBody);
    expect(Array.isArray(dataBody)).toBeTruthy();

    expect(data.status()).toBe(200);
    expect(dataBody.length).toBe(10);
    dataBody.forEach(value => {
        expect(value.id).toBeTruthy();
        expect(value.name).toBeTruthy();
        expect(value.name).toBeTruthy();
        console.log(value.name);
    })
})
test('get request2', async ({ request }) => {
    const data = await request.get('https://jsonplaceholder.typicode.com/users/1');

    const dataBody = await data.json();
    expect(data.status()).toBe(200);

    expect(dataBody.id).toBe(1);
    expect(dataBody.name).not.toBe('');
    expect(dataBody.email).toContain('@');
    expect(dataBody.Address).toHaveJSProperty('city');
    console.log(dataBody.name);
    console.log(dataBody.email);

})

test('post request1', async ({ request }) => {
    const data = await request.post('https://jsonplaceholder.typicode.com/users', {
        data: {

            "name": "Rahul Sharma",
            "username": "rahul123",
            "email": "rahul@gmail.com",
            "phone": "9876543210",
            "website": "rahul.com"
        }
    });
    expect(data.status()).toBe(201);
    const dataBody = await data.json();
    expect(dataBody.name).toBe('Rahul Sharma');
    expect(dataBody.username).toBe('rahul123');
    expect(dataBody.email).toBe('rahul@gmail.com');

    expect(dataBody.id).toBeTruthy();
    expect(dataBody.phone).toBe('9876543210');
    console.log(dataBody);

})

test('put request1', async ({ request }) => {
    const data = await request.patch('https://jsonplaceholder.typicode.com/users/1', {
        data: {
            email: 'rahul.new@gmail.com'
        }
    });
    expect(data.status()).toBe(200);
    const dataBody = await data.json();
    expect(dataBody.email).toBe('rahul.new@gmail.com');
    expect(dataBody).toHaveProperty('name')
    console.log(dataBody);

})