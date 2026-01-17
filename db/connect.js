import mongoose from 'mongoose'
import { } from 'dotenv/config'

const connectDB = (url) => {
    return mongoose.connect(url)
}

export default connectDB // export to make it available to other modules