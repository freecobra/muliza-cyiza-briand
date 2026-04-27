const { createConnection } = require('mysql2');
const env = require('dotenv');

const mysql =require('mysql2');
require('dotenv').config();
const db = createConnection({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME
});

db.connect((err)=>{
    if(err){
        console.log("failed to connect to database" +err.stack);
    }else{
        console.log("database is connected successfully and ready for development")
    }

});
module.exports = db;
