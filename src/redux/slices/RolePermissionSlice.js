
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createRolePermission = createAsyncThunk(
  "RolePermission/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/rolepermission", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
       error.response?.data?.message || "Failed to create RolePermission"
      );
    }
  }
);

export const getAllRolePermission = createAsyncThunk(
  "RolePermission/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/rolepermission");
      return res.data; // ✅ Returns array of RolePermission
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch RolePermission"
      );
    }
  }
);
export const getAllActiveRolePermission = createAsyncThunk(
  "RolePermission/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/rolepermission/active");
      return res.data; // ✅ Returns array of RolePermission
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch RolePermission"
      );
    }
  }
);

export const getAllActiveRolePermissionByFilters = createAsyncThunk(
  "RolePermission/getAllActiveByIds",
  async ({rolename}, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/rolepermission/getbyids`,
          {
          params: {
            rolename
          }
        }
      );
      return res.data; 
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch rolepermission"
      );
    }
  }
);

export const getRolePermissionById = createAsyncThunk(
  "RolePermission/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/rolepermission/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch RolePermission"
      );
    }
  }
);

export const updateRolePermission = createAsyncThunk(
  "RolePermission/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/rolepermission/${id}`, formData);
      return res.data.data;
    } catch (error) {
      console.log(error);
      
      return rejectWithValue(
      error.response?.data?.message || "Failed to update RolePermission"
      );
    }
  }
);

export const deleteRolePermission = createAsyncThunk(
  "RolePermission/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/rolepermission/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete RolePermission"
      );
    }
  }
);


// ✅ Toggle RolePermission Status
export const toggleStatus = createAsyncThunk(
  "RolePermission/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/rolepermission/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle RolePermission status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: RolePermission
const initialState = {
  RolePermission: [],
    activeRolePermissionList: [],
    activeRolePermissionListByIds: [],
  singleRolePermission: null,
  loading: false,
  error: null,
  successMessage: null,
};

const RolePermissionSlice = createSlice({
  name: "RolePermission",
  initialState,
  reducers: {
    clearRolePermissionMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createRolePermission.pending, (state) => {
        state.loading = true;
      })
      .addCase(createRolePermission.fulfilled, (state, action) => {
        state.loading = false;
        state.RolePermission.push(action.payload);
        state.successMessage = "RolePermission created successfully!";
      })
      .addCase(createRolePermission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
     
      .addCase(getAllRolePermission.fulfilled, (state, action) => {
        state.loading = false;
        state.RolePermission = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
     // ✅ Get All Active
          .addCase(getAllActiveRolePermission.pending, (state) => {
            state.loading = true;
          })
          .addCase(getAllActiveRolePermission.fulfilled, (state, action) => {
            state.loading = false;
            state.activeRolePermissionList = Array.isArray(action.payload)
              ? action.payload
              : [];
          })
          .addCase(getAllActiveRolePermission.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
            state.activeRolePermissionList = [];
          })
    
                // GET Active By Role & Permission Id
           .addCase(getAllActiveRolePermissionByFilters.pending, (state) => {
                  state.loading = true;
                })
                   .addCase(getAllActiveRolePermissionByFilters.fulfilled, (state, action) => {
                        state.loading = false;
                        state.activeRolePermissionListByIds = Array.isArray(action.payload)
                          ? action.payload
                          : [];
                      })
                      .addCase(getAllActiveRolePermissionByFilters.rejected, (state, action) => {
                        state.loading = false;
                        state.error = action.payload;
                        state.activeRolePermissionListByIds = [];
                      })
      // GET BY ID
      .addCase(getRolePermissionById.fulfilled, (state, action) => {
        state.singleRolePermission = action.payload;
      })

      // UPDATE
      .addCase(updateRolePermission.fulfilled, (state, action) => {
        state.loading = false;
        state.RolePermission = state.RolePermission.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "RolePermission updated successfully!";
      })

      // DELETE
      .addCase(deleteRolePermission.fulfilled, (state, action) => {
        state.RolePermission = state.RolePermission.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "RolePermission deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedRolePermission = action.payload;
        // Update that particular RolePermission’s status
        state.RolePermission = state.RolePermission.map((src) =>
          src.id === updatedRolePermission.id ? updatedRolePermission : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearRolePermissionMessage } = RolePermissionSlice.actions;
export default RolePermissionSlice.reducer;
