const mysql = require('mysql2')
const express = require('express')
const cors = require('cors')
require('dotenv').config();

const app = express()
app.use(cors())

const db = mysql.createConnection({
    host: "localhost",
    user: 'root',
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    database: process.env.DATABASE
})

app.get('/', (re, res) => {
    return res.json('Conexión establecida con la DB');
})

app.get('/canchas', (req, res) => {
    const sql = "SELECT * FROM cancha";
    db.query(sql, (err, data) => {
        if(err) return res.json(err);
        return res.json(data)
    })
})

app.listen(8081, () => {
    console.log('Listening')
})
