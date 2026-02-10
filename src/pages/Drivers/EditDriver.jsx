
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
import { createDriver, updateDriver, clearError, resetDriver, getDriverById } from "../../redux/slices/addDriverSlice.js";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { getIn } from "formik";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAllActiveCountry } from "../../redux/slices/CountrySlice";
import { getAllActiveStateByCountryID } from "../../redux/slices/StateSlice.js";
import { getAllActiveStateByCountryIDForPermanentAddress } from "../../redux/slices/StateSlice.js";
import { getAllActiveDriverType } from "../../redux/slices/DriverTypeSlice.js";
import { getAllActiveSource } from "../../redux/slices/sourceSlice.js";
import { getAllActiveExpectedSalary } from "../../redux/slices/ExpectedSalarySlice.js";
import { getAllActiveLisenseType } from "../../redux/slices/LisenseTypeSlice.js";
import { getAllActiveJobType } from "../../redux/slices/JobTypeSlice.js";
import { getAllActiveVehicleType } from "../../redux/slices/VehicleTypeSlice.js";

const EditDriver = () => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const { driver, driverId, loading, error, success } = useSelector((state) => state.drivers);

    const navigate = useNavigate();
    const { activeCountryList = [] } = useSelector((state) => state.CountrySlice);
    const { activeStateListByIds = [] } = useSelector((state) => state.StateSlice);
    const { permanentStateListByIds = [] } = useSelector((state) => state.StateSlice);
    const { ActiveDriverType = [] } = useSelector((state) => state.DriverTypeSlice);
    const { ActiveSources = [] } = useSelector((state) => state.sourceSlice);
    const { ActiveExpectedSalary = [] } = useSelector((state) => state.ExpectedSalarySlice);
    const { ActiveLisenseType = [] } = useSelector((state) => state.LisenseTypeSlice);
    const { ActiveVehicleType = [] } = useSelector((state) => state.VehicleTypeSlice);
    const { ActiveJobType = [] } = useSelector((state) => state.JobTypeSlice);

    const [activeStep, setActiveStep] = useState(0);
    const [uploadedFiles, setUploadedFiles] = useState({});
    const [previewImages, setPreviewImages] = useState({});

    // File states
    const [marksheetFiles, setMarksheetFiles] = useState([]);
    const [certificateFiles, setCertificateFiles] = useState([]);
    const [medicalcertificateFiles, setmedicalcertificateFiles] = useState([]);
    const [fitnesscertificateFiles, setfitnesscertificateFiles] = useState([]);
    const [licenseFront, setLicenseFront] = useState([]);
    const [licenseBack, setLicenseBack] = useState([]);
    const [aadharFiles, setAadharFiles] = useState([]);
    const [panFiles, setPanFiles] = useState([]);
    const [passportFiles, setPassportFiles] = useState([]);
    const [visaFiles, setVisaFiles] = useState([]);
    const [policeFiles, setPoliceFiles] = useState([]);
    const [otherDocs, setOtherDocs] = useState([]);
    const [profilePhotoFile, setProfilePhotoFile] = useState(null);
    const [bankPassbook, setBankPassbook] = useState([]);
    const [QRImage, setQRImage] = useState([]);
    const [familyRelations, setFamilyRelations] = useState([
        { relation: "", name: "", contact: "", age: "" },
    ]);
    const [driverExperience, setdriverExperience] = useState([
        { componyName: "", jobTypeId: "", vehicleTypeId: "", to_date: "", from_date: "" },
    ]);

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
        phone1: Yup.string()
            .matches(/^[6-9]\d{9}$/, 'Phone number must be 10 digits and start with 6-9')
            .required('Phone number is required'),
        phone2: Yup.string()
            .matches(/^$|^[6-9]\d{9}$/, 'Emergency number must be 10 digits and start with 6-9')
            .required('Phone number 2 is required'),
        email: Yup.string()
            .email("Invalid email address")           // ⬅️ Pehle normal email check
            .matches(/^[^\s@]+@[^\s@]+\.com$/, "Email must end with .com only") // ⬅️ Baad mein .com check
            .required("Email is required"),
        licenseTypeId: Yup.string().required('License type is required'),
        smoking: Yup.string().required('Smoking is required'),
        color: Yup.string().required('Color is required'),
        bodyType: Yup.string().required('Body type is required'),
        driverTypeId: Yup.string().required('Driver type is required'),
        sourceTypeId: Yup.string().required('Source type is required'),
        currentSalary: Yup.string().required('Current Salary is required'),
        expectedSalaryId: Yup.string().required('Expected Salary is required'),

        // driver experience
