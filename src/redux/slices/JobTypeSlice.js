
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createJobType = createAsyncThunk(
  "jobtype/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/jobtype", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create JobType"
      );
    }
  }
);

export const getAllJobType = createAsyncThunk(
  "jobtype/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/jobtype");
      return res.data; // ✅ Returns array of JobType
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch JobType"
      );
    }
  }
);
export const getAllActiveJobType = createAsyncThunk(
  "jobtype/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/jobtype/active");
      return res.data; // ✅ Returns array of JobType
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch JobType"
      );
    }
  }
);
export const getJobTypeById = createAsyncThunk(
  "jobtype/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/jobtype/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch JobType"
      );
    }
  }
);

export const updateJobType = createAsyncThunk(
  "jobtype/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/jobtype/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update JobType"
      );
    }
  }
);

export const deleteJobType = createAsyncThunk(
  "jobtype/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/jobtype/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete JobType"
      );
    }
  }
);


// ✅ Toggle JobType Status
export const toggleStatus = createAsyncThunk(
  "jobtype/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/jobtype/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle JobType status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: JobType
const initialState = {
  JobType: [], // ✅ use this consistently everywhere
    ActiveJobType: [],
  singleJobType: null,
  loading: false,
  error: null,
  successMessage: null,
};

const JobTypeSlice = createSlice({
  name: "JobType",
  initialState,
  reducers: {
    clearJobTypeMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createJobType.pending, (state) => {
        state.loading = true;
      })
      .addCase(createJobType.fulfilled, (state, action) => {
        state.loading = false;
        state.JobType.push(action.payload);
        state.successMessage = "JobType created successfully!";
      })
      .addCase(createJobType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllJobType.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllJobType.fulfilled, (state, action) => {
        state.loading = false;
        state.JobType = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllJobType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveJobType.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveJobType.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveJobType = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveJobType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveJobType = [];
      })
      // GET BY ID
      .addCase(getJobTypeById.fulfilled, (state, action) => {
        state.singleJobType = action.payload;
      })

      // UPDATE
      .addCase(updateJobType.fulfilled, (state, action) => {
        state.loading = false;
        state.JobType = state.JobType.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "JobType updated successfully!";
      })

      // DELETE
      .addCase(deleteJobType.fulfilled, (state, action) => {
        state.JobType = state.JobType.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "JobType deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedJobType = action.payload;
        // Update that particular JobType’s status
        state.JobType = state.JobType.map((src) =>
          src.id === updatedJobType.id ? updatedJobType : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearJobTypeMessage } = JobTypeSlice.actions;
export default JobTypeSlice.reducer;
