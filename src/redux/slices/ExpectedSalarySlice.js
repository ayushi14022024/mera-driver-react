
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createExpectedSalary = createAsyncThunk(
  "ExpectedSalary/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/expectedsalary", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create ExpectedSalary"
      );
    }
  }
);

export const getAllExpectedSalary = createAsyncThunk(
  "ExpectedSalary/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/expectedsalary");
      return res.data; // ✅ Returns array of ExpectedSalary
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch ExpectedSalary"
      );
    }
  }
);
export const getAllActiveExpectedSalary = createAsyncThunk(
  "ExpectedSalary/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/expectedsalary/active");
      return res.data; // ✅ Returns array of ExpectedSalary
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch ExpectedSalary"
      );
    }
  }
);
export const getExpectedSalaryById = createAsyncThunk(
  "ExpectedSalary/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/expectedsalary/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch ExpectedSalary"
      );
    }
  }
);

export const updateExpectedSalary = createAsyncThunk(
  "ExpectedSalary/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/expectedsalary/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update ExpectedSalary"
      );
    }
  }
);

export const deleteExpectedSalary = createAsyncThunk(
  "ExpectedSalary/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/expectedsalary/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete ExpectedSalary"
      );
    }
  }
);


// ✅ Toggle ExpectedSalary Status
export const toggleStatus = createAsyncThunk(
  "ExpectedSalary/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/expectedsalary/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle ExpectedSalary status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: ExpectedSalary
const initialState = {
  ExpectedSalary: [], // ✅ use this consistently everywhere
    ActiveExpectedSalary: [],
  singleExpectedSalary: null,
  loading: false,
  error: null,
  successMessage: null,
};

const ExpectedSalarySlice = createSlice({
  name: "ExpectedSalary",
  initialState,
  reducers: {
    clearExpectedSalaryMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createExpectedSalary.pending, (state) => {
        state.loading = true;
      })
      .addCase(createExpectedSalary.fulfilled, (state, action) => {
        state.loading = false;
        state.ExpectedSalary.push(action.payload);
        state.successMessage = "ExpectedSalary created successfully!";
      })
      .addCase(createExpectedSalary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllExpectedSalary.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllExpectedSalary.fulfilled, (state, action) => {
        state.loading = false;
        state.ExpectedSalary = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllExpectedSalary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveExpectedSalary.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveExpectedSalary.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveExpectedSalary = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveExpectedSalary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveExpectedSalary = [];
      })
      // GET BY ID
      .addCase(getExpectedSalaryById.fulfilled, (state, action) => {
        state.singleExpectedSalary = action.payload;
      })

      // UPDATE
      .addCase(updateExpectedSalary.fulfilled, (state, action) => {
        state.loading = false;
        state.ExpectedSalary = state.ExpectedSalary.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "ExpectedSalary updated successfully!";
      })

      // DELETE
      .addCase(deleteExpectedSalary.fulfilled, (state, action) => {
        state.ExpectedSalary = state.ExpectedSalary.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "ExpectedSalary deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedExpectedSalary = action.payload;
        // Update that particular ExpectedSalary’s status
        state.ExpectedSalary = state.ExpectedSalary.map((src) =>
          src.id === updatedExpectedSalary.id ? updatedExpectedSalary : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearExpectedSalaryMessage } = ExpectedSalarySlice.actions;
export default ExpectedSalarySlice.reducer;
