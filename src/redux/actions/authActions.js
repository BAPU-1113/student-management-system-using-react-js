import api from "../../services/api";
import { LOGIN_REQUEST, LOGIN_SUCCESS, LOGIN_FAIL, LOGOUT } from "../actionTypes";

// Simple auth: checks credentials against the /users resource on json-server.
// In a real app, this would hit a proper auth endpoint that returns a signed token.
export const login = (username, password) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });
  try {
    const response = await api.get("/users", {
      params: { username, password },
    });

    if (response.data && response.data.length > 0) {
      const user = response.data[0];
      const fakeToken = btoa(`${user.username}:${Date.now()}`);

      localStorage.setItem("authToken", fakeToken);
      localStorage.setItem("authUser", JSON.stringify(user));

      dispatch({ type: LOGIN_SUCCESS, payload: { user, token: fakeToken } });
      return true;
    } else {
      dispatch({ type: LOGIN_FAIL, payload: "Invalid username or password" });
      return false;
    }
  } catch (error) {
    dispatch({
      type: LOGIN_FAIL,
      payload: error.message || "Login failed. Is json-server running?",
    });
    return false;
  }
};

export const logout = () => (dispatch) => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("authUser");
  dispatch({ type: LOGOUT });
};

// Rehydrate auth state from localStorage on app load
export const loadAuthFromStorage = () => (dispatch) => {
  const token = localStorage.getItem("authToken");
  const user = localStorage.getItem("authUser");
  if (token && user) {
    dispatch({
      type: LOGIN_SUCCESS,
      payload: { user: JSON.parse(user), token },
    });
  }
};
