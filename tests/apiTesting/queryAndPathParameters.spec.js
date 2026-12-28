const { test, expect } = require('@playwright/test');

test('Query Parameters', async ({ request }) => {
    const data = await request.get('https://reqres.in/api/users/2', {
        params: {
            "first_name": "Janet", "last_name": "Weaver"
        }
    })
    const response = await data.json();
    console.log(response);

})

test.only('Path Parameters', async ({ request }) => {
    const data = await request.get('https://restful-booker.herokuapp.com/booking/10');
    const response = await data.json();
    console.log(response);
})