
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createRole = createAsyncThunk(
  "Role/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/role", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create Role"
      );
    }
  }
);

export const getAllRole = createAsyncThunk(
  "Role/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/role");
      return res.data; // ✅ Returns array of Role
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Role"
      );
    }
  }
);
export const getAllActiveRole = createAsyncThunk(
  "Role/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/role/active");
      return res.data; // ✅ Returns array of Role
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Role"
      );
    }
  }
);
export const getRoleById = createAsyncThunk(
  "Role/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/role/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Role"
      );
    }
  }
);

export const updateRole = createAsyncThunk(
  "Role/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/role/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update Role"
      );
    }
  }
);

export const deleteRole = createAsyncThunk(
  "Role/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/role/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete Role"
      );
    }
  }
);


// ✅ Toggle Role Status
export const toggleStatus = createAsyncThunk(
  "Role/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/role/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle Role status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: Role
const initialState = {
  Role: [],
    activeRoleList: [],
  singleRole: null,
  loading: false,
  error: null,
  successMessage: null,
};

const RoleSlice = createSlice({
  name: "Role",
  initialState,
  reducers: {
    clearRoleMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createRole.pending, (state) => {
        state.loading = true;
      })
      .addCase(createRole.fulfilled, (state, action) => {
        state.loading = false;
        state.Role.push(action.payload);
        state.successMessage = "Role created successfully!";
      })
      .addCase(createRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllRole.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllRole.fulfilled, (state, action) => {
        state.loading = false;
        state.Role = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveRole.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveRole.fulfilled, (state, action) => {
        state.loading = false;
        state.activeRoleList = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.activeRoleList = [];
      })
      // GET BY ID
      .addCase(getRoleById.fulfilled, (state, action) => {
        state.singleRole = action.payload;
      })

      // UPDATE
      .addCase(updateRole.fulfilled, (state, action) => {
        state.loading = false;
        state.Role = state.Role.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "Role updated successfully!";
      })

      // DELETE
      .addCase(deleteRole.fulfilled, (state, action) => {
        state.Role = state.Role.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "Role deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedRole = action.payload;
        // Update that particular Role’s status
        state.Role = state.Role.map((src) =>
          src.id === updatedRole.id ? updatedRole : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearRoleMessage } = RoleSlice.actions;
export default RoleSlice.reducer;
