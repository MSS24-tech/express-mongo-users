const express = require("express");
const {
  createUser,
  updateUser,
  listUsers,
} = require("../controllers/usersController");

const router = express.Router();

router.post("/", createUser);
router.patch("/:id", updateUser);
router.get("/", listUsers);

module.exports = router;
