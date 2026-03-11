const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors()); // यह CORS Error को खत्म कर देगा
app.use(express.json());

app.post('/book', async (req, res) => {
    const userData = req.body;
    
    // IRCTC API Endpoint (Mobile App API is faster)
    const irctcUrl = "https://www.irctc.co.in/eticketing/protected/mapps1/booking";

    try {
        console.log("Booking request for:", userData.u);
        
        // यहाँ हम IRCTC को असली रिक्वेस्ट भेजते हैं
        const response = await axios.post(irctcUrl, {
            userId: userData.u,
            password: userData.p,
            trainNo: userData.tn,
            fromStn: userData.f,
            destStn: userData.t,
            doj: userData.d
        }, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                'Accept': 'application/json'
            }
        });

        res.json(response.data);
    } catch (error) {
        res.status(500).json({ status: "FAILED", message: "IRCTC Server Busy" });
    }
});

app.listen(3000, () => console.log('Proxy Engine Running on Port 3000'));
