
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const SaveRelocateDriver = createAsyncThunk(
  "RelocateDriver/save",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/relocatedriver", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
       error.response?.data?.message || "Failed to create RelocateDriver"
      );
    }
  }
);

export const getAllRelocateDriver = createAsyncThunk(
  "RelocateDriver/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/relocatedriver");
      return res.data; // ✅ Returns array of RelocateDriver
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch RelocateDriver"
      );
    }
  }
);


export const getAllRelocateDriverByFilters = createAsyncThunk(
  "State/getAllByIds",
  async ({driverId,adminUserId}, { rejectWithValue }) => {
    try {
      console.log(adminUserId);
      
      const res = await axiosInstance.get(`/relocatedriver/getbyids`,
          {
          params: {
            driverId,
            adminUserId
          }
        }
      );
      return res.data; 
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch relocatedriver"
      );
    }
  }
);

// ✅ Initial State — use ONE array key: RelocateDriver
const initialState = {
  RelocateDriver: [],
  RelocateDriverListByIds:[],
  loading: false,
  error: null,
  successMessage: null,
};

const RelocateDriverSlice = createSlice({
  name: "RelocateDriver",
  initialState,
  reducers: {
    clearRelocateDriverMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(SaveRelocateDriver.pending, (state) => {
        state.loading = true;
      })
      .addCase(SaveRelocateDriver.fulfilled, (state, action) => {
        state.loading = false;
        state.RelocateDriver.push(action.payload);
        state.successMessage = "RelocateDriver saved successfully!";
      })
      .addCase(SaveRelocateDriver.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
     
      .addCase(getAllRelocateDriver.fulfilled, (state, action) => {
        state.loading = false;
        state.RelocateDriver = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
            // GET All By AdminUser & Driver Id
               .addCase(getAllRelocateDriverByFilters.pending, (state) => {
                      state.loading = true;
                    })
                       .addCase(getAllRelocateDriverByFilters.fulfilled, (state, action) => {
                            state.loading = false;
                            state.RelocateDriverListByIds = Array.isArray(action.payload)
                              ? action.payload
                              : [];
                          })
                          .addCase(getAllRelocateDriverByFilters.rejected, (state, action) => {
                            state.loading = false;
                            state.error = action.payload;
                            state.RelocateDriverListByIds = [];
                          })

  },
});

export const { clearRelocateDriverMessage } = RelocateDriverSlice.actions;
export default RelocateDriverSlice.reducer;
