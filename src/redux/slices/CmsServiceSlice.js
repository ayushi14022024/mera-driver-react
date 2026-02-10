// CmsServiceSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";
import { LogIn } from "lucide-react";

export const createCmsService = createAsyncThunk(
  "CmsService/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.postForm("/cmsservice", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create CmsService"
      );
    }
  }
);

export const getAllCmsService = createAsyncThunk(
  "CmsService/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/cmsservice");
      return  res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch CmsService"
      );
    }
  }
);

export const getAllActiveCmsService = createAsyncThunk(
  "CmsService/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/cmsservice/active");
      return res.data; // should be an array
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch active CmsService"
      );
    }
  }
);

export const getCmsServiceById = createAsyncThunk(
  "CmsService/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/cmsservice/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch CmsService"
      );
    }
  }
);

export const updateCmsService = createAsyncThunk(
  "CmsService/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.putForm(`/cmsservice/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update CmsService"
      );
    }
  }
);

export const deleteCmsService = createAsyncThunk(
  "CmsService/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/cmsservice/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete CmsService"
      );
    }
  }
);

export const toggleStatus = createAsyncThunk(
  "CmsService/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/cmsservice/status/${data.id}`, data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle CmsService status"
      );
    }
  }
);

const initialState = {
  CmsService: [],
  activeCmsServiceList: [],
  singleCmsService: null,
  loading: false,
  error: null,
  successMessage: null,
};

const CmsServiceSlice = createSlice({
  name: "CmsService",
  initialState,
  reducers: {
    clearCmsServiceMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ✅ Create
      .addCase(createCmsService.pending, (state) => {
        state.loading = true;
      })
      .addCase(createCmsService.fulfilled, (state, action) => {
        state.loading = false;
        state.CmsService.push(action.payload);
        state.successMessage = "CmsService created successfully!";
      })
      .addCase(createCmsService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ✅ Get All
      .addCase(getAllCmsService.fulfilled, (state, action) => {
        state.CmsService = Array.isArray(action.payload) ? action.payload : [];
      })

      // ✅ Get All Active
      .addCase(getAllActiveCmsService.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveCmsService.fulfilled, (state, action) => {
        state.loading = false;
        state.activeCmsServiceList = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveCmsService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.activeCmsServiceList = [];
      })

      // ✅ Get By ID
      .addCase(getCmsServiceById.fulfilled, (state, action) => {
        state.singleCmsService = action.payload;
      })

      // ✅ Update
      .addCase(updateCmsService.fulfilled, (state, action) => {
        state.CmsService = state.CmsService.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
      })

      // ✅ Delete
      .addCase(deleteCmsService.fulfilled, (state, action) => {
        state.CmsService = state.CmsService.filter((src) => src.id !== action.payload);
      })

      // ✅ Toggle Status
      .addCase(toggleStatus.fulfilled, (state, action) => {
        const updatedCmsService = action.payload;
        state.CmsService = state.CmsService.map((src) =>
          src.id === updatedCmsService.id ? updatedCmsService : src
        );
      });
  },
});

export const { clearCmsServiceMessage } = CmsServiceSlice.actions;
export default CmsServiceSlice.reducer;
