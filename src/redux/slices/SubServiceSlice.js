
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createSubService = createAsyncThunk(
  "SubService/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/subservice", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create SubService"
      );
    }
  }
);

export const getAllSubService = createAsyncThunk(
  "SubService/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/subservice");
      return res.data; // ✅ Returns array of SubService
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch SubService"
      );
    }
  }
);

export const getAllActiveSubService = createAsyncThunk(
  "SubService/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/subservice/active");
      return res.data; // ✅ Returns array of SubService
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch SubService"
      );
    }
  }
);

export const getAllActiveSubServiceByServiceId = createAsyncThunk(
  "SubService/getAllActiveByIds",
  async (serviceId, { rejectWithValue }) => {
    try {
     const res = await axiosInstance.get(`/subservice/getbyids`,
         {
          params: {
            serviceId
          }
        }
      );


      return res.data; // ✅ Returns array of SubService
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch SubService"
      );
    }
  }
);
export const getSubServiceById = createAsyncThunk(
  "SubService/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/subservice/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch SubService"
      );
    }
  }
);

export const updateSubService = createAsyncThunk(
  "SubService/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/subservice/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update SubService"
      );
    }
  }
);

export const deleteSubService = createAsyncThunk(
  "SubService/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/subservice/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete SubService"
      );
    }
  }
);


// ✅ Toggle SubService Status
export const toggleStatus = createAsyncThunk(
  "SubService/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/subservice/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle SubService status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: SubService
const initialState = {
  SubService: [], // ✅ use this consistently everywhere
   ActiveSubService: [],
    ActiveSubServiceByIds: [],
  singleSubService: null,
  loading: false,
  error: null,
  successMessage: null,
};

const SubServiceSlice = createSlice({
  name: "SubService",
  initialState,
  reducers: {
    clearSubServiceMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createSubService.pending, (state) => {
        state.loading = true;
      })
      .addCase(createSubService.fulfilled, (state, action) => {
        state.loading = false;
        state.SubService.push(action.payload);
        state.successMessage = "SubService created successfully!";
      })
      .addCase(createSubService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllSubService.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllSubService.fulfilled, (state, action) => {
        state.loading = false;
        state.SubService = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllSubService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveSubService.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveSubService.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveSubService = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveSubService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveSubService = [];
      })
      // GET ALL Active By Service Id
            .addCase(getAllActiveSubServiceByServiceId.pending, (state) => {
              state.loading = true;
            })
            .addCase(getAllActiveSubServiceByServiceId.fulfilled, (state, action) => {
              state.loading = false;
              state.ActiveSubServiceByIds = Array.isArray(action.payload)
                ? action.payload
                : [];
            })
            .addCase(getAllActiveSubServiceByServiceId.rejected, (state, action) => {
              state.loading = false;
              state.error = action.payload;
              state.ActiveSubServiceByIds = [];
            })
      // GET BY ID
      .addCase(getSubServiceById.fulfilled, (state, action) => {
        state.singleSubService = action.payload;
      })

      // UPDATE
      .addCase(updateSubService.fulfilled, (state, action) => {
        state.loading = false;
        state.SubService = state.SubService.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "SubService updated successfully!";
      })

      // DELETE
      .addCase(deleteSubService.fulfilled, (state, action) => {
        state.SubService = state.SubService.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "SubService deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedSubService = action.payload;
        // Update that particular SubService’s status
        state.SubService = state.SubService.map((src) =>
          src.id === updatedSubService.id ? updatedSubService : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSubServiceMessage } = SubServiceSlice.actions;
export default SubServiceSlice.reducer;
