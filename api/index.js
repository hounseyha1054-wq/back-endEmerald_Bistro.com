import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import ConnectDb from '../config/mongoDb.js'
import CloudinaryConfig from '../config/cloundinary.js'
import UserRouter from '../route/userRouter.js'
import ProductRouter from '../route/productRouter.js'
import reservationRouter from '../route/reservationRouter.js'
import paymentRouter from '../route/paymentRouter.js'

const app = express()
const port = process.env.PORT || 4000
ConnectDb()
CloudinaryConfig()

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  process.env.FRONTEND_URL,
  process.env.ADMIN_URL,
  ...(process.env.EXTRA_ORIGINS
    ? process.env.EXTRA_ORIGINS.split(',').map(o => o.trim())
    : []),
].filter(Boolean)

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (Postman, server-to-server, mobile)
    if (!origin) return callback(null, true)
    if (allowedOrigins.includes(origin)) return callback(null, true)
    console.warn('CORS blocked origin:', origin)
    return callback(new Error('Not allowed by CORS'))
  },
  credentials: true,
}))

app.use(express.json())
app.use('/uploads', express.static('uploads'))

app.get('/', (req, res) => {
  res.send('API is working')
})

app.use('/api/user', UserRouter)
app.use('/api/product', ProductRouter)
app.use('/api/reservation', reservationRouter)
app.use('/api/payment', paymentRouter)

app.listen(port, () => {
  console.log(`server is runing port http://localhost:${port}`)
})
