const express = require("express");
const router = express.Router();
const c = require("../controllers/userController");

router.post("/", c.createUser);
router.get("/", c.getUsers);
router.get("/:id", c.getUser);
router.put("/:id", c.updateUser);
router.delete("/:id", c.deleteUser);

module.exports = router;
