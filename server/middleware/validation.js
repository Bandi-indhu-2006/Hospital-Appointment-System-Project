const { body } = require("express-validator");

const registerValidation = [

body("name")
.notEmpty()
.withMessage("Name is required"),

body("email")
.isEmail()
.withMessage("Invalid Email"),

body("password")
.isLength({ min:6 })
.withMessage("Password should be at least 6 characters")

];

module.exports = {

registerValidation

};