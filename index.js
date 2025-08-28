const { default: axios } = require('axios');
const express = require('express');
const cron = require('node-cron');


const app = express();
const port = 3000;

//target url
const TARGET_URL = 'https://muhammed-anees-portfolio.netlify.app/';

//helper function to ping the target url
const pingUrl = async () => {
    try {
        const response = await axios.get(TARGET_URL);
        console.log(`Pinged ${TARGET_URL} - Status: ${response.status} - Time: ${new Date().toLocaleTimeString()}`);
    } catch (error) {
        console.error(`Error pinging ${TARGET_URL}:`, error.message);
    }
}

//schedule the pingUrl function to run every 2 seconds
cron.schedule('*/2 * * * * *', () => {
    pingUrl();
})


app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.listen(port, () => {
    console.log(`app listening at http://localhost:${port}`);
})