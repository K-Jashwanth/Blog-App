const express = require("express");
const {createUser, getAllUsers, getUserById, updateUser, deleteUser,login} = require("../controllers/userControllers");
const verifyUser = require("../middlewares/auth");
const router = express.Router();

router.post("/users",verifyUser, createUser);
router.post("/login", login);
router.get("/users", getAllUsers)
router.get("/users/:id", getUserById)
router.patch("/users/:id", updateUser)
router.delete("/users/:id", deleteUser)

module.exports = router