
import axios from "./axios";

export const getLeetCodeStats = async () => {

  const response = await axios.get(
    "/api/leetcode/stats"
  );

  return response.data;

};
