const express = require("express");
const { getMedanAlarms } = require("../controllers/getalarms.controller");
const router = express.Router();

router.post("/alarms", getMedanAlarms);
module.exports = router;
