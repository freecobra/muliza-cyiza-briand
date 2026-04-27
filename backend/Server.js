const cors=require ("cors");
const express=require("express");
const connectDb = require('./config/database')
const app=express();

app.use(cors());
app.use(express.json());



app.post('/api/cars',(req,res)=>{/*INSERT INTO Car*/});
app.post('/api/services',(req,res)=>{/*INSERT INTO service*/});
app.post('/api/servicerecord',(req,res)=>{/*INSERT INTO servicerecord*/});
app.post('/api/payment',(req,res)=>{/*INSERT INTO payment*/});

app.get('/api/servicerecords/:id',(req,res)=>{/*SELECT * FROM servicerecord*/});
app.put('/api/servicerecord/:id',(req,res)=>{/*UPDATE * FROM servicerecord*/});
app.get('/api/reports/daily',(req,res)=>{/*SELECT * FROM */});
app.get('/api/bills/:paymentnumber',(req,res)=>{});

const PORT =process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`App is listening and running on server ${PORT}`);
}
);