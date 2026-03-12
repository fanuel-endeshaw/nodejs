const express = require("express");
const router = express.Router();
const usercontroller = require("./../controllers/user.controller");

router.post("/user", usercontroller.saveUser);
router.get("/user", (req, res) => {
  res.json({ message: "successfully started" });
});
router.post("/login", usercontroller.loginUser);
router.get("/users", usercontroller.getAllUsers);
router.get("/user/:email", usercontroller.getUserByEmail);
router.put("/user/:email", usercontroller.updateByID);
router.delete("/user/:email", usercontroller.deleteByID);
module.exports = router;
