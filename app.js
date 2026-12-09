const express = require('express');
const morgan = require("morgan");

const app = express();
app.set('query parser', 'extended');
app.use(express.json());

if(process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'))
}
const tourRouter = require('./routes/tourRoutes')
const userRouter = require('./routes/userRoute')

app.use('/api/v1/tours', tourRouter);
app.use('/api/v1/users', userRouter);

module.exports = app;