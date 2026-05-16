const axios = require('axios');

const testLogin = async () => {
    try {
        const response = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'alex@skillgauge.ai',
            password: 'password123'
        });
        console.log('Login Success:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        if (error.response) {
            console.error('Login Failed:', error.response.status, error.response.data);
        } else {
            console.error('Login Error:', error.message);
        }
    }
};

testLogin();
