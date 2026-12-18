import express from "express";
import {
    authenticateToken,
    authorizeRole
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/profile", authenticateToken, (req, res) => {
    res.json({
        message: "Welcome to your profile!",
        user: req.user
    });
});

router.get(
    "/admin",
    authenticateToken,
    authorizeRole("admin"),
    (req, res) => {
        res.json({
            message: "Welcome, admin!"
        });
    }
);

export default router;