const express = require('express');
const app = express()
const connectDb = require('./config/db');
connectDb();
const BlogRoutes = require('./routes/blogRoutes');
const UserRoutes = require('./routes/userRoute')
const morgan = require('morgan')
const cors = require('cors')
app.use(cors())
const PORT = 3000;

app.use(express.json());
app.use(morgan('dev'))

app.use('/blog',BlogRoutes);
app.use('/user',UserRoutes)

app.listen(PORT,()=>{
    console.log(`${PORT}`);
    
})