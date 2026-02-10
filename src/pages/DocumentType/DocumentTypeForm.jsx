
import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  Stack,
  MenuItem,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import {
  createDocumentType,
  getDocumentTypeById,
  updateDocumentType,
} from "../../redux/slices/DocumentTypeSlice.js"; // ✅ make sure you have this slice

const DocumentTypeForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
   const [errors, setErrors] = useState({});
  const { id } = useParams(); // ✅ Edit mode if ID exists

  const { singleDocumentType, loading } = useSelector(
    (state) => state.DocumentTypeSlice
  );

  const [DocumentTypeData, setDocumentTypeData] = useState({
   title: '',
    details: '',
  });

  // ✅ Fetch Document Type data when editing
  useEffect(() => {
    if (id) {
      dispatch(getDocumentTypeById(id)).then(res=>{
        console.log(res);
        
      });
    }
  }, [id, dispatch]);

  // ✅ Prefill when data is available
  useEffect(() => {
    if (id && singleDocumentType && Object.keys(singleDocumentType).length > 0) {
      setDocumentTypeData({
        title: singleDocumentType.title || "",
        details: singleDocumentType.details || "",
      });
    }
  }, [id, singleDocumentType]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setDocumentTypeData((prev) => ({ ...prev, [name]: value }));
  };


  const validateForm = () => {
  const newErr = {};

  const titleRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;

  if (!DocumentTypeData.title.trim())
    newErr.title = "⚠️ Please enter the Document Type title";
  else if (!titleRegex.test(DocumentTypeData.title))
    newErr.title = "⚠️ Title must be at least 3 characters (letters, numbers, . , ' - allowed)";

  if (!DocumentTypeData.details.trim())
    newErr.details = "⚠️ Details is required";
  else if (DocumentTypeData.details.length < 10)
    newErr.details = "⚠️ Details must be minimum 10 characters long";


  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};

  const handleSubmit = (e) => {
     e.preventDefault();
    if (!validateForm()) return toast.warn("⚠️ Please fix errors!");
   

    if (id) {
      // 🔄 Update
      dispatch(updateDocumentType({ id, formData: DocumentTypeData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Document Type updated successfully!");
          navigate("/document-type-list");
        })
        .catch((err) => toast.error(err));
    } else {
      // ➕ Create
      dispatch(createDocumentType(DocumentTypeData))
        .unwrap()
        .then(() => {
          toast.success("✅ Document Type added successfully!");
          navigate("/document-type-list");
        })
        .catch((err) => toast.error(err));
    }
  };
  const textFieldStyles = {
 
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    // height: 48,
  },
  "& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline": {
    borderRadius: "12px",
  },
};
const ButtonFieldStyles = {

    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
      "& fieldset": {
        borderRadius: "12px",
      },
      "&:hover fieldset": {
        borderRadius: "12px",
      },
      "&.Mui-focused fieldset": {
        borderRadius: "12px",
      },
    },
};
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        minHeight: "100vh",
        backgroundColor: "#f5f7fa",
        py: 6,
      }}
    >
      <ToastContainer position="top-right" autoClose={2000} />
      <Card sx={{ width: 450, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography
            variant="h5"
            sx={{ fontWeight: "bold", color: "#1976d2", mb: 3 }}
            align="center"
          >
            {id ? "✏️ Edit Document Type" : "➕ Add Document Type"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Document Type Title"
              name="title"
              value={DocumentTypeData.title}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
               error={!!errors.title}
              helperText={errors.title}
                    onInput={(e) => {
                      e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                    }}
            />

   <TextField
              fullWidth
              label="Details"
              name="details"
              value={DocumentTypeData.details}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
               error={!!errors.details}
              helperText={errors.details}
            />
            <Stack
              direction="row"
              spacing={2}
              justifyContent="space-between"
              mt={3}
            >
              <Button
                variant="outlined"
                color="primary"
                onClick={() => navigate("/document-type-list")}
                sx={{ width: "48%", textTransform: "none", borderRadius: 2 }}
              >
                Back
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading}
                sx={{ width: "48%", textTransform: "none", borderRadius: 2 }}
              >
                {id ? "Update" : "Save"}
              </Button>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default DocumentTypeForm;
