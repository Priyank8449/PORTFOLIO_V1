
import {
  getGitHubData,
} from "../services/github.service.js";

export const getGitHubStats = async (req, res) => {

  try {

    const data = await getGitHubData();

    return res.status(200).json({
      success: true,
      data,
    });

  } catch (error) {

    console.error(
      "GitHub error:",
      error.message
    );

    return res.status(503).json({
      success: false,
      message:
        "Unable to fetch GitHub statistics.",
    });

  }

};
