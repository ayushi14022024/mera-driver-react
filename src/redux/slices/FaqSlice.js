
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createFaq = createAsyncThunk(
  "Faq/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/faq", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create Faq"
      );
    }
  }
);

export const getAllFaq = createAsyncThunk(
  "Faq/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/faq");
      return res.data; // ✅ Returns array of Faq
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Faq"
      );
    }
  }
);
export const getAllActiveFaq = createAsyncThunk(
  "Faq/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/faq/active");
      return res.data; // ✅ Returns array of Faq
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Faq"
      );
    }
  }
);
export const getFaqById = createAsyncThunk(
  "Faq/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/faq/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Faq"
      );
    }
  }
);

export const updateFaq = createAsyncThunk(
  "Faq/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/faq/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update Faq"
      );
    }
  }
);

export const deleteFaq = createAsyncThunk(
  "Faq/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/faq/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete Faq"
      );
    }
  }
);


// ✅ Toggle Faq Status
export const toggleStatus = createAsyncThunk(
  "Faq/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/faq/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle Faq status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: Faq
const initialState = {
  Faq: [], // ✅ use this consistently everywhere
  ActiveFaq: [],
  singleFaq: null,
  loading: false,
  error: null,
  successMessage: null,
};

const FaqSlice = createSlice({
  name: "Faq",
  initialState,
  reducers: {
    clearFaqMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createFaq.pending, (state) => {
        state.loading = true;
      })
      .addCase(createFaq.fulfilled, (state, action) => {
        state.loading = false;
        state.Faq.push(action.payload);
        state.successMessage = "Faq created successfully!";
      })
      .addCase(createFaq.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllFaq.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllFaq.fulfilled, (state, action) => {
        state.loading = false;
        state.Faq = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllFaq.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET BY ID
      .addCase(getFaqById.fulfilled, (state, action) => {
        state.singleFaq = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveFaq.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveFaq.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveFaq = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveFaq.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveFaq = [];
      })
   
      // UPDATE
      .addCase(updateFaq.fulfilled, (state, action) => {
        state.loading = false;
        state.Faq = state.Faq.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "Faq updated successfully!";
      })

      // DELETE
      .addCase(deleteFaq.fulfilled, (state, action) => {
        state.Faq = state.Faq.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "Faq deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedFaq = action.payload;
        // Update that particular Faq’s status
        state.Faq = state.Faq.map((src) =>
          src.id === updatedFaq.id ? updatedFaq : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFaqMessage } = FaqSlice.actions;
export default FaqSlice.reducer;
