
import React, { useState, useEffect } from 'react';
import { Upload, User, GraduationCap, Heart, Users, FileText, CreditCard, Check } from 'lucide-react';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Delete } from "@mui/icons-material";
import {
    IconButton, Tooltip

} from "@mui/material";
import { styled } from '@mui/material/styles';
import { useDispatch, useSelector, } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  getClientById,
  createClient,
  updateClient,
} from "../../redux/slices/ClientSlice";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAllActiveCountry } from "../../redux/slices/CountrySlice";
import { getAllActiveStateByCountryID } from "../../redux/slices/StateSlice.js";
import { getAllActiveDriverType } from "../../redux/slices/DriverTypeSlice.js";
import { getAllActiveSource } from "../../redux/slices/sourceSlice.js";
import { getAllActiveJobType } from "../../redux/slices/JobTypeSlice.js";
import { getAllActiveVehicleType } from "../../redux/slices/VehicleTypeSlice.js";

const ClientForm = () => {
    const dispatch = useDispatch();
     const { id } = useParams();
  const { singleClient, loading } = useSelector((Client) => Client.ClientSlice);

    const navigate = useNavigate();
    const { activeCountryList = [] } = useSelector((state) => state.CountrySlice);
    const { activeStateListByIds = [] } = useSelector((state) => state.StateSlice);
    const { ActiveDriverType = [] } = useSelector((state) => state.DriverTypeSlice);
    const { ActiveSources = [] } = useSelector((state) => state.sourceSlice);
    const { ActiveVehicleType = [] } = useSelector((state) => state.VehicleTypeSlice);
    const { ActiveJobType = [] } = useSelector((state) => state.JobTypeSlice);

    const [uploadedFiles, setUploadedFiles] = useState({});
    const [previewImages, setPreviewImages] = useState({});


    const [profilePhotoFile, setProfilePhotoFile] = useState(null);
  

    // Validation Schema
    const validationSchema = Yup.object().shape({
        // Personal Information
        profilePhoto: Yup.mixed()
            .required("Profile picture is required")
            .test("fileType", "Invalid file type", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            })
        ,
        firstName: Yup.string()
            .matches(/^[A-Za-z\s]+$/, 'First name should contain only letters')
            .min(2, 'First name must be at least 2 characters')
            .max(50, 'First name must be less than 50 characters')
            .required('First name is required'),
        lastName: Yup.string()
            .matches(/^[A-Za-z\s]+$/, 'Last name should contain only letters')
            .min(2, 'Last name must be at least 2 characters')
            .max(50, 'Last name must be less than 50 characters')
            .required('Last name is required'),
        middleName: Yup.string()
            .matches(/^[A-Za-z\s]*$/, 'Middle name should contain only letters')
            .required('Last name is required'),
        dob: Yup.date()
            .max(new Date(), 'Date of birth cannot be in the future')
            .required('Date of birth is required'),
        gender: Yup.string().required('Gender is required'),
        phone: Yup.string()
            .matches(/^[6-9]\d{9}$/, 'Phone number must be 10 digits and start with 6-9')
            .required('Phone number is required'),
       
      email: Yup.string()
            .email("Invalid email address")           // ⬅️ Pehle normal email check
     .matches(/^[^\s@]+@[^\s@]+\.com$/, "Email must end with .com only") // ⬅️ Baad mein .com check
     .required("Email is required"),
   
        jobTypeId: Yup.string().required('Job type is required'),
        vehicleTypeId: Yup.string().required('Vehicle type is required'),
        driverTypeId: Yup.string().required('Driver type is required'),
        sourceTypeId: Yup.string().required('Source type is required'),
      
        // Address Information
        house: Yup.string().required('House number is required'),
        street: Yup.string().required('Street is required'),
        landmark: Yup.string().required('Landmark is required'),
        city: Yup.string().required('City is required'),
        stateId: Yup.string().required('State is required'),
        pincode: Yup.string()
            .matches(/^\d{6}$/, 'PIN code must be 6 digits')
            .required('PIN code is required'),
        countryId: Yup.string().required('Country is required'),
        nationality: Yup.string().required('Nationality is required'),
        religion: Yup.string().required('Religion is required'),
        maritalStatus: Yup.string().required('Marital Status is required'),
  });


    const formik = useFormik({
        initialValues: {
            // Personal Information
            firstName: '',
            middleName: '',
            lastName: '',
            dob: '',
            gender: '',
            phone: '',
            email: '',
            maritalStatus: '',
            jobTypeId: '',
            vehicleTypeId: '',
            nationality: '',
            religion: '',
            driverTypeId: '',
            sourceTypeId: '',
            status: '',

            // Address Information
            house: "",
            street: "",
            landmark: "",
            city: "",
            stateId: "",
            pincode: "",
            countryId: "",

       
        },
        validationSchema,
        validateOnBlur: true,
        validateOnChange: true,

    });

    useEffect(() => {
       const errors = formik.errors;
        console.log(Object.keys(errors).length);

        if (Object.keys(errors).length > 0) {
            Object.values(errors).forEach((errMsg) => {
                // toast.error(errMsg);
            });
        }
    }, [formik.errors, formik.touched, formik.submitCount]);

    const urlToFile = async (url, filename) => {
        const response = await fetch(url);
        const blob = await response.blob();
        return new File([blob], filename, { type: blob.type });
    };

    useEffect(() => {
    if (id) {
        dispatch(getClientById(id))
            .unwrap()
            .then(async (res) => {
                const data = res?.data || res;
            
                // ------------------- SET FORM VALUES -------------------
                formik.setValues({
                    ...formik.values,

                    // Basic
                    firstName: data.firstName || "",
                    middleName: data.middleName || "",
                    lastName: data.lastName || "",
                    dob: data.dob ? data.dob.split("T")[0] : "",
                    gender: data.gender || "",
                    phone: data.phone || "",
                    email: data.email || "",
                    maritalStatus: data.maritalStatus || "",
                    jobTypeId: data.jobTypeId ? String(data.jobTypeId) : "",
                    vehicleTypeId: data.vehicleTypeId ? String(data.vehicleTypeId) : "",
                    nationality: data.nationality || "",
                    religion: data.religion || "",
                    driverTypeId: data.driverTypeId ? String(data.driverTypeId) : "",
                    sourceTypeId: data.sourceTypeId ? String(data.sourceTypeId) : "",
                    status: data.status || "",

                    // Address
                    house: data.house || "",
                    street: data.street || "",
                    landmark: data.landmark || "",
                    city: data.city || "",
                    stateId: data.stateId ? String(data.stateId) : "",
                    pincode: data.pincode || "",
                    countryId: data.countryId ? String(data.countryId) : "",

                });

                // ------------------- IMAGE LOGS -------------------
                // Profile Photo
                if (data.profilePhoto) {
                    const file = await urlToFile(data.profilePhoto, "");
                    setProfilePhotoFile(file);
                    formik.setFieldValue("profilePhoto", data.profilePhoto);
                }
  })
            .catch((err) => console.error("Error:", err));
}
    }, [id ,dispatch]);


    // Clear errors when component mounts or when step changes
    useEffect(() => {
        dispatch(getAllActiveCountry());
        dispatch(getAllActiveDriverType());
        dispatch(getAllActiveSource());
        dispatch(getAllActiveJobType());
        dispatch(getAllActiveVehicleType());
    }, [dispatch]);



    useEffect(() => {
        if (formik.values.countryId) {
            dispatch(getAllActiveStateByCountryID({ countryId: formik.values.countryId }));
        }
    }, [formik.values.countryId, dispatch]);

    
    // Input style with error state
    const getInputStyle = (fieldName) => ({
        width: "100%",
        padding: "10px 12px",
        marginBottom: "5px",
        borderRadius: "8px",
        border: formik.touched[fieldName] && formik.errors[fieldName] ? "1px solid #ef4444" : "1px solid #d1d5db",
        fontSize: "14px",
        outline: "none",
        transition: "border-color 0.2s",
        backgroundColor: formik.touched[fieldName] && formik.errors[fieldName] ? "#fef2f2" : "white",
    });

    const selectStyle = (fieldName) => ({
        ...getInputStyle(fieldName),
        background: formik.touched[fieldName] && formik.errors[fieldName] ? "#fef2f2" : 'white',
    });

    // Calculate age from DOB
    const calculateAge = (dob) => {
        if (!dob) return '';
        const today = new Date();
        const birthDate = new Date(dob);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    const handleFileUpload = (fieldName) => (e) => {
        const file = e.target.files[0];
        if (file) {
            formik.setFieldValue(fieldName, file);
            setUploadedFiles(prev => ({ ...prev, [fieldName]: file.name }));

            if (fieldName === 'profilePhoto') {
                setProfilePhotoFile(file);
            }
         
            // Create preview URL for images
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setPreviewImages(prev => ({ ...prev, [fieldName]: reader.result }));
                };
                reader.readAsDataURL(file);
            } else {
                setPreviewImages(prev => ({ ...prev, [fieldName]: null }));
            }
        }
    };

    const FileUploadBox = ({ label, fieldName }) => (
        <div style={{ position: 'relative' }}>
            <input
                type="file"
                id={fieldName}
                style={{ display: 'none' }}
                accept="image/*,.pdf"
                onChange={handleFileUpload(fieldName)}
            />
            <label
                htmlFor={fieldName}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    minHeight: '20px',
                    border: '2px dashed #3b82f6',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    background: previewImages[fieldName] ? '#f9fafb' : '#eff6ff',
                    transition: 'all 0.2s',
                    overflow: 'hidden',
                    position: 'relative',
                }}
                onMouseEnter={(e) => !previewImages[fieldName] && (e.currentTarget.style.background = '#dbeafe')}
                onMouseLeave={(e) => !previewImages[fieldName] && (e.currentTarget.style.background = '#eff6ff')}
            >
                {previewImages[fieldName] ? (
                    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                        <img
                            src={previewImages[fieldName]}
                            alt="Preview"
                            style={{
                                width: '100%',
                                height: '180px',
                                objectFit: 'cover',
                                borderRadius: '6px'
                            }}
                        />
                        <div style={{
                            position: 'absolute',
                            bottom: '8px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: 'rgba(0, 0, 0, 0.7)',
                            color: 'white',
                            padding: '4px 12px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            fontWeight: '500'
                        }}>
                            Click to change
                        </div>
                    </div>
                ) : (
                    <>
                        <Upload style={{ width: '19px', height: '15px', color: '#3b82f6', marginBottom: '3px' }} />
                        <span style={{ fontSize: '14px', color: '#4b5563', fontWeight: '500', textAlign: 'center', padding: '0 8px' }}>{label}</span>
                    </>
                )}
            </label>
            {uploadedFiles[fieldName] && !previewImages[fieldName] && (
                <div style={{
                    marginTop: '8px',
                    fontSize: '12px',
                    color: '#059669',
                    padding: '4px 8px',
                    background: '#d1fae5',
                    borderRadius: '4px',
                    textAlign: 'center'
                }}>
                    ✓ {uploadedFiles[fieldName]}
                </div>
            )}
        </div>
    );

    // Error display component
    const ErrorMessage = ({ fieldName }) => (
        formik.touched[fieldName] && formik.errors[fieldName] ? (
            <div style={{
                color: '#ef4444',
                fontSize: '12px',
                marginTop: '-4px',
                marginBottom: '8px',
                padding: '4px 8px',
                borderRadius: '4px',
            }}>
                {formik.errors[fieldName]}
            </div>
        ) : null
    );

    // Validation for current step
    const validateCurrentStep = async () => {
        const personalFields = [
                    "firstName", "lastName", "dob", "gender", "phone", "email", "profilePhoto",
                  "driverTypeId", "house", "landmark", "street", "city", "stateId",
                    "pincode", "countryId",  'middleName',
                    "maritalStatus",
                    "nationality",
                    "religion",
                    "jobTypeId",
                    "vehicleTypeId",
                    "sourceTypeId",
                ];

                // 1️⃣ Mark fields touched
                personalFields.forEach((field) => {
                    formik.setFieldTouched(field, true, true);
                });

                // 2️⃣ Trigger validation so Formik updates errors correctly
                const errors = await formik.validateForm();

                // 3️⃣ Check only personal step fields contain no error
                const stepValid = personalFields.every((field) => !errors[field]);

                return stepValid;
           
        
    };


    const handleSubmit = async (values) => {
        try {

            const formDataToSend = new FormData();

            Object.keys(values).forEach(key => {
                if (values[key] !== '' && values[key] !== null && values[key] !== undefined ) {
                    formDataToSend.append(key, values[key]);
                }
            });

            if (profilePhotoFile) {
                formDataToSend.append('profilePhoto', profilePhotoFile);
            }

            console.log("Form data:", values);

    if (id) {
      
            const result = await dispatch(updateClient({ id, formData: formDataToSend })).unwrap();
        toast.success(result.message || "Client updated successfully!");
            if (localStorage.getItem("roleName") === "Client") {
                navigate("/dashboard");
                window.location.reload();
            } else {
                navigate("/client-list");
            }

            formik.resetForm();
            setUploadedFiles({});
            setPreviewImages({});
            setProfilePhotoFile(null);

       } else {
            const result = await dispatch(createClient(formDataToSend)).unwrap();
            toast.success(result.message || "Client added successfully!");
            if (localStorage.getItem("roleName") === "Client") {
                navigate("/dashboard");
                window.location.reload();
            } else {
                navigate("/client-list");
            }

            formik.resetForm();
            setUploadedFiles({});
            setPreviewImages({});
            setProfilePhotoFile(null);
        }
          
        }catch (error) {
            console.error("Failed to submit Client:", error);
        }
    };

    const buttonStyle = {
        padding: '12px 24px',
        borderRadius: '8px',
        fontWeight: '500',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        border: 'none',
    };

    const handleFinalSubmit = async () => {

        const isValid = await validateCurrentStep();
        if (isValid) {
            await handleSubmit(formik.values);
        }
    };

     const back = () => {
   if (localStorage.getItem("roleName") === "Client") {
        navigate("/dashboard");
        window.location.reload();
      } else {
        navigate("/client-list");
      }

  };


    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)',
            padding: '32px 16px'
        }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                <ToastContainer position="top-right" autoClose={2000} />
                <div style={{ marginBottom: '24px' }}>
                     
                    <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}> {id ? "✏️ Edit Client" : "➕ Add Client"}</p>
                     </div>

                <form onSubmit={formik.handleSubmit}>
                    <div style={{
                        background: 'white',
                        borderRadius: '16px',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                        overflow: 'hidden'
                    }}>
                      

                        {/* Content */}
                        <div style={{ padding: '32px' }}>
                           <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                       
                            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <User style={{ width: '20px', height: '20px' }} /> Profile Photo
                            </h3>
  <div
                                    style={{
                                        width: "100px",
                                        height: "100px",
                                        borderRadius: "50%",
                                        overflow: "hidden",
                                        border: "2px dashed #3b82f6",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        backgroundColor: "#f9fafb",
                                        margin: "auto",
                                        position: "relative",
                                        marginLeft:"22px",
                                        marginTop:"-30px"
                                    }}
                                >
                                    {/* Preview Image Here */}
                                    {profilePhotoFile && (
                                        <img
                                            src={
                                                profilePhotoFile.preview ||
                                                URL.createObjectURL(profilePhotoFile)
                                            }
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                            }}
                                        />
                                    )}

                                    {/* Upload Button */}
                                    <div style={{ position: "absolute", bottom: "2px" }}>
                                        <FileUploadBox
                                            fieldName="profilePhoto"
                                            formik={formik}
                                            setProfilePhotoFile={setProfilePhotoFile}
                                        />
                                    </div>
                                     <div style={{ textAlign: "center" }}>
                                    <ErrorMessage fieldName="profilePhoto" />
                                </div>
                                </div>


                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>Basic Information</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                                <div>
                                    <label className="form-label">Driver Type</label>
                                    <select
                                        style={selectStyle('driverTypeId')}
                                        value={formik.values.driverTypeId}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="driverTypeId"
                                    >
                                        <option value="" disabled hidden>
                                            Select Driver Type
                                        </option>
                                        {ActiveDriverType.length > 0 ? (
                                            ActiveDriverType.map((d) => (
                                                <option key={d.id} value={String(d.id)}>
                                                    {d.name}
                                                </option>
                                            ))
                                        ) : (
                                            <option disabled>No drivers available</option>
                                        )}
                                    </select>
                                    <ErrorMessage fieldName="driverTypeId" />
                                </div>
                                <div>
                                    <label className="form-label">Source Type</label>
                                    <select
                                        style={selectStyle('sourceTypeId')}
                                        value={formik.values.sourceTypeId}
                                        onChange={formik.handleChange}
                                        name="sourceTypeId"
                                    >
                                        <option value="" disabled hidden>
                                            Select Source Type
                                        </option>
                                        {ActiveSources.length > 0 ? (
                                            ActiveSources.map((d) => (
                                                <option key={d.id} value={String(d.id)}>
                                                    {d.name}
                                                </option>
                                            ))
                                        ) : (
                                            <option disabled>No sources available</option>
                                        )}
                                    </select>
                                    <ErrorMessage fieldName="sourceTypeId" />
                                </div>


                                <div>
                                    <label className="form-label">Job Type</label>
                                    <select
                                        style={selectStyle('jobTypeId')}
                                        value={formik.values.jobTypeId}
                                        onChange={formik.handleChange}
                                        name="jobTypeId"
                                    >
                                        <option value="" disabled hidden>
                                            Select Job Type
                                        </option>
                                        {ActiveJobType.length > 0 ? (
                                            ActiveJobType.map((d) => (
                                                <option key={d.id} value={String(d.id)}>
                                                    {d.name}
                                                </option>
                                            ))
                                        ) : (
                                            <option disabled>No job type available</option>
                                        )}
                                    </select>
                                    <ErrorMessage fieldName="jobTypeId" />
                                </div>

                                <div>
                                    <label className="form-label">Vehicle Type</label>
                                    <select
                                        style={selectStyle('vehicleTypeId')}
                                        value={formik.values.vehicleTypeId}
                                        onChange={formik.handleChange}
                                        name="vehicleTypeId"
                                    >
                                        <option value="" disabled hidden>
                                            Select Vehicle Type
                                        </option>
                                        {ActiveVehicleType.length > 0 ? (
                                            ActiveVehicleType.map((d) => (
                                                <option key={d.id} value={String(d.id)}>
                                                    {d.name}
                                                </option>
                                            ))
                                        ) : (
                                            <option disabled>No vehicle type available</option>
                                        )}
                                    </select>
                                    <ErrorMessage fieldName="vehicleTypeId" />
                                </div>

                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>Personal Details</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>

                                {/* First Name */}
                                <div>
                                    <label className="form-label">First Name</label>
                                    <input
                                        type="text"
                                        placeholder="First Name *"
                                        style={getInputStyle('firstName')}
                                        value={formik.values.firstName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="firstName"
                                           onInput={(e) => {
                      e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                    }}
                                    />
                                    <ErrorMessage fieldName="firstName" />
                                </div>

                                {/* Middle Name */}
                                <div>
                                    <label className="form-label">Middle Name</label>
                                    <input
                                        type="text"
                                        placeholder="Middle Name"
                                        style={getInputStyle('middleName')}
                                        value={formik.values.middleName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="middleName"
                                           onInput={(e) => {
                      e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                    }}
                                    />
                                    <ErrorMessage fieldName="middleName" />
                                </div>

                                {/* Last Name */}
                                <div>
                                    <label className="form-label">Last Name</label>
                                    <input
                                        type="text"
                                        placeholder="Last Name *"
                                        style={getInputStyle('lastName')}
                                        value={formik.values.lastName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="lastName"
                                           onInput={(e) => {
                      e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                    }}
                                    />
                                    <ErrorMessage fieldName="lastName" />
                                </div>

                                {/* Date of Birth */}
                                <div>
                                    <label className="form-label">Date of Birth</label>
                                    <input
                                        type="date"
                                        placeholder="Date of Birth *"
                                        style={getInputStyle('dob')}
                                        value={formik.values.dob}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="dob"
                                    />
                                    <ErrorMessage fieldName="dob" />
                                </div>

                                {/* Age (Readonly) */}
                                <div>
                                    <label className="form-label">Age</label>
                                    <input
                                        type="text"
                                        placeholder="Age"
                                        style={getInputStyle('dob')}
                                        value={calculateAge(formik.values.dob)}
                                        readOnly
                                    />
                                </div>

                                {/* Gender */}
                                <div>
                                    <label className="form-label">Gender</label>
                                    <select
                                        style={selectStyle('gender')}
                                        value={formik.values.gender}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="gender"
                                    >
                                        <option value="">Gender *</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    <ErrorMessage fieldName="gender" />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="form-label">Phone</label>
                                    <input
                                        type="tel"
                                        placeholder="Phone *"
                                        style={getInputStyle('phone')}
                                        value={formik.values.phone}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="phone"
                                                     maxLength="10"
                         onInput={(e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
  }}
                                    />
                                    <ErrorMessage fieldName="phone" />
                                </div>


                                {/* Email */}
                                <div>
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        placeholder="Email *"
                                        style={getInputStyle('email')}
                                        value={formik.values.email}
                                          onChange={(e) => {
    const val = e.target.value;
 if (val.includes(".com") && val.split(".com")[1] !== "") {
      return;
    }
    formik.handleChange(e);
  }}
                                        onBlur={formik.handleBlur}
                                        name="email"
                                    />

                                    <ErrorMessage fieldName="email" />
                                </div>

                                <div>
                                    <label className="form-label">Marital Status</label>
                                    <select
                                        style={selectStyle('maritalStatus')}
                                        value={formik.values.maritalStatus}
                                        onChange={formik.handleChange}
                                        name="maritalStatus"
                                    >
                                        <option value="">Marital Status</option>
                                        <option value="Single">Single</option>
                                        <option value="Married">Married</option>
                                        <option value="Divorced">Divorced</option>
                                    </select>
                                    <ErrorMessage fieldName="maritalStatus" />
                                </div>

                                <div>
                                    <label className="form-label">Nationality</label>
                                    <input
                                        type="text"
                                        placeholder="Nationality"
                                        style={getInputStyle('nationality')}
                                        value={formik.values.nationality}
                                        onChange={formik.handleChange}
                                        name="nationality"
                                           onInput={(e) => {
                      e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                    }}
                                    />
                                    <ErrorMessage fieldName="nationality" />
                                </div>

                                <div>
                                    <label className="form-label">Religion</label>
                                    <input
                                        type="text"
                                        placeholder="Religion"
                                        style={getInputStyle('religion')}
                                        value={formik.values.religion}
                                        onChange={formik.handleChange}
                                        name="religion"
                                           onInput={(e) => {
                      e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                    }}
                                    />
                                    <ErrorMessage fieldName="religion" />
                                </div>
                            </div>
                        </div>

                        {/* Address Section */}
                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>Address Information</h3>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                                    gap: "16px"
                                }}
                            >
                                {/* House */}
                                <div>
                                    <label className="form-label">House/Flat No.</label>
                                    <input
                                        type="text"
                                        placeholder="House/Flat No. *"
                                        style={getInputStyle('house')}
                                        value={formik.values.house}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="house"
                                    />
                                    <ErrorMessage fieldName="house" />
                                </div>

                                {/* Street */}
                                <div>
                                    <label className="form-label">Street</label>
                                    <input
                                        type="text"
                                        placeholder="Street *"
                                        style={getInputStyle('street')}
                                        value={formik.values.street}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="street"
                                    />
                                    <ErrorMessage fieldName="street" />
                                </div>

                                {/* Landmark */}
                                <div>
                                    <label className="form-label">Landmark</label>
                                    <input
                                        type="text"
                                        placeholder="Landmark"
                                        style={getInputStyle('landmark')}
                                        value={formik.values.landmark}
                                        onChange={formik.handleChange}
                                        name="landmark"
                                    />
                                    <ErrorMessage fieldName="landmark" />
                                </div>

                                {/* City */}
                                <div>
                                    <label className="form-label">City</label>
                                    <input
                                        type="text"
                                        placeholder="City *"
                                        style={getInputStyle('city')}
                                        value={formik.values.city}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="city"
                                    />
                                    <ErrorMessage fieldName="city" />
                                </div>

                                {/* State */}
                                <div>
                                    <label className="form-label">State</label>
                                    <select
                                        style={selectStyle('stateId')}
                                        value={formik.values.stateId}
                                        onChange={formik.handleChange}
                                        name="stateId"
                                    >
                                        <option value="" disabled hidden>
                                            Select State
                                        </option>
                                        {activeStateListByIds.length > 0 ? (
                                            activeStateListByIds.map((d) => (
                                                <option key={d.id} value={String(d.id)}>
                                                    {d.name}
                                                </option>
                                            ))
                                        ) : (
                                            <option disabled>No State available</option>
                                        )}
                                    </select>
                                    <ErrorMessage fieldName="stateId" />
                                </div>

                                {/* Pincode */}
                                <div>
                                    <label className="form-label">Pin Code</label>
                                    <input
                                        type="text"
                                        placeholder="Pin Code *"
                                        style={getInputStyle('pincode')}
                                        value={formik.values.pincode}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="pincode"
                                                        maxLength="6"
                         onInput={(e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
  }}
                                    />
                                    <ErrorMessage fieldName="pincode" />
                                </div>

                                {/* Country */}
                                <div>
                                    <label className="form-label">Country</label>
                                    <select
                                        style={selectStyle('countryId')}
                                        value={formik.values.countryId}
                                        onChange={formik.handleChange}
                                        name="countryId"
                                    >
                                        <option value="" disabled hidden>
                                            Select Country
                                        </option>
                                        {activeCountryList.length > 0 ? (
                                            activeCountryList.map((d) => (
                                                <option key={d.id} value={String(d.id)}>
                                                    {d.name}
                                                </option>
                                            ))
                                        ) : (
                                            <option disabled>No Country available</option>
                                        )}
                                    </select>
                                    <ErrorMessage fieldName="countryId" />
                                </div>

                            </div>

                        </div>
                    </div>
                        </div>

                        {/* Footer Actions */}
                        <div style={{
                            background: '#f9fafb',
                            padding: '16px 32px',
                            borderTop: '1px solid #e5e7eb',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <button
                                type="button"
                                  onClick={back}
                                style={{
                                    ...buttonStyle,
                                    background: 'white',
                                    color: '#374151',
                                    border: '2px solid #d1d5db'
                                }}
                            >
                                ← Back
                            </button>

                            <div style={{ display: 'flex', gap: '12px' }}>
                        <button
                                        type="button"
                                        onClick={handleFinalSubmit}
                                        style={{
                                            ...buttonStyle,
                                            background: loading ? '#9ca3af' : 'linear-gradient(to right, #059669, #047857)',
                                            color: 'white',
                                            padding: '12px 32px',
                                            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                                            cursor: loading ? 'not-allowed' : 'pointer'
                                        }}

                                    >
                                        {loading ? 'Submitting...' : 'Submit Application'}
                                    </button>
                            </div>
                        </div>

                    </div>
                </form>
            </div>
        </div>
    );
};

export default ClientForm;



























