
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createSource = createAsyncThunk(
  "source/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/sources", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create source"
      );
    }
  }
);

export const getAllSource = createAsyncThunk(
  "source/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/sources");
      return res.data; // ✅ Returns array of sources
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch sources"
      );
    }
  }
);
export const getAllActiveSource = createAsyncThunk(
  "source/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/sources/active");
      return res.data; // ✅ Returns array of sources
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch sources"
      );
    }
  }
);
export const getSourceById = createAsyncThunk(
  "source/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/sources/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch source"
      );
    }
  }
);

export const updateSource = createAsyncThunk(
  "source/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/sources/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update source"
      );
    }
  }
);

export const deleteSource = createAsyncThunk(
  "source/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/sources/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete source"
      );
    }
  }
);


// ✅ Toggle Source Status
export const toggleStatus = createAsyncThunk(
  "source/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/sources/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle source status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: sources
const initialState = {
  sources: [], // ✅ use this consistently everywhere
   ActiveSources: [],
  singleSource: null,
  loading: false,
  error: null,
  successMessage: null,
};

const sourceSlice = createSlice({
  name: "source",
  initialState,
  reducers: {
    clearSourceMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createSource.pending, (state) => {
        state.loading = true;
      })
      .addCase(createSource.fulfilled, (state, action) => {
        state.loading = false;
        state.sources.push(action.payload);
        state.successMessage = "Source created successfully!";
      })
      .addCase(createSource.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllSource.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllSource.fulfilled, (state, action) => {
        state.loading = false;
        state.sources = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllSource.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveSource.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveSource.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveSources = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveSource.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveSources = [];
      })
      // GET BY ID
      .addCase(getSourceById.fulfilled, (state, action) => {
        state.singleSource = action.payload;
      })

      // UPDATE
      .addCase(updateSource.fulfilled, (state, action) => {
        state.loading = false;
        state.sources = state.sources.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "Source updated successfully!";
      })

      // DELETE
      .addCase(deleteSource.fulfilled, (state, action) => {
        state.sources = state.sources.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "Source deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedSource = action.payload;
        // Update that particular source’s status
        state.sources = state.sources.map((src) =>
          src.id === updatedSource.id ? updatedSource : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSourceMessage } = sourceSlice.actions;
export default sourceSlice.reducer;
