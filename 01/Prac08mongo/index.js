const express = require('express');
const commentsRouter = require('./Routers/comment')

const app = express();

app.use(express.json());
app.use('/comments', commentsRouter.router)

app.listen(8005, () => console.log('Server Stateded at', 'http://localhost:8005'));