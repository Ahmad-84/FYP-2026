import axios from "axios";

const API = axios.create({
  baseURL: "https://leonard-bathymetric-filomena.ngrok-free.dev/api/v1",
  withCredentials: true
});

export default API;