// ServiceSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createService = createAsyncThunk(
  "Service/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/service", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create Service"
      );
    }
  }
);

export const getAllService = createAsyncThunk(
  "Service/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/service");
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Service"
      );
    }
  }
);

export const getAllActiveService = createAsyncThunk(
  "Service/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/service/active");
      return res.data; // should be an array
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch active Service"
      );
    }
  }
);

export const getServiceById = createAsyncThunk(
  "Service/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/service/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Service"
      );
    }
  }
);

export const updateService = createAsyncThunk(
  "Service/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/service/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update Service"
      );
    }
  }
);

export const deleteService = createAsyncThunk(
  "Service/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/service/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete Service"
      );
    }
  }
);

export const toggleStatus = createAsyncThunk(
  "Service/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/service/status/${data.id}`, data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle Service status"
      );
    }
  }
);

const initialState = {
  Service: [],
  activeServiceList: [],
  singleService: null,
  loading: false,
  error: null,
  successMessage: null,
};

const ServiceSlice = createSlice({
  name: "Service",
  initialState,
  reducers: {
    clearServiceMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ✅ Create
      .addCase(createService.pending, (state) => {
        state.loading = true;
      })
      .addCase(createService.fulfilled, (state, action) => {
        state.loading = false;
        state.Service.push(action.payload);
        state.successMessage = "Service created successfully!";
      })
      .addCase(createService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ✅ Get All
      .addCase(getAllService.fulfilled, (state, action) => {
        state.Service = Array.isArray(action.payload) ? action.payload : [];
      })

      // ✅ Get All Active
      .addCase(getAllActiveService.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveService.fulfilled, (state, action) => {
        state.loading = false;
        state.activeServiceList = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.activeServiceList = [];
      })

      // ✅ Get By ID
      .addCase(getServiceById.fulfilled, (state, action) => {
        state.singleService = action.payload;
      })

      // ✅ Update
      .addCase(updateService.fulfilled, (state, action) => {
        state.Service = state.Service.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
      })

      // ✅ Delete
      .addCase(deleteService.fulfilled, (state, action) => {
        state.Service = state.Service.filter((src) => src.id !== action.payload);
      })

      // ✅ Toggle Status
      .addCase(toggleStatus.fulfilled, (state, action) => {
        const updatedService = action.payload;
        state.Service = state.Service.map((src) =>
          src.id === updatedService.id ? updatedService : src
        );
      });
  },
});

export const { clearServiceMessage } = ServiceSlice.actions;
export default ServiceSlice.reducer;
