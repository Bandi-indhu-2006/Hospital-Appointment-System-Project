const db = require("../config/db");

const createUser = (user, callback) => {

    const sql =
        "INSERT INTO users(name,email,password,role) VALUES(?,?,?,'patient')";

    db.query(
        sql,
        [
            user.name,
            user.email,
            user.password
           
        ],
        callback
    );

};

const findUserByEmail = (email, callback) => {

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        callback
    );

};

module.exports = {

    createUser,
    findUserByEmail

};