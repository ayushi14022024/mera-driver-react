
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const loginAdminUser = createAsyncThunk(
  "AdminUser/login",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/adminuser/login", formData);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create AdminUser"
      );
    }
  }
);


export const createAdminUser = createAsyncThunk(
  "AdminUser/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/adminuser", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create AdminUser"
      );
    }
  }
);

export const getAllAdminUser = createAsyncThunk(
  "AdminUser/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/adminuser");
      return res.data; // ✅ Returns array of AdminUser
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to fetch AdminUser"
      );
    }
  }
);
export const getAllActiveAdminUser = createAsyncThunk(
  "AdminUser/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/adminuser/active");
      return res.data; // ✅ Returns array of AdminUser
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to fetch AdminUser"
      );
    }
  }
);
export const getAllActiveAdminUserByRolePermissionId = createAsyncThunk(
  "AdminUser/getAllActiveByIds",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/adminuser/getbyids/${id}`);
      return res.data; // ✅ Returns array of AdminUser
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to fetch AdminUser"
      );
    }
  }
);
export const getAdminUserById = createAsyncThunk(
  "AdminUser/getById",
  async (id, { rejectWithValue }) => {
    try {
     const res = await axiosInstance.get(`/adminuser/${id}`);
    return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to fetch AdminUser"
      );
    }
  }
);

export const getAdminUserProfile = createAsyncThunk(
  "AdminUserProfile/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/adminuser/${id}`);
       return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to fetch AdminUser"
      );
    }
  }
);

export const updateAdminUser = createAsyncThunk(
  "AdminUser/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/adminuser/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update AdminUser"
      );
    }
  }
);

export const deleteAdminUser = createAsyncThunk(
  "AdminUser/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/adminuser/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to delete AdminUser"
      );
    }
  }
);

export const toggleStatus = createAsyncThunk(
  "AdminUser/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/adminuser/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to toggle AdminUser status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: AdminUser
const initialState = {
  loginAdminUserData:[],
  AdminUser: [], // ✅ use this consistently everywhere
   ActiveAdminUser: [],
  ActiveAdminUserByIds: [],
   singleAdminUserProfile:null,
  singleAdminUser: null,
  loading: false,
  error: null,
  successMessage: null,
};

const AdminUserSlice = createSlice({
  name: "AdminUser",
  initialState,
  reducers: {
    clearAdminUserMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
    //login

     .addCase(loginAdminUser.fulfilled, (state, action) => {
        state.loading = false;
        state.loginAdminUserData = Array.isArray(action.payload)
          ? action.payload
          : [];
      })

      // CREATE
      .addCase(createAdminUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(createAdminUser.fulfilled, (state, action) => {
        state.loading = false;
        state.AdminUser.push(action.payload);
        state.successMessage = "AdminUser created successfully!";
      })
      .addCase(createAdminUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllAdminUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllAdminUser.fulfilled, (state, action) => {
        state.loading = false;
        state.AdminUser = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllAdminUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  // GET ALL Active
      .addCase(getAllActiveAdminUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveAdminUser.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveAdminUser = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveAdminUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveAdminUser = [];
      })

        // GET ALL Active By Role Id
      .addCase(getAllActiveAdminUserByRolePermissionId.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveAdminUserByRolePermissionId.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveAdminUserByIds = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveAdminUserByRolePermissionId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
          state.ActiveAdminUserByIds = [];
      })
      // GET BY ID
      .addCase(getAdminUserById.fulfilled, (state, action) => {
        state.singleAdminUser = action.payload;
      })
      // profile 
      .addCase(getAdminUserProfile.fulfilled, (state, action) => {
        state.singleAdminUserProfile = action.payload;
      })

      // UPDATE
      .addCase(updateAdminUser.fulfilled, (state, action) => {
        state.loading = false;
        state.AdminUser = state.AdminUser.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "AdminUser updated successfully!";
      })

      // DELETE
      .addCase(deleteAdminUser.fulfilled, (state, action) => {
        state.AdminUser = state.AdminUser.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "AdminUser deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedAdminUser = action.payload;
        // Update that particular AdminUser’s status
        state.AdminUser = state.AdminUser.map((src) =>
          src.id === updatedAdminUser.id ? updatedAdminUser : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAdminUserMessage } = AdminUserSlice.actions;
export default AdminUserSlice.reducer;
