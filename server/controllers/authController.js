const User = require('../models/authModel')
const jwt = require('jsonwebtoken')
const axios = require('axios') 
const { oauth2client } = require('../utils/googleConfig')

const googleLogin = async (req, res) => {
    try {
        // console.log('DEBUG req.body:', req.body);
        const { code } = req.body;
        const googleResponse = await oauth2client.getToken(code);
        oauth2client.setCredentials(googleResponse.tokens);

        const userResponse = await axios.get(
            `https://www.googleapis.com/oauth2/v2/userinfo?alt=json&access_token=${googleResponse.tokens.access_token}`
        );

        const { email, name, picture } = userResponse.data;
        let user = await User.findOne({ email });
        if (!user) {
            user = await User.create({
                name,
                email,
                image: picture
            });
        }
        const { _id } = user;
        const token = jwt.sign({ _id, email },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN
            }
        );
        return res.status(200).json({
            message: "Login Success",
            token,
            user
        });
    } catch (error) {
        console.error('Error occurred during Google login:', error);
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

module.exports = googleLogin