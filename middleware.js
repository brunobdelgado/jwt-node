require('dotenv').config()
const jwt = require('jsonwebtoken')

function authToken (req, res, next) {
    const header = req.headers['authorization']
    const token = header?.split(' ')[1]

    if (!token) return res.sendStatus(401)

    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(401)
        req.user = user
        next()
    })
}

module.exports = authToken