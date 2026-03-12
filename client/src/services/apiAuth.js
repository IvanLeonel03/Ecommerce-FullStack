import axios from "axios";

const apiAuth = (token) =>
  axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

export default apiAuth;
