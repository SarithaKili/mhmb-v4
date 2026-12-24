import axios from "axios";

const instance = axios.create({
  baseURL: "http://13.51.161.232:8000",
});

export default instance;