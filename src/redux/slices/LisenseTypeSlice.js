
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createLisenseType = createAsyncThunk(
  "lisensetype/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/licencetype", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create LisenseType"
      );
    }
  }
);

export const getAllLisenseType = createAsyncThunk(
  "lisensetype/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/licencetype");
      return res.data; // ✅ Returns array of LisenseType
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch LisenseType"
      );
    }
  }
);
export const getAllActiveLisenseType = createAsyncThunk(
  "lisensetype/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/licencetype/active");
      return res.data; // ✅ Returns array of LisenseType
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch LisenseType"
      );
    }
  }
);
export const getLisenseTypeById = createAsyncThunk(
  "lisensetype/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/licencetype/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch LisenseType"
      );
    }
  }
);

export const updateLisenseType = createAsyncThunk(
  "lisensetype/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/licencetype/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update LisenseType"
      );
    }
  }
);

export const deleteLisenseType = createAsyncThunk(
  "lisensetype/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/licencetype/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete LisenseType"
      );
    }
  }
);


// ✅ Toggle LisenseType Status
export const toggleStatus = createAsyncThunk(
  "lisensetype/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/licencetype/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle LisenseType status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: LisenseType
const initialState = {
  LisenseType: [], // ✅ use this consistently everywhere
   ActiveLisenseType: [],
  singleLisenseType: null,
  loading: false,
  error: null,
  successMessage: null,
};

const LisenseTypeSlice = createSlice({
  name: "LisenseType",
  initialState,
  reducers: {
    clearLisenseTypeMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createLisenseType.pending, (state) => {
        state.loading = true;
      })
      .addCase(createLisenseType.fulfilled, (state, action) => {
        state.loading = false;
        state.LisenseType.push(action.payload);
        state.successMessage = "LisenseType created successfully!";
      })
      .addCase(createLisenseType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllLisenseType.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllLisenseType.fulfilled, (state, action) => {
        state.loading = false;
        state.LisenseType = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllLisenseType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveLisenseType.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveLisenseType.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveLisenseType = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveLisenseType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveLisenseType = [];
      })
      // GET BY ID
      .addCase(getLisenseTypeById.fulfilled, (state, action) => {
        state.singleLisenseType = action.payload;
      })

      // UPDATE
      .addCase(updateLisenseType.fulfilled, (state, action) => {
        state.loading = false;
        state.LisenseType = state.LisenseType.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "LisenseType updated successfully!";
      })

      // DELETE
      .addCase(deleteLisenseType.fulfilled, (state, action) => {
        state.LisenseType = state.LisenseType.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "LisenseType deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedLisenseType = action.payload;
        // Update that particular LisenseType’s status
        state.LisenseType = state.LisenseType.map((src) =>
          src.id === updatedLisenseType.id ? updatedLisenseType : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearLisenseTypeMessage } = LisenseTypeSlice.actions;
export default LisenseTypeSlice.reducer;
