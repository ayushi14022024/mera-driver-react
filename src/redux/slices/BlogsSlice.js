
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createBlogs = createAsyncThunk(
  "Blogs/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.postForm("/blogs", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create Blogs"
      );
    }
  }
);

export const getAllBlogs = createAsyncThunk(
  "Blogs/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/blogs");
      return res.data; // ✅ Returns array of Blogs
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Blogs"
      );
    }
  }
);
export const getAllActiveBlogs = createAsyncThunk(
  "Blogs/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/blogs/active");
      return res.data; // ✅ Returns array of Blogs
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Blogs"
      );
    }
  }
);
export const getBlogsById = createAsyncThunk(
  "Blogs/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/blogs/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Blogs"
      );
    }
  }
);

export const updateBlogs = createAsyncThunk(
  "Blogs/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.putForm(`/blogs/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update Blogs"
      );
    }
  }
);

export const deleteBlogs = createAsyncThunk(
  "Blogs/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/blogs/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete Blogs"
      );
    }
  }
);


// ✅ Toggle Blogs Status
export const toggleStatus = createAsyncThunk(
  "Blogs/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/blogs/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle Blogs status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: Blogs
const initialState = {
  Blogs: [], // ✅ use this consistently everywhere
    ActiveBlogs: [],
  singleBlogs: null,
  loading: false,
  error: null,
  successMessage: null,
};

const BlogsSlice = createSlice({
  name: "Blogs",
  initialState,
  reducers: {
    clearBlogsMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createBlogs.pending, (state) => {
        state.loading = true;
      })
      .addCase(createBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.Blogs.push(action.payload);
        state.successMessage = "Blogs created successfully!";
      })
      .addCase(createBlogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllBlogs.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.Blogs = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllBlogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveBlogs.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveBlogs = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveBlogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveBlogs = [];
      })

      // GET BY ID
      .addCase(getBlogsById.fulfilled, (state, action) => {
        state.singleBlogs = action.payload;
      })

      // UPDATE
      .addCase(updateBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.Blogs = state.Blogs.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "Blogs updated successfully!";
      })

      // DELETE
      .addCase(deleteBlogs.fulfilled, (state, action) => {
        state.Blogs = state.Blogs.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "Blogs deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedBlogs = action.payload;
        // Update that particular Blogs’s status
        state.Blogs = state.Blogs.map((src) =>
          src.id === updatedBlogs.id ? updatedBlogs : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearBlogsMessage } = BlogsSlice.actions;
export default BlogsSlice.reducer;
