const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "hospital_db"
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed");
    } else {
        console.log("Database connected");
    }
});

app.post("/book", (req, res) => {
    const { name, email, phone, doctor, date } = req.body;

    const sql = "INSERT INTO appointments (name,email,phone,doctor,date) VALUES (?,?,?,?,?)";

    db.query(sql, [name,email,phone,doctor,date], (err,result)=>{
        if(err){
            console.log(err);
        } else {
            res.send("Appointment Saved Successfully");
        }
    });
});

app.listen(3000, ()=>{
    console.log("Server running on port 3000");
});
