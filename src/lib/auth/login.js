import axios from "axios";
import { AUTH_STATUS, BACKEND_URL } from "../constants";

export default function login(store, body) {
  return new Promise(async (resolve, reject) => {
    store.setStatus(AUTH_STATUS.loading);
    try {
      const res = await axios.post(`${BACKEND_URL}/v1/auth/login`, {
        email: body.email,
        password: body.password,
      });

      const userData = res.data.user;
      const tokenData = res.data.tokens.access;

      store.setUser(userData);
      store.setToken(tokenData);
      store.setStatus(AUTH_STATUS.authenticated);

      resolve(userData.role);
    } catch (error) {
      store.setStatus(AUTH_STATUS.unauthenticated);
      if (error.response) reject(error.response.data.error);
      else reject("Something went wrong");
    }
  });
}
