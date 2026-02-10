import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";
 
// ✅ Create / Save Driver Step
export const createDriver = createAsyncThunk(
  "driver/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/driver/save", formData, {
 
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        // timeout: 30000, // 30 seconds
        // withCredentials: true
      });
 
      return res.data;
    } catch (error) {
      console.error('Driver creation error:', error);
 
      // Enhanced error handling
      let errorMessage = "Failed to save driver";
 
      if (error.code === 'ECONNABORTED') {
        errorMessage = "Request timeout - Please try again";
      } else if (error.response?.data) {
        errorMessage = error.response.data.error || error.response.data.message || errorMessage;
      } else if (error.request) {
        errorMessage = "No response from server - Check if backend is running";
      } else {
        errorMessage = error.message || errorMessage;
      }
 
      return rejectWithValue(errorMessage);
    }
  }
);
 
// ✅ Update Driver Step
export const updateDriver = createAsyncThunk(
  "driver/update",
  async ({ driverId, formData }, { rejectWithValue }) => {
    try {


      // Always append driverId to FormData
      formData.append("driverId", driverId);

      const res = await axiosInstance.put(
        `/driver/update`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          },
          withCredentials: true,
          timeout: 30000
        }
      );

      return res.data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        "Failed to update driver"
      );
    }
  }
);

// ✅ Get Driver by ID
export const getDriverById = createAsyncThunk(
  "driver/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/driver/${id}`, {
        withCredentials: true,
        timeout: 30000
      });
     return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Failed to fetch driver"
      );
    }
  }
);
 
export const getAllDrivers = createAsyncThunk(
  "driver/getAll",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/driver`, {
        params: filters
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Failed to fetch drivers"
      );
    }
  }
);

export const getAllActiveDrivers = createAsyncThunk(
  "driver/getAllactive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/driver/active`); 
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Failed to fetch drivers"
      );
    }
  }
);

export const deleteDriver = createAsyncThunk(
  "driver/delete",
  async (driverId, { rejectWithValue }) => {  
    try {
      const res = await axiosInstance.delete(`/driver/${driverId}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Failed to delete driver"
      );
    }
  }
);
 
export const bulkUploadDrivers = createAsyncThunk(
  "driver/bulkUpload",
  async (driversData, { rejectWithValue }) => {
    try {
      // Expecting driversData = array of driver objects
      const res = await axiosInstance.post(`/driver/bulk-upload`, {
        drivers: driversData,
      });
     return res.data;
    } catch (error) {
      console.error("Bulk upload error:", error);
      return rejectWithValue(
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Failed to upload drivers"
      );
    }
  }
);
 
export const toggleStatus = createAsyncThunk(
  "driver/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
       const res = await axiosInstance.put(`/driver/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to toggle driver status"
      );
    }
  }
);
const driverSlice = createSlice({
  name: "driver",
  initialState: {
    driver: null,          // single driver details
    driverList: [],        // list of all drivers
    ActiveDriverList:[],
    driverId: null,
    loading: false,
    error: null,
    success: null,
    bulkUploadResult: null, // ✅ store bulk upload response
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = null;
    },
    setDriverId: (state, action) => {
      state.driverId = action.payload;
    },
    resetDriver: (state) => {
      state.driver = null;
      state.driverId = null;
      state.loading = false;
      state.error = null;
      state.success = null;
      state.bulkUploadResult = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createDriver.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(createDriver.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message || "Driver created successfully";
        state.driverId = action.payload.driverId;
        state.driver = action.payload;
        state.error = null;
      })
      .addCase(createDriver.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = null;
      })
      .addCase(updateDriver.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDriver.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message || "Driver updated successfully";
        state.error = null;
      })
      .addCase(updateDriver.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      /* --- GET BY ID --- */
      .addCase(getDriverById.pending, (state) => {
        state.loading = true;
      })
      .addCase(getDriverById.fulfilled, (state, action) => {
        state.loading = false;
        state.driver = action.payload;
      })
      .addCase(getDriverById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
 
      /* --- GET ALL DRIVERS --- */
      .addCase(getAllDrivers.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllDrivers.fulfilled, (state, action) => {
        state.loading = false;
        state.driverList = action.payload; // array of drivers
      })
      .addCase(getAllDrivers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

        /* --- GET ALL Active DRIVERS --- */
      .addCase(getAllActiveDrivers.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveDrivers.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveDriverList = action.payload; // array of drivers
      })
      .addCase(getAllActiveDrivers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(bulkUploadDrivers.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(bulkUploadDrivers.fulfilled, (state, action) => {
        state.loading = false;
        state.bulkUploadResult = action.payload;
        state.success = null;
          // action.payload.message || "Bulk upload completed successfully";
      })
      .addCase(bulkUploadDrivers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteDriver.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(deleteDriver.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message || "Driver deleted successfully";
      })
      .addCase(deleteDriver.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
 
});
 
export const { clearError, clearSuccess, setDriverId, resetDriver } = driverSlice.actions;
export default driverSlice.reducer;