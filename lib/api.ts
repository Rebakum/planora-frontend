import axios from "axios";

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, // set to your server URL
  withCredentials: true, // send cookies if you use JWT in cookies
});

export default API;