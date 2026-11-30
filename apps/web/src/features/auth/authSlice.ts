import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  AuthUser,
  LoginCredentials,
  RegisterCredentials,
} from "./auth.types";
import {
  getCurrentUserApi,
  loginApi,
  logout,
  registerApi,
} from "../../services/authApi";
import { getApiErrorMessage } from "../../utils/apiError";

interface AuthState {
   user: AuthUser | null;
  loading: boolean;
  initialized: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  loading: false,
  initialized: false,
  error: null,
};

function getErrorMessage(error: unknown): string {
  if (typeof error === "object" && error !== null) {
    if ("response" in error) {
      const response = error.response;
      if (
        typeof response === "object" &&
        response !== null &&
        "data" in response
      ) {
        const data = response.data;

        if (
          typeof data === "object" &&
          data !== null &&
          "message" in data &&
          typeof data.message === "string"
        ) {
          return data.message;
        }
        if ("message" in error && typeof error.message === "string") {
          return error.message;
        }
      }
    }
  }

  return "Something went wrong. Please try again.";
}
// register

export const registerThunk = createAsyncThunk<
  AuthUser,
  RegisterCredentials,
  { rejectValue: string }
>("auth/register", async (credentials, { rejectWithValue }) => {
  try {
    await registerApi(credentials);

    // Registration endpoint creates the account.
    // Login endpoint creates the authentication cookies.
    return await loginApi({
      email: credentials.email,
      password: credentials.password,
    });
  } catch (error: unknown) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// LOGIN

export const loginThunk = createAsyncThunk<
  AuthUser,
  LoginCredentials,
  { rejectValue: string }
>("/auth/login", async (credentials, { rejectWithValue }) => {
  try {
    return await loginApi(credentials);
  } catch (error: unknown) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// load current user
export const getCurrentUserThunk = createAsyncThunk<
  AuthUser,
  void,
  { rejectValue: string }
>("auth/getCurrentUser", async (_, { rejectWithValue }) => {
  try {
    return await getCurrentUserApi();
  } catch (error: unknown) {
    return rejectWithValue(getApiErrorMessage(error));
  }
});

// LOGOUT

export const logoutThunk = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>("auth/logout", async (_, { rejectWithValue }) => {
  try {
    await logout();
  } catch (error: unknown) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
    setAuthUser(state, action: PayloadAction<AuthUser | null>) {
      state.user = action.payload;
      state.initialized = true;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(registerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.initialized = true;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed";
      });

    //   login

    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.initialized = true;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
        
      });

    // CURRENT USER
    builder
      .addCase(getCurrentUserThunk.pending, (state) => {
        state.error = null;
        state.loading=true
      })
      .addCase(getCurrentUserThunk.fulfilled, (state, action) => {
        state.user = action.payload;
        state.initialized = true;
        state.loading=false
      })
      .addCase(getCurrentUserThunk.rejected, (state) => {
        state.user = null;
        state.initialized = true;
        state.loading=false
      });
    // logout

    builder
    .addCase(logoutThunk.pending,(state)=>{
        state.error=null;
        state.loading=true
    })
    .addCase(logoutThunk.fulfilled, (state) => {
         state.user = null;
        state.initialized = true;
        state.loading = false;
        state.error = null;
    })
    .addCase(logoutThunk.rejected, (state, action) => {
        // Clear local authentication state even if
        // the server cannot be reached.
        state.user = null;
        state.initialized = true;
        state.loading = false;
        state.error =
          action.payload || "Logout request failed";
      });
  },
});


export const {clearAuthError,setAuthUser}= authSlice.actions

export default authSlice.reducer