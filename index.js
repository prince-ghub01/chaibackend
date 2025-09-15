require('dotenv').config()
const express = require('express')
const app = express()
const port = 3001

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('agya backchodi karnai');
})

app.get('/login', (req, res) => {
  res.send('please login at princemania');
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
