
import axios from "./axios";

export const getGitHubStats = async () => {

  const response = await axios.get(
    "/api/github/stats"
  );

  return response.data;

};
