
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createDocumentType = createAsyncThunk(
  "DocumentType/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/documenttype", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create DocumentType"
      );
    }
  }
);

export const getAllDocumentType = createAsyncThunk(
  "DocumentType/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/documenttype");
      return res.data; // ✅ Returns array of DocumentType
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch DocumentType"
      );
    }
  }
);
export const getAllActiveDocumentType = createAsyncThunk(
  "DocumentType/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/documenttype/active");
      return res.data; // ✅ Returns array of DocumentType
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch DocumentType"
      );
    }
  }
);
export const getDocumentTypeById = createAsyncThunk(
  "DocumentType/getById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      
      const res = await axiosInstance.get(`/documenttype/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch DocumentType"
      );
    }
  }
);

export const updateDocumentType = createAsyncThunk(
  "DocumentType/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/documenttype/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update DocumentType"
      );
    }
  }
);

export const deleteDocumentType = createAsyncThunk(
  "DocumentType/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/documenttype/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete DocumentType"
      );
    }
  }
);


// ✅ Toggle DocumentType Status
export const toggleStatus = createAsyncThunk(
  "DocumentType/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/documenttype/status/${data.id}`,data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle DocumentType status"
      );
    }
  }
);



// ✅ Initial State — use ONE array key: DocumentType
const initialState = {
  DocumentType: [], // ✅ use this consistently everywhere
  ActiveDocumentType:[],
  singleDocumentType: null,
  loading: false,
  error: null,
  successMessage: null,
};

const DocumentTypeSlice = createSlice({
  name: "DocumentType",
  initialState,
  reducers: {
    clearDocumentTypeMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createDocumentType.pending, (state) => {
        state.loading = true;
      })
      .addCase(createDocumentType.fulfilled, (state, action) => {
        state.loading = false;
        state.DocumentType.push(action.payload);
        state.successMessage = "DocumentType created successfully!";
      })
      .addCase(createDocumentType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
      .addCase(getAllDocumentType.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllDocumentType.fulfilled, (state, action) => {
        state.loading = false;
        state.DocumentType = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllDocumentType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
// GET ALL Active
      .addCase(getAllActiveDocumentType.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveDocumentType.fulfilled, (state, action) => {
        state.loading = false;
        state.ActiveDocumentType = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveDocumentType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.ActiveDocumentType = [];
      })
      // GET BY ID
      .addCase(getDocumentTypeById.fulfilled, (state, action) => {
        state.singleDocumentType = action.payload;
      })

      // UPDATE
      .addCase(updateDocumentType.fulfilled, (state, action) => {
        state.loading = false;
        state.DocumentType = state.DocumentType.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
        state.successMessage = "DocumentType updated successfully!";
      })

      // DELETE
      .addCase(deleteDocumentType.fulfilled, (state, action) => {
        state.DocumentType = state.DocumentType.filter(
          (src) => src.id !== action.payload
        );
        state.successMessage = "DocumentType deleted successfully!";
      })

      // ✅ TOGGLE STATUS
      .addCase(toggleStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedDocumentType = action.payload;
        // Update that particular DocumentType’s status
        state.DocumentType = state.DocumentType.map((src) =>
          src.id === updatedDocumentType.id ? updatedDocumentType : src
        );
        state.successMessage = "Status toggled successfully!";
      })
      .addCase(toggleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearDocumentTypeMessage } = DocumentTypeSlice.actions;
export default DocumentTypeSlice.reducer;
