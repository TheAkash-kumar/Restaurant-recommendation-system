const express = require("express");
const router = express.Router();
const {submitContactForm} = require("../controllers/contactControllers");
const protect = require("../middleware/authMiddleware");

router.post("/",protect,submitContactForm);
module.exports = router;