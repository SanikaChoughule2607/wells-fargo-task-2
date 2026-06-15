const sqlite3 = require("sqlite3").verbose();

//Connect to database
const db = new sqlite3.Database("./database/students.db", (err) => {

    if(err){
        console.error("Database connection failed:", err.message);
    }
    else{
        console.log("Connected to SQLite Database");
    }
});

//Create table if it doesn't exists
db.run(`
    CREATE TABLE IF NOT EXISTS students (
    rollNo INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    branch TEXT NOT NULL, 
    marks INTEGER NOT NULL
    )
`);

module.exports = db;