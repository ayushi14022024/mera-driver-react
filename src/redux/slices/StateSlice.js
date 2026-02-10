
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createState = createAsyncThunk(
  "State/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/state", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create State"
      );
    }
  }
);

export const getAllState = createAsyncThunk(
  "State/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/state");
      return res.data; // ✅ Returns array of State
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch State"
      );
    }
  }
);
export const getAllActiveState = createAsyncThunk(
  "State/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/state/active");
      return res.data; // ✅ Returns array of State
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch State"
      );
    }
  }
);
export const getAllActiveStateByCountryID = createAsyncThunk(
  "State/getAllActiveByIds",
  async ({countryId}, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/state/getbyids`,
         {
          params: {
            countryId
          }
        }
      );
      return res.data; 
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch State"
      );
    }
  }

);

export const getAllActiveStateByCountryIDForPermanentAddress = createAsyncThunk(
  "State/getAllActiveByIdsForPermanentAddress",
  async ({countryId}, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/state/getbyids`,
         {
          params: {
            countryId
          }
        }
      );
      return res.data; 
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch State"
      );
    }
  }

);


export const getStateById = createAsyncThunk(
  "State/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/state/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch State"
      );
    }
  }
);

export const updateState = createAsyncThunk(
  "State/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/state/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update State"
      );
    }
  }
);

export const deleteState = createAsyncThunk(
  "State/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/state/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete State"
      );
    }
  }
);


// ✅ Toggle State Status
export const toggleStatus = createAsyncThunk(
  "State/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/state/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle State status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: State
const initialState = {
  State: [], // ✅ use this consistently everywhere
    activeStateList: [],
      activeStateListByIds: [],
  permanentStateListByIds: [],
  singleState: null,
  loading: false,
  error: null,
  successMessage: null,
};

const StateSlice = createSlice({
  name: "State",
  initialState,
  reducers: {
    clearStateMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createState.pending, (state) => {
        state.loading = true;
      })
      .addCase(createState.fulfilled, (state, action) => {
        state.loading = false;
        state.State.push(action.payload);
        state.successMessage = "State created successfully!";
      })
      .addCase(createState.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllState.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllState.fulfilled, (state, action) => {
        state.loading = false;
        state.State = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllState.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET Active 
 .addCase(getAllActiveState.pending, (state) => {
        state.loading = true;
      })
         .addCase(getAllActiveState.fulfilled, (state, action) => {
              state.loading = false;
              state.activeStateList = Array.isArray(action.payload)
                ? action.payload
                : [];
            })
            .addCase(getAllActiveState.rejected, (state, action) => {
              state.loading = false;
              state.error = action.payload;
              state.activeStateList = [];
            })
       // GET Active By Country Id
 .addCase(getAllActiveStateByCountryID.pending, (state) => {
        state.loading = true;
      })
         .addCase(getAllActiveStateByCountryID.fulfilled, (state, action) => {
              state.loading = false;
              state.activeStateListByIds = Array.isArray(action.payload)
                ? action.payload
                : [];
            })
            .addCase(getAllActiveStateByCountryID.rejected, (state, action) => {
              state.loading = false;
              state.error = action.payload;
              state.activeStateListByIds = [];
            })


       // GET Active By Permanent Country Id
 .addCase(getAllActiveStateByCountryIDForPermanentAddress.pending, (state) => {
        state.loading = true;
      })
         .addCase(getAllActiveStateByCountryIDForPermanentAddress.fulfilled, (state, action) => {
              state.loading = false;
              state.permanentStateListByIds = Array.isArray(action.payload)
                ? action.payload
                : [];
            })
            .addCase(getAllActiveStateByCountryIDForPermanentAddress.rejected, (state, action) => {
              state.loading = false;
              state.error = action.payload;
              state.permanentStateListByIds = [];
            })

            
      // GET BY ID
      .addCase(getStateById.fulfilled, (state, action) => {
        state.singleState = action.payload;
      })

      // UPDATE
      .addCase(updateState.fulfilled, (state, action) => {
        state.loading = false;
        state.State = state.State.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "State updated successfully!";
      })

      // DELETE
      .addCase(deleteState.fulfilled, (state, action) => {
        state.State = state.State.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "State deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedState = action.payload;
        // Update that particular State’s status
        state.State = state.State.map((src) =>
          src.id === updatedState.id ? updatedState : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearStateMessage } = StateSlice.actions;
export default StateSlice.reducer;
