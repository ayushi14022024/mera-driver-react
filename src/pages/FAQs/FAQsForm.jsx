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
  createFaq,
  getFaqById,
  updateFaq,
} from "../../redux/slices/FaqSlice.js"; // ✅ make sure you have this slice

const FaqForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); // ✅ Edit mode if ID exists
   const [errors, setErrors] = useState({});
  const { singleFaq, loading } = useSelector(
    (state) => state.FaqSlice
  );

  const [FaqData, setFaqData] = useState({
   qustion : "",
     answer : "",
    status: "active",
  });

  // ✅ Fetch Faq data when editing
  useEffect(() => {
    if (id) {
      dispatch(getFaqById(id)).then(res=>{
        console.log(res);
        
      });
    }
  }, [id, dispatch]);


  useEffect(() => {
    if (id && singleFaq && Object.keys(singleFaq).length > 0) {
      setFaqData({
        qustion: singleFaq.qustion || "",
         answer: singleFaq.answer || "",
        status: singleFaq.status || "active",
      });
    }
  }, [id, singleFaq]);

 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFaqData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
  const newErr = {};


  if (!FaqData.qustion.trim())
    newErr.qustion = "⚠️ Please enter the Qustion";

   if (!FaqData.answer.trim())
    newErr.answer = "⚠️ Please enter the Answer";
 

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};
  const handleSubmit = (e) => {
    e.preventDefault();
   if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    if (id) {
      // 🔄 Update
      dispatch(updateFaq({ id, formData: FaqData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Faq updated successfully!");
          navigate("/faqs-list");
        })
        .catch((err) => toast.error(err));
    } else {
      // ➕ Create
      dispatch(createFaq(FaqData))
        .unwrap()
        .then(() => {
          toast.success("✅ Faq added successfully!");
          navigate("/faqs-list");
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
            {id ? "✏️ Edit Faq" : "➕ Add Faq"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Faq Question"
              name="qustion"
              value={FaqData.qustion}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
               error={!!errors.qustion}
              helperText={errors.qustion}
            />

 <TextField
  fullWidth
  label="FAQ Answer"
  name="answer"
  value={FaqData.answer}
  onChange={handleChange}
  margin="normal"
  multiline
  minRows={4}        // ✅ shows 4 lines initially
  maxRows={10}       // ✅ allows expansion up to 10 lines
  variant="outlined"
        sx={ textFieldStyles}
         error={!!errors.answer}
              helperText={errors.answer}
/>

            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={FaqData.status}
              onChange={handleChange}
              margin="normal"
                    sx={ ButtonFieldStyles}
              required
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>

            <Stack
              direction="row"
              spacing={2}
              justifyContent="space-between"
              mt={3}
            >
              <Button
                variant="outlined"
                color="primary"
                onClick={() => navigate("/faqs-list")}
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

export default FaqForm;
