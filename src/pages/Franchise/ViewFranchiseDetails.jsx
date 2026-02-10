
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Grid,
  Stepper,
  Step,
  StepLabel,
  Button,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { useNavigate,useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getFranchiseComponyInfoById } from "../../redux/slices/FranchiseComponyInfoSlice";
import { getAllActiveFranchiseContactInfoByComponyId } from "../../redux/slices/FranchiseContactInfoSlice";
import { getAllActiveFranchiseBankInfoByContactId } from "../../redux/slices/FranchiseBankInfoSlice";
import { getAllActiveFranchiseAdminSectionInfoByBankId } from "../../redux/slices/FranchiseAdminSectionSlice";

function ViewFranchiseDetails() {
  const dispatch = useDispatch();
    const navigate = useNavigate();
  const { id } = useParams();
  const companyId = id;

  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    "Company Information",
    "Contact Information",
    "Bank Details",
    "Admin Section",
  ];

  const [companyData, setCompanyData] = useState({});
  const [contactData, setContactData] = useState({});
  const [bankData, setBankData] = useState({});
  const [adminData, setAdminData] = useState({});

  const [logoPreview, setLogoPreview] = useState(null);
  const [certificatePreview, setCertificatePreview] = useState(null);
  const [offerPreview, setOfferPreview] = useState(null);

  // ✅ Fetch data
  useEffect(() => {
    if (!companyId) return;

    dispatch(getFranchiseComponyInfoById(companyId)).then((res) => {
      const company = res?.payload;
      if (!company) return;

      setCompanyData(company);
      if (company.compony_logo) setLogoPreview(company.compony_logo);
      if (company.business_certificate)
        setCertificatePreview(company.business_certificate);

      dispatch(
        getAllActiveFranchiseContactInfoByComponyId({
          franchisecomponyinfoId: company.id,
        })
      ).then((res2) => {
        const contact = res2?.payload?.[0];
        if (!contact) return;

        setContactData(contact);

        dispatch(
          getAllActiveFranchiseBankInfoByContactId({
            franchisecontactinfoId: contact.id,
          })
        ).then((res3) => {
          const bank = res3?.payload?.[0];
          if (!bank) return;

          setBankData(bank);

          dispatch(
            getAllActiveFranchiseAdminSectionInfoByBankId({
              franchisebankinfoId: bank.id,
            })
          ).then((res4) => {
            const admin = res4?.payload?.[0];
            if (!admin) return;

            setAdminData(admin);
            if (admin.offer_letter) setOfferPreview(admin.offer_letter);
          });
        });
      });
    });
  }, [companyId, dispatch]);

  // ✅ Common Styles for Disabled TextFields
  const textFieldStyles = {
    "& .MuiInputBase-input.Mui-disabled": {
      WebkitTextFillColor: "#000",
      fontWeight: 500,
      width:"420px"
    },
    "& .MuiInputLabel-root": {
      color: "#000 !important",
    },
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
    },
    "& .MuiOutlinedInput-notchedOutline": {
      borderRadius: "12px",
    },
  };

  // ✅ File/Image Button Styles
  const fileButtonStyle = {
 
    mb:3,
    textTransform: "none",
    borderRadius: "8px",
    fontSize: "14px",
  };
  const back = () => {
   if (localStorage.getItem("roleName") === "Franchise") {
        navigate("/dashboard");
        window.location.reload();
      } else {
        navigate("/franchise-list");
      }

  };

  return (
    <Box p={3}>
      <ToastContainer />

     
      {/* <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
        {steps.map((label, i) => (
          <Step key={i}>
            <StepLabel
              onClick={() => setActiveStep(i)}
              style={{ cursor: "pointer" }}
            >
              {label}
            </StepLabel>
          </Step>
        ))}
      </Stepper> */}

      {/* ✅ Company Section */}
      {/* {activeStep === 0 && ( */}
        <Box>
          <Typography variant="h6" mb={2}  sx={{ fontWeight: "bold" }}>
            Company Information
          </Typography>

          <Grid container spacing={2} mt={1}>
            {[
              { field: "compony_name", full: false },
              { field: "email", full: false },
              { field: "facebook_link", full: true },
              { field: "website", full: true },
              { field: "instagram_link", full: true },
              { field: "twitter_link", full: true },
              { field: "linkedin_link", full: true },
            ].map(({ field, full }) => (
              <Grid item xs={12} md={full ? 12 : 6} key={field}>
                <TextField
                  disabled
                  fullWidth
                  sx={textFieldStyles}
                  label={field.replace(/_/g, " ")}
                  value={companyData[field] || ""}
                />
              </Grid>
            ))}
          </Grid>
          <Grid container spacing={2} mt={1}>
            {/* ✅ Logo Preview */}
          {logoPreview && (
            <img
              src={logoPreview}
              alt="Company Logo"
              style={{
                width: 120,
                height: 120,
                objectFit: "contain",
                borderRadius: "10px",
                marginBottom: 10,
              }}
            />
          )}

          {/* ✅ Certificate Button */}
          {certificatePreview && (
            <Button
              variant="outlined"
              color="primary"
              href={certificatePreview}
              target="_blank"
              sx={{ ...fileButtonStyle, height: "40px" ,mt:4}}
           
            >
              📄 View Business Certificate
            </Button>
          )}
          </Grid>
        </Box>
      {/* )} */}

      {/* ✅ Contact Section */}
      {/* {activeStep === 1 && ( */}
        <Box>
          <Typography variant="h6" mb={2}  sx={{ fontWeight: "bold" }}>
            Contact Information
          </Typography>

          <Grid container spacing={2}>
            {[
              "business_name",
              "legal_first_name",
              "legal_last_name",
              "address",
              "city",
              "zip",
              "phone",
              "skype_link",
              "whatsapp",
            ].map((field) => (
              <Grid item xs={12} md={6} key={field}>
                <TextField
                  disabled
                  fullWidth
                  sx={textFieldStyles}
                  label={field.replace(/_/g, " ")}
                  value={contactData[field] || ""}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      {/* )} */}

      {/* ✅ Bank Section */}
      {/* {activeStep === 2 && ( */}
        <Box>
          <Typography variant="h6" mb={2}  sx={{ mt:"20px",fontWeight: "bold" }}>
            Bank Details
          </Typography>
          <Grid container spacing={2}>
            {[
              "bank_name",
              "branch_name",
              "account_holder_name",
              "ifsc_code",
              "account_number",
              "currency",
            ].map((field) => (
              <Grid item xs={12} md={6} key={field}>
                <TextField
                  disabled
                  fullWidth
                  sx={textFieldStyles}
                  label={field.replace(/_/g, " ")}
                  value={bankData[field] || ""}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      {/* )} */}

      {/* ✅ Admin Section */}
      {/* {activeStep === 3 && ( */}
        <Box>
          <Typography variant="h6" mb={2}  sx={{mt:"20px", fontWeight: "bold" }}>
            Admin Section
          </Typography>

          {/* ✅ Offer Letter Button */}
          {offerPreview && (
            <Button
              variant="contained"
              color="secondary"
              href={offerPreview}
              target="_blank"
              sx={fileButtonStyle}
            >
              📄 View Offer Letter
            </Button>
          )}

          <Grid container spacing={2}>
            {["commission_pay", "commission_payment", "approve_profile"].map(
              (field) => (
                <Grid item xs={12} md={6} key={field}>
                  <TextField
                    disabled
                    fullWidth
                    sx={textFieldStyles}
                    label={field.replace(/_/g, " ")}
                    value={adminData[field] || ""}
                  />
                </Grid>
              )
            )}
          </Grid>
        </Box>
      {/* )} */}

        <Box mt={3} display="flex" justifyContent="space-between">
                  <Button variant="contained" onClick={back}>Back</Button>
                </Box>
    </Box>
    
  );
}

export default ViewFranchiseDetails;
