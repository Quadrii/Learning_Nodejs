const mongoose = require('mongoose');
const dotenv = require('dotenv');
const envVar = dotenv.config({path: './config.env'});
console.log( envVar);

const app = require('./app');

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log('app listening on port: ' + port);
})

