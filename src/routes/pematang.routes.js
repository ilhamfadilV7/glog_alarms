const express = require("express");
const { getPematangAlarms } = require("../controllers/getalarms.controller");
const router = express.Router();

router.post("/alarms", getPematangAlarms);
module.exports = router;
