const express = require("express");
const app = express();

const db = require("./database/db");

app.use(express.json());

app.use(express.static("public"));

const PORT = 5000;

app.get("/", (req, res)  => {
    res.send("Server is running...");
});

app.get("/students", (req, res) => {
    const sql = "SELECT * FROM students";

    db.all(sql, [], (err, rows) => {
        if ( err ){
            return res.status(500).json({
                error: err.message
            });
        }
        res.json(rows);
    });
});

app.post("/students", (req, res) => {

    console.log("POST BODY:", req.body);
    
    const {rollNo, name, branch, marks } = req.body;

    const sql = `
        INSERT INTO students
        (rollNo, name, branch, marks)
        VALUES(?, ?, ?, ?)
        `;

        db.run(
            sql, 
            [ rollNo, name, branch, marks], 
            function(err){
                if(err){
                    return res.status(500).json({
                        error: err.message
                    });
                }

                res.json({
                    message: "Student Added Successfully"
                });
            }
        );
});

app.get("/students/search/:rollNo", (req, res) => {

    const rollNo = req.params.rollNo;

    db.get(
        "SELECT * FROM students WHERE rollNo = ?",
        [rollNo],
        (err, row) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json(row);
        }
    );
});

app.delete("/students/:rollNo", (req, res) => {

    const rollNo = req.params.rollNo;

    const sql =
        "DELETE FROM students WHERE rollNo = ?";

    db.run(sql, [rollNo], function(err) {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json({
            message: "Student Deleted"
        });

    });

});

app.put("/students/:rollNo", (req, res) => {

    const oldRollNo = req.params.rollNo;

    const { rollNo, name, branch, marks } = req.body;

    const sql = `
        UPDATE students
        SET rollNo = ?,
            name = ?,
            branch = ?,
            marks = ?
        WHERE rollNo = ?
    `;

    db.run(
        sql,
        [rollNo, name, branch, marks, oldRollNo],
        function(err) {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                message: "Student Updated Successfully"
            });

        }
    );

});

app.listen(PORT, () => {
    console.log(`Sever started on port ${PORT}`);
});