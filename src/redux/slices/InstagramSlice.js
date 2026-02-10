
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createInstagram = createAsyncThunk(
  "Instagram/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/instagram", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create Instagram"
      );
    }
  }
);

export const getAllInstagram = createAsyncThunk(
  "Instagram/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/instagram");
      return res.data.data; // ✅ Returns array of Instagram
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Instagram"
      );
    }
  }
);
export const getAllActiveInstagram = createAsyncThunk(
  "Instagram/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/instagram/active");
      return res.data.data; // ✅ Returns array of Instagram
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Instagram"
      );
    }
  }
);
export const getInstagramById = createAsyncThunk(
  "Instagram/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/instagram/${id}`);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Instagram"
      );
    }
  }
);

export const updateInstagram = createAsyncThunk(
  "Instagram/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/instagram/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update Instagram"
      );
    }
  }
);

export const deleteInstagram = createAsyncThunk(
  "Instagram/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/instagram/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete Instagram"
      );
    }
  }
);


// ✅ Toggle Instagram Status
export const toggleStatus = createAsyncThunk(
  "Instagram/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/instagram/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle Instagram status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: Instagram
const initialState = {
  Instagram: [], // ✅ use this consistently everywhere
  ActiveInstagram: [],
  singleInstagram: null,
  loading: false,
  error: null,
  successMessage: null,
};

const InstagramSlice = createSlice({
  name: "Instagram",
  initialState,
  reducers: {
    clearInstagramMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createInstagram.pending, (state) => {
        state.loading = true;
      })
      .addCase(createInstagram.fulfilled, (state, action) => {
        state.loading = false;
        state.Instagram.push(action.payload);
        state.successMessage = "Instagram created successfully!";
      })
      .addCase(createInstagram.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllInstagram.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllInstagram.fulfilled, (state, action) => {
        state.loading = false;
        state.Instagram = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllInstagram.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveInstagram.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveInstagram.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveInstagram = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveInstagram.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveInstagram = [];
      })
      // GET BY ID
      .addCase(getInstagramById.fulfilled, (state, action) => {
        state.singleInstagram = action.payload;
      })

      // UPDATE
      .addCase(updateInstagram.fulfilled, (state, action) => {
        state.loading = false;
        state.Instagram = state.Instagram.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "Instagram updated successfully!";
      })

      // DELETE
      .addCase(deleteInstagram.fulfilled, (state, action) => {
        state.Instagram = state.Instagram.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "Instagram deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedInstagram = action.payload;
        // Update that particular Instagram’s status
        state.Instagram = state.Instagram.map((src) =>
          src.id === updatedInstagram.id ? updatedInstagram : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearInstagramMessage } = InstagramSlice.actions;
export default InstagramSlice.reducer;
