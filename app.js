const express = require('express');
const app = express();
app.use(express.json());

const tourRouter = require('./routes/tourRoutes')
const userRouter = require('./routes/userRoute')

app.use('/api/v1/tours', tourRouter);
app.use('/api/v1/users', userRouter);

module.exports = app;