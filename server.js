// const express = require("express");
// const app = express();
// const path = require("path");
// const MongoClient = require("mongodb").MongoClient;

// const PORT = 5050;
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static("public"));

// const MONGO_URL = "mongodb://admin:qwerty@localhost:27017";
// const client = new MongoClient(MONGO_URL);

// //GET all users
// app.get("/getUsers", async (req, res) => {
//     await client.connect(URL);
//     console.log('Connected successfully to server');

//     const db = client.db("DockerPractice");
//     const data = await db.collection('Users').find({}).toArray();
    
//     client.close();
//     res.send(data);
// });

// //POST new user
// app.post("/addUser", async (req, res) => {
//     const userObj = req.body;
//     console.log(req.body);
//     await client.connect(URL);
//     console.log('Connected successfully to server');

//     const db = client.db("DockerPractice");
//     const data = await db.collection('Users').insertOne(userObj);
//     console.log(data);
//     console.log("data inserted in DB");
//     client.close();
// });


// app.listen(PORT, () => {
//     console.log(`server running on port ${PORT}`);
// });



const express = require("express");
const app = express();
const path = require("path");
const mysql = require("mysql2/promise");

const PORT = 5050;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// MySQL connection config
const dbConfig = {
    host: "localhost",
    port: 3307,
    user: "root",
    password: "qwerty",
    database: "DockerPractice"
};

// GET all users
app.get("/getUsers", async (req, res) => {
    try {
        const connection = await mysql.createConnection(dbConfig);

        console.log("Connected to MySQL");

        const [rows] = await connection.execute(
            "SELECT * FROM Users"
        );

        await connection.end();

        res.send(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error fetching users");
    }
});

// POST new user
app.post("/addUser", async (req, res) => {
    try {
        const userObj = req.body;

        const connection = await mysql.createConnection(dbConfig);

        console.log("Connected to MySQL");

        const sql =
            "INSERT INTO Users (username, email, password) VALUES (?, ?, ?)";

        const values = [
            userObj.username,
            userObj.email,
            userObj.password
        ];

        const [result] = await connection.execute(
            sql,
            values
        );

        console.log("Data inserted");

        await connection.end();

        res.send("User added successfully");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error inserting user");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});