
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createFranchiseBankInfo = createAsyncThunk(
  "FranchiseBankInfo/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/franchisebankinfo", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create FranchiseBankInfo"
      );
    }
  }
);

export const getAllFranchiseBankInfo = createAsyncThunk(
  "FranchiseBankInfo/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/franchisebankinfo");
      return res.data; // ✅ Returns array of FranchiseBankInfo
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseBankInfo"
      );
    }
  }
);

export const getAllActiveFranchiseBankInfoByContactId = createAsyncThunk(
  "FranchiseBankInfo/getAllActiveByIds",
  async ({ franchisecontactinfoId}, { rejectWithValue }) => {
    try {
       const res = await axiosInstance.get(
        `/franchisebankinfo/getbyids`,
        {
          params: {
            franchisecontactinfoId
          }
        }
      );

      return res.data; // ✅ Returns array of FranchiseBankInfo
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseBankInfo"
      );
    }
  }
);
export const getFranchiseBankInfoById = createAsyncThunk(
  "FranchiseBankInfo/getById",
  async (id, { rejectWithValue }) => {
    try {
    
      const res = await axiosInstance.get(`/franchisebankinfo/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseBankInfo"
      );
    }
  }
);

export const updateFranchiseBankInfo = createAsyncThunk(
  "FranchiseBankInfo/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/franchisebankinfo/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update FranchiseBankInfo"
      );
    }
  }
);

export const deleteFranchiseBankInfo = createAsyncThunk(
  "FranchiseBankInfo/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/franchisebankinfo/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete FranchiseBankInfo"
      );
    }
  }
);

// ✅ Toggle FranchiseBankInfo Status
export const toggleStatus = createAsyncThunk(
  "FranchiseBankInfo/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/franchisebankinfo/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle FranchiseBankInfo status"
      );
    }
  }
);

// ✅ Initial State — use ONE array key: FranchiseBankInfo
const initialState = {
  FranchiseBankInfo: [], // ✅ use this consistently everywhere
      ActiveFranchiseBankInfoByIds: [], 
  singleFranchiseBankInfo: null,
  loading: false,
  error: null,
  successMessage: null,
};

const FranchiseBankInfoSlice = createSlice({
  name: "FranchiseBankInfo",
  initialState,
  reducers: {
    clearFranchiseBankInfoMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createFranchiseBankInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(createFranchiseBankInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseBankInfo.push(action.payload);
        state.successMessage = "FranchiseBankInfo created successfully!";
      })
      .addCase(createFranchiseBankInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllFranchiseBankInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllFranchiseBankInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseBankInfo = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllFranchiseBankInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

        // GET ALL Active By Contact Id
      .addCase(getAllActiveFranchiseBankInfoByContactId.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveFranchiseBankInfoByContactId.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveFranchiseBankInfoByIds = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveFranchiseBankInfoByContactId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
          state.ActiveFranchiseBankInfoByIds = [];
      })
      // GET BY ID
      .addCase(getFranchiseBankInfoById.fulfilled, (state, action) => {
        state.singleFranchiseBankInfo = action.payload;
      })

      // UPDATE
      .addCase(updateFranchiseBankInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseBankInfo = state.FranchiseBankInfo.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "FranchiseBankInfo updated successfully!";
      })

      // DELETE
      .addCase(deleteFranchiseBankInfo.fulfilled, (state, action) => {
        state.FranchiseBankInfo = state.FranchiseBankInfo.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "FranchiseBankInfo deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedFranchiseBankInfo = action.payload;
        // Update that particular FranchiseBankInfo’s status
        state.FranchiseBankInfo = state.FranchiseBankInfo.map((src) =>
          src.id === updatedFranchiseBankInfo.id ? updatedFranchiseBankInfo : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFranchiseBankInfoMessage } = FranchiseBankInfoSlice.actions;
export default FranchiseBankInfoSlice.reducer;
