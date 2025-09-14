require('dotenv').config();
const express = require('express');
const connectDB = require('./src/db/connectDB');
const authRoutes = require('./src/routers/auth.routers');
const errorMiddleware = require('./src/middlewares/error.middwr');
const contactRoutes = require('./src/routers/contact.router');
const cors = require('cors')

const app = express();

const corsOptions = {
    origin: 'http://localhost:5173',
    methods: 'GET, POST, PUT, PATCH, DELETE',
    Credentials: true
};

app.use(cors(corsOptions));

app.use(express.json());
app.use('/api/users', authRoutes);
app.use('/api/form', contactRoutes)

app.use(errorMiddleware);

connectDB().then(() => {
    app.listen(process.env.PORT,
        () => console.log('Server Started at http://localhost:8000'
        ));
});