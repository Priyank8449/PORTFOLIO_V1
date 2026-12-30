
import {
  getLeetCodeData,
} from "../services/leetcode.service.js";

export const getLeetCodeStats = async (req, res) => {
  try {

    const data = await getLeetCodeData();

    return res.status(200).json({
      success: true,
      data,
    });

  } catch (error) {

    console.error(
      "LeetCode error:",
      error.message
    );

    return res.status(503).json({
      success: false,
      message:
        "Unable to fetch LeetCode statistics.",
    });

  }
};
