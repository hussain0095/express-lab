const express = require('express')
const app = express()
const path = require('path')


app.use(express.static('public'))


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'))
})


app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'about.html'))
})

app.get('/test', (req, res) => {
  res.send('<p>Success!</p>')
})

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000')
})
