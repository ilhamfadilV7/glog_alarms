const express = require("express");
const userRoutes = require("./user.routes");
const medanRoutes = require("./medan.routes");
const asahanRoutes = require("./asahan.routes");
const pematangRoutes = require("./pematang.routes");

const router = express.Router();

router.get("/", (req, res) => res.json({ message: "API v1 root" }));

router.use("/users", userRoutes);
router.use("/medan", medanRoutes);
router.use("/asahan", asahanRoutes);
router.use("/pematang", pematangRoutes);

module.exports = router;
