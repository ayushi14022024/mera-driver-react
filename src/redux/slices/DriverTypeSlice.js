
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createDriverType = createAsyncThunk(
  "drivertype/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/drivertype", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create DriverType"
      );
    }
  }
);

export const getAllDriverType = createAsyncThunk(
  "drivertype/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/drivertype");
      return res.data; // ✅ Returns array of DriverType
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch DriverType"
      );
    }
  }
);
export const getAllActiveDriverType = createAsyncThunk(
  "drivertype/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/drivertype/active");
      return res.data; // ✅ Returns array of DriverType
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch DriverType"
      );
    }
  }
);
export const getDriverTypeById = createAsyncThunk(
  "drivertype/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/drivertype/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch DriverType"
      );
    }
  }
);

export const updateDriverType = createAsyncThunk(
  "drivertype/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/drivertype/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update DriverType"
      );
    }
  }
);

export const deleteDriverType = createAsyncThunk(
  "drivertype/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/drivertype/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete DriverType"
      );
    }
  }
);


// ✅ Toggle DriverType Status
export const toggleStatus = createAsyncThunk(
  "drivertype/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/drivertype/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle DriverType status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: DriverType
const initialState = {
  DriverType: [],
    ActiveDriverType: [],
  singleDriverType: null,
  loading: false,
  error: null,
  successMessage: null,
};

const DriverTypeSlice = createSlice({
  name: "DriverType",
  initialState,
  reducers: {
    clearDriverTypeMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createDriverType.pending, (state) => {
        state.loading = true;
      })
      .addCase(createDriverType.fulfilled, (state, action) => {
        state.loading = false;
        state.DriverType.push(action.payload);
        state.successMessage = "DriverType created successfully!";
      })
      .addCase(createDriverType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllDriverType.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllDriverType.fulfilled, (state, action) => {
        state.loading = false;
        state.DriverType = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllDriverType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveDriverType.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveDriverType.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveDriverType = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveDriverType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveDriverType = [];
      })
      // GET BY ID
      .addCase(getDriverTypeById.fulfilled, (state, action) => {
        state.singleDriverType = action.payload;
      })

      // UPDATE
      .addCase(updateDriverType.fulfilled, (state, action) => {
        state.loading = false;
        state.DriverType = state.DriverType.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "DriverType updated successfully!";
      })

      // DELETE
      .addCase(deleteDriverType.fulfilled, (state, action) => {
        state.DriverType = state.DriverType.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "DriverType deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedDriverType = action.payload;
        // Update that particular DriverType’s status
        state.DriverType = state.DriverType.map((src) =>
          src.id === updatedDriverType.id ? updatedDriverType : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearDriverTypeMessage } = DriverTypeSlice.actions;
export default DriverTypeSlice.reducer;
