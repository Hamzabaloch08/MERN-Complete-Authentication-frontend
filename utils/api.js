import axios from "axios";

const API = axios.create({
  baseURL: "https://pneumonic-pandora-nonidyllic.ngrok-free.dev/api",
});

export default API;
