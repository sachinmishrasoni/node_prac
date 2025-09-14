import 'dotenv/config';
import express from 'express';
import { connectDB } from './src/config/db.js';
import {userRoutes} from './src/routes/user.route.js';

const app = express();
const Port = process.env.PORT || 5005;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('This is node server.')
});

app.use("/user", userRoutes);

connectDB().then(() => {
    app.listen(Port, () => {
        console.log(`Server started at http://localhost:${Port}`)
    });
});
