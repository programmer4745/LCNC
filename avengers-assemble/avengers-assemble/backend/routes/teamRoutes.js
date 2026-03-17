const express = require("express");
const router = express.Router();

const { matchUsers } = require("../controllers/teamController");

router.get("/match/:projectId", matchUsers);

module.exports = router;