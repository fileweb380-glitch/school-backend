const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  adminLogin,
  getDashboard,
  getAllUsers
} = require("../controllers/authController");

const verifyUser = require("../middleware/authMiddleware");
const { deleteAccount } = require("../controllers/authController");

router.post("/signup", signup);
router.post("/login", login);
router.post("/admin-login", adminLogin);

router.get("/dashboard", verifyUser, getDashboard);
router.get("/students", verifyUser, getAllUsers);
router.delete(
  "/delete",
  verifyUser,
  deleteAccount
);

module.exports = router;