const express = require("express");
const { getAsahanAlarms } = require("../controllers/getalarms.controller");
const router = express.Router();

router.post("/alarms", getAsahanAlarms);
module.exports = router;
