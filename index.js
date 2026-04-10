require('dotenv').config()
const authMiddleware = require('./middleware')
const express = require('express')
const jwt = require('jsonwebtoken')

const app = express()

app.use(express.json())

const PORT = 3000

const USERS = [{
    id: 1,
    username: 'admin',
    password: '123456'
}]

app.post('/login', (req, res) => {
    const {username, password} = req.body
    const user = USERS.find(u => u.username === username && u.password === password)

    if (!user) return res.status(401).json({message: "Credênciais inválidas."})

    const token = jwt.sign({id: user.id}, process.env.JWT_SECRET_KEY, {expiresIn: "1h"})
    res.json({token})
})

app.get('/administrador', authMiddleware, (req, res) => {
    res.json({
        message: "Você acessou o ambiente administrador."
    })
})

app.listen(PORT)