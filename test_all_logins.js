const axios = require('axios');

const testAllLogins = async () => {
    const creds = [
        { email: 'director@skillgauge.ai', password: 'poweradmin789' },
        { email: 'alex@skillgauge.ai', password: 'password123' },
        { email: 'user@example.com', password: 'password123' }
    ];

    for (const c of creds) {
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', c);
            console.log(`✅ Success for ${c.email}: Status ${response.status}`);
        } catch (error) {
            console.error(`❌ Failed for ${c.email}: ${error.response?.status} - ${JSON.stringify(error.response?.data)}`);
        }
    }
};

testAllLogins();
