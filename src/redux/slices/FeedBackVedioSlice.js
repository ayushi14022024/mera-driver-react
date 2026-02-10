
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createFeedBackVedio = createAsyncThunk(
  "FeedBackVedio/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/feedbackvedio", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create FeedBackVedio"
      );
    }
  }
);

export const getAllFeedBackVedio = createAsyncThunk(
  "FeedBackVedio/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/feedbackvedio");
      return res.data.data; // ✅ Returns array of FeedBackVedio
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FeedBackVedio"
      );
    }
  }
);
export const getAllActiveFeedBackVedio = createAsyncThunk(
  "FeedBackVedio/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/feedbackvedio/active");
      return res.data.data; // ✅ Returns array of FeedBackVedio
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FeedBackVedio"
      );
    }
  }
);
export const getFeedBackVedioById = createAsyncThunk(
  "FeedBackVedio/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/feedbackvedio/${id}`);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch FeedBackVedio"
      );
    }
  }
);

export const updateFeedBackVedio = createAsyncThunk(
  "FeedBackVedio/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/feedbackvedio/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update FeedBackVedio"
      );
    }
  }
);

export const deleteFeedBackVedio = createAsyncThunk(
  "FeedBackVedio/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/feedbackvedio/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete FeedBackVedio"
      );
    }
  }
);


// ✅ Toggle FeedBackVedio Status
export const toggleStatus = createAsyncThunk(
  "FeedBackVedio/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/feedbackvedio/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle FeedBackVedio status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: FeedBackVedio
const initialState = {
  FeedBackVedio: [], // ✅ use this consistently everywhere
  ActiveFeedBackVedio: [], 
  singleFeedBackVedio: null,
  loading: false,
  error: null,
  successMessage: null,
};

const FeedBackVedioSlice = createSlice({
  name: "FeedBackVedio",
  initialState,
  reducers: {
    clearFeedBackVedioMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createFeedBackVedio.pending, (state) => {
        state.loading = true;
      })
      .addCase(createFeedBackVedio.fulfilled, (state, action) => {
        state.loading = false;
        state.FeedBackVedio.push(action.payload);
        state.successMessage = "FeedBackVedio created successfully!";
      })
      .addCase(createFeedBackVedio.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllFeedBackVedio.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllFeedBackVedio.fulfilled, (state, action) => {
        state.loading = false;
        state.FeedBackVedio = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllFeedBackVedio.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveFeedBackVedio.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveFeedBackVedio.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveFeedBackVedio = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveFeedBackVedio.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveFeedBackVedio = [];
      })
      // GET BY ID
      .addCase(getFeedBackVedioById.fulfilled, (state, action) => {
        state.singleFeedBackVedio = action.payload;
      })

      // UPDATE
      .addCase(updateFeedBackVedio.fulfilled, (state, action) => {
        state.loading = false;
        state.FeedBackVedio = state.FeedBackVedio.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "FeedBackVedio updated successfully!";
      })

      // DELETE
      .addCase(deleteFeedBackVedio.fulfilled, (state, action) => {
        state.FeedBackVedio = state.FeedBackVedio.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "FeedBackVedio deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedFeedBackVedio = action.payload;
        // Update that particular FeedBackVedio’s status
        state.FeedBackVedio = state.FeedBackVedio.map((src) =>
          src.id === updatedFeedBackVedio.id ? updatedFeedBackVedio : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFeedBackVedioMessage } = FeedBackVedioSlice.actions;
export default FeedBackVedioSlice.reducer;
