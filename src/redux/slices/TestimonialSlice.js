
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createTestimonial = createAsyncThunk(
  "Testimonial/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.postForm("/testimonial", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to create Testimonial"
      );
    }
  }
);

export const getAllTestimonial = createAsyncThunk(
  "Testimonial/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/testimonial");
      return res.data; // ✅ Returns array of Testimonial
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Testimonial"
      );
    }
  }
);
export const getAllActiveTestimonial = createAsyncThunk(
  "Testimonial/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/testimonial/active");
      return res.data; // ✅ Returns array of Testimonial
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Testimonial"
      );
    }
  }
);
export const getTestimonialById = createAsyncThunk(
  "Testimonial/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/testimonial/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Testimonial"
      );
    }
  }
);

export const updateTestimonial = createAsyncThunk(
  "Testimonial/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.putForm(`/testimonial/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update Testimonial"
      );
    }
  }
);

export const deleteTestimonial = createAsyncThunk(
  "Testimonial/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/testimonial/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete Testimonial"
      );
    }
  }
);


// ✅ Toggle Testimonial Status
export const toggleStatus = createAsyncThunk(
  "Testimonial/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/testimonial/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle Testimonial status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: Testimonial
const initialState = {
  Testimonial: [], // ✅ use this consistently everywhere
  ActiveTestimonial: [],
  singleTestimonial: null,
  loading: false,
  error: null,
  successMessage: null,
};

const TestimonialSlice = createSlice({
  name: "Testimonial",
  initialState,
  reducers: {
    clearTestimonialMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createTestimonial.pending, (state) => {
        state.loading = true;
      })
      .addCase(createTestimonial.fulfilled, (state, action) => {
        state.loading = false;
        state.Testimonial.push(action.payload);
        state.successMessage = "Testimonial created successfully!";
      })
      .addCase(createTestimonial.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllTestimonial.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllTestimonial.fulfilled, (state, action) => {
        state.loading = false;
        state.Testimonial = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllTestimonial.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveTestimonial.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveTestimonial.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveTestimonial = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveTestimonial.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveTestimonial = [];
      })
      // GET BY ID
      .addCase(getTestimonialById.fulfilled, (state, action) => {
        state.singleTestimonial = action.payload;
      })

      // UPDATE
      .addCase(updateTestimonial.fulfilled, (state, action) => {
        state.loading = false;
        state.Testimonial = state.Testimonial.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "Testimonial updated successfully!";
      })

      // DELETE
      .addCase(deleteTestimonial.fulfilled, (state, action) => {
        state.Testimonial = state.Testimonial.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "Testimonial deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedTestimonial = action.payload;
        // Update that particular Testimonial’s status
        state.Testimonial = state.Testimonial.map((src) =>
          src.id === updatedTestimonial.id ? updatedTestimonial : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearTestimonialMessage } = TestimonialSlice.actions;
export default TestimonialSlice.reducer;
