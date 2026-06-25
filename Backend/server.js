require('dotenv').config();
const express=require('express');
const cors = require('cors');
const connectDb = require('./Db/connectDb');
const productroutes = require('./routes/productroutes');

const app = express();
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    optionsSuccessStatus:200,
}));

connectDb()

app.use(express.json())
app.use('/products',productroutes)


app.listen(3000, ()=>{
console.log("server running");
})
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    optionsSuccessStatus:200,
}));