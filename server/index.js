const express = require('express');
require('dotenv').config()
const authRouter = require('./routes/authRouter')
const cors = require('cors')


const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
require('./models/dbConnection')

app.use(cors('*'))

app.get('/', (req, res) => {
    res.send('Hello User')
})
app.use('/auth', authRouter)

app.listen(PORT, () => {
    console.log(`Sever Running on http://localhost:${PORT}`);
})