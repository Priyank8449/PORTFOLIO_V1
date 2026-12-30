
import express from "express";

import {
  getLeetCodeStats,
} from "../controllers/leetcode.controller.js";

const router = express.Router();

router.get("/stats", getLeetCodeStats);

export default router;
