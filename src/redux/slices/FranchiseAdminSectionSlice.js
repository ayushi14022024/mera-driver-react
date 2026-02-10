
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createFranchiseAdminSectionInfo = createAsyncThunk(
  "FranchiseAdminSectionInfo/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.postForm("/franchiseadminsec", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create FranchiseAdminSectionInfo"
      );
    }
  }
);

export const getAllFranchiseAdminSectionInfo = createAsyncThunk(
  "FranchiseAdminSectionInfo/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/franchiseadminsec");
      return res.data; // ✅ Returns array of FranchiseAdminSectionInfo
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseAdminSectionInfo"
      );
    }
  }
);
export const getAllActiveFranchiseAdminSectionInfo = createAsyncThunk(
  "FranchiseAdminSectionInfo/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/franchiseadminsec/active");
      return res.data; // ✅ Returns array of FranchiseAdminSectionInfo
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseAdminSectionInfo"
      );
    }
  }
);
export const getAllActiveFranchiseAdminSectionInfoByBankId = createAsyncThunk(
  "FranchiseAdminSectionInfo/getAllActiveByIds",
  async ({ franchisebankinfoId}, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/franchiseadminsec/getbyids`,
         {
          params: {
            franchisebankinfoId
          }
        }
      );
      return res.data; // ✅ Returns array of FranchiseAdminSectionInfo
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseAdminSectionInfo"
      );
    }
  }
);
export const getFranchiseAdminSectionInfoById = createAsyncThunk(
  "FranchiseAdminSectionInfo/getById",
  async (id, { rejectWithValue }) => {
    try {
   
      const res = await axiosInstance.get(`/franchiseadminsec/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseAdminSectionInfo"
      );
    }
  }
);

export const updateFranchiseAdminSectionInfo = createAsyncThunk(
  "FranchiseAdminSectionInfo/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.putForm(`/franchiseadminsec/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update FranchiseAdminSectionInfo"
      );
    }
  }
);

export const deleteFranchiseAdminSectionInfo = createAsyncThunk(
  "FranchiseAdminSectionInfo/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/franchiseadminsec/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete FranchiseAdminSectionInfo"
      );
    }
  }
);

// ✅ Toggle FranchiseAdminSectionInfo Status
export const toggleStatus = createAsyncThunk(
  "FranchiseAdminSectionInfo/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/franchiseadminsec/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle FranchiseAdminSectionInfo status"
      );
    }
  }
);

// ✅ Initial State — use ONE array key: FranchiseAdminSectionInfo
const initialState = {
  FranchiseAdminSectionInfo: [], // ✅ use this consistently everywhere
    ActiveFranchiseAdminSectionInfo: [], 
      ActiveFranchiseAdminSectionInfoByIds: [], 
  singleFranchiseAdminSectionInfo: null,
  loading: false,
  error: null,
  successMessage: null,
};

const FranchiseAdminSectionInfoSlice = createSlice({
  name: "FranchiseAdminSectionInfo",
  initialState,
  reducers: {
    clearFranchiseAdminSectionInfoMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createFranchiseAdminSectionInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(createFranchiseAdminSectionInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseAdminSectionInfo.push(action.payload);
        state.successMessage = "FranchiseAdminSectionInfo created successfully!";
      })
      .addCase(createFranchiseAdminSectionInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllFranchiseAdminSectionInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllFranchiseAdminSectionInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseAdminSectionInfo = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllFranchiseAdminSectionInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveFranchiseAdminSectionInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveFranchiseAdminSectionInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveFranchiseAdminSectionInfo = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveFranchiseAdminSectionInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveFranchiseAdminSectionInfo = [];
      })

        // GET ALL Active By Service Id
      .addCase(getAllActiveFranchiseAdminSectionInfoByBankId.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveFranchiseAdminSectionInfoByBankId.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveFranchiseAdminSectionInfoByIds = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveFranchiseAdminSectionInfoByBankId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
          state.ActiveFranchiseAdminSectionInfoByIds = [];
      })
      // GET BY ID
      .addCase(getFranchiseAdminSectionInfoById.fulfilled, (state, action) => {
        state.singleFranchiseAdminSectionInfo = action.payload;
      })

      // UPDATE
      .addCase(updateFranchiseAdminSectionInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseAdminSectionInfo = state.FranchiseAdminSectionInfo.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "FranchiseAdminSectionInfo updated successfully!";
      })

      // DELETE
      .addCase(deleteFranchiseAdminSectionInfo.fulfilled, (state, action) => {
        state.FranchiseAdminSectionInfo = state.FranchiseAdminSectionInfo.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "FranchiseAdminSectionInfo deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedFranchiseAdminSectionInfo = action.payload;
        // Update that particular FranchiseAdminSectionInfo’s status
        state.FranchiseAdminSectionInfo = state.FranchiseAdminSectionInfo.map((src) =>
          src.id === updatedFranchiseAdminSectionInfo.id ? updatedFranchiseAdminSectionInfo : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFranchiseAdminSectionInfoMessage } = FranchiseAdminSectionInfoSlice.actions;
export default FranchiseAdminSectionInfoSlice.reducer;
