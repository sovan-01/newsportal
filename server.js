const express = require('express')
const app = express()
const dotenv = require('dotenv')
const cors = require('cors')
const body_parser = require('body-parser')
const db_connect = require('./utils/db')

dotenv.config()

app.use(body_parser.json())

// Serve static files from uploads directory
app.use('/uploads', express.static('uploads'))

if (process.env.mode === 'production') {
    app.use(cors())
} else {
    app.use(cors({
        origin: ["http://localhost:5173" , "http://localhost:3000"]
    }))
}




const port = process.env.PORT || 5000

app.use('/',require('./routes/authRoutes'))
app.use('/',require('./routes/newsRoutes'))

console.log('Routes loaded: authRoutes first, then newsRoutes')

app.get('/', (req,res) => res.send("Hello Easy"))

db_connect()

app.listen(port,() => {
  console.log(`Server is running on port ${port}`);
  console.log(`Test URL: http://localhost:${port}/test/writers`);
})
