
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createPermission = createAsyncThunk(
  "Permission/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/permission", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create Permission"
      );
    }
  }
);

export const getAllPermission = createAsyncThunk(
  "Permission/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/permission");
      return res.data; // ✅ Returns array of Permission
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Permission"
      );
    }
  }
);
export const getAllActivePermission = createAsyncThunk(
  "Permission/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/permission/active");
      return res.data; // ✅ Returns array of Permission
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Permission"
      );
    }
  }
);
export const getPermissionById = createAsyncThunk(
  "Permission/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/permission/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Permission"
      );
    }
  }
);

export const updatePermission = createAsyncThunk(
  "Permission/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/permission/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update Permission"
      );
    }
  }
);

export const deletePermission = createAsyncThunk(
  "Permission/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/permission/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete Permission"
      );
    }
  }
);


// ✅ Toggle Permission Status
export const toggleStatus = createAsyncThunk(
  "Permission/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/permission/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle Permission status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: Permission
const initialState = {
  Permission: [],
    activePermissionList: [],
  singlePermission: null,
  loading: false,
  error: null,
  successMessage: null,
};

const PermissionSlice = createSlice({
  name: "Permission",
  initialState,
  reducers: {
    clearPermissionMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createPermission.pending, (state) => {
        state.loading = true;
      })
      .addCase(createPermission.fulfilled, (state, action) => {
        state.loading = false;
        state.Permission.push(action.payload);
        state.successMessage = "Permission created successfully!";
      })
      .addCase(createPermission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllPermission.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllPermission.fulfilled, (state, action) => {
        state.loading = false;
        state.Permission = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllPermission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActivePermission.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActivePermission.fulfilled, (state, action) => {
        state.loading = false;
        state.activePermissionList = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActivePermission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.activePermissionList = [];
      })
      // GET BY ID
      .addCase(getPermissionById.fulfilled, (state, action) => {
        state.singlePermission = action.payload;
      })

      // UPDATE
      .addCase(updatePermission.fulfilled, (state, action) => {
        state.loading = false;
        state.Permission = state.Permission.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "Permission updated successfully!";
      })

      // DELETE
      .addCase(deletePermission.fulfilled, (state, action) => {
        state.Permission = state.Permission.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "Permission deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedPermission = action.payload;
        // Update that particular Permission’s status
        state.Permission = state.Permission.map((src) =>
          src.id === updatedPermission.id ? updatedPermission : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearPermissionMessage } = PermissionSlice.actions;
export default PermissionSlice.reducer;
