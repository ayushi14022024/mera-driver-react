
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createClient = createAsyncThunk(
  "Client/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.postForm("/client", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create Client"
      );
    }
  }
);

export const getAllClient = createAsyncThunk(
  "Client/getAll",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/client", {
        params: filters
      });
      return res.data; // ✅ Returns array of Client
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Client"
      );
    }
  }
);

export const getAllActiveClient = createAsyncThunk(
  "Client/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/client/active");
      return res.data; // ✅ Returns array of Client
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Client"
      );
    }
  }
);

export const getClientById = createAsyncThunk(
  "Client/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/client/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Client"
      );
    }
  }
);

export const updateClient = createAsyncThunk(
  "Client/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.putForm(`/client/${id}`, formData);
       return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update Client"
      );
    }
  }
);

export const deleteClient = createAsyncThunk(
  "Client/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/client/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete Client"
      );
    }
  }
);


// ✅ Toggle Client Status
export const toggleStatus = createAsyncThunk(
  "Client/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/client/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle Client status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: Client
const initialState = {
  ClientList: [], // ✅ use this consistently everywhere
   ActiveClient: [],
    ActiveClientByIds: [],
  singleClient: null,
  loading: false,
  error: null,
  successMessage: null,
};

const ClientSlice = createSlice({
  name: "Client",
  initialState,
  reducers: {
    clearClientMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createClient.pending, (state) => {
        state.loading = true;
      })
      .addCase(createClient.fulfilled, (state, action) => {
        state.loading = false;
        state.ClientList.push(action.payload);
        state.successMessage = "Client created successfully!";
      })
      .addCase(createClient.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllClient.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllClient.fulfilled, (state, action) => {
        state.loading = false;
        state.ClientList = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllClient.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveClient.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveClient.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveClient = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveClient.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveClient = [];
      })
     
      // GET BY ID
      .addCase(getClientById.fulfilled, (state, action) => {
        state.singleClient = action.payload;
      })

      // UPDATE
      .addCase(updateClient.fulfilled, (state, action) => {
        state.loading = false;
        state.ClientList = state.ClientList.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "Client updated successfully!";
      })

      // DELETE
      .addCase(deleteClient.fulfilled, (state, action) => {
        state.ClientList = state.ClientList.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "Client deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedClient = action.payload;
        // Update that particular Client’s status
        state.ClientList = state.ClientList.map((src) =>
          src.id === updatedClient.id ? updatedClient : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearClientMessage } = ClientSlice.actions;
export default ClientSlice.reducer;
