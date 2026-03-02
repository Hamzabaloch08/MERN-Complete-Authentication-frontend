import axios from "axios";

const API = axios.create({
  baseURL: "https://mern-complete-authentication-backen.vercel.app/api",
});

export default API;
