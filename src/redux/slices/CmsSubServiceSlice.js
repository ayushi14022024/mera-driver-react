
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createCmsSubService = createAsyncThunk(
  "CmsSubService/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.postForm("/cmssubservice", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create CmsSubService"
      );
    }
  }
);

export const getAllCmsSubService = createAsyncThunk(
  "CmsSubService/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/cmssubservice");
      return res.data; // ✅ Returns array of CmsSubService
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch CmsSubService"
      );
    }
  }
);
export const getAllActiveCmsSubService = createAsyncThunk(
  "CmsSubService/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/cmssubservice/active");
      return res.data; // ✅ Returns array of CmsSubService
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch CmsSubService"
      );
    }
  }
);
export const getAllActiveCmsSubServiceByServiceId = createAsyncThunk(
  "CmsSubService/getAllActiveByIds",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/cmssubservice/getbyids/${id}`);
      return res.data; // ✅ Returns array of CmsSubService
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch CmsSubService"
      );
    }
  }
);
export const getCmsSubServiceById = createAsyncThunk(
  "CmsSubService/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/cmssubservice/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch CmsSubService"
      );
    }
  }
);

export const updateCmsSubService = createAsyncThunk(
  "CmsSubService/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.putForm(`/cmssubservice/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update CmsSubService"
      );
    }
  }
);

export const deleteCmsSubService = createAsyncThunk(
  "CmsSubService/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/cmssubservice/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete CmsSubService"
      );
    }
  }
);

// ✅ Toggle CmsSubService Status
export const toggleStatus = createAsyncThunk(
  "CmsSubService/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/cmssubservice/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle CmsSubService status"
      );
    }
  }
);

// ✅ Initial State — use ONE array key: CmsSubService
const initialState = {
  CmsSubService: [], // ✅ use this consistently everywhere
    ActiveCmsSubService: [], 
      ActiveCmsSubServiceByIds: [], 
  singleCmsSubService: null,
  loading: false,
  error: null,
  successMessage: null,
};

const CmsSubServiceSlice = createSlice({
  name: "CmsSubService",
  initialState,
  reducers: {
    clearCmsSubServiceMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createCmsSubService.pending, (state) => {
        state.loading = true;
      })
      .addCase(createCmsSubService.fulfilled, (state, action) => {
        state.loading = false;
        state.CmsSubService.push(action.payload);
        state.successMessage = "CmsSubService created successfully!";
      })
      .addCase(createCmsSubService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllCmsSubService.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllCmsSubService.fulfilled, (state, action) => {
        state.loading = false;
        state.CmsSubService = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllCmsSubService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveCmsSubService.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveCmsSubService.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveCmsSubService = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveCmsSubService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveCmsSubService = [];
      })

        // GET ALL Active By Service Id
      .addCase(getAllActiveCmsSubServiceByServiceId.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveCmsSubServiceByServiceId.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveCmsSubServiceByIds = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveCmsSubServiceByServiceId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
          state.ActiveCmsSubServiceByIds = [];
      })
      // GET BY ID
      .addCase(getCmsSubServiceById.fulfilled, (state, action) => {
        state.singleCmsSubService = action.payload;
      })

      // UPDATE
      .addCase(updateCmsSubService.fulfilled, (state, action) => {
        state.loading = false;
        state.CmsSubService = state.CmsSubService.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "CmsSubService updated successfully!";
      })

      // DELETE
      .addCase(deleteCmsSubService.fulfilled, (state, action) => {
        state.CmsSubService = state.CmsSubService.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "CmsSubService deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedCmsSubService = action.payload;
        // Update that particular CmsSubService’s status
        state.CmsSubService = state.CmsSubService.map((src) =>
          src.id === updatedCmsSubService.id ? updatedCmsSubService : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCmsSubServiceMessage } = CmsSubServiceSlice.actions;
export default CmsSubServiceSlice.reducer;
