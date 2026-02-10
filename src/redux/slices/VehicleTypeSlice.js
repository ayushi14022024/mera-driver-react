
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createVehicleType = createAsyncThunk(
  "vehicletype/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/vehicletype", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create VehicleType"
      );
    }
  }
);

export const getAllVehicleType = createAsyncThunk(
  "vehicletype/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/vehicletype");
      return res.data; // ✅ Returns array of VehicleType
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch VehicleType"
      );
    }
  }
);
export const getAllActiveVehicleType = createAsyncThunk(
  "vehicletype/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/vehicletype/active");
      return res.data; // ✅ Returns array of VehicleType
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch VehicleType"
      );
    }
  }
);
export const getVehicleTypeById = createAsyncThunk(
  "vehicletype/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/vehicletype/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch VehicleType"
      );
    }
  }
);

export const updateVehicleType = createAsyncThunk(
  "vehicletype/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/vehicletype/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update VehicleType"
      );
    }
  }
);

export const deleteVehicleType = createAsyncThunk(
  "vehicletype/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/vehicletype/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete VehicleType"
      );
    }
  }
);


// ✅ Toggle VehicleType Status
export const toggleStatus = createAsyncThunk(
  "vehicletype/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/vehicletype/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle VehicleType status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: VehicleType
const initialState = {
  VehicleType: [], // ✅ use this consistently everywhere
  ActiveVehicleType:[],
  singleVehicleType: null,
  loading: false,
  error: null,
  successMessage: null,
};

const VehicleTypeSlice = createSlice({
  name: "VehicleType",
  initialState,
  reducers: {
    clearVehicleTypeMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createVehicleType.pending, (state) => {
        state.loading = true;
      })
      .addCase(createVehicleType.fulfilled, (state, action) => {
        state.loading = false;
        state.VehicleType.push(action.payload);
        state.successMessage = "VehicleType created successfully!";
      })
      .addCase(createVehicleType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllVehicleType.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllVehicleType.fulfilled, (state, action) => {
        state.loading = false;
        state.VehicleType = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllVehicleType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveVehicleType.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveVehicleType.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveVehicleType = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveVehicleType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveVehicleType = [];
      })
      // GET BY ID
      .addCase(getVehicleTypeById.fulfilled, (state, action) => {
        state.singleVehicleType = action.payload;
      })

      // UPDATE
      .addCase(updateVehicleType.fulfilled, (state, action) => {
        state.loading = false;
        state.VehicleType = state.VehicleType.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "VehicleType updated successfully!";
      })

      // DELETE
      .addCase(deleteVehicleType.fulfilled, (state, action) => {
        state.VehicleType = state.VehicleType.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "VehicleType deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedVehicleType = action.payload;
        // Update that particular VehicleType’s status
        state.VehicleType = state.VehicleType.map((src) =>
          src.id === updatedVehicleType.id ? updatedVehicleType : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearVehicleTypeMessage } = VehicleTypeSlice.actions;
export default VehicleTypeSlice.reducer;
