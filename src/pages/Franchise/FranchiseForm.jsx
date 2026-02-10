import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Grid,
  Button,
  Stepper,
  Step,
  StepLabel,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as Yup from "yup";
import { useFormik } from "formik";

import {
  createFranchiseAdminSectionInfo,
  getAllActiveFranchiseAdminSectionInfoByBankId,
  updateFranchiseAdminSectionInfo,
} from "../../redux/slices/FranchiseAdminSectionSlice.js";

import {
  createFranchiseBankInfo,
  getAllActiveFranchiseBankInfoByContactId,
  updateFranchiseBankInfo,
} from "../../redux/slices/FranchiseBankInfoSlice.js";

import {
  createFranchiseComponyInfo,
  getFranchiseComponyInfoById,
  updateFranchiseComponyInfo,
} from "../../redux/slices/FranchiseComponyInfoSlice.js";

import {
  createFranchiseContactInfo,
  getAllActiveFranchiseContactInfoByComponyId,
  updateFranchiseContactInfo,
} from "../../redux/slices/FranchiseContactInfoSlice.js";
import { getAllActiveCountry } from "../../redux/slices/CountrySlice";
import { getAllActiveStateByCountryID } from "../../redux/slices/StateSlice.js";

const FranchiseForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const companyId = id;
  const [logoPreview, setLogoPreview] = useState(null);
  const [certificatePreview, setCertificatePreview] = useState(null);
  const [offerPreview, setOfferPreview] = useState(null);
  const [companyID, setCompanyID] = useState(companyId || null);
  const [contactID, setContactID] = useState(null);
  const [bankID, setBankID] = useState(null);
  const [adminID, setAdminID] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const { activeCountryList = [] } = useSelector((state) => state.CountrySlice);
  const { activeStateListByIds = [] } = useSelector((state) => state.StateSlice);

  const steps = [
    "Company Information",
    "Contact Information",
    "Bank Details",
    "Admin Section",
  ];

  const initialValues = {
    adminuserId: "",

    // Company
    compony_name: "",
    email: "",
    facebook_link: "",
    website: "",
    instagram_link: "",
    twitter_link: "",
    linkedin_link: "",
    compony_logo: null,
    business_certificate: null,

    // Contact
    business_name: "",
    legal_first_name: "",
    legal_last_name: "",
    password: "",
    address: "",
    countryId: "",
    stateId: "",
    city: "",
    zip: "",
    phone: "",
    skype_link: "",
    whatsapp: "",

    // Bank
    bank_name: "",
    branch_name: "",
    account_holder_name: "",
    ifsc_code: "",
    account_number: "",
    currency: "",

    // Admin
    offer_letter: null,
    commission_pay: "",
    commission_payment: "",
    approve_profile: "",
  };


  const companyValidation = Yup.object({
    compony_name: Yup.string()
      .matches(/^[A-Za-z0-9\s.'-]+$/, "Only alphabets, numbers, space & - . ' allowed")
      .required("Company name is required"),

    email: Yup.string()
      .email("Please enter a valid email (e.g., test@gmail.com)")
      .matches(/\.com$/, "Email must end with .com only")
      .required("Email is required"),

    facebook_link: Yup.string()
      .url("Enter a valid Facebook URL (https://facebook.com/...)")
      .required("Facebook link is required"),

    website: Yup.string()
      .url("Enter a valid website URL (https://example.com)")
      .required("Website link is required"),

    instagram_link: Yup.string()
      .url("Enter a valid Instagram URL (https://instagram.com/...)")
      .required("Instagram link is required"),

    twitter_link: Yup.string()
      .url("Enter a valid Twitter URL (https://twitter.com/...)")
      .required("Twitter link is required"),

    linkedin_link: Yup.string()
      .url("Enter a valid LinkedIn URL (https://linkedin.com/in/...)")
      .required("LinkedIn link is required"),

    compony_logo: Yup.mixed().required("Company logo is required (PNG/JPG)"),

    business_certificate: Yup.mixed().required("Business certificate is required"),
  });

  const contactValidation = Yup.object({
    business_name: Yup.string()
      .matches(/^[A-Za-z\s.'-]+$/, "Only alphabets, space, . ' - allowed")
      .required("Business name is required"),

    legal_first_name: Yup.string()
      .matches(/^[A-Za-z\s.'-]+$/, "Enter a valid first name")
      .required("First name is required"),

    legal_last_name: Yup.string()
      .matches(/^[A-Za-z\s.'-]+$/, "Enter a valid last name")
      .required("Last name is required"),

    password: Yup.string().min(6, "Min 6 characters required").required("Password is required"),

    address: Yup.string().required("Address is required"),

    countryId: Yup.string().required("Please select a country"),

    stateId: Yup.string().required("Please select a state"),

    city: Yup.string().required("City is required"),

    zip: Yup.string().matches(/^[0-9]{5,6}$/, "ZIP must be 5–6 digits only").required("ZIP code is required"),

    phone: Yup.string().matches(/^[0-9]{10}$/, "Phone must be 10 digits only").required("Phone number is required"),

    skype_link: Yup.string().url("Enter a valid URL (e.g., https://skype.com/...)").required("Skype link is required"),

    whatsapp: Yup.string().matches(/^[0-9]{10}$/, "WhatsApp number must be 10 digits").required("WhatsApp number is required"),
  });

  const bankValidation = Yup.object({
    bank_name: Yup.string()
      .matches(/^[A-Za-z\s.'-]+$/, "Only alphabets, space, . ' - allowed")
      .required("Bank name is required"),

    branch_name: Yup.string()
      .matches(/^[A-Za-z\s.'-]+$/, "Enter a valid branch name")
      .required("Branch name is required"),

    account_holder_name: Yup.string()
      .matches(/^[A-Za-z\s.'-]+$/, "Only alphabets allowed in name")
      .required("Account holder name is required"),

    ifsc_code: Yup.string()
      .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC (Format: ABCD0XXXXXX)")
      .required("IFSC code is required"),

    account_number: Yup.string()
      .matches(/^[0-9]{8,18}$/, "Account number must be 8–18 digits only")
      .required("Account number is required"),

    currency: Yup.string().required("Please select a currency"),
  });

  const adminValidation = Yup.object({
    offer_letter: Yup.mixed().required("Offer letter is required"),

    commission_pay: Yup.string()
      .matches(/^(\d{1,2}(\.\d{1,2})?|100)$/, "Enter a valid percentage (0–100)")
      .required("Commission percentage is required"),

    commission_payment: Yup.string()
      .matches(/^[A-Za-z\s]+$/, "Only alphabets and spaces are allowed")
      .required("Payment method is required"),

    approve_profile: Yup.string().required("Please select approval status"),
  });

  const validationSchemas = [companyValidation, contactValidation, bankValidation, adminValidation];

  // ---------- Formik (must come AFTER validationSchemas) ----------
  const formik = useFormik({
    initialValues,
    validationSchema: validationSchemas[activeStep],
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit: (values) => {
      console.log("Final Submit Data:", values);
    },
  });

  const handleFormikFile = (e, fieldName, previewSetter) => {
    const file = e.target.files?.[0];
    if (file) {
      formik.setFieldValue(fieldName, file);
      if (previewSetter) previewSetter(URL.createObjectURL(file));
    }
  };

  useEffect(() => {
    dispatch(getAllActiveCountry());

    if (!companyId) return;

    (async () => {
      try {
        const res = await dispatch(getFranchiseComponyInfoById(companyId)).unwrap();
        const company = res;
        console.log(company, "company...............");

        if (!company) return;

        // Populate Formik values with company data (only known keys)
        formik.setValues((prev) => ({
          ...prev,
          adminuserId: company.adminuserId ?? prev.adminuserId,
          compony_name: company.compony_name ?? prev.compony_name,
          email: company.email ?? prev.email,
          facebook_link: company.facebook_link ?? prev.facebook_link,
          website: company.website ?? prev.website,
          instagram_link: company.instagram_link ?? prev.instagram_link,
          twitter_link: company.twitter_link ?? prev.twitter_link,
          linkedin_link: company.linkedin_link ?? prev.linkedin_link,
        }));

        setCompanyID(company.id);

        if (company.compony_logo) {
          setLogoPreview(company.compony_logo);
          formik.setFieldValue("compony_logo", company.compony_logo);
        }

        if (company.business_certificate) {
          setCertificatePreview(company.business_certificate);
          formik.setFieldValue("business_certificate", company.business_certificate);
        }

        // Get contact(s)
        const res2 = await dispatch(
          getAllActiveFranchiseContactInfoByComponyId({
            franchisecomponyinfoId: company.id,
            countryId: company.countryId,
            stateId: company.stateId,
          })
        ).unwrap();

        const contacts = Array.isArray(res2) ? res2 : [];
        if (!contacts.length) return;
        const contact = contacts[0];
        console.log(contact, "contact..............");

        setContactID(contact.id);

        // populate contact fields
        formik.setValues((prev) => ({
          ...prev,
          business_name: contact.business_name ?? prev.business_name,
          legal_first_name: contact.legal_first_name ?? prev.legal_first_name,
          legal_last_name: contact.legal_last_name ?? prev.legal_last_name,
          password: contact.password ?? prev.password,
          address: contact.address ?? prev.address,
          countryId: contact.countryId ?? prev.countryId,
          stateId: contact.stateId ?? prev.stateId,
          city: contact.city ?? prev.city,
          zip: contact.zip ?? prev.zip,
          phone: contact.phone ?? prev.phone,
          skype_link: contact.skype_link ?? prev.skype_link,
          whatsapp: contact.whatsapp ?? prev.whatsapp,
        }));

        // fetch bank info
        const res3 = await dispatch(
          getAllActiveFranchiseBankInfoByContactId({
            franchisecontactinfoId: contact.id,
          })
        ).unwrap();

        const banks = Array.isArray(res3) ? res3 : [];
        if (!banks.length) return;

        const bank = banks[0];
        setBankID(bank.id);

        formik.setValues((prev) => ({
          ...prev,
          bank_name: bank.bank_name ?? prev.bank_name,
          branch_name: bank.branch_name ?? prev.branch_name,
          account_holder_name: bank.account_holder_name ?? prev.account_holder_name,
          ifsc_code: bank.ifsc_code ?? prev.ifsc_code,
          account_number: bank.account_number ?? prev.account_number,
          currency: bank.currency ?? prev.currency,
        }));

        // fetch admin section
        const res4 = await dispatch(
          getAllActiveFranchiseAdminSectionInfoByBankId({
            franchisebankinfoId: bank.id,
          })
        ).unwrap();

        const admins = Array.isArray(res4) ? res4 : [];
        if (!admins.length) return;

        const admin = admins[0];
        setAdminID(admin.id);

        formik.setValues((prev) => ({
          ...prev,
          commission_pay: admin.commission_pay ?? prev.commission_pay,
          commission_payment: admin.commission_payment ?? prev.commission_payment,
          approve_profile: admin.approve_profile ?? prev.approve_profile,
        }));

        if (admin.offer_letter) {
          setOfferPreview(admin.offer_letter);
          formik.setFieldValue("offer_letter", admin.offer_letter);
        }
      } catch (err) {
        console.error("Error loading franchise data:", err);
      }
    })();
  }, [companyId, dispatch]);

  useEffect(() => {
    if (formik.values.countryId) {
      dispatch(getAllActiveStateByCountryID({ countryId: formik.values.countryId }));
    }
  }, [formik.values.countryId, dispatch]);

  const handleStepClick = (index) => {
    if (index === 3) {
      if (adminID != null) {
        setActiveStep(3);
      } else {
        toast.warn("❌ Please fill previous steps first!");
      }
      return;
    }

    // Bank Details (Step 2) allowed only if bankID present
    if (index === 2) {
      if (bankID != null) {
        setActiveStep(2);
      } else {
        toast.warn("❌ Please fill previous steps first!");
      }
      return;
    }

    // Contact Information (Step 1) allowed only if contactID present
    if (index === 1) {
      if (contactID != null) {
        setActiveStep(1);
      } else {
        toast.warn("❌ Please fill previous steps first!");
      }
      return;
    }

    // Step 0 always allowed
    setActiveStep(0);
  };

  // ---------- Submit handlers for steps ----------
  const handleComponySubmit = async (e) => {
    e.preventDefault();

    // validate current schema (company)
    const errors = await formik.validateForm();
    if (Object.keys(errors).length > 0) {
      formik.setTouched(
        Object.keys(errors).reduce((acc, key) => {
          acc[key] = true;
          return acc;
        }, {})
      );
      toast.error("Please fix errors before proceeding");
      return;
    }

    try {
      if (companyID) {
        // create FormData if files included
        const formData = new FormData();
        Object.entries(formik.values).forEach(([k, v]) => {
          // only include company-related keys for this request (backend might accept full object)
          formData.append(k, v);
        });

        await dispatch(updateFranchiseComponyInfo({ id: companyID, formData })).unwrap();
        toast.success("Company updated");
      } else {
        const formData = new FormData();
        Object.entries(formik.values).forEach(([k, v]) => formData.append(k, v));
        const res = await dispatch(createFranchiseComponyInfo(formData)).unwrap();
        setCompanyID(res?.id);
        toast.success("Company created");
      }

      setActiveStep(1);
    } catch (err) {
      console.error(err);
      toast.error(err || "Something went wrong");
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    const errors = await formik.validateForm();
    if (Object.keys(errors).length > 0) {
      // only mark touch for contact-step fields
      formik.setTouched(
        Object.keys(errors).reduce((acc, key) => {
          acc[key] = true;
          return acc;
        }, {})
      );
      toast.error("Please fix errors before proceeding");
      return;
    }

    try {
      const data = new FormData();
      // combine only contact fields and franchisecomponyinfoId
      const contactPayload = {
        business_name: formik.values.business_name,
        legal_first_name: formik.values.legal_first_name,
        legal_last_name: formik.values.legal_last_name,
        password: formik.values.password,
        address: formik.values.address,
        countryId: formik.values.countryId,
        stateId: formik.values.stateId,
        city: formik.values.city,
        zip: formik.values.zip,
        phone: formik.values.phone,
        skype_link: formik.values.skype_link,
        whatsapp: formik.values.whatsapp,
        franchisecomponyinfoId: companyID,
      };
      Object.entries(contactPayload).forEach(([k, v]) => data.append(k, v));

      if (contactID) {
        await dispatch(updateFranchiseContactInfo({ id: contactID, formData: data })).unwrap();
        toast.success("Contact updated");
      } else {
        const res = await dispatch(createFranchiseContactInfo(data)).unwrap();
        setContactID(res?.id);
        toast.success("Contact created");
      }

      setActiveStep(2);
    } catch (err) {
      console.error(err);
      toast.error(err || "Error submitting contact");
    }
  };

  const handleBankSubmit = async (e) => {
    e.preventDefault();

    const errors = await formik.validateForm();
    if (Object.keys(errors).length > 0) {
      formik.setTouched(
        Object.keys(errors).reduce((acc, key) => {
          acc[key] = true;
          return acc;
        }, {})
      );
      toast.error("Please fix errors before proceeding");
      return;
    }

    try {
      const data = new FormData();
      const bankPayload = {
        bank_name: formik.values.bank_name,
        branch_name: formik.values.branch_name,
        account_holder_name: formik.values.account_holder_name,
        ifsc_code: formik.values.ifsc_code,
        account_number: formik.values.account_number,
        currency: formik.values.currency,
        franchisecontactinfoId: contactID,
      };
      Object.entries(bankPayload).forEach(([k, v]) => data.append(k, v));

      if (bankID) {
        await dispatch(updateFranchiseBankInfo({ id: bankID, formData: data })).unwrap();
        toast.success("Bank updated");
      } else {
        const res = await dispatch(createFranchiseBankInfo(data)).unwrap();
        setBankID(res?.id);
        toast.success("Bank created");
      }

      setActiveStep(3);
    } catch (err) {
      console.error(err);
      toast.error(err || "Bank error");
    }
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();

    const errors = await formik.validateForm();
    if (Object.keys(errors).length > 0) {
      formik.setTouched(
        Object.keys(errors).reduce((acc, key) => {
          acc[key] = true;
          return acc;
        }, {})
      );
      toast.error("Please fix errors before submitting");
      return;
    }

    try {
      const data = new FormData();
      const adminPayload = {
        commission_pay: formik.values.commission_pay,
        commission_payment: formik.values.commission_payment,
        approve_profile: formik.values.approve_profile,
        franchisebankinfoId: bankID,
      };
      Object.entries(adminPayload).forEach(([k, v]) => data.append(k, v));
      if (formik.values.offer_letter) {
        data.append("offer_letter", formik.values.offer_letter);
      }

      if (adminID) {
        await dispatch(updateFranchiseAdminSectionInfo({ id: adminID, formData: data })).unwrap();
        toast.success("Admin updated");
      } else {
        await dispatch(createFranchiseAdminSectionInfo(data)).unwrap();
        toast.success("All details submitted");
      }

      navigate("/franchise-list");
    } catch (err) {
      console.error(err);
      toast.error(err || "Submit error");
    }
  };

  // ---------- Styles ----------
  const textFieldStyles = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
      width: "420px",
    },
    "& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline": {
      borderRadius: "12px",
    },
  };

  const ButtonFieldStyles = {
    width: "200px",
    mt: "1px",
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
    <Box p={3}>
      <ToastContainer />
      {(!companyID || !contactID || !bankID || !adminID) && (
        <Box
          sx={{
            mt: 2,
            p: "10px 16px",
            textAlign: "center",
            backgroundColor: "#fff3cd",
            border: "1px solid #ffecb5",
            color: "#856404",
            borderRadius: "8px",
            fontWeight: 600,
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          ⚠️ First fill all details
        </Box>
      )}


      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
        {steps.map((label, i) => (
          <Step key={i} onClick={() => handleStepClick(i)} style={{ cursor: "pointer" }}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* ========== STEP 1: COMPANY ========== */}
      {activeStep === 0 && (
        <form onSubmit={handleComponySubmit}>
          <Box sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
              Company Information
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  sx={textFieldStyles}
                  label="Company Name"
                  name="compony_name"
                  value={formik.values.compony_name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.compony_name && Boolean(formik.errors.compony_name)}
                  helperText={formik.touched.compony_name && formik.errors.compony_name}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  sx={textFieldStyles}
                  label="Email"
                  name="email"
                  value={formik.values.email}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                  onChange={(e) => {
                    let val = e.target.value;

                    if (val.includes(".com")) {
                      if (val.endsWith(".com")) {
                        formik.setFieldValue("email", val);
                        return;
                      }
                      return;
                    }
                    formik.setFieldValue("email", val);
                  }}

                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  sx={textFieldStyles}
                  label="Facebook Link"
                  name="facebook_link"
                  value={formik.values.facebook_link}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.facebook_link && Boolean(formik.errors.facebook_link)}
                  helperText={formik.touched.facebook_link && formik.errors.facebook_link}

                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  sx={textFieldStyles}
                  label="Website"
                  name="website"
                  value={formik.values.website}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.website && Boolean(formik.errors.website)}
                  helperText={formik.touched.website && formik.errors.website}

                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  sx={textFieldStyles}
                  label="Instagram Link"
                  name="instagram_link"
                  value={formik.values.instagram_link}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.instagram_link && Boolean(formik.errors.instagram_link)}
                  helperText={formik.touched.instagram_link && formik.errors.instagram_link}

                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  sx={textFieldStyles}
                  label="Twitter Link"
                  name="twitter_link"
                  value={formik.values.twitter_link}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.twitter_link && Boolean(formik.errors.twitter_link)}
                  helperText={formik.touched.twitter_link && formik.errors.twitter_link}

                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  sx={textFieldStyles}
                  label="LinkedIn Link"
                  name="linkedin_link"
                  value={formik.values.linkedin_link}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.linkedin_link && Boolean(formik.errors.linkedin_link)}
                  helperText={formik.touched.linkedin_link && formik.errors.linkedin_link}

                />
              </Grid>

              {/* ✅ Company Logo Upload */}
              <Grid item xs={12} md={6}>
                <InputLabel sx={{ mb: 1, fontWeight: 500 }}>Company Logo</InputLabel>

                {logoPreview && (
                  <img
                    src={logoPreview}
                    alt="Logo Preview"
                    width="120"
                    style={{
                      borderRadius: "8px",
                      marginBottom: "8px",
                      border: "1px solid #ccc",
                    }}
                  />
                )}

                <Button component="label" fullWidth
                  variant="contained"
                >

                  Upload Logo
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => handleFormikFile(e, "compony_logo", setLogoPreview)}
                  />
                </Button>

                {formik.touched.compony_logo && formik.errors.compony_logo && !logoPreview && (
                  <Typography color="error" fontSize="12px" mt={0.5}>{formik.errors.compony_logo}</Typography>
                )}

              </Grid>

              {/* ✅ Certificate Upload */}
              <Grid item xs={12} md={6}>
                <InputLabel sx={{ mb: 1, fontWeight: 500 }}>Business Certificate</InputLabel>

                {certificatePreview && (
                  <a
                    href={certificatePreview}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: "block", marginBottom: "8px" }}
                  >
                    📄 View Uploaded Certificate
                  </a>
                )}

                <Button variant="contained" component="label" fullWidth
                >
                  Upload Certificate (.pdf)
                  <input
                    type="file"
                    hidden
                    accept=".pdf"
                    onChange={(e) => handleFormikFile(e, "business_certificate", setCertificatePreview)}

                  />
                </Button>
                {formik.touched.business_certificate && formik.errors.business_certificate && !certificatePreview && (
                  <Typography color="error" fontSize="12px" mt={0.5}>{formik.errors.business_certificate}</Typography>
                )}

              </Grid>
            </Grid>

            <Box mt={3} display="flex" justifyContent="flex-end">
              <Button type="submit" variant="contained">
                Next
              </Button>
            </Box>
          </Box>
        </form>
      )}


      {/* ========== STEP 2: CONTACT ========== */}
      {activeStep === 1 && (
        <form onSubmit={handleContactSubmit}>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Contact Information</Typography>
          <Grid container spacing={2} mt={1}>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Business Name" name="business_name"
                value={formik.values.business_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.business_name && Boolean(formik.errors.business_name)}
                helperText={formik.touched.business_name && formik.errors.business_name} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="First Name" name="legal_first_name"
                value={formik.values.legal_first_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.legal_first_name && Boolean(formik.errors.legal_first_name)}
                helperText={formik.touched.legal_first_name && formik.errors.legal_first_name}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Last Name" name="legal_last_name"
                value={formik.values.legal_last_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.legal_last_name && Boolean(formik.errors.legal_last_name)}
                helperText={formik.touched.legal_last_name && formik.errors.legal_last_name}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Password" name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.password && Boolean(formik.errors.password)}
                helperText={formik.touched.password && formik.errors.password}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth
                sx={textFieldStyles} label="Address" name="address"
                value={formik.values.address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.address && Boolean(formik.errors.address)}
                helperText={formik.touched.address && formik.errors.address}
              />
            </Grid>

            <TextField
              select
              fullWidth
              label="Select Country"
              name="countryId"
              margin="normal"
              value={formik.values.countryId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.countryId && Boolean(formik.errors.countryId)}
              helperText={formik.touched.countryId && formik.errors.countryId}
              sx={ButtonFieldStyles}
            >
              {activeCountryList.length > 0 ? (
                activeCountryList.map((country) => (
                  <MenuItem key={country.id} value={String(country.id)}>
                    {country.name}
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled>No countries available</MenuItem>
              )}
            </TextField>


            <TextField
              select
              fullWidth
              label="Select State"
              name="stateId"
              margin="normal"
              value={formik.values.stateId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.stateId && Boolean(formik.errors.stateId)}
              helperText={formik.touched.stateId && formik.errors.stateId}
              sx={ButtonFieldStyles}
            >
              {activeStateListByIds.length > 0 ? (
                activeStateListByIds.map((state) => (
                  <MenuItem key={state.id} value={String(state.id)}>
                    {state.name}
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled>No state available</MenuItem>
              )}
            </TextField>

            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="City" name="city"
                value={formik.values.city}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.city && Boolean(formik.errors.city)}
                helperText={formik.touched.city && formik.errors.city}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="ZIP Code" name="zip"
                value={formik.values.zip}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.zip && Boolean(formik.errors.zip)}
                helperText={formik.touched.zip && formik.errors.zip}
                inputProps={{
                  maxLength: 6
                }}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
                }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Phone" name="phone"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.phone && Boolean(formik.errors.phone)}
                helperText={formik.touched.phone && formik.errors.phone}
                inputProps={{
                  maxLength: 10
                }}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
                }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Skype Link" name="skype_link"
                value={formik.values.skype_link}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.skype_link && Boolean(formik.errors.skype_link)}
                helperText={formik.touched.skype_link && formik.errors.skype_link} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Whatsapp" name="whatsapp"
                value={formik.values.whatsapp}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.whatsapp && Boolean(formik.errors.whatsapp)}
                helperText={formik.touched.whatsapp && formik.errors.whatsapp}
                inputProps={{
                  maxLength: 10
                }}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
                }} />
            </Grid>
          </Grid>

          <Box mt={3} display="flex" justifyContent="space-between">
            <Button variant="contained" onClick={() => setActiveStep(0)}>Back</Button>
            <Button type="submit" variant="contained">Next</Button>
          </Box>
        </form>
      )}

      {/* ========== STEP 3: BANK ========== */}
      {activeStep === 2 && (
        <form onSubmit={handleBankSubmit}>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Bank Details</Typography>
          <Grid container spacing={2} mt={1}>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Bank Name" name="bank_name"
                value={formik.values.bank_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.bank_name && Boolean(formik.errors.bank_name)}
                helperText={formik.touched.bank_name && formik.errors.bank_name}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Branch Name" name="branch_name"
                value={formik.values.branch_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.branch_name && Boolean(formik.errors.branch_name)}
                helperText={formik.touched.branch_name && formik.errors.branch_name}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Account Holder Name" name="account_holder_name"
                value={formik.values.account_holder_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.account_holder_name && Boolean(formik.errors.account_holder_name)}
                helperText={formik.touched.account_holder_name && formik.errors.account_holder_name}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="IFSC Code" name="ifsc_code"
                value={formik.values.ifsc_code}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.ifsc_code && Boolean(formik.errors.ifsc_code)}
                helperText={formik.touched.ifsc_code && formik.errors.ifsc_code} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Account Number" name="account_number"
                value={formik.values.account_number}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.account_number && Boolean(formik.errors.account_number)}
                helperText={formik.touched.account_number && formik.errors.account_number}
                inputProps={{
                  maxLength: 12
                }}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
                }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Currency" name="currency"
                value={formik.values.currency}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.currency && Boolean(formik.errors.currency)}
                helperText={formik.touched.currency && formik.errors.currency} />
            </Grid>
          </Grid>

          <Box mt={3} display="flex" justifyContent="space-between">
            <Button variant="contained" onClick={() => setActiveStep(1)}>Back</Button>
            <Button type="submit" variant="contained">Next</Button>
          </Box>
        </form>
      )}

      {/* ========== STEP 4: ADMIN ========== */}
      {activeStep === 3 && (
        <form onSubmit={handleAdminSubmit}>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Admin Section</Typography>
          <Grid container spacing={2} mt={1}>
            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Commission Pay" name="commission_pay"
                value={formik.values.commission_pay}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.commission_pay && Boolean(formik.errors.commission_pay)}
                helperText={formik.touched.commission_pay && formik.errors.commission_pay} />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Commission Payment" name="commission_payment"
                value={formik.values.commission_payment}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.commission_payment && Boolean(formik.errors.commission_payment)}
                helperText={formik.touched.commission_payment && formik.errors.commission_payment} />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField fullWidth
                sx={textFieldStyles} label="Approve Profile" name="approve_profile"
                value={formik.values.approve_profile}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.approve_profile && Boolean(formik.errors.approve_profile)}
                helperText={formik.touched.approve_profile && formik.errors.approve_profile} />
            </Grid>

            <Grid item xs={12} md={6}>

              {offerPreview && (
                <Box mt={2}>
                  <a href={offerPreview} target="_blank" rel="noreferrer">
                    📄 View Offer Letter
                  </a>
                </Box>
              )}

              <Button variant="contained" component="label" fullWidth
                sx={{ mt: 1 }}>
                Upload Offer Letter
                <input
                  type="file"
                  hidden
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => handleFormikFile(e, "offer_letter", setOfferPreview)}
                />
              </Button>
              {formik.touched.offer_letter && formik.errors.offer_letter && !offerPreview && (
                <Typography color="error" fontSize="12px">{formik.errors.offer_letter}</Typography>
              )}

            </Grid>


            {/* <Grid item xs={12} md={6}>
              <InputLabel>Status</InputLabel>
              <Select fullWidth
 sx={ textFieldStyles} name="status"
                value={FranchiseAdminSectionData.status}
                onChange={handleAdminChange}>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </Select>
            </Grid> */}
          </Grid>
          <Box mt={3} display="flex" justifyContent="space-between">
            <Button variant="contained" onClick={() => setActiveStep(2)}>Back</Button>
            <Button type="submit" variant="contained">Submit</Button>
          </Box>
        </form>
      )}
    </Box>
  )
}

export default FranchiseForm;