driverExperience: Yup.array().of(
  Yup.object().shape({
    componyName: Yup.string().required("Company Name is required"),
    jobTypeId: Yup.string().required("Job Type is required"),
    vehicleTypeId: Yup.string().required("Vehicle Type is required"),

    from_date: Yup.date()
      .required("From Date is required")
      .max(new Date(), "From Date cannot be in future"),

    to_date: Yup.date()
      .required("To Date is required")
      .min(
        Yup.ref("from_date"),
        "To Date must be greater than From Date"
      )
        .max(new Date(), "To Date cannot be in future"),
  })
),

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
        totalExperience: Yup.string().required('Total Experiance is required'),
        nationality: Yup.string().required('Nationality is required'),
        religion: Yup.string().required('Religion is required'),
        maritalStatus: Yup.string().required('Marital Status is required'),
        // Permanent Address
        permanentHouse: Yup.string().required('Permanent house number is required'),
        permanentStreet: Yup.string().required('Permanent street is required'),
        permanentCity: Yup.string().required('Permanent city is required'),
        permanentStateId: Yup.string().required('Permanent state is required'),
        permanentLandmark: Yup.string().required('Permanent Landmark is required'),
        permanentPincode: Yup.string()
            .matches(/^\d{6}$/, 'Permanent PIN code must be 6 digits')
            .required('Permanent PIN code is required'),
        permanentCountryId: Yup.string().required('Permanent country is required'),

        // Education
        qualification: Yup.string().required('Qualification is required'),
        passingYear: Yup.number()
            .min(1900, 'Passing year must be after 1900')
            .max(new Date().getFullYear(), 'Passing year cannot be in the future')
            .required('PassingYear is required'),
        otherCertifications: Yup.string().required('Other Certificate is required'),
        marksheet: Yup.mixed()
            .test("required", "Marksheet is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        certificate: Yup.mixed()
            .test("required", "Certificate is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        // Health
        bloodGroup: Yup.string().required('Blood Group is required'),
        height: Yup.number()
            .min(140, 'Height must be at least 140cm')
            .max(220, 'Height must be less than 220cm')
            .required('Height is required'),
        weight: Yup.number()
            .min(40, 'Weight must be at least 40kg')
            .max(110, 'Weight must be less than 110kg')
            .required('Weight is required'),
        medicalCondition: Yup.string().required('Medical Condition is required'),
        allergyType: Yup.string().required('Allergy Type is required'),
        regularMedication: Yup.string().required('Regular Medication is required'),
        disability: Yup.string().required('Disability is required'),
        medicalCertificate: Yup.mixed()
            .test("required", "Medical Certificate is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        fitnessCertificate: Yup.mixed()
            .test("required", "Fitness Certificate is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        // Family
        // spouseName: Yup.string()
        //     .matches(/^[A-Za-z\s]*$/, 'Spouse name should contain only letters')
        //     .required('Spouse Name is required'),
        numberOfChildren: Yup.number()
            .min(0, 'Number of children cannot be negative')
            .max(20, 'Number of children must be reasonable')
            .required('Number Of Children is required'),
        // totalDependents: Yup.number()
        //     .min(0, 'Total dependents cannot be negative')
        //     .max(20, 'Total dependents must be reasonable')
        //     .required('Total Dependents is required'),
        // familyContactNumber: Yup.string()
        //     .matches(/^$|^[6-9]\d{9}$/, 'Family contact must be 10 digits and start with 6-9')
        //     .required('Family Contact Number is required'),
        familyIncome: Yup.number().required('Family Income is required'),
        residenceType: Yup.string().required('Residence Type is required'),
        familyAddress: Yup.string().required('Family Address is required'),

        // family Relations 
familyRelations: Yup.array().of(
  Yup.object().shape({
    name: Yup.string().required("Name is required"),
    contact: Yup.string().required("Phone Number is required"),
    relation: Yup.string().required("Relation is required"),
    age: Yup.string().required("Age is required"),
  })
),
        // Documents
        licenseNumber: Yup.string().required('License number is required'),
        licenseExpiry: Yup.date()
            .min(new Date(), 'License must not be expired').required('License Expiry is required'),
        licenseCategory: Yup.string().required('License Category is required'),
        aadharNumber: Yup.string()
            .matches(/^\d{12}$/, 'Aadhar number must be 12 digits').required('Aadhar Number is required'),
        panNumber: Yup.string()
            .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'PAN number must be in valid format').required('Pan Number is required'),
        passportNumber: Yup.string().required('Passport Number is required'),
        passportExpiry: Yup.date()
            .min(new Date(), 'Passport must not be expired').required('Passport Expiry is required'),
        visaNumber: Yup.string().required('Visa Number is required'),
        visaExpiry: Yup.date()
            .min(new Date(), 'Visa must not be expired').required('Visa Expiry is required'),
        licenseFront: Yup.mixed()
            .test("required", "License Front is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        licenseBack: Yup.mixed()
            .test("required", "License Back is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        aadharFront: Yup.mixed()
            .test("required", "Aadhar Front is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        aadharBack: Yup.mixed()
            .test("required", "Aadhar Back is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        panCard: Yup.mixed()
            .test("required", "Pan Card is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        passportImage: Yup.mixed()
            .test("required", "Passport is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        visaImage: Yup.mixed()
            .test("required", "Visa is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        policeVerification: Yup.mixed()
            .test("required", "Police Verification is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        otherDocument: Yup.mixed()
            .test("required", "Other Document is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),

        // Bank Details
        bankName: Yup.string().required('Bank name is required'),
        upiNumber: Yup.string().required('UPI is required'),
        bankBranch: Yup.string().required('Branch name is required'),
        accountHolderName: Yup.string()
            .matches(/^[A-Za-z\s]+$/, 'Account holder name should contain only letters')
            .required('Account holder name is required'),
        accountNumber: Yup.string()
            .matches(/^\d{9,18}$/, 'Account number must be between 9-18 digits')
            .required('Account number is required'),
        ifscCode: Yup.string()
            .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'IFSC code must be in valid format')
            .required('IFSC code is required'),
        accountType: Yup.string().required('Account type is required'),
        bankPassbook: Yup.mixed()
            .test("required", "Bank Passbook is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),
        QRImage: Yup.mixed()
            .test("required", "QR Code is required", (value) => {
                if (typeof value === "string") return true;
                return value && value instanceof File;
            }),



    });


    const formik = useFormik({
        initialValues: {
            // Personal Information
            firstName: '',
            middleName: '',
            lastName: '',
            dob: '',
            gender: '',
            phone1: '',
            phone2: '',
            email: '',
            licenseTypeId: '',
            smoking: '',
            color: '',
            maritalStatus: '',
            bodyType: '',
            totalExperience: '',
            nationality: '',
            religion: '',
            driverTypeId: '',
            sourceTypeId: '',
            status: '',
            currentSalary: '',
            expectedSalaryId: '',

            driverExperience: [
                { componyName: "", jobTypeId: "", vehicleTypeId: "", to_date: "", from_date: "" },
            ],


            // Address Information
            house: "",
            street: "",
            landmark: "",
            city: "",
            stateId: "",
            pincode: "",
            countryId: "",

            // Permanent Address
            permanentHouse: "",
            permanentStreet: "",
            permanentLandmark: "",
            permanentCity: "",
            permanentStateId: "",
            permanentPincode: "",
            permanentCountryId: "",

            // Education
            qualification: '',
            passingYear: '',
            otherCertifications: '',

            // Health
            bloodGroup: '',
            height: '',
            weight: '',
            medicalCondition: '',
            allergyType: '',
            regularMedication: '',
            disability: '',

            // Family
            // spouseName: '',
            numberOfChildren: '',
            // totalDependents: '',
            // familyContactNumber: '',
            familyIncome: '',
            residenceType: '',
            familyAddress: '',

            familyRelations: [
                { relation: "", name: "", contact: "", age: "" },
            ],

            // Documents
            licenseNumber: '',
            licenseExpiry: '',
            licenseCategory: '',
            aadharNumber: '',
            panNumber: '',
            passportNumber: '',
            passportExpiry: '',
            visaNumber: '',
            visaExpiry: '',

            // Bank Details
            bankName: '',
            upiNumber: '',
            bankBranch: '',
            accountHolderName: '',
            accountNumber: '',
            ifscCode: '',
            accountType: '',
        },
        validationSchema,
        validateOnBlur: true,
        validateOnChange: true,

    });

    useEffect(() => {
        //   console.log("Touched:", formik.touched);
        //   console.log("Errors:", formik.errors);
        //   console.log("SubmitCount:", formik.submitCount);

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
        if (!id) return;

        dispatch(getDriverById(id))
            .unwrap()
            .then(async (res) => {
                const data = res?.data || res;
                console.log("Driver Response:", data);

                let familyRelations = [{ relation: "", name: "", contact: "", age: "" }];

                if (data?.familyRelations?.length > 0) {
                    familyRelations = data.familyRelations.map((item) => ({
                        relation: item.relation || "",
                        name: item.name || "",
                        contact: item.contact || "",
                        age: item.age || "",
                    }));
                }

                let driverExperience = [{ componyName: "", jobTypeId: "", vehicleTypeId: "", to_date: "", from_date: "" }];

                if (data?.driverExperience?.length > 0) {
                    driverExperience = data.driverExperience.map((item) => ({
                        componyName: item.componyName || "",
                        jobTypeId: item.jobTypeId || "",
                        vehicleTypeId: item.vehicleTypeId || "",
                        to_date: item.to_date ? item.to_date.split("T")[0] : "",
                        from_date: item.from_date ? item.from_date.split("T")[0] : ""
                    }));
                }

                // ------------------- SET FORM VALUES -------------------
                formik.setValues({
                    ...formik.values,

                    // Basic
                    firstName: data.firstName || "",
                    middleName: data.middleName || "",
                    lastName: data.lastName || "",
                    dob: data.dob ? data.dob.split("T")[0] : "",
                    gender: data.gender || "",
                    phone1: data.phone1 || "",
                    phone2: data.phone2 || "",
                    email: data.email || "",
                    licenseTypeId: data.licenseTypeId ? String(data.licenseTypeId) : "",
                    smoking: data.smoking || "",
                    color: data.color || "",
                    maritalStatus: data.maritalStatus || "",
                    bodyType: data.bodyType || "",
                    jobTypeId: data.jobTypeId ? String(data.jobTypeId) : "",
                    vehicleTypeId: data.vehicleTypeId ? String(data.vehicleTypeId) : "",
                    totalExperience: data.totalExperience || "",
                    nationality: data.nationality || "",
                    religion: data.religion || "",
                    driverTypeId: data.driverTypeId ? String(data.driverTypeId) : "",
                    sourceTypeId: data.sourceTypeId ? String(data.sourceTypeId) : "",
                    status: data.status || "",
                    currentSalary: data.currentSalary || "",
                    expectedSalaryId: data.expectedSalaryId ? String(data.expectedSalaryId) : "",

                    driverExperience: driverExperience,

                    // Address
                    house: data.house || "",
                    street: data.street || "",
                    landmark: data.landmark || "",
                    city: data.city || "",
                    stateId: data.stateId ? String(data.stateId) : "",
                    pincode: data.pincode || "",
                    countryId: data.countryId ? String(data.countryId) : "",

                    // Permanent Address
                    permanentHouse: data.permanentHouse || "",
                    permanentStreet: data.permanentStreet || "",
                    permanentLandmark: data.permanentLandmark || "",
                    permanentCity: data.permanentCity || "",
                    permanentStateId: data.permanentStateId ? String(data.permanentStateId) : "",
                    permanentPincode: data.permanentPincode || "",
                    permanentCountryId: data.permanentCountryId ? String(data.permanentCountryId) : "",

                    // Education
                    qualification: data?.driverEducation?.[0]?.qualification || "",
                    passingYear: data?.driverEducation?.[0]?.passingYear || "",
                    otherCertifications: data?.driverEducation?.[0]?.otherCertifications || "",

                    // Health
                    bloodGroup: data?.driverHealth?.bloodGroup || "",
                    height: data?.driverHealth?.height || "",
                    weight: data?.driverHealth?.weight || "",
                    medicalCondition: data?.driverHealth?.medicalCondition || "",
                    allergyType: data?.driverHealth?.allergyType || "",
                    regularMedication: data?.driverHealth?.regularMedication || "",
                    disability: data?.driverHealth?.disability || "",

                    // Family
                    // spouseName: data?.driverFamily?.[0]?.spouseName || "",
                    numberOfChildren: data?.driverFamily?.[0]?.numberOfChildren || "",
                    // totalDependents: data?.driverFamily?.[0]?.totalDependents || "",
                    // familyContactNumber: data?.driverFamily?.[0]?.familyContactNumber || "",
                    familyIncome: data?.driverFamily?.[0]?.familyIncome || "",
                    residenceType: data?.driverFamily?.[0]?.residenceType || "",
                    familyAddress: data?.driverFamily?.[0]?.familyAddress || "",

                    // family relations 
                    familyRelations: familyRelations,

                    // Documents
                    licenseNumber: data?.driverDocuments?.[0]?.licenseNumber || "",
                    licenseExpiry: data?.driverDocuments?.[0]?.licenseExpiry?.split("T")[0] || "",
                    licenseCategory: data?.driverDocuments?.[0]?.licenseCategory || "",
                    aadharNumber: data?.driverDocuments?.[0]?.aadharNumber || "",
                    panNumber: data?.driverDocuments?.[0]?.panNumber || "",
                    passportNumber: data?.driverDocuments?.[0]?.passportNumber || "",
                    passportExpiry: data?.driverDocuments?.[0]?.passportExpiry?.split("T")[0] || "",
                    visaNumber: data?.driverDocuments?.[0]?.visaNumber || "",
                    visaExpiry: data?.driverDocuments?.[0]?.visaExpiry?.split("T")[0] || "",

                    // Bank
                    bankName: data?.driverPayment?.bankName || "",
                    upiNumber: data?.driverPayment?.upiNumber || "",
                    bankBranch: data?.driverPayment?.bankBranch || "",
                    accountHolderName: data?.driverPayment?.accountHolderName || "",
                    accountNumber: data?.driverPayment?.accountNumber || "",
                    ifscCode: data?.driverPayment?.ifscCode || "",
                    accountType: data?.driverPayment?.accountType || "",
                });

                // ------------------- IMAGE LOGS -------------------
                // Profile Photo
                if (data.profilePhoto) {
                    const file = await urlToFile(data.profilePhoto, "");
                    setProfilePhotoFile(file);
                    formik.setFieldValue("profilePhoto", data.profilePhoto);
                }

                const docs = data?.driverDocuments?.[0];

                if (docs?.aadharFront) {
                    const file = await urlToFile(docs.aadharFront, "");
                    setAadharFiles([{ file, preview: docs.aadharFront }]);
                    formik.setFieldValue("aadharFront", docs.aadharFront);
                }
                if (docs?.aadharBack) {
                    const file = await urlToFile(docs.aadharBack, "");
                    setAadharFiles([{ file, preview: docs.aadharBack }]);
                }

                if (docs?.licenseFront) {
                    const file = await urlToFile(docs.licenseFront, "");
                    setLicenseFront([{ file, preview: docs.licenseFront }]);
                    formik.setFieldValue("licenseFront", docs.licenseFront);
                }
                if (docs?.licenseBack) {
                    const file = await urlToFile(docs.licenseBack, "");
                    setLicenseBack([{ file, preview: docs.licenseBack }]);
                    formik.setFieldValue("licenseBack", docs.licenseBack);
                }

                if (docs?.panCard) {
                    const file = await urlToFile(docs.panCard, "");
                    setPanFiles([{ file, preview: docs.panCard }]);
                    formik.setFieldValue("panCard", docs.panCard);
                }

                if (docs?.passportImage) {
                    const file = await urlToFile(docs.passportImage, "");
                    setPassportFiles([{ file, preview: docs.passportImage }]);
                    formik.setFieldValue("passportImage", docs.passportImage);
                }

                if (docs?.visaImage) {
                    const file = await urlToFile(docs.visaImage, "");
                    setVisaFiles([{ file, preview: docs.visaImage }]);
                    formik.setFieldValue("visaImage", docs.visaImage);
                }
                if (docs?.policeVerification) {
                    const file = await urlToFile(docs.policeVerification, "");
                    setPoliceFiles([{ file, preview: docs.policeVerification }]);
                    formik.setFieldValue("policeVerification", docs.policeVerification);
                }
                if (docs?.otherDocument) {
                    const file = await urlToFile(docs.otherDocument, "");
                    setOtherDocs([{ file, preview: docs.otherDocument }]);
                    formik.setFieldValue("otherDocument", docs.otherDocument);
                }
                // Education Files
                const edu = data?.driverEducation?.[0];

                if (edu?.marksheet) {
                    const file = await urlToFile(edu?.marksheet, "");
                    setMarksheetFiles([{ file, preview: edu?.marksheet }]);
                    formik.setFieldValue("marksheet", edu?.marksheet);
                }

                if (edu?.certificate) {
                    const file = await urlToFile(edu?.certificate, "");
                    setCertificateFiles([{ file, preview: edu?.certificate }]);
                    formik.setFieldValue("certificate", edu?.certificate);
                }
                // Health Files
                const health = data?.driverHealth;

                if (health?.medicalCertificate) {
                    const file = await urlToFile(health?.medicalCertificate, "");
                    setmedicalcertificateFiles([{ file, preview: health?.medicalCertificate }]);
                    formik.setFieldValue("medicalCertificate", health?.medicalCertificate);
                }
                if (health?.fitnessCertificate) {
                    const file = await urlToFile(health?.fitnessCertificate, "");
                    setfitnesscertificateFiles([{ file, preview: health?.fitnessCertificate }]);
                    formik.setFieldValue("fitnessCertificate", health?.fitnessCertificate);
                }
                if (data?.driverPayment?.bankPassbook) {
                    const file = await urlToFile(data?.driverPayment?.bankPassbook, "");
                    setBankPassbook([{ file, preview: data?.driverPayment?.bankPassbook }]);
                    formik.setFieldValue("bankPassbook", data?.driverPayment?.bankPassbook);
                }
                if (data?.driverPayment?.QRImage) {
                    const file = await urlToFile(data?.driverPayment?.QRImage, "");
                    setQRImage([{ file, preview: data?.driverPayment?.QRImage }]);
                    formik.setFieldValue("QRImage", data?.driverPayment?.QRImage);
                }
            })
            .catch((err) => console.error("Error:", err));
    }, [id]);


    // Clear errors when component mounts or when step changes
    useEffect(() => {
        dispatch(clearError());
        dispatch(getAllActiveCountry());
        dispatch(getAllActiveDriverType());
        dispatch(getAllActiveSource());
        dispatch(getAllActiveExpectedSalary());
        dispatch(getAllActiveLisenseType());
        dispatch(getAllActiveJobType());
        dispatch(getAllActiveVehicleType());
    }, [dispatch, activeStep]);

    // Reset form when component unmounts
    useEffect(() => {
        return () => {
            dispatch(resetDriver());
        };
    }, [dispatch]);

    useEffect(() => {
        if (formik.values.countryId) {
            dispatch(getAllActiveStateByCountryID({ countryId: formik.values.countryId }));
        }
    }, [formik.values.countryId, dispatch]);

    useEffect(() => {
        if (formik.values.permanentCountryId) {
            dispatch(getAllActiveStateByCountryIDForPermanentAddress({ countryId: formik.values.permanentCountryId }));
        }
    }, [formik.values.permanentCountryId, dispatch]);


    // Common handler generator
    const handleFileChange = (fieldName, setter) => (event) => {
        const files = Array.from(event.target.files);
        const withPreview = files.map((file) => ({
            file,
            preview: URL.createObjectURL(file),
        }));
        setter(withPreview);
        formik.setFieldValue(fieldName, files[0]);
    };

    // Reusable preview UI
    const renderPreview = (files) =>
        files.length > 0 && (
            <div style={{ marginTop: "8px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {files.map((item, index) => (
                    <div key={index}>
                        <img
                            src={item.preview}
                            alt={item.file.name}
                            style={{
                                width: "100px",
                                height: "100px",
                                objectFit: "cover",
                                borderRadius: "8px",
                                border: "1px solid #ddd",
                            }}
                        />
                        <div style={{ fontSize: "13px", marginTop: "4px" }}>{item.file.name}</div>
                    </div>
                ))}
            </div>
        );

    const VisuallyHiddenInput = styled("input")({
        clip: "rect(0 0 0 0)",
        clipPath: "inset(50%)",
        height: 1,
        overflow: "hidden",
        position: "absolute",
        bottom: 0,
        left: 0,
        whiteSpace: "nowrap",
        width: 1,
    });

    const sectionStyle = {
        backgroundColor: "#fff",
        padding: "16px",
        borderRadius: "10px",
        border: "1px solid #e5e7eb",
        marginBottom: "20px",
    };

    const sectionHeading = {
        marginBottom: "10px",
        color: "#1f2937",
        fontSize: "16px",
        fontWeight: "600",
    };

    const handleMarksheetChange = (event) => {
        const files = Array.from(event.target.files);
        const withPreview = files.map((file) => ({
            file,
            preview: URL.createObjectURL(file),
        }));
        setMarksheetFiles(withPreview);
        formik.setFieldValue("marksheet", files[0]);
    };

    const handleCertificateChange = (event) => {
        const files = Array.from(event.target.files);
        const withPreview = files.map((file) => ({
            file,
            preview: URL.createObjectURL(file),
        }));
        setCertificateFiles(withPreview);
        formik.setFieldValue("certificate", files[0]);
    };

    const handlefitnesscertificateChange = (event) => {
        const files = Array.from(event.target.files);
        const withPreview = files.map((file) => ({
            file,
            preview: URL.createObjectURL(file),
        }));
        setfitnesscertificateFiles(withPreview);
        formik.setFieldValue("fitnessCertificate", files[0]);
    };

    const handleBankPassbookChange = (event) => {
        const files = Array.from(event.target.files);
        const withPreview = files.map((file) => ({
            file,
            preview: URL.createObjectURL(file),
        }));
        setBankPassbook(withPreview);
        formik.setFieldValue("bankPassbook", files[0]);
    };
    const handleQRImageChange = (event) => {
        const files = Array.from(event.target.files);
        const withPreview = files.map((file) => ({
            file,
            preview: URL.createObjectURL(file),
        }));
        setQRImage(withPreview);
        formik.setFieldValue("QRImage", files[0]);
    };
    const handlemedicalcertificateChange = (event) => {
        const files = Array.from(event.target.files);
        const withPreview = files.map((file) => ({
            file,
            preview: URL.createObjectURL(file),
        }));
        setmedicalcertificateFiles(withPreview);
        formik.setFieldValue("medicalCertificate", files[0]);
    };

    const steps = [
        { label: 'Personal', icon: User },
        { label: 'Education', icon: GraduationCap },
        { label: 'Health', icon: Heart },
        { label: 'Family', icon: Users },
        { label: 'Documents', icon: FileText },
        { label: 'Payment', icon: CreditCard },
    ];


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
            if (fieldName === 'bankPassbook') {
                setBankPassbook(file);
            }
            if (fieldName === 'QRImage') {
                setQRImage(file);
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

    const handleLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;

                    try {
                        const response = await fetch(
                            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
                        );
                        const data = await response.json();

                        if (data && data.address) {
                            const addr = data.address;
                            formik.setValues(prev => ({
                                ...prev,
                                house: addr.house_number || "",
                                street: addr.road || "",
                                landmark: addr.suburb || addr.neighbourhood || "",
                                city: addr.city || addr.town || addr.village || "",
                                stateId: addr.stateId || "",
                                pincode: addr.postcode || "",
                                countryId: addr.countryId || ""
                            }));
                        } else {
                            alert("Unable to retrieve address details.");
                        }
                    } catch (error) {
                        console.error("Error fetching address:", error);
                        alert("Failed to get address details.");
                    }
                },
                (error) => {
                    alert("Unable to fetch your location. Please allow location access.");
                    console.error(error);
                }
            );
        } else {
            alert("Geolocation is not supported by your browser.");
        }
    };

    // Add relation
    const handleAddRelation = () => {
        formik.setFieldValue("familyRelations", [
            ...formik.values.familyRelations,
            { relation: "", name: "", contact: "", age: "" }
        ]);
    };

    // Remove relation
    const handleRemoveRelation = (index) => {
        const updated = [...formik.values.familyRelations];
        updated.splice(index, 1);
        formik.setFieldValue("familyRelations", updated);
    };

    // Update value
    const handleRelationChange = (index, field, value) => {
        const updated = [...formik.values.familyRelations];
        updated[index][field] = value;
        formik.setFieldValue("familyRelations", updated);
    };

    // Add driverExperience
    const handleAdddriverExperience = () => {
        formik.setFieldValue("driverExperience", [
            ...formik.values.driverExperience,
            { componyName: "", jobTypeId: "", vehicleTypeId: "", to_date: "", from_date: "" }
        ]);
    };

    // Remove driverExperience
    const handleRemovedriverExperience = (index) => {
        const updated = [...formik.values.driverExperience];
        updated.splice(index, 1);
        formik.setFieldValue("driverExperience", updated);
    };

    // Update value
    const handledriverExperienceChange = (index, field, value) => {
        const updated = [...formik.values.driverExperience];
        updated[index][field] = value;
        formik.setFieldValue("driverExperience", updated);
    };

    // Handle same as current address checkbox
    const handleSameAsCurrentAddress = (e) => {
        if (e.target.checked) {
            formik.setValues(prev => ({
                ...prev,
                permanentHouse: prev.house,
                permanentStreet: prev.street,
                permanentLandmark: prev.landmark,
                permanentCity: prev.city,
                permanentStateId: prev.stateId,
                permanentPincode: prev.pincode,
                permanentCountryId: prev.countryId
            }));
        }
    };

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

    const DriverExperienceErrorMessage = ({ name }) => {
    const error = getIn(formik.errors, name);
    return  error ? (
        <div style={{
            color: "#ef4444",
            fontSize: "12px",
            marginTop: "-4px",
            marginBottom: "8px",
            padding: "4px 8px",
            borderRadius: "4px",
        }}>
            {error}
        </div>
    ) : null;
};


    // Validation for current step
    const validateCurrentStep = async () => {
        switch (activeStep) {
            case 0:
    const personalFields = [
        "firstName", "lastName", "dob", "gender", "phone1", "email", "profilePhoto",
        "licenseTypeId", "driverTypeId", "house", "landmark", "street", "city", "stateId",
        "pincode", "countryId", "permanentHouse", "permanentStreet", "permanentLandmark",
        "permanentCity", "permanentStateId", "permanentPincode", "permanentCountryId", 
        "middleName", "phone2", "smoking", "color", "maritalStatus", "totalExperience",
        "nationality", "religion", "currentSalary", "expectedSalaryId", "bodyType",
        "sourceTypeId"
    ];

    // 1️⃣ Mark touched
    personalFields.forEach((field) => {
        formik.setFieldTouched(field, true, true);
    });

    // 2️⃣ Validate personal fields
    const errors = await formik.validateForm();
    let personalValid = personalFields.every((field) => !errors[field]);

    // ---------------------------
    // ⭐ DRIVER EXPERIENCE LOGIC
    // ---------------------------

    const expList = formik.values.driverExperience;
    const isFresher = formik.values.totalExperience === "FRESHER";

    let expValid = true;
    const today = new Date();

    // ❗ If FRESHER → skip validation
    if (!isFresher) {
        expList.forEach((exp) => {

            const fromDate = exp.from_date ? new Date(exp.from_date) : null;
            const toDate = exp.to_date ? new Date(exp.to_date) : null;

            // required fields
            if (
                !exp.componyName ||
                !exp.jobTypeId ||
                !exp.vehicleTypeId ||
                !exp.from_date ||
                !exp.to_date
            ) {
                expValid = false;
            }

            // to_date cannot be future
            if (toDate && toDate > today) {
                expValid = false;
            }

            // from_date must be less than to_date
            if (fromDate && toDate && fromDate > toDate) {
                expValid = false;
            }
        });
    }

    return personalValid && expValid;
          
            case 1:
                const EducationFields = [
                    "qualification", "passingYear", "otherCertifications", "marksheet", "certificate"

                ];

                // 1️⃣ Mark fields touched
                EducationFields.forEach((field) => {
                    formik.setFieldTouched(field, true, true);
                });

                // 2️⃣ Trigger validation so Formik updates errors correctly
                const Educationerrors = await formik.validateForm();

                // 3️⃣ Check only personal step fields contain no error
                const EducationstepValid = EducationFields.every((field) => !Educationerrors[field]);

                return EducationstepValid;

            case 2:

                const HealthFields = [
                    "bloodGroup", "height", "weight", "medicalCondition", "allergyType", "regularMedication",
                    "disability", "medicalCertificate", "fitnessCertificate"

                ];

                // 1️⃣ Mark fields touched
                HealthFields.forEach((field) => {
                    formik.setFieldTouched(field, true, true);
                });

                // 2️⃣ Trigger validation so Formik updates errors correctly
                const Healtherrors = await formik.validateForm();

                // 3️⃣ Check only personal step fields contain no error
                const HealthstepValid = HealthFields.every((field) => !Healtherrors[field]);

                return HealthstepValid;

            case 3:
                const FamilyFields = [
                    // "spouseName",
                    //  "totalDependents", "familyContactNumber", 
                    "numberOfChildren", "familyIncome", "residenceType",
                    "familyAddress",

                ];

                // 1️⃣ Mark fields touched
                FamilyFields.forEach((field) => {
                    formik.setFieldTouched(field, true, true);
                });

                // 2️⃣ Trigger validation so Formik updates errors correctly
                const Familyerrors = await formik.validateForm();

                // 3️⃣ Check only personal step fields contain no error
                const FamilystepValid = FamilyFields.every((field) => !Familyerrors[field]);

                    // ---------------------------
    // ⭐FAMILY RELATIONS LOGIC
    // ---------------------------

    const relList = formik.values.familyRelations;

    let relValid = true;

        relList.forEach((rel) => {
            if (
                !rel.name ||
                !rel.contact ||
                !rel.age ||
                !rel.relation
            ) {
                relValid = false;
            }
        });
   

    return FamilystepValid && relValid;


            case 4:

                const documentFields = ["licenseNumber", "licenseExpiry", "licenseCategory", "aadharNumber",
                    'panNumber', "passportNumber", "passportExpiry", "visaNumber", "visaExpiry", "licenseFront",
                    "licenseBack", "aadharFront", "panCard", "passportImage", "visaImage", "policeVerification",
                    "otherDocument"];
                documentFields.forEach((field) => {
                    formik.setFieldTouched(field, true, true);
                });
                const docErrors = await formik.validateForm();
                return documentFields.every((field) => !docErrors[field]);

            case 5:
                const bankFields = [
                    "bankPassbook",
                    "QRImage",
                    "bankName",
                    "upiNumber",
                    "bankBranch",
                    "accountHolderName",
                    "accountNumber",
                    "ifscCode",
                    "accountType"
                ];
                bankFields.forEach((field) => {
                    formik.setFieldTouched(field, true, true);
                });
                const bankErrors = await formik.validateForm();
                return bankFields.every((field) => !bankErrors[field]);

            default:
                return true;
        }
    };


    const handleNextStep = async () => {
        const isValid = await validateCurrentStep();
        if (isValid && activeStep < steps.length - 1) {
            setActiveStep((prev) => prev + 1);
        }
    };

    const handleSubmit = async (values) => {
        try {
            const formDataToSend = new FormData();

            Object.keys(values).forEach(key => {
                if (values[key] !== '' && values[key] !== null && values[key] !== undefined &&
                    key !== "familyRelations" && key !== "driverExperience") {
                    formDataToSend.append(key, values[key]);
                }
            });

            formDataToSend.append(
                "familyRelations",
                JSON.stringify(values.familyRelations)
            );

            formDataToSend.append(
                "driverExperience",
                JSON.stringify(values.driverExperience)
            );
            // Add step as 1 (since we're submitting all data at once)
            formDataToSend.append('step', 1);

            // Add files to FormData
            const addFilesToFormData = (files, fieldName) => {
                if (files && files.length > 0) {
                    files.forEach((fileObj, index) => {
                        formDataToSend.append(fieldName, fileObj.file);
                    });
                }
            };

            // Add all file types according to backend expectations
            addFilesToFormData(marksheetFiles, 'marksheet');
            addFilesToFormData(certificateFiles, 'certificate');
            addFilesToFormData(medicalcertificateFiles, 'medicalCertificate');
            addFilesToFormData(fitnesscertificateFiles, 'fitnessCertificate');
            addFilesToFormData(licenseFront, 'licenseFront');
            addFilesToFormData(licenseBack, 'licenseBack');
            addFilesToFormData(aadharFiles, 'aadharFront');
            addFilesToFormData(aadharFiles, 'aadharBack');
            addFilesToFormData(panFiles, 'panCard');
            addFilesToFormData(passportFiles, 'passportImage');
            addFilesToFormData(visaFiles, 'visaImage');
            addFilesToFormData(policeFiles, 'policeVerification');
            addFilesToFormData(otherDocs, 'otherDocument');
            addFilesToFormData(bankPassbook, 'bankPassbook');
            addFilesToFormData(QRImage, 'QRImage');
            // Add profile photo
            if (profilePhotoFile) {
                formDataToSend.append('profilePhoto', profilePhotoFile);
            }

            console.log("Form data:", values);


            const driverId = id
            const result = await dispatch(updateDriver({ driverId, formData: formDataToSend })).unwrap();
            toast.success(result.message || "Driver registration completed successfully!");
            if (localStorage.getItem("roleName") === "Driver") {
                navigate("/dashboard");
                window.location.reload();
            } else {
                navigate("/driver-list");
            }

            // Reset form after successful submission
            dispatch(resetDriver());
            setActiveStep(0);
            formik.resetForm();
            setFamilyRelations([{ relation: "", name: "", contact: "", age: "" }]);
            setdriverExperience([{ componyName: "", jobTypeId: "", vehicleTypeId: "", to_date: "", from_date: "" }]);
            setUploadedFiles({});
            setPreviewImages({});
            setMarksheetFiles([]);
            setCertificateFiles([]);
            setmedicalcertificateFiles([]);
            setfitnesscertificateFiles([]);
            setLicenseFront([]);
            setLicenseBack([]);
            setAadharFiles([]);
            setPanFiles([]);
            setPassportFiles([]);
            setVisaFiles([]);
            setPoliceFiles([]);
            setOtherDocs([]);
            setProfilePhotoFile(null);
            setBankPassbook([]);
            setQRImage([]);
        } catch (error) {
            console.error("Failed to submit driver:", error);
        }
    };

    const renderStepContent = () => {
        switch (activeStep) {
            case 0:
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        {/* Personal Step Content - Same as before */}
                        {/* <div style={{
                            background: 'linear-gradient(to right, #eff6ff, #e0e7ff)',
                            padding: '24px',
                            borderRadius: '12px',
                            border: '1px solid #bfdbfe'
                        }}> */}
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
                                marginLeft: "22px",
                                marginTop: "-30px"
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

                                {/* <div>
                                    <select
                                        style={selectStyle('status')}
                                        value={formik.values.status}
                                        onChange={formik.handleChange}
                                        name="status"
                                    >
                                        <option value="">Status</option>
                                        <option value="Working">Working</option>
                                        <option value="Non-Working">Non-Working</option>
                                        <option value="Fresher">Fresher</option>
                                    </select>
                                </div> */}

                                <div>
                                    <label className="form-label">Current Salary</label>
                                    <select
                                        style={selectStyle('currentSalary')}
                                        value={formik.values.currentSalary}
                                        onChange={formik.handleChange}
                                        name="currentSalary"
                                    >
                                        <option value="">Current Salary</option>
                                        <option value="0-5">0-5</option>
                                        <option value="5-10">5-10</option>
                                    </select>
                                    <ErrorMessage fieldName="currentSalary" />
                                </div>

                                <div>
                                    <label className="form-label">Expected Salary</label>
                                    <select
                                        style={selectStyle('expectedSalaryId')}
                                        value={formik.values.expectedSalaryId}
                                        onChange={formik.handleChange}
                                        name="expectedSalaryId"
                                    >
                                        <option value="" disabled hidden>
                                            Select Expected Salary
                                        </option>
                                        {ActiveExpectedSalary.length > 0 ? (
                                            ActiveExpectedSalary.map((d) => (
                                                <option key={d.id} value={String(d.id)}>
                                                    {d.salary}
                                                </option>
                                            ))
                                        ) : (
                                            <option disabled>No expected salary available</option>
                                        )}
                                    </select>
                                    <ErrorMessage fieldName="expectedSalaryId" />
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

                                {/* Phone 1 */}
                                <div>
                                    <label className="form-label">Phone 1</label>
                                    <input
                                        type="tel"
                                        placeholder="Phone 1 *"
                                        style={getInputStyle('phone1')}
                                        value={formik.values.phone1}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="phone1"
                                        maxLength="10"
                                        onInput={(e) => {
                                            e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
                                        }}
                                    />
                                    <ErrorMessage fieldName="phone1" />
                                </div>

                                {/* Phone 2 */}
                                <div>
                                    <label className="form-label">Phone 2</label>
                                    <input
                                        type="tel"
                                        placeholder="Phone 2 (Emergency Number)"
                                        style={getInputStyle('phone2')}
                                        value={formik.values.phone2}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="phone2"
                                        maxLength="10"
                                        onInput={(e) => {
                                            e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
                                        }}
                                    />
                                    <ErrorMessage fieldName="phone2" />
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

                                {/* License Type */}

                                <div>
                                    <label className="form-label">License Type</label>
                                    <select
                                        style={selectStyle('licenseTypeId')}
                                        value={formik.values.licenseTypeId}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="licenseTypeId"
                                    >
                                        <option value="" disabled hidden>
                                            Select License Type
                                        </option>
                                        {ActiveLisenseType.length > 0 ? (
                                            ActiveLisenseType.map((d) => (
                                                <option key={d.id} value={String(d.id)}>
                                                    {d.name}
                                                </option>
                                            ))
                                        ) : (
                                            <option disabled>No license type available</option>
                                        )}
                                    </select>
                                    <ErrorMessage fieldName="licenseTypeId" />
                                </div>
                                {/* Other fields */}
                                <div>
                                    <label className="form-label">Smoking</label>
                                    <select
                                        style={selectStyle('smoking')}
                                        value={formik.values.smoking}
                                        onChange={formik.handleChange}
                                        name="smoking"
                                    >
                                        <option value="">Smoking</option>
                                        <option value="Yes">Yes</option>
                                        <option value="No">No</option>
                                    </select>
                                    <ErrorMessage fieldName="smoking" />
                                </div>

                                <div>
                                    <label className="form-label">Color</label>
                                    <select
                                        style={selectStyle('color')}
                                        value={formik.values.color}
                                        onChange={formik.handleChange}
                                        name="color"
                                    >
                                        <option value="">Color</option>
                                        <option value="Light Skin">Light Skin</option>
                                        <option value="Dark Skin">Dark Skin</option>
                                    </select>
                                    <ErrorMessage fieldName="color" />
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
                                    <label className="form-label">Body Type</label>
                                    <select
                                        style={selectStyle('bodyType')}
                                        value={formik.values.bodyType}
                                        onChange={formik.handleChange}
                                        name="bodyType"
                                    >
                                        <option value="">Body Type</option>
                                        <option value="Slim">Slim</option>
                                        <option value="Fit">Fit</option>
                                        <option value="Overweight">Overweight</option>
                                        <option value="Average">Average</option>
                                    </select>
                                    <ErrorMessage fieldName="bodyType" />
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
                                            e.target.value = e.target.value.replace(/[^0-9]/g, "");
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

                                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                                    <button
                                        type="button"
                                        onClick={handleLocation}
                                        style={{
                                            padding: "10px 16px",
                                            background: "#3b82f6",
                                            color: "white",
                                            border: "none",
                                            borderRadius: "6px",
                                            fontSize: "14px",
                                            cursor: "pointer",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "6px"
                                        }}
                                    >
                                        📍 Use Current Location
                                    </button>
                                    <span style={{ fontSize: "12px", color: "#6b7280" }}>
                                        Auto-fill using GPS
                                    </span>
                                </div>
                            </div>

                            <div>
                                <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#4b5563', marginBottom: '12px' }}>Permanent Address</h4>
                                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                                    <input
                                        type="checkbox"
                                        id="sameAsCurrent"
                                        style={{ marginRight: '8px' }}
                                        onChange={handleSameAsCurrentAddress}
                                    />
                                    <label htmlFor="sameAsCurrent" style={{ fontSize: '14px', color: '#374151' }}>
                                        Same as Current Address
                                    </label>
                                </div>

                                <div
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                                        gap: "16px"
                                    }}
                                >
                                    {/* Permanent House */}
                                    <div>
                                        <label className="form-label">House/Flat No.</label>
                                        <input
                                            type="text"
                                            placeholder="House/Flat No. *"
                                            style={getInputStyle('permanentHouse')}
                                            value={formik.values.permanentHouse}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="permanentHouse"
                                        />
                                        <ErrorMessage fieldName="permanentHouse" />
                                    </div>

                                    {/* Permanent Street */}
                                    <div>
                                        <label className="form-label">Street</label>
                                        <input
                                            type="text"
                                            placeholder="Street *"
                                            style={getInputStyle('permanentStreet')}
                                            value={formik.values.permanentStreet}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="permanentStreet"
                                        />
                                        <ErrorMessage fieldName="permanentStreet" />
                                    </div>

                                    {/* Permanent Landmark */}
                                    <div>
                                        <label className="form-label">Landmark</label>
                                        <input
                                            type="text"
                                            placeholder="Landmark"
                                            style={getInputStyle('permanentLandmark')}
                                            value={formik.values.permanentLandmark}
                                            onChange={formik.handleChange}
                                            name="permanentLandmark"
                                        />
                                        <ErrorMessage fieldName="permanentLandmark" />
                                    </div>

                                    {/* Permanent City */}
                                    <div>
                                        <label className="form-label">City</label>
                                        <input
                                            type="text"
                                            placeholder="City *"
                                            style={getInputStyle('permanentCity')}
                                            value={formik.values.permanentCity}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="permanentCity"
                                        />
                                        <ErrorMessage fieldName="permanentCity" />
                                    </div>

                                    {/* Permanent State */}
                                    <div>
                                        <label className="form-label">State</label>
                                        <select
                                            style={selectStyle('permanentStateId')}
                                            value={formik.values.permanentStateId}
                                            onChange={formik.handleChange}
                                            name="permanentStateId"
                                        >
                                            <option value="" disabled hidden>
                                                Select Permanent State
                                            </option>
                                            {permanentStateListByIds.length > 0 ? (
                                                permanentStateListByIds.map((d) => (
                                                    <option key={d.id} value={String(d.id)}>
                                                        {d.name}
                                                    </option>
                                                ))
                                            ) : (
                                                <option disabled>No State available</option>
                                            )}
                                        </select>
                                        <ErrorMessage fieldName="permanentStateId" />
                                    </div>

                                    {/* Permanent Pincode */}
                                    <div>
                                        <label className="form-label">Pin Code </label>
                                        <input
                                            type="text"
                                            placeholder="Pin Code *"
                                            style={getInputStyle('permanentPincode')}
                                            value={formik.values.permanentPincode}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="permanentPincode"
                                            maxLength="6"
                                            onInput={(e) => {
                                                e.target.value = e.target.value.replace(/[^0-9]/g, "");
                                            }}
                                        />
                                        <ErrorMessage fieldName="permanentPincode" />
                                    </div>

                                    {/* Permanent Country */}
                                    <div>
                                        <label className="form-label">Country </label>
                                        <select
                                            style={selectStyle('permanentCountryId')}
                                            value={formik.values.permanentCountryId}
                                            onChange={formik.handleChange}
                                            name="permanentCountryId"
                                        >
                                            <option value="" disabled hidden>
                                                Select Permanent Country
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
                                        <ErrorMessage fieldName="permanentCountryId" />
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div style={{ marginTop: "30px" }}>
                            <div
                                style={{
                                    display: "flow",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    marginBottom: "10px",
                                }}
                            >
                                <h4 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>Driver Experience</h4>



                                <div style={{
                                    display: "grid"
                                }}>
                                    <label className="form-label">Total Experience</label>
                                    <select
                                        style={{
                                            ...selectStyle("totalExperience"),
                                            width: "300px"
                                        }}
                                        value={formik.values.totalExperience}
                                        onChange={formik.handleChange}
                                        name="totalExperience"
                                    >
                                        <option value="">Total Experience</option>
                                        <option value="FRESHER">FRESHER</option>
                                        <option value="1-3 YEARS">1-3 YEARS</option>
                                        <option value="3-6 YEARS">3-6 YEARS</option>
                                        <option value="6-9 YEARS">6-9 YEARS</option>
                                        <option value="9-12 YEARS">9-12 YEARS</option>
                                        <option value="12-15 YEARS">12-15 YEARS</option>
                                    </select>
                                    <ErrorMessage fieldName="totalExperience" />
                                </div>

                                {formik.values.totalExperience !== ("FRESHER" || "") && (
                                    <button
                                        type="button"
                                        onClick={handleAdddriverExperience}
                                        style={{
                                            background: "#1976d2",
                                            color: "#fff",
                                            border: "none",
                                            padding: "8px 14px",
                                            borderRadius: "6px",
                                            cursor: "pointer",
                                        }}
                                    >
                                        + Add Driver Experience
                                    </button>
                                )}

                            </div>

                            {formik.values.totalExperience !== ("FRESHER" || "") && formik.values.driverExperience.map((item, index) => (
                                <div
                                    key={index}
                                    style={{
                                        padding: "15px",
                                        display: "grid",
                                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                                        gap: "12px",
                                        backgroundColor: "#f3f4f6",
                                        borderRadius: "8px",
                                        border: "1px solid #e5e7eb",
                                        marginBottom: "12px",
                                        position: "relative",
                                    }}
                                >
                                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                                        <label className="form-label">Compony Name/Self</label>
                                        <input
                                            type="text"
                                            style={{
                                                padding: "8px",
                                                borderRadius: "6px",
                                                border: "1px solid #d1d5db",
                                                height: "41px"
                                            }}
                                            placeholder="Compony Name/Self"
                                            value={item.componyName}
                                            onChange={(e) =>
                                                handledriverExperienceChange(index, "componyName", e.target.value)
                                            }
                                            className="form-control"
                                        />
                                        <DriverExperienceErrorMessage name={`driverExperience[${index}].componyName`} />
                                    </div>

                                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                                        <label className="form-label">Job Type</label>
                                        <select
                                            style={selectStyle('jobTypeId')}
                                            value={item.jobTypeId}
                                            onChange={(e) =>
                                                handledriverExperienceChange(index, "jobTypeId", e.target.value)
                                            }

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
                                         <DriverExperienceErrorMessage name={`driverExperience[${index}].jobTypeId`} />
                                    </div>

                                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>

                                        <label className="form-label">Vehicle Type</label>
                                        <select
                                            style={selectStyle('vehicleTypeId')}
                                            value={item.vehicleTypeId}
                                            onChange={(e) =>
                                                handledriverExperienceChange(index, "vehicleTypeId", e.target.value)
                                            }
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
                                        
  <DriverExperienceErrorMessage name={`driverExperience[${index}].vehicleTypeId`} />
                                    </div>

                                    <div>
                                        <label className="form-label">From Date</label>
                                        <input
                                            type="date"
                                            placeholder="From Date *"
                                            style={getInputStyle('from_date')}
                                            value={item.from_date}
                                            onChange={(e) =>
                                                handledriverExperienceChange(index, "from_date", e.target.value)
                                            }
                                            onBlur={formik.handleBlur}
                                            name="from_date"
                                        />
                                            <DriverExperienceErrorMessage name={`driverExperience[${index}].from_date`} />
                                    </div>

                                    <div>
                                        <label className="form-label">To Date</label>
                                        <input
                                            type="date"
                                            placeholder="To Date *"
                                            style={getInputStyle('to_date')}
                                            value={item.to_date}
                                            onChange={(e) =>
                                                handledriverExperienceChange(index, "to_date", e.target.value)
                                            }
                                            onBlur={formik.handleBlur}
                                            name="to_date"
                                        />
                                            <DriverExperienceErrorMessage name={`driverExperience[${index}].to_date`} />
                                    </div>


                                    {formik.values.driverExperience.length > 1 && (
                                        <div
                                            style={{
                                                position: "absolute",
                                                top: "10px",
                                                right: "10px",
                                            }}
                                        >
                                            <Tooltip title="Delete">
                                                <IconButton onClick={() => handleRemovedriverExperience(index)}>
                                                    <Delete color="error" />
                                                </IconButton>
                                            </Tooltip>
                                        </div>
                                    )}
                                </div>
                            ))}

                        </div>



                    </div>
                );

            case 1:
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>Educational Qualifications</h3>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                                    gap: "16px",
                                }}
                            >
                                <div>
                                    <label className="form-label">Qualification </label>
                                    <select
                                        style={selectStyle('qualification')}
                                        value={formik.values.qualification}
                                        onChange={formik.handleChange}
                                        name="qualification"
                                    >
                                        <option value="">Qualification</option>
                                        <option value="1-12">1-12</option>
                                        <option value="Graduation">Graduation</option>
                                        <option value="Post Graduation">Post Graduation</option>
                                    </select>
                                    <ErrorMessage fieldName="qualification" />
                                </div>

                                <div>
                                    <label className="form-label">Passing Year </label>
                                    <input
                                        type="number"
                                        placeholder="Passing Year"
                                        style={getInputStyle('passingYear')}
                                        value={formik.values.passingYear}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="passingYear"
                                    />
                                    <ErrorMessage fieldName="passingYear" />
                                </div>

                                <div>
                                    <label className="form-label">Other Certifications</label>
                                    <input
                                        type="text"
                                        placeholder="Other Certifications"
                                        style={getInputStyle('otherCertifications')}
                                        value={formik.values.otherCertifications}
                                        onChange={formik.handleChange}
                                        name="otherCertifications"
                                    />
                                    <ErrorMessage fieldName="otherCertifications" />
                                </div>

                                {/* Upload Marksheet */}
                                <div>

                                    <Button
                                        component="label"
                                        variant="contained"
                                        startIcon={<CloudUploadIcon />}
                                    >
                                        Upload Marksheet
                                        <VisuallyHiddenInput
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={handleMarksheetChange}
                                        />
                                    </Button>
                                    <ErrorMessage fieldName="marksheet" />
                                    {renderPreview(marksheetFiles)}
                                </div>

                                {/* Upload Certificate */}
                                <div>
                                    <Button
                                        component="label"
                                        variant="contained"
                                        startIcon={<CloudUploadIcon />}
                                    >
                                        Upload Other Certificate
                                        <VisuallyHiddenInput
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={handleCertificateChange}
                                        />
                                    </Button>
                                    <ErrorMessage fieldName="certificate" />
                                    {renderPreview(certificateFiles)}
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 2:
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div>
                            <h3
                                style={{
                                    fontSize: "18px",
                                    fontWeight: "600",
                                    color: "#374151",
                                    marginBottom: "16px",
                                }}
                            >
                                Health Information
                            </h3>

                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                                    gap: "16px",
                                }}
                            >
                                <div>
                                    <label className="form-label">Select Blood Group</label>
                                    <select
                                        style={selectStyle('bloodGroup')}
                                        value={formik.values.bloodGroup}
                                        onChange={formik.handleChange}
                                        name="bloodGroup"
                                    >
                                        <option value="">Select Blood Group</option>
                                        <option value="A+">A+</option>
                                        <option value="A-">A-</option>
                                        <option value="B+">B+</option>
                                        <option value="B-">B-</option>
                                        <option value="O+">O+</option>
                                        <option value="O-">O-</option>
                                        <option value="AB+">AB+</option>
                                        <option value="AB-">AB-</option>
                                    </select>
                                    <ErrorMessage fieldName="bloodGroup" />
                                </div>

                                <div>
                                    <label className="form-label">Select Height (cm)</label>
                                    <select
                                        style={selectStyle('height')}
                                        value={formik.values.height}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="height"
                                    >
                                        <option value="">Select Height (cm)</option>
                                        {[...Array(81)].map((_, i) => (
                                            <option key={i} value={140 + i}>{140 + i}</option>
                                        ))}
                                    </select>
                                    <ErrorMessage fieldName="height" />
                                </div>

                                <div>
                                    <label className="form-label">Select Weight (kg)</label>
                                    <select
                                        style={selectStyle('weight')}
                                        value={formik.values.weight}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="weight"
                                    >
                                        <option value="">Select Weight (kg)</option>
                                        {[...Array(71)].map((_, i) => (
                                            <option key={i} value={40 + i}>{40 + i}</option>
                                        ))}
                                    </select>
                                    <ErrorMessage fieldName="weight" />
                                </div>

                                <div style={{ gridColumn: "span 2" }}>
                                    <label className="form-label">Select Medical Condition</label>
                                    <select
                                        style={selectStyle('medicalCondition')}
                                        value={formik.values.medicalCondition}
                                        onChange={formik.handleChange}
                                        name="medicalCondition"
                                    >
                                        <option value="">Select Medical Condition</option>
                                        <option value="None">None</option>
                                        <option value="Diabetes">Diabetes</option>
                                        <option value="Hypertension">Hypertension</option>
                                        <option value="Asthma">Asthma</option>
                                        <option value="Heart Disease">Heart Disease</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    <ErrorMessage fieldName="medicalCondition" />
                                </div>

                                <div>
                                    <label className="form-label">Select Allergy Type</label>
                                    <select
                                        style={selectStyle('allergyType')}
                                        value={formik.values.allergyType}
                                        onChange={formik.handleChange}
                                        name="allergyType"
                                    >
                                        <option value="">Select Allergy Type</option>
                                        <option value="None">None</option>
                                        <option value="Food Allergy">Food Allergy</option>
                                        <option value="Dust Allergy">Dust Allergy</option>
                                        <option value="Drug Allergy">Drug Allergy</option>
                                        <option value="Pollen Allergy">Pollen Allergy</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    <ErrorMessage fieldName="allergyType" />
                                </div>

                                <div style={{ gridColumn: "span 2" }}>
                                    <label className="form-label">Select Regular Medication</label>
                                    <select
                                        style={selectStyle('regularMedication')}
                                        value={formik.values.regularMedication}
                                        onChange={formik.handleChange}
                                        name="regularMedication"
                                    >
                                        <option value="">Select Regular Medication</option>
                                        <option value="None">None</option>
                                        <option value="Insulin">Insulin</option>
                                        <option value="Blood Pressure Medicine">Blood Pressure Medicine</option>
                                        <option value="Thyroid Medicine">Thyroid Medicine</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    <ErrorMessage fieldName="regularMedication" />
                                </div>

                                <div>
                                    <label className="form-label">Select Disability (if any)</label>
                                    <select
                                        style={selectStyle('disability')}
                                        value={formik.values.disability}
                                        onChange={formik.handleChange}
                                        name="disability"
                                    >
                                        <option value="">Select Disability (if any)</option>
                                        <option value="None">None</option>
                                        <option value="Hearing Impairment">Hearing Impairment</option>
                                        <option value="Vision Impairment">Vision Impairment</option>
                                        <option value="Physical Disability">Physical Disability</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    <ErrorMessage fieldName="disability" />
                                </div>

                                <div>
                                    <Button
                                        component="label"
                                        variant="contained"
                                        startIcon={<CloudUploadIcon />}
                                    >
                                        Upload Medical Certificate
                                        <VisuallyHiddenInput
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={handlemedicalcertificateChange}
                                        />
                                    </Button>
                                    <ErrorMessage fieldName="medicalCertificate" />
                                    {renderPreview(medicalcertificateFiles)}
                                </div>

                                <div>
                                    <Button
                                        component="label"
                                        variant="contained"
                                        startIcon={<CloudUploadIcon />}
                                    >
                                        Upload Fitness Certificate
                                        <VisuallyHiddenInput
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={handlefitnesscertificateChange}
                                        />
                                    </Button>
                                    <ErrorMessage fieldName="fitnessCertificate" />
                                    {renderPreview(fitnesscertificateFiles)}
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 3:
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div>
                            <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
                                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>Family Information</h3>

                                <div
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                                        gap: "16px",
                                    }}
                                >
                                    {/* <div>
                                        <label className="form-label">Spouse Name</label>
                                        <input
                                            type="text"
                                            placeholder="Spouse Name"
                                            style={getInputStyle('spouseName')}
                                            value={formik.values.spouseName}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="spouseName"
                                            onInput={(e) => {
                                                e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                                            }}
                                        />
                                        <ErrorMessage fieldName="spouseName" />
                                    </div> */}

                                    <div>
                                        <label className="form-label">Number of Children</label>
                                        <input
                                            type="number"
                                            placeholder="Number of Children"
                                            style={getInputStyle('numberOfChildren')}
                                            value={formik.values.numberOfChildren}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="numberOfChildren"
                                        />
                                        <ErrorMessage fieldName="numberOfChildren" />
                                    </div>

                                    {/* <div>
                                        <label className="form-label">Total Dependents</label>
                                        <input
                                            type="number"
                                            placeholder="Total Dependents"
                                            style={getInputStyle('totalDependents')}
                                            value={formik.values.totalDependents}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="totalDependents"
                                        />
                                        <ErrorMessage fieldName="totalDependents" />
                                    </div>

                                    <div>
                                        <label className="form-label">Family Contact Number</label>
                                        <input
                                            type="tel"
                                            placeholder="Family Contact Number"
                                            style={getInputStyle('familyContactNumber')}
                                            value={formik.values.familyContactNumber}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="familyContactNumber"
                                            maxLength="10"
                                            onInput={(e) => {
                                                e.target.value = e.target.value.replace(/[^0-9]/g, "");
                                            }}
                                        />
                                        <ErrorMessage fieldName="familyContactNumber" />
                                    </div> */}

                                    <div>
                                        <label className="form-label">Family Income (Optional)</label>
                                        <input
                                            type="text"
                                            placeholder="Family Income (Optional)"
                                            style={getInputStyle('familyIncome')}
                                            value={formik.values.familyIncome}
                                            onChange={formik.handleChange}
                                            name="familyIncome"

                                            onInput={(e) => {
                                                e.target.value = e.target.value.replace(/[^0-9]/g, "");
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label className="form-label">Residence Type (Owned/Rented)</label>
                                        <input
                                            type="text"
                                            placeholder="Residence Type (Owned/Rented)"
                                            style={getInputStyle('residenceType')}
                                            value={formik.values.residenceType}
                                            onChange={formik.handleChange}
                                            name="residenceType"
                                            onInput={(e) => {
                                                e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                                            }}
                                        />
                                    </div>

                                    <div style={{ gridColumn: "1 / -1" }}>
                                        <label className="form-label">Complete Address</label>
                                        <textarea
                                            placeholder="Complete Address"
                                            rows="3"
                                            style={getInputStyle('familyAddress')}
                                            value={formik.values.familyAddress}
                                            onChange={formik.handleChange}
                                            name="familyAddress"
                                        ></textarea>
                                    </div>
                                </div>

                                <div style={{ marginTop: "30px" }}>
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            marginBottom: "10px",
                                        }}
                                    >
                                        <h4 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>Family Relations</h4>

                                        <button
                                            type="button"
                                            onClick={handleAddRelation}
                                            style={{
                                                background: "#1976d2",
                                                color: "#fff",
                                                border: "none",
                                                padding: "8px 14px",
                                                borderRadius: "6px",
                                                cursor: "pointer",
                                            }}
                                        >
                                            + Add Relation
                                        </button>
                                    </div>

                                    {formik.values.familyRelations.map((item, index) => (
                                        <div
                                            key={index}
                                            style={{
                                                padding: "15px",
                                                display: "grid",
                                                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                                                gap: "12px",
                                                backgroundColor: "#f3f4f6",
                                                borderRadius: "8px",
                                                border: "1px solid #e5e7eb",
                                                marginBottom: "12px",
                                                position: "relative",
                                            }}
                                        >
                                            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                                                <label className="form-label">Select Relation</label>
                                                <select
                                                    value={item.relation}
                                                    onChange={(e) =>
                                                        handleRelationChange(index, "relation", e.target.value)
                                                    }
                                                    className="form-select"
                                                >
                                                    <option value="">Select Relation</option>
                                                    <option value="Father">Father</option>
                                                    <option value="Mother">Mother</option>
                                                    <option value="Wife">Wife</option>
                                                    <option value="Son">Son</option>
                                                      <option value="Husband">Husband</option>
                                                    <option value="Daughter">Daughter</option>
                                                    <option value="Brother">Brother</option>
                                                    <option value="Sister">Sister</option>
                                                </select>
                                                   <DriverExperienceErrorMessage name={`familyRelations[${index}].relation`} />
                                            </div>

                                            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                                                <label className="form-label">Name</label>
                                                <input
                                                    type="text"
                                                    placeholder="Name"
                                                    value={item.name}
                                                    onChange={(e) =>
                                                        handleRelationChange(index, "name", e.target.value)
                                                    }
                                                    className="form-control"
                                                    onInput={(e) => {
                                                        e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                                                    }}
                                                />
                                                  <DriverExperienceErrorMessage name={`familyRelations[${index}].name`} />
                                            </div>

                                            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                                                <label className="form-label">Number</label>
                                                <input
                                                    type="tel"
                                                    placeholder="Contact Number"
                                                    value={item.contact}
                                                    onChange={(e) =>
                                                        handleRelationChange(index, "contact", e.target.value)
                                                    }
                                                    className="form-control"
                                                    maxLength="10"
                                                    onInput={(e) => {
                                                        e.target.value = e.target.value.replace(/[^0-9]/g, "");
                                                    }}
                                                />
                                                    <DriverExperienceErrorMessage name={`familyRelations[${index}].contact`} />
                                            </div>

                                            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                                                <label className="form-label">Age</label>
                                                <input
                                                    type="number"
                                                    placeholder="Age"
                                                    value={item.age}
                                                    onChange={(e) =>
                                                        handleRelationChange(index, "age", e.target.value)
                                                    }
                                                    className="form-control"
                                                    onInput={(e) => {
                                                        e.target.value = e.target.value.replace(/[^0-9]/g, "");
                                                    }}
                                                />
                                                    <DriverExperienceErrorMessage name={`familyRelations[${index}].age`} />
                                            </div>

                                            {formik.values.familyRelations.length > 1 && (
                                                <div
                                                    style={{
                                                        position: "absolute",
                                                        top: "10px",
                                                        right: "10px",
                                                    }}
                                                >
                                                    <Tooltip title="Delete">
                                                        <IconButton onClick={() => handleRemoveRelation(index)}>
                                                            <Delete color="error" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </div>
                                            )}
                                        </div>
                                    ))}

                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 4:
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                        <div
                            style={{
                                backgroundColor: "#f9fafb",
                                padding: "24px",
                                borderRadius: "12px",
                                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                                marginTop: "24px",
                            }}
                        >
                            <h3
                                style={{
                                    fontSize: "18px",
                                    fontWeight: "600",
                                    color: "#374151",
                                    marginBottom: "20px",
                                    borderBottom: "2px solid #e5e7eb",
                                    paddingBottom: "8px",
                                }}
                            >
                                Document Details
                            </h3>

                            {/* DRIVER LICENSE SECTION */}
                            <div style={sectionStyle}>
                                <h4 style={sectionHeading}>Driver License Details</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                                    <div>
                                        <label className="form-label">Driver License Number</label>
                                        <input
                                            type="text"
                                            placeholder="Driver License Number *"
                                            style={getInputStyle('licenseNumber')}
                                            value={formik.values.licenseNumber}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="licenseNumber"
                                        />
                                        <ErrorMessage fieldName="licenseNumber" />
                                    </div>

                                    <div>
                                        <label className="form-label">License Expiry Date</label>
                                        <input
                                            type="date"
                                            placeholder="License Expiry Date"
                                            style={getInputStyle('licenseExpiry')}
                                            value={formik.values.licenseExpiry}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="licenseExpiry"
                                        />
                                        <ErrorMessage fieldName="licenseExpiry" />
                                    </div>

                                    <div>
                                        <label className="form-label">License Category</label>
                                        <input
                                            type="text"
                                            placeholder="License Category (LMV, HMV)"
                                            style={getInputStyle('licenseCategory')}
                                            value={formik.values.licenseCategory}
                                            onChange={formik.handleChange}
                                            name="licenseCategory"
                                        />
                                        <ErrorMessage fieldName="licenseCategory" />
                                    </div>
                                    <div>
                                        <Button variant="contained" component="label" startIcon={<CloudUploadIcon />}>
                                            Upload License (Front)
                                            <VisuallyHiddenInput type="file" multiple accept="image/*" onChange={handleFileChange("licenseFront", setLicenseFront)} />
                                        </Button>
                                        <ErrorMessage fieldName="licenseFront" />
                                        {renderPreview(licenseFront)}
                                    </div>
                                    <div>
                                        <Button variant="contained" component="label" startIcon={<CloudUploadIcon />}>
                                            Upload License (Back)
                                            <VisuallyHiddenInput type="file" multiple accept="image/*" onChange={handleFileChange("licenseBack", setLicenseBack)} />
                                        </Button>
                                        <ErrorMessage fieldName="licenseBack" />
                                        {renderPreview(licenseBack)}
                                    </div>
                                </div>
                            </div>

                            {/* AADHAR SECTION */}
                            <div style={sectionStyle}>
                                <h4 style={sectionHeading}>Aadhar Details</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                                    <div>
                                        <label className="form-label">Aadhar Card Number</label>
                                        <input
                                            type="text"
                                            placeholder="Aadhar Card Number"
                                            style={getInputStyle('aadharNumber')}
                                            value={formik.values.aadharNumber}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="aadharNumber"
                                            maxLength="12"
                                            onInput={(e) => {
                                                e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
                                            }}
                                        />
                                        <ErrorMessage fieldName="aadharNumber" />
                                    </div>
                                    <div>
                                        <Button variant="contained" component="label" startIcon={<CloudUploadIcon />}>
                                            Upload Aadhar Card
                                            <VisuallyHiddenInput type="file" multiple accept="image/*" onChange={handleFileChange("aadharFront", setAadharFiles)} />
                                        </Button>
                                        <ErrorMessage fieldName="aadharFront" />
                                        {renderPreview(aadharFiles)}
                                    </div>
                                </div>
                            </div>

                            {/* PAN SECTION */}
                            <div style={sectionStyle}>
                                <h4 style={sectionHeading}>PAN Details</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                                    <div>
                                        <label className="form-label">PAN Card Number</label>
                                        <input
                                            type="text"
                                            placeholder="PAN Card Number"
                                            style={getInputStyle('panNumber')}
                                            value={formik.values.panNumber}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="panNumber"
                                        />
                                        <ErrorMessage fieldName="panNumber" />
                                    </div>
                                    <div>
                                        <Button variant="contained" component="label" startIcon={<CloudUploadIcon />}>
                                            Upload PAN Card
                                            <VisuallyHiddenInput type="file" multiple accept="image/*" onChange={handleFileChange("panCard", setPanFiles)} />
                                        </Button>
                                        <ErrorMessage fieldName="panCard" />
                                        {renderPreview(panFiles)}
                                    </div>
                                </div>
                            </div>

                            {/* PASSPORT SECTION */}
                            <div style={sectionStyle}>
                                <h4 style={sectionHeading}>Passport Details</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                                    <div>
                                        <label className="form-label">Passport Number</label>
                                        <input
                                            type="text"
                                            placeholder="Passport Number"
                                            style={getInputStyle('passportNumber')}
                                            value={formik.values.passportNumber}
                                            onChange={formik.handleChange}
                                            name="passportNumber"
                                        />
                                        <ErrorMessage fieldName="passportNumber" />
                                    </div>

                                    <div>
                                        <label className="form-label">Passport Expiry</label>
                                        <input
                                            type="date"
                                            placeholder="Passport Expiry"
                                            style={getInputStyle('passportExpiry')}
                                            value={formik.values.passportExpiry}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="passportExpiry"
                                        />
                                        <ErrorMessage fieldName="passportExpiry" />
                                    </div>
                                    <div>
                                        <Button variant="contained" component="label" startIcon={<CloudUploadIcon />}>
                                            Upload Passport Photo
                                            <VisuallyHiddenInput type="file" multiple accept="image/*" onChange={handleFileChange("passportImage", setPassportFiles)} />
                                        </Button>
                                        <ErrorMessage fieldName="passportImage" />
                                        {renderPreview(passportFiles)}
                                    </div>
                                </div>
                            </div>

                            {/* VISA SECTION */}
                            <div style={sectionStyle}>
                                <h4 style={sectionHeading}>Visa Details</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                                    <div>
                                        <label className="form-label">Visa Number</label>
                                        <input
                                            type="text"
                                            placeholder="Visa Number"
                                            style={getInputStyle('visaNumber')}
                                            value={formik.values.visaNumber}
                                            onChange={formik.handleChange}
                                            name="visaNumber"
                                            maxLength="16"
                                            onInput={(e) => {
                                                e.target.value = e.target.value.replace(/[^0-9]/g, "");
                                            }}
                                        />
                                        <ErrorMessage fieldName="visaNumber" />
                                    </div>

                                    <div>
                                        <label className="form-label">Visa Expiry</label>
                                        <input
                                            type="date"
                                            placeholder="Visa Expiry"
                                            style={getInputStyle('visaExpiry')}
                                            value={formik.values.visaExpiry}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            name="visaExpiry"
                                        />
                                        <ErrorMessage fieldName="visaExpiry" />
                                    </div>
                                    <div>
                                        <Button variant="contained" component="label" startIcon={<CloudUploadIcon />}>
                                            Upload Visa Copy
                                            <VisuallyHiddenInput type="file" multiple accept="image/*" onChange={handleFileChange("visaImage", setVisaFiles)} />
                                        </Button>
                                        <ErrorMessage fieldName="visaImage" />
                                        {renderPreview(visaFiles)}
                                    </div>
                                </div>
                            </div>

                            {/* POLICE & OTHER DOCS */}
                            <div style={sectionStyle}>
                                <h4 style={sectionHeading}>Additional Documents</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                                    <div>
                                        <Button variant="contained" component="label" startIcon={<CloudUploadIcon />}>
                                            Upload Police Verification
                                            <VisuallyHiddenInput type="file" multiple accept="image/*" onChange={handleFileChange("policeVerification", setPoliceFiles)} />
                                        </Button>
                                        <ErrorMessage fieldName="policeVerification" />
                                        {renderPreview(policeFiles)}
                                    </div>
                                    <div>
                                        <Button variant="contained" component="label" startIcon={<CloudUploadIcon />}>
                                            Upload Other Documents
                                            <VisuallyHiddenInput type="file" multiple accept="image/*" onChange={handleFileChange("otherDocument", setOtherDocs)} />
                                        </Button>
                                        <ErrorMessage fieldName="otherDocument" />
                                        {renderPreview(otherDocs)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 5:
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <CreditCard style={{ width: '20px', height: '20px' }} /> Bank Documents
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                            <div>
                                <Button
                                    component="label"
                                    variant="contained"
                                    startIcon={<CloudUploadIcon />}
                                >
                                    Upload Bank Passbook
                                    <VisuallyHiddenInput
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        onChange={handleBankPassbookChange}
                                    />
                                </Button>
                                <ErrorMessage fieldName="bankPassbook" />
                                {renderPreview(bankPassbook)}
                            </div>

                            <div>
                                <Button
                                    component="label"
                                    variant="contained"
                                    startIcon={<CloudUploadIcon />}
                                >
                                    Upload QR Code
                                    <VisuallyHiddenInput
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        onChange={handleQRImageChange}
                                    />
                                </Button>
                                <ErrorMessage fieldName="QRImage" />
                                {renderPreview(QRImage)}
                            </div>


                        </div>


                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>Bank Details</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                                <div>
                                    <label className="form-label">Bank Name </label>
                                    <input
                                        type="text"
                                        placeholder="Bank Name *"
                                        style={getInputStyle('bankName')}
                                        value={formik.values.bankName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="bankName"
                                        onInput={(e) => {
                                            e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                                        }}
                                    />
                                    <ErrorMessage fieldName="bankName" />
                                </div>

                                <div>
                                    <label className="form-label">Bank Branch </label>
                                    <input
                                        type="text"
                                        placeholder="Bank Branch"
                                        style={getInputStyle('bankBranch')}
                                        value={formik.values.bankBranch}
                                        onChange={formik.handleChange}
                                        name="bankBranch"
                                        onInput={(e) => {
                                            e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                                        }}
                                    />
                                    <ErrorMessage fieldName="bankBranch" />
                                </div>

                                <div>
                                    <label className="form-label">Account Holder Name</label>
                                    <input
                                        type="text"
                                        placeholder="Account Holder Name *"
                                        style={getInputStyle('accountHolderName')}
                                        value={formik.values.accountHolderName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="accountHolderName"
                                        onInput={(e) => {
                                            e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                                        }}
                                    />
                                    <ErrorMessage fieldName="accountHolderName" />
                                </div>

                                <div>
                                    <label className="form-label">Account Number</label>
                                    <input
                                        type="text"
                                        placeholder="Account Number *"
                                        style={getInputStyle('accountNumber')}
                                        value={formik.values.accountNumber}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="accountNumber"
                                        maxLength="18"
                                        onInput={(e) => {
                                            e.target.value = e.target.value.replace(/[^0-9]/g, "");
                                        }}
                                    />
                                    <ErrorMessage fieldName="accountNumber" />
                                </div>

                                <div>
                                    <label className="form-label">IFSC Code</label>
                                    <input
                                        type="text"
                                        placeholder="IFSC Code *"
                                        style={getInputStyle('ifscCode')}
                                        value={formik.values.ifscCode}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="ifscCode"
                                    />
                                    <ErrorMessage fieldName="ifscCode" />
                                </div>

                                <div>
                                    <label className="form-label">Account Type</label>
                                    <select
                                        style={selectStyle('accountType')}
                                        value={formik.values.accountType}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="accountType"
                                    >
                                        <option value="">Account Type *</option>
                                        <option value="Savings">Savings</option>
                                        <option value="Current">Current</option>
                                    </select>
                                    <ErrorMessage fieldName="accountType" />
                                </div>

                                <div>
                                    <label className="form-label">UPI </label>
                                    <input
                                        type="text"
                                        placeholder="UPI *"
                                        style={getInputStyle('upiNumber')}
                                        value={formik.values.upiNumber}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        name="upiNumber"

                                    />
                                    <ErrorMessage fieldName="upiNumber" />
                                </div>


                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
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

        if (activeStep !== steps.length - 1) return;
        // formik.setTouched(
        //     Object.keys(formik.values).reduce((acc, key) => {
        //         acc[key] = true;
        //         return acc;
        //     }, {})
        // );

        // if (!formik.isValid) return;
        // await handleSubmit(formik.values);
        const isValid = await validateCurrentStep();
        if (isValid) {
            await handleSubmit(formik.values);
        }
    };

       const back = () => {
   if (localStorage.getItem("roleName") === "Driver") {
        navigate("/dashboard");
        window.location.reload();
      } else {
        navigate("/driver-list");
      }

  };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)',
            padding: '32px 16px'
        }}>
                <button
                                type="button"
                                  onClick={back}
                                style={{
                                    ...buttonStyle,
                                    background: 'white',
                                    color: '#374151',
                                    border: '2px solid #d1d5db',
                                    float:"right"
                                }}
                            >
                                ← Back
                            </button>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                <ToastContainer position="top-right" autoClose={2000} />
                <div style={{ marginBottom: '24px' }}>
                    <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>Home / Edit Driver</p>
                    <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#1f2937' }}>Driver Registration</h1>
                </div>

                <form onSubmit={formik.handleSubmit}>
                    <div style={{
                        background: 'white',
                        borderRadius: '16px',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                        overflow: 'hidden'
                    }}>
                        {/* Stepper Header */}
                        <div style={{
                            background: 'linear-gradient(to right, #2563eb, #4f46e5)',
                            padding: '24px'
                        }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                maxWidth: '1000px',
                                margin: '0 auto',
                                position: 'relative'
                            }}>
                                {steps.map((step, index) => {
                                    const Icon = step.icon;
                                    const isActive = index === activeStep;
                                    const isCompleted = index < activeStep;

                                    return (
                                        <div key={index} 
                                         onClick={() => setActiveStep(index)} 
                                         style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            position: 'relative',
                                            flex: '1',
                                            zIndex: 1
                                        }}>
                                            {index > 0 && (
                                                <div style={{
                                                    position: 'absolute',
                                                    top: '20px',
                                                    right: '50%',
                                                    width: '100%',
                                                    height: '2px',
                                                    background: isCompleted ? 'white' : 'rgba(255, 255, 255, 0.3)',
                                                    zIndex: 0
                                                }} />
                                            )}
                                            <div style={{
                                                position: 'relative',
                                                zIndex: 10,
                                                width: '48px',
                                                height: '48px',
                                                borderRadius: '50%',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                transition: 'all 0.3s',
                                                background: isActive ? 'white' : isCompleted ? 'white' : 'rgba(255, 255, 255, 0.2)',
                                                color: isActive ? '#2563eb' : isCompleted ? '#059669' : 'white',
                                                transform: isActive ? 'scale(1.1)' : 'scale(1)',
                                                boxShadow: isActive ? '0 4px 6px rgba(0, 0, 0, 0.1)' : 'none'
                                            }}>
                                                {isCompleted ? <Check style={{ width: '24px', height: '24px' }} /> : <Icon style={{ width: '24px', height: '24px' }} />}
                                            </div>
                                            <span style={{
                                                marginTop: '8px',
                                                fontSize: '13px',
                                                fontWeight: '500',
                                                color: isActive ? 'white' : 'rgba(255, 255, 255, 0.7)'
                                            }}>
                                                {step.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Content */}
                        <div style={{ padding: '32px' }}>
                            {renderStepContent()}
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
                                onClick={() => setActiveStep(prev => prev - 1)}
                                disabled={activeStep === 0}
                                style={{
                                    ...buttonStyle,
                                    background: 'white',
                                    color: '#374151',
                                    border: '2px solid #d1d5db',
                                    opacity: activeStep === 0 ? 0.5 : 1,
                                    cursor: activeStep === 0 ? 'not-allowed' : 'pointer'
                                }}
                            >
                                ← Back
                            </button>

                            <div style={{ display: 'flex', gap: '12px' }}>
                                {/* <button
                                    type="button"
                                    style={{
                                        ...buttonStyle,
                                        background: 'white',
                                        color: '#2563eb',
                                        border: '2px solid #2563eb'
                                    }}
                                >
                                    Save Draft
                                </button> */}

                                {activeStep === steps.length - 1 ? (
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

                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleNextStep}
                                        style={{
                                            ...buttonStyle,
                                            background: 'linear-gradient(to right, #2563eb, #4f46e5)',
                                            color: 'white',
                                            padding: '12px 32px',
                                            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                                        }}
                                    >
                                        Next →
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Success Message */}
                        {success && (
                            <div style={{
                                padding: '16px',
                                margin: '16px 32px',
                                background: '#d1fae5',
                                border: '1px solid #a7f3d0',
                                borderRadius: '8px',
                                color: '#065f46'
                            }}>
                                ✅ {success}
                            </div>
                        )}

                        {/* Error Display */}
                        {error && (
                            <div style={{
                                padding: '16px',
                                margin: '16px 32px',
                                background: '#fee2e2',
                                border: '1px solid #fecaca',
                                borderRadius: '8px',
                                color: '#dc2626'
                            }}>
                                ❌ Error: {error}
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditDriver;



























