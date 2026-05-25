const express = require('express')
const authController = require('../controllers/authController')
const Router = express.Router()

Router.get('/test', (req, res) => {
    res.send('Auth Router')
})
Router.post('/google', authController)
module.exports = Router