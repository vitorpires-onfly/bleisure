import axios from "axios";

const httpClient = axios.create();

export function setAuthToken(token: string) {
  httpClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

export default httpClient;
