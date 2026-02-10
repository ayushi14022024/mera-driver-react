import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createFranchiseComponyInfo = createAsyncThunk(
  "FranchiseComponyInfo/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.postForm("/franchisecomponyinfo", formData);
      return res.data.data;
    } catch (error) {
        console.log(error);
      return rejectWithValue(
        error.response?.data?.message || "Failed to create FranchiseComponyInfo"
      );
    }
  }
);
export const getAllFranchiseComponyInfo = createAsyncThunk(
  "FranchiseComponyInfo/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/franchisecomponyinfo");
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseComponyInfo"
      );
    }
  }
);
export const getAllActiveFranchiseComponyInfo = createAsyncThunk(
  "FranchiseComponyInfo/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/franchisecomponyinfo/active");
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseComponyInfo"
      );
    }
  }
);
export const getAllFranchiseComponyByFilter = createAsyncThunk(
  "FranchiseComponyInfo/getAllByIds",
  async ({ adminuserId }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/franchisecomponyinfo/getbyids`, {
        params: { adminuserId }
      });

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to fetch franchise company info"
      );
    }
  }
);

export const getFranchiseComponyInfoById = createAsyncThunk(
  "FranchiseComponyInfo/getById",
  async (id, { rejectWithValue }) => {
    try {
   
      const res = await axiosInstance.get(`/franchisecomponyinfo/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseComponyInfo"
      );
    }
  }
);
export const updateFranchiseComponyInfo = createAsyncThunk(
  "FranchiseComponyInfo/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.putForm(`/franchisecomponyinfo/${id}`, formData);
      return res.data.data;
    } catch (error) {
      console.log(error);
      
      return rejectWithValue(
        error.response?.data?.message || "Failed to update FranchiseComponyInfo"
      );
    }
  }
);
export const deleteFranchiseComponyInfo = createAsyncThunk(
  "FranchiseComponyInfo/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/franchisecomponyinfo/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete FranchiseComponyInfo"
      );
    }
  }
);
export const toggleStatus = createAsyncThunk(
  "FranchiseComponyInfo/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/franchisecomponyinfo/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle FranchiseComponyInfo status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: FranchiseComponyInfo
const initialState = {
  FranchiseComponyInfo: [], // ✅ use this consistently everywhere
  ActiveFranchiseComponyInfo:[],
  AdminUserByIds:[],
  singleFranchiseComponyInfo: null,
  loading: false,
  error: null,
  successMessage: null,
};

const FranchiseComponyInfoSlice = createSlice({
  name: "FranchiseComponyInfo",
  initialState,
  reducers: {
    clearFranchiseComponyInfoMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createFranchiseComponyInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(createFranchiseComponyInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseComponyInfo.push(action.payload);
        state.successMessage = "FranchiseComponyInfo created successfully!";
      })
      .addCase(createFranchiseComponyInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllFranchiseComponyInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllFranchiseComponyInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseComponyInfo = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllFranchiseComponyInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveFranchiseComponyInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveFranchiseComponyInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveFranchiseComponyInfo = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveFranchiseComponyInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveFranchiseComponyInfo = [];
      })
      // GET BY ID
      .addCase(getFranchiseComponyInfoById.fulfilled, (state, action) => {
        state.singleFranchiseComponyInfo = action.payload;
      })
    // GET ALL By AdminUser Id
      .addCase(getAllFranchiseComponyByFilter.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllFranchiseComponyByFilter.fulfilled, (state, action) => {
        state.loading = false;
        state.AdminUserByIds = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllFranchiseComponyByFilter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
          state.AdminUserByIds = [];
      })
      // UPDATE
      .addCase(updateFranchiseComponyInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseComponyInfo = state.FranchiseComponyInfo.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "FranchiseComponyInfo updated successfully!";
      })

      // DELETE
      .addCase(deleteFranchiseComponyInfo.fulfilled, (state, action) => {
        state.FranchiseComponyInfo = state.FranchiseComponyInfo.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "FranchiseComponyInfo deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedFranchiseComponyInfo = action.payload;
        // Update that particular FranchiseComponyInfo’s status
        state.FranchiseComponyInfo = state.FranchiseComponyInfo.map((src) =>
          src.id === updatedFranchiseComponyInfo.id ? updatedFranchiseComponyInfo : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFranchiseComponyInfoMessage } = FranchiseComponyInfoSlice.actions;
export default FranchiseComponyInfoSlice.reducer;
