
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createFranchiseContactInfo = createAsyncThunk(
  "FranchiseContactInfo/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/franchisecontactinfo", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create FranchiseContactInfo"
      );
    }
  }
);

export const getAllFranchiseContactInfo = createAsyncThunk(
  "FranchiseContactInfo/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/franchisecontactinfo");
      return res.data; // ✅ Returns array of FranchiseContactInfo
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseContactInfo"
      );
    }
  }
);

export const getAllActiveFranchiseContactInfoByComponyId = createAsyncThunk(
  "FranchiseContactInfo/getAllActiveByIds",
  async ({ franchisecomponyinfoId, countryId, stateId }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(
        `/franchisecontactinfo/getbyids`,
        {
          params: {
            franchisecomponyinfoId,
            countryId,
            stateId
          }
        }
      );

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Franchise Contact Info"
      );
    }
  }
);

export const getFranchiseContactInfoById = createAsyncThunk(
  "FranchiseContactInfo/getById",
  async (id, { rejectWithValue }) => {
    try {
 
      const res = await axiosInstance.get(`/franchisecontactinfo/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FranchiseContactInfo"
      );
    }
  }
);

export const updateFranchiseContactInfo = createAsyncThunk(
  "FranchiseContactInfo/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/franchisecontactinfo/${id}`, formData);
      return res.data.data;
    } catch (error) {
      console.log(error);
      
      return rejectWithValue(
        error.response?.data?.message || "Failed to update FranchiseContactInfo"
      );
    }
  }
);

export const deleteFranchiseContactInfo = createAsyncThunk(
  "FranchiseContactInfo/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/franchisecontactinfo/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete FranchiseContactInfo"
      );
    }
  }
);

// ✅ Toggle FranchiseContactInfo Status
export const toggleStatus = createAsyncThunk(
  "FranchiseContactInfo/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/franchisecontactinfo/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle FranchiseContactInfo status"
      );
    }
  }
);

// ✅ Initial State — use ONE array key: FranchiseContactInfo
const initialState = {
  FranchiseContactInfo: [], // ✅ use this consistently everywhere
      ActiveFranchiseContactInfoByIds: [], 
  singleFranchiseContactInfo: null,
  loading: false,
  error: null,
  successMessage: null,
};

const FranchiseContactInfoSlice = createSlice({
  name: "FranchiseContactInfo",
  initialState,
  reducers: {
    clearFranchiseContactInfoMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createFranchiseContactInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(createFranchiseContactInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseContactInfo.push(action.payload);
        state.successMessage = "FranchiseContactInfo created successfully!";
      })
      .addCase(createFranchiseContactInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllFranchiseContactInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllFranchiseContactInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseContactInfo = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllFranchiseContactInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

        // GET ALL Active By Compony Id
      .addCase(getAllActiveFranchiseContactInfoByComponyId.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveFranchiseContactInfoByComponyId.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveFranchiseContactInfoByIds = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveFranchiseContactInfoByComponyId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
          state.ActiveFranchiseContactInfoByIds = [];
      })
      // GET BY ID
      .addCase(getFranchiseContactInfoById.fulfilled, (state, action) => {
        state.singleFranchiseContactInfo = action.payload;
      })

      // UPDATE
      .addCase(updateFranchiseContactInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.FranchiseContactInfo = state.FranchiseContactInfo.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "FranchiseContactInfo updated successfully!";
      })

      // DELETE
      .addCase(deleteFranchiseContactInfo.fulfilled, (state, action) => {
        state.FranchiseContactInfo = state.FranchiseContactInfo.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "FranchiseContactInfo deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedFranchiseContactInfo = action.payload;
        // Update that particular FranchiseContactInfo’s status
        state.FranchiseContactInfo = state.FranchiseContactInfo.map((src) =>
          src.id === updatedFranchiseContactInfo.id ? updatedFranchiseContactInfo : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFranchiseContactInfoMessage } = FranchiseContactInfoSlice.actions;
export default FranchiseContactInfoSlice.reducer;
