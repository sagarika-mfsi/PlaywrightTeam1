const { test, expect } = require('@playwright/test')
test('Create, Update and Delete User', async ({ request }) => {
    const dummyData = await request.post('https://restful-booker.herokuapp.com/booking', {
        data: {
            "firstname": "test",
            "lastname": "abc",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Breakfast"
        }
    })
    expect(dummyData.status()).toBe(200);
    const response = await dummyData.json();
    const bookingId = response.bookingid;


    const getDummyData = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingId}`);
    
    expect(getDummyData.status()).toBe(200);
    const getData = await getDummyData.json();
    //console.log(getData);

    const createToken = await request.post('https://restful-booker.herokuapp.com/auth', {
        data: {
            "username": "admin",
            "password": "password123"
        }
    });
    expect(createToken.status()).toBe(200);
    const data = await createToken.json();
    const token = data.token;
    expect(token).toBeTruthy();

    const updateDummyData = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
        headers: {
            Cookie: `token=${token}`,
        },
        data: {
            "firstname": "test",
            "lastname": "abc updated successfully!!!",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Dinner"
        },
    })
    expect(updateDummyData.status()).toBe(200);
    const data2 = await updateDummyData.json();
    //console.log(data2);


    const deleteDummyData = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
        headers: {
            Cookie: `token=${token}`,
        }
    });
    expect(deleteDummyData.status()).toBe(201);
    console.log("deleted dummy data successfully!!");

    const getAfterDeleting = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingId}`);
    expect(getAfterDeleting.status()).toBe(404);
    console.log("not found!!");
})