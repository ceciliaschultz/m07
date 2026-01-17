import express from 'express'
import {} from 'dotenv/config'
import routes from './routes/routes.js'
import connectDB from './db/connect.js'  // import the connectDB function from our module
import bodyParser from 'body-parser'
import path from 'path'

const app =express()

app.use(express.static('public'))

// with this we're ready for post submissions made from a form
app.use(bodyParser.urlencoded({ extended: false }))

// this middleware call must be before the routes 
// this is needed for create update and delete 
app.use(bodyParser.json())
// LOAD ROUTES INTO OUR MAIN FILE
// app.use('/api/v1/employees', routes)
app.use('/', routes)

// **Note** This style breaks in Express 5. Workaround: using Express 4
// "D:\myProject\node_modules\path-to-regexp\dist\index.js:96
//             throw new PathError(`Missing parameter name at index ${index}`, str);"
// For Express 5, even trying '/*' or '(.*)' it does not work
app.get('*', (req, res) => {
    res.sendFile(path.resolve('public/index.html'))
})




// if for whatever reason it cannot read the file, then use 5000
const PORT = process.env.PORT || 5000

const init = async () => {
    try {
        await connectDB(process.env.DB)
        console.debug('connected to the database with mongoose...')

        app.listen(PORT,() => console.log(`Listening on port ${PORT}`))
    } catch (err) {
        console.log(err)
    }
}
init()




