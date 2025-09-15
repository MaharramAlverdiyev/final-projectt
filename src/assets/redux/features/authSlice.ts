import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  id: string | null;
  name: string | null;
  email: string | null;
  loggedIn: boolean;
}

// LocalStorage-dan auth məlumatını oxuma
const savedAuth = localStorage.getItem("auth");
const initialState: AuthState = savedAuth
  ? JSON.parse(savedAuth)
  : {
      id: null,
      name: null,
      email: null,
      loggedIn: false,
    };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<{ id: string; name: string; email: string }>
    ) => {
      state.id = action.payload.id;
      state.name = action.payload.name;
      state.email = action.payload.email;
      state.loggedIn = true;

      localStorage.setItem("auth", JSON.stringify(state));
    },
    logout: (state) => {
      state.id = null;
      state.name = null;
      state.email = null;
      state.loggedIn = false;

      localStorage.removeItem("auth");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
