import React, { useState, useEffect, useRef } from 'react';
import {
    Box,
    Typography,
    Divider,
    gridClasses,
} from "@mui/material";
import { AiOutlineDownload } from "react-icons/ai";
import { Upload, User, GraduationCap, Heart, Users, FileText, CreditCard, Check } from 'lucide-react';
import { useDispatch, useSelector, } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getDriverById } from "../../redux/slices/addDriverSlice.js";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IconButton from "@mui/material/IconButton";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import html2pdf from "html2pdf.js";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";

const ViewDriver = () => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const { loading, error, success } = useSelector((state) => state.drivers);
    const pdfRef = useRef();
    const navigate = useNavigate();
    const [activeStep, setActiveStep] = useState(0);
    const [selectedDriver, setSelectedDriver] = useState(null);
    const [bankPassbookAnchor, setBankPassbookAnchor] = useState(null);
    const [QRImageAnchor, setQRImageAnchor] = useState(null);
    const [certificateAnchor, setCertificateAnchor] = useState(null);
    const [marksheetAnchor, setMarksheetAnchor] = useState(null);
    const [medicalCertificateAnchor, setMedicalCertificateAnchor] = useState(null);
    const [fitnessCertificateAnchor, setFitnessCertificateAnchor] = useState(null);
    const [aadharFrontAnchor, setAadharFrontAnchor] = useState(null);
    const [aadharBackAnchor, setAadharBackAnchor] = useState(null);
    const [licenseFrontAnchor, setLicenseFrontAnchor] = useState(null);
    const [licenseBackAnchor, setLicenseBackAnchor] = useState(null);
    const [visaAnchor, setVisaAnchor] = useState(null);
    const [panAnchor, sePanAnchor] = useState(null);
    const [passportAnchor, setPassportAnchor] = useState(null);
    const [otherDocumentAnchor, setOtherDocumentAnchor] = useState(null);
    const [policeVarificationAnchor, setPoliceVarificationAnchor] = useState(null);
    const [openImage, setOpenImage] = useState(false);
    const [previewImage, setPreviewImage] = useState("");
    const [showPdfContent, setShowPdfContent] = useState(false);
    const [startDownload, setStartDownload] = useState(false);

    useEffect(() => {

        if (!id) return;

        dispatch(getDriverById(id))
            .unwrap()
            .then(async (res) => {
                console.log(res, "driver res.................");

                setSelectedDriver(res);

            })
            .catch((err) => console.error("Error:", err));
    }, [id]);

    useEffect(() => {
        if (!showPdfContent || !startDownload) return;

        const element = pdfRef.current;
        if (!element) return;

        const options = {
            margin: 5,
            filename: "Driver-Details.pdf",
            image: { type: "jpeg", quality: 1 },
            html2canvas: {
                scale: 2,
                useCORS: true,
                scrollX: 0,
                scrollY: 0,
            },
            jsPDF: {
                unit: "mm",
                format: "a4",
                orientation: "portrait",
            },
            pagebreak: { mode: ["avoid-all", "css", "legacy"] },
        };

        html2pdf()
            .from(element)
            .set(options)
            .save()
            .finally(() => {
                setShowPdfContent(false);
                setStartDownload(false);
            });

    }, [showPdfContent, startDownload]);



    const downloadPDF = () => {
        setShowPdfContent(true);
        setStartDownload(true);
        const element = pdfRef.current;

        const options = {
            margin: 5,
            filename: "Driver-Details.pdf",
            image: { type: "jpeg", quality: 1 },
            html2canvas: {
                scale: 2,
                useCORS: true,
                scrollX: 0,
                scrollY: 0,
            },
            jsPDF: {
                unit: "mm",
                format: "a4",
                orientation: "portrait",
            },
            pagebreak: { mode: ["avoid-all", "css", "legacy"] }
        };

        html2pdf().from(element).set(options).save().then(() => setShowPdfContent(false));

    };


    // const downloadPDF = () => {
    //  setShowPdfContent(true);
    //     const element = pdfRef.current;

    //     const options = {
    //         margin: 5,
    //         filename: "Driver-Details.pdf",
    //         image: { type: "jpeg", quality: 1 },
    //         html2canvas: {
    //             scale: 2,
    //             useCORS: true,
    //             ignoreElements: (el) => el.classList?.contains("no-pdf"),
    //         },
    //         jsPDF: {
    //             unit: "mm",
    //             format: "a4",
    //             orientation: "portrait",
    //         },
    //     };

    //     html2pdf().from(element).set(options).save().then(() => setShowPdfContent(false));;
    // };


    const steps = [
        { label: 'Personal', icon: User },
        { label: 'Education', icon: GraduationCap },
        { label: 'Health', icon: Heart },
        { label: 'Family', icon: Users },
        { label: 'Documents', icon: FileText },
        { label: 'Payment', icon: CreditCard },
    ];

    const handleNextStep = async () => {

        if (activeStep < steps.length - 1) {
            setActiveStep((prev) => prev + 1);
        }
    };

    const formatDate = (date) => {
        if (!date) return "N/A";
        return new Date(date).toLocaleDateString("en-GB");
    };

    const getDocs = (d) => d?.driverDocuments?.[0] || {};
    const getEdu = (d) => d?.driverEducation?.[0] || {};
    const getFam = (d) => d?.driverFamily?.[0] || {};
    const getHealth = (d) => d?.driverHealth || {};
    const getPayment = (d) => d?.driverPayment || {};

    async function handleDownloadFile(fileUrl, filename) {
        try {
            const res = await fetch(fileUrl, {
                method: "GET",
                mode: "cors",
                credentials: "same-origin"
            });

            if (!res.ok) throw new Error(`Failed to fetch file: ${res.status}`);

            // get blob
            const blob = await res.blob();

            // create blob url and anchor
            const blobUrl = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = blobUrl;
            a.download = filename;         // suggested filename
            document.body.appendChild(a);  // needed for Firefox
            a.click();
            a.remove();
            window.URL.revokeObjectURL(blobUrl);
        } catch (err) {
            console.error("Download failed:", err);
            // fallback: open in new tab so user can manually save
            window.open(fileUrl, "_blank");
        }
    }

    const sendDocumentByEmail = (url) => {
        if (!url) return;
        const cleanURL = url.replace(/\\/g, "/");
        const encodedURL = encodeURIComponent(cleanURL);
        window.location.href = `mailto:?subject=Document&body=${encodedURL}`;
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
        if (localStorage.getItem("roleName") === "Driver") {
            navigate("/dashboard");
            window.location.reload();
        } else {
            navigate("/driver-list");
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
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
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
                <button
                    onClick={downloadPDF}
                    style={{
                        padding: "10px 20px",
                        background: "#2563eb",
                        color: "#fff",
                        borderRadius: "8px",
                        border: "none",
                        marginBottom: "20px",
                        cursor: "pointer",
                        float: "right",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                    }}
                >
                    <AiOutlineDownload size={20} />
                    {/* Download PDF */}
                </button>

                <ToastContainer position="top-right" autoClose={2000} />
                <div style={{ padding: '32px' }}  >

                    {/* Personal  Information */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "20px",
                            padding: "24px",
                            background: "#fff",
                            borderRadius: "16px",
                            // boxShadow: "0 4px 20px #3d79d9ff",
                            width: "100%",
                            marginBottom: "20px"
                        }}
                    >
                        {/* Profile Section */}
                        <Box
                            //   display="flex" 
                            display="flow"
                            flexDirection="column"
                            alignItems="center"
                            justifyContent="center"
                            gap={1}
                        >
                            <img
                                src={selectedDriver?.profilePhoto}
                                alt="Profile"
                                width="90"
                                height="90"
                                style={{
                                    borderRadius: "50%",
                                    objectFit: "cover",
                                    border: "3px solid #3b82f6",
                                }}
                                onError={(e) => {
                                    e.target.src = "https://via.placeholder.com/90?text=No+Image";
                                }}
                                onClick={() => {
                                    setPreviewImage(selectedDriver?.profilePhoto);
                                    setOpenImage(true);
                                }}
                            />

                            <Typography variant="h6" fontWeight={700}
                            // textAlign="center"
                            >
                                <label>Lable:</label>
                                {`${selectedDriver?.firstName} ${selectedDriver?.middleName} ${selectedDriver?.lastName}`}
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{
                                    color: "gray",
                                    fontSize: "14px",
                                    fontWeight: 500,
                                    // textAlign: "center",
                                }}
                            >
                                <label>Driver Type:</label>
                                {selectedDriver?.drivertype?.name}
                            </Typography>
                        </Box>

                        {/* Section Heading */}
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                paddingBottom: "4px",
                                borderBottom: "2px solid #e5e7eb",
                                marginTop: "10px",
                            }}
                        >
                            Personal Information
                        </Typography>

                        {/* 2 Column layout */}
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                                gap: "12px 24px",
                            }}
                        >
                            <Typography><b>Phone 1:</b> {selectedDriver?.phone1}</Typography>
                            <Typography><b>Phone 2:</b> {selectedDriver?.phone2}</Typography>
                            <Typography><b>Email:</b> {selectedDriver?.email}</Typography>
                            <Typography><b>DOB:</b> {formatDate(selectedDriver?.dob)}</Typography>
                            <Typography><b>Gender:</b> {selectedDriver?.gender}</Typography>
                            <Typography><b>Smoking:</b> {selectedDriver?.smoking}</Typography>
                            <Typography><b>Color:</b> {selectedDriver?.color}</Typography>
                            <Typography><b>Marital Status:</b> {selectedDriver?.maritalStatus}</Typography>
                            <Typography><b>Nationality:</b> {selectedDriver?.nationality}</Typography>
                            <Typography><b>Religion:</b> {selectedDriver?.religion}</Typography>
                            <Typography><b>Driver Type:</b> {selectedDriver?.drivertype?.name}</Typography>
                            <Typography><b>Source Type:</b> {selectedDriver?.sourcetype?.name}</Typography>
                            <Typography><b>Current Salary:</b> {selectedDriver?.currentSalary}</Typography>
                            <Typography><b>Expected Salary:</b> {selectedDriver?.expectedsalary?.salary}</Typography>
                            <Typography><b>License Type:</b> {selectedDriver?.licensetype?.name}</Typography>
                            <Typography><b>Body Type:</b> {selectedDriver?.bodyType}</Typography>
                        </Box>

                        {/* Address Section */}
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                paddingBottom: "4px",
                                borderBottom: "2px solid #e5e7eb",
                                marginTop: "20px",
                            }}
                        >
                            Address
                        </Typography>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "20px",
                            }}
                        >
                            {/* Current Address */}
                            <Box
                                sx={{
                                    padding: "16px",
                                    borderRadius: "10px",
                                    background: "#edf2f8ff",
                                    lineHeight: "1.6",
                                    // boxShadow: "0 4px 20px #3d79d9ff",
                                }}
                            >
                                <Typography fontWeight={600} mb={1}>
                                    Current Address
                                </Typography>
                                <Typography>
                                    {selectedDriver?.house}, {selectedDriver?.street},{selectedDriver?.landmark},<br />
                                    {selectedDriver?.city}, {selectedDriver?.state?.name}, {selectedDriver?.country?.name} -{" "}
                                    {selectedDriver?.pincode}
                                </Typography>
                            </Box>

                            {/* Permanent Address */}
                            <Box
                                sx={{
                                    padding: "16px",
                                    borderRadius: "10px",
                                    background: "#edf2f8ff",
                                    lineHeight: "1.6",
                                    // boxShadow: "0 4px 20px #3d79d9ff",
                                }}
                            >
                                <Typography fontWeight={600} mb={1}>
                                    Permanent Address
                                </Typography>
                                <Typography>
                                    {selectedDriver?.permanentHouse}, {selectedDriver?.permanentStreet}, {selectedDriver?.permanentLandmark}<br />
                                    {selectedDriver?.permanentCity}, {selectedDriver?.permanentstate?.name}, {selectedDriver?.permanentcountry?.name} -{" "}
                                    {selectedDriver?.permanentPincode},
                                </Typography>
                            </Box>

                        </Box>
                        {/* Driver Experience Section */}

                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                marginTop: "20px",
                                paddingBottom: "4px",
                                borderBottom: "2px solid #e5e7eb",
                            }}
                        >
                            Driver Experience
                        </Typography>
                        <Typography><b>Experience:</b> {selectedDriver?.totalExperience}</Typography>

                        {selectedDriver?.driverExperience?.map((rel) => (
                            <Box
                                key={rel.id}
                                sx={{
                                    marginTop: "12px",
                                    padding: "16px",
                                    background: "#f9fafb",
                                    borderRadius: "12px",
                                    border: "1px solid #e5e7eb",
                                    // boxShadow: "0 2px 10px #3d79d9ff",
                                }}
                            >
                                <Typography><b>Compony Name/Self:</b> {rel.componyName}</Typography>
                                <Typography><b>Job Type:</b> {rel?.jobtype.name}</Typography>
                                <Typography><b>Vehicle Type:</b> {rel?.vehicletype.name}</Typography>
                                <Typography><b>To Date:</b> {rel?.to_date}</Typography>
                                <Typography><b>From Date:</b> {rel?.from_date}</Typography>
                            </Box>
                        ))}


                    </div>

                    {/* Education  Information */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "20px",
                            padding: "24px",
                            background: "#fff",
                            borderRadius: "16px",
                            // boxShadow: "0 4px 20px #3d79d9ff",
                            width: "100%",
                            marginBottom: "20px"
                        }}
                    >
                        {/* Heading */}
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                paddingBottom: "4px",
                                borderBottom: "2px solid #e5e7eb",
                            }}
                        >
                            Education
                        </Typography>

                        {/* Two column fields */}
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                                gap: "15px 24px",
                            }}
                        >
                            <Typography>
                                <b>Qualification:</b> {getEdu(selectedDriver).qualification}
                            </Typography>

                            <Typography>
                                <b>Passing Year:</b> {getEdu(selectedDriver).passingYear}
                            </Typography>

                            <Typography>
                                <b>Other Certification:</b> {getEdu(selectedDriver).otherCertifications}
                            </Typography>
                        </Box>


                        <Box

                            sx={{
                                display: "flex",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "40px",
                            }}
                        >
                            {/* Certificate Image */}
                            <Box
                                mt={2}
                                sx={{
                                    background: "#f9fafb",
                                    padding: "16px",
                                    borderRadius: "12px",
                                    // boxShadow: "0 4px 20px #3d79d9ff",
                                    border: "1px solid #e5e7eb",
                                    width: "200px",
                                    height: "180px",
                                }}>

                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>
                                        Certificate
                                    </Typography>

                                    <IconButton onClick={(e) => setCertificateAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={certificateAnchor}
                                        open={Boolean(certificateAnchor)}
                                        onClose={() => setCertificateAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getEdu(selectedDriver).certificate)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem onClick={() => sendDocumentByEmail(getEdu(selectedDriver).certificate)}>
                                            Share via Email
                                        </MenuItem>


                                        <MenuItem onClick={() => handleDownloadFile(getEdu(selectedDriver).certificate, "certificate.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>
                                <img
                                    src={getEdu(selectedDriver).certificate}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d93a",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getEdu(selectedDriver).certificate);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>


                            {/* Marksheet Image */}
                            <Box
                                mt={2}
                                sx={{
                                    background: "#f9fafb",
                                    padding: "16px",
                                    borderRadius: "12px",
                                    // boxShadow: "0 4px 20px #3d79d9ff",
                                    border: "1px solid #e5e7eb",
                                    width: "200px",
                                    height: "180px",
                                }}
                            >

                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>
                                        Marksheet
                                    </Typography>

                                    <IconButton onClick={(e) => setMarksheetAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={marksheetAnchor}
                                        open={Boolean(marksheetAnchor)}
                                        onClose={() => setMarksheetAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getEdu(selectedDriver).marksheet)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getEdu(selectedDriver).marksheet)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getEdu(selectedDriver).marksheet, "marksheet.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>
                                <img
                                    src={getEdu(selectedDriver).marksheet}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d93a",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getEdu(selectedDriver).marksheet);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>
                        </Box>
                    </div>

                    {/* Health  Information */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "20px",
                            padding: "24px",
                            background: "#fff",
                            borderRadius: "16px",
                            // boxShadow: "0 4px 20px #3d79d9ff",
                            width: "100%",
                            marginBottom: "20px"
                        }}
                    >
                        {/* Heading */}
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                paddingBottom: "4px",
                                borderBottom: "2px solid #e5e7eb",
                            }}
                        >
                            Health Information
                        </Typography>

                        {/* 2 Column grid */}
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                                gap: "15px 24px",
                            }}
                        >
                            <Typography><b>Blood Group:</b> {getHealth(selectedDriver).bloodGroup}</Typography>
                            <Typography><b>Height:</b> {getHealth(selectedDriver).height} cm</Typography>
                            <Typography><b>Weight:</b> {getHealth(selectedDriver).weight} kg</Typography>
                            <Typography><b>Disability:</b> {getHealth(selectedDriver).disability}</Typography>
                            <Typography><b>Medical Condition:</b> {getHealth(selectedDriver).medicalCondition}</Typography>
                            <Typography><b>Medication:</b> {getHealth(selectedDriver).regularMedication}</Typography>
                            <Typography><b>Allergy Type:</b> {getHealth(selectedDriver).allergyType}</Typography>
                        </Box>
                        <Box

                            sx={{
                                display: "flex",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "40px",
                            }}
                        >
                            {/* Medical Certificate */}
                            <Box
                                mt={2}
                                sx={{
                                    background: "#f9fafb",
                                    padding: "16px",
                                    borderRadius: "12px",
                                    // boxShadow: "0 4px 20px #3d79d9ff",
                                    border: "1px solid #e5e7eb",
                                    width: "200px",
                                    height: "180px",
                                }}
                            >
                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>Medical Certificate</Typography>


                                    <IconButton onClick={(e) => setMedicalCertificateAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={medicalCertificateAnchor}
                                        open={Boolean(medicalCertificateAnchor)}
                                        onClose={() => setMedicalCertificateAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getHealth(selectedDriver).medicalCertificate)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getHealth(selectedDriver).medicalCertificate)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getHealth(selectedDriver).medicalCertificate, "medicalCertificate.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>
                                <img
                                    src={getHealth(selectedDriver).medicalCertificate}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d93a",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getHealth(selectedDriver).medicalCertificate);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>

                            {/* Fitness Certificate */}
                            <Box
                                mt={2}
                                sx={{
                                    background: "#f9fafb",
                                    padding: "16px",
                                    borderRadius: "12px",
                                    // boxShadow: "0 4px 20px #3d79d9ff",
                                    border: "1px solid #e5e7eb",
                                    width: "200px",
                                    height: "180px",
                                }}
                            >
                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>Fitness Certificate</Typography>


                                    <IconButton onClick={(e) => setFitnessCertificateAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={fitnessCertificateAnchor}
                                        open={Boolean(fitnessCertificateAnchor)}
                                        onClose={() => setFitnessCertificateAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getHealth(selectedDriver).fitnessCertificate)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getHealth(selectedDriver).fitnessCertificate)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getHealth(selectedDriver).fitnessCertificate, "fitnessCertificate.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>
                                <img
                                    src={getHealth(selectedDriver).fitnessCertificate}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d9ff",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getHealth(selectedDriver).fitnessCertificate);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>
                        </Box>
                    </div>

                    {/* Family Information */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "20px",
                            padding: "24px",
                            background: "#fff",
                            borderRadius: "16px",
                            // boxShadow: "0 4px 20px #3d79d9ff",
                            width: "100%",
                            marginBottom: "20px"
                        }}
                    >
                        {/* Main Heading */}
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                paddingBottom: "4px",
                                borderBottom: "2px solid #e5e7eb",
                            }}
                        >
                            Family Information
                        </Typography>

                        {/* 2 Column Grid */}
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                                gap: "15px 24px",
                            }}
                        >
                            {/* <Typography><b>Spouse:</b> {getFam(selectedDriver).spouseName}</Typography> */}
                            {/* <Typography><b>Dependents:</b> {getFam(selectedDriver).totalDependents}</Typography> */}
                            <Typography><b>Children:</b> {getFam(selectedDriver).numberOfChildren}</Typography>
                            <Typography><b>Family Income:</b> {getFam(selectedDriver).familyIncome}</Typography>
                            {/* <Typography><b>Family Contact Number:</b> {getFam(selectedDriver).familyContactNumber}</Typography> */}
                            <Typography><b>Residence Type:</b> {getFam(selectedDriver).residenceType}</Typography>
                            <Typography><b>Address:</b> {getFam(selectedDriver).familyAddress}</Typography>
                        </Box>

                        {/* Family Relations Section */}
                        {selectedDriver?.familyRelations?.length !== 0 && (
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 700,
                                    marginTop: "20px",
                                    paddingBottom: "4px",
                                    borderBottom: "2px solid #e5e7eb",
                                }}
                            >
                                Family Relations
                            </Typography>
                        )}
                        {selectedDriver?.familyRelations?.map((rel) => (
                            <Box
                                key={rel.id}
                                sx={{
                                    marginTop: "12px",
                                    padding: "16px",
                                    background: "#f9fafb",
                                    borderRadius: "12px",
                                    border: "1px solid #e5e7eb",
                                    boxShadow: "0 2px 10px #3d79d9ff",
                                }}
                            >
                                <Typography><b>Relation:</b> {rel.relation}</Typography>
                                <Typography><b>Name:</b> {rel.name}</Typography>
                                <Typography><b>Age:</b> {rel.age}</Typography>
                                <Typography><b>Contact:</b> {rel.contact}</Typography>
                            </Box>
                        ))}
                    </div>

                    {/* Document Information */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "20px",
                            padding: "24px",
                            background: "#fff",
                            borderRadius: "16px",
                            // boxShadow: "0 4px 20px #3d79d9ff",
                            width: "100%",
                            marginBottom: "20px"
                        }}
                    >
                        {/* Heading */}
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                paddingBottom: "4px",
                                borderBottom: "2px solid #e5e7eb",
                            }}
                        >
                            Document Information
                        </Typography>

                        {/* 2 Column Info */}
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                                gap: "15px 24px",
                            }}
                        >
                            <Typography><b>Aadhar Number:</b> {getDocs(selectedDriver).aadharNumber}</Typography>
                            <Typography><b>PAN Number:</b> {getDocs(selectedDriver).panNumber}</Typography>
                            <Typography><b>License Number:</b> {getDocs(selectedDriver).licenseNumber}</Typography>
                            <Typography><b>License Category:</b> {getDocs(selectedDriver).licenseCategory}</Typography>
                            <Typography><b>License Expiry:</b> {formatDate(getDocs(selectedDriver).licenseExpiry)}</Typography>
                            <Typography><b>Passport Number:</b> {getDocs(selectedDriver).passportNumber}</Typography>
                            <Typography><b>Passport Expiry:</b> {formatDate(getDocs(selectedDriver).passportExpiry)}</Typography>
                            <Typography><b>Visa Number:</b> {getDocs(selectedDriver).visaNumber}</Typography>
                            <Typography><b>Visa Expiry:</b> {formatDate(getDocs(selectedDriver).visaExpiry)}</Typography>

                        </Box>
                        <Box

                            sx={{
                                display: "flex",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "20px",
                            }}
                        >

                            {/* Aadhar Front */}
                            <Box mt={2} sx={{
                                background: "#f9fafb",
                                padding: "16px",
                                borderRadius: "12px",
                                // boxShadow: "0 4px 20px #3d79d9ff",
                                border: "1px solid #e5e7eb",
                                width: "200px",
                                height: "180px",
                            }}>

                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>Aadhar Front</Typography>

                                    <IconButton onClick={(e) => setAadharFrontAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={aadharFrontAnchor}
                                        open={Boolean(aadharFrontAnchor)}
                                        onClose={() => setAadharFrontAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getDocs(selectedDriver).aadharFront)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getDocs(selectedDriver).aadharFront)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getDocs(selectedDriver).aadharFront, "aadharFront.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>
                                <img
                                    src={getDocs(selectedDriver).aadharFront}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d93a",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getDocs(selectedDriver).aadharFront);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>

                            {/* Aadhar Back */}
                            <Box mt={2} sx={{
                                background: "#f9fafb",
                                padding: "16px",
                                borderRadius: "12px",
                                // boxShadow: "0 4px 20px #3d79d9ff",
                                border: "1px solid #e5e7eb",
                                width: "200px",
                                height: "180px",
                            }}>

                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>Aadhar Back</Typography>

                                    <IconButton onClick={(e) => setAadharBackAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={aadharBackAnchor}
                                        open={Boolean(aadharBackAnchor)}
                                        onClose={() => setAadharBackAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getDocs(selectedDriver).aadharBack)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getDocs(selectedDriver).aadharBack)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getDocs(selectedDriver).aadharBack, "aadharBack.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>
                                <img
                                    src={getDocs(selectedDriver).aadharBack}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d93a",
                                    }}

                                    onClick={() => {
                                        setPreviewImage(getDocs(selectedDriver).aadharBack);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>

                            {/* License Front */}
                            <Box mt={2} sx={{
                                background: "#f9fafb",
                                padding: "16px",
                                borderRadius: "12px",
                                // boxShadow: "0 4px 20px #3d79d9ff",
                                border: "1px solid #e5e7eb",
                                width: "200px",
                                height: "180px",
                            }}>

                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>License Front</Typography>

                                    <IconButton onClick={(e) => setLicenseFrontAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={licenseFrontAnchor}
                                        open={Boolean(licenseFrontAnchor)}
                                        onClose={() => setLicenseFrontAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getDocs(selectedDriver).licenseFront)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getDocs(selectedDriver).licenseFront)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getDocs(selectedDriver).licenseFront, "licenseFront.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>
                                <img
                                    src={getDocs(selectedDriver).licenseFront}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d93a",
                                    }}

                                    onClick={() => {
                                        setPreviewImage(getDocs(selectedDriver).licenseFront);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>

                            {/* License Back */}
                            <Box mt={2} sx={{
                                background: "#f9fafb",
                                padding: "16px",
                                borderRadius: "12px",
                                // boxShadow: "0 4px 20px #3d79d9ff",
                                border: "1px solid #e5e7eb",
                                width: "200px",
                                height: "180px",
                            }}>

                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>License Back</Typography>

                                    <IconButton onClick={(e) => setLicenseBackAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={licenseBackAnchor}
                                        open={Boolean(licenseBackAnchor)}
                                        onClose={() => setLicenseBackAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getDocs(selectedDriver).licenseBack)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getDocs(selectedDriver).licenseBack)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getDocs(selectedDriver).licenseBack, "licenseBack.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>
                                <img
                                    src={getDocs(selectedDriver).licenseBack}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d93a",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getDocs(selectedDriver).licenseBack);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>
                        </Box>

                        <Box

                            sx={{
                                display: "flex",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "20px",
                            }}
                        >
                            {/* Pan Card */}
                            <Box mt={2} sx={{
                                background: "#f9fafb",
                                padding: "16px",
                                borderRadius: "12px",
                                // boxShadow: "0 4px 20px #3d79d9ff",
                                border: "1px solid #e5e7eb",
                                width: "200px",
                                height: "180px",
                            }}>

                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>Pan Card</Typography>

                                    <IconButton onClick={(e) => setPanAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={panAnchor}
                                        open={Boolean(panAnchor)}
                                        onClose={() => setPanAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getDocs(selectedDriver).panCard)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getDocs(selectedDriver).panCard)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getDocs(selectedDriver).panCard, "panCard.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>
                                <img
                                    src={getDocs(selectedDriver).panCard}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d93a",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getDocs(selectedDriver).panCard);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>

                            {/* passport */}
                            <Box mt={2} sx={{
                                background: "#f9fafb",
                                padding: "16px",
                                borderRadius: "12px",
                                // boxShadow: "0 4px 20px #3d79d9ff",
                                border: "1px solid #e5e7eb",
                                width: "200px",
                                height: "180px",
                            }}>


                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>Passport</Typography>

                                    <IconButton onClick={(e) => setPassportAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={passportAnchor}
                                        open={Boolean(passportAnchor)}
                                        onClose={() => setPassportAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getDocs(selectedDriver).passportImage)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getDocs(selectedDriver).passportImage)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getDocs(selectedDriver).passportImage, "passportImage.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>
                                <img
                                    src={getDocs(selectedDriver).passportImage}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d93a",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getDocs(selectedDriver).passportImage);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>

                            {/* Visa */}
                            <Box mt={2} sx={{
                                background: "#f9fafb",
                                padding: "16px",
                                borderRadius: "12px",
                                // boxShadow: "0 4px 20px #3d79d9ff",
                                border: "1px solid #e5e7eb",
                                width: "200px",
                                height: "180px",
                            }}>


                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>Visa</Typography>

                                    <IconButton onClick={(e) => setVisaAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={visaAnchor}
                                        open={Boolean(visaAnchor)}
                                        onClose={() => setVisaAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getDocs(selectedDriver).visaImage)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getDocs(selectedDriver).visaImage)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getDocs(selectedDriver).visaImage, "visaImage.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>
                                <img
                                    src={getDocs(selectedDriver).visaImage}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d93a",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getDocs(selectedDriver).visaImage);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>

                            {/* policeVerification */}
                            <Box mt={2} sx={{
                                background: "#f9fafb",
                                padding: "16px",
                                borderRadius: "12px",
                                // boxShadow: "0 4px 20px #3d79d9ff",
                                border: "1px solid #e5e7eb",
                                width: "200px",
                                height: "180px",
                            }}>


                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600} mb={1}>Police Verification</Typography>

                                    <IconButton onClick={(e) => setPoliceVarificationAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={policeVarificationAnchor}
                                        open={Boolean(policeVarificationAnchor)}
                                        onClose={() => setPoliceVarificationAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getDocs(selectedDriver).policeVerification)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getDocs(selectedDriver).policeVerification)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getDocs(selectedDriver).policeVerification, "policeVerification.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>



                                <img
                                    src={getDocs(selectedDriver).policeVerification}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d93a",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getDocs(selectedDriver).policeVerification);
                                        setOpenImage(true);
                                    }}
                                />

                            </Box>
                        </Box>
                        {/* otherDocument */}
                        <Box

                            mt={2} sx={{
                                background: "#f9fafb",
                                padding: "16px",
                                borderRadius: "12px",
                                // boxShadow: "0 4px 20px #3d79d9ff",
                                border: "1px solid #e5e7eb",
                                width: "200px",
                                height: "180px",
                            }}>


                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                <Typography fontWeight={600} mb={1}>Other Document</Typography>

                                <IconButton onClick={(e) => setOtherDocumentAnchor(e.currentTarget)}>
                                    <MoreVertIcon />
                                </IconButton>

                                <Menu
                                    anchorEl={otherDocumentAnchor}
                                    open={Boolean(otherDocumentAnchor)}
                                    onClose={() => setOtherDocumentAnchor(null)}
                                >
                                    <MenuItem
                                        onClick={() =>
                                            window.open(
                                                `https://wa.me/?text=${encodeURIComponent(getDocs(selectedDriver).otherDocument)}`,
                                                "_blank"
                                            )
                                        }
                                    >
                                        Share via WhatsApp
                                    </MenuItem>

                                    <MenuItem
                                        onClick={() => sendDocumentByEmail(getDocs(selectedDriver).otherDocument)}

                                    >
                                        Share via Email
                                    </MenuItem>

                                    <MenuItem onClick={() => handleDownloadFile(getDocs(selectedDriver).otherDocument, "otherDocument.png")}>
                                        Download Image
                                    </MenuItem>
                                </Menu>
                            </Box>
                            <img
                                src={getDocs(selectedDriver).otherDocument}
                                style={{
                                    width: "100%",
                                    height: "100px",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: "#fff",
                                    boxShadow: "0 2px 10px #3d79d9ff",
                                }}
                                onClick={() => {
                                    setPreviewImage(getDocs(selectedDriver).otherDocument);
                                    setOpenImage(true);
                                }}
                            />

                        </Box>

                    </div>

                    {/* Bank Information */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                            padding: "16px",
                            background: "#ffffff",
                            borderRadius: "12px",
                            border: "1px solid #e5e7eb",
                            marginBottom: "20px"
                        }}
                    >
                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            mb={1}
                            style={{
                                color: "#374151",
                            }}
                        >
                            Bank Information
                        </Typography>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                                gap: "15px 24px",
                            }}
                        >
                            <Typography>
                                <b>Bank Name :</b> {getPayment(selectedDriver).bankName}
                            </Typography>

                            <Typography>
                                <b>Branch Name :</b> {getPayment(selectedDriver).bankBranch}
                            </Typography>

                            <Typography>
                                <b>Account Number :</b> {getPayment(selectedDriver).accountNumber}
                            </Typography>

                            <Typography>
                                <b>IFSC Code :</b> {getPayment(selectedDriver).ifscCode}
                            </Typography>

                            <Typography>
                                <b>Account Holder :</b> {getPayment(selectedDriver).accountHolderName}
                            </Typography>

                            <Typography>
                                <b>Account Type :</b> {getPayment(selectedDriver).accountType}
                            </Typography>

                            <Typography>
                                <b>UPI :</b> {getPayment(selectedDriver).upiNumber}
                            </Typography>
                        </Box>
                        <Box

                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(20px, 1fr))",

                            }}>
                            <Box mt={2} sx={{
                                background: "#f9fafb",
                                padding: "16px",
                                borderRadius: "12px",
                                // boxShadow: "0 4px 20px #3d79d9ff",
                                border: "1px solid #e5e7eb",
                                width: "200px",
                                height: "180px",
                            }}>

                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600}>Bank Passbook</Typography>

                                    <IconButton onClick={(e) => setBankPassbookAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={bankPassbookAnchor}
                                        open={Boolean(bankPassbookAnchor)}
                                        onClose={() => setBankPassbookAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getPayment(selectedDriver).bankPassbook)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getPayment(selectedDriver).bankPassbook)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getPayment(selectedDriver).bankPassbook, "bank_passbook.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>

                                <img
                                    src={getPayment(selectedDriver).bankPassbook}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d9ff",
                                        objectFit: "cover",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getPayment(selectedDriver).bankPassbook);
                                        setOpenImage(true);
                                    }}
                                />
                            </Box>


                            <Box mt={2} sx={{
                                background: "#f9fafb",
                                padding: "16px",
                                borderRadius: "12px",
                                // boxShadow: "0 4px 20px #3d79d9ff",
                                border: "1px solid #e5e7eb",
                                width: "200px",
                                height: "180px",
                            }}>

                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Typography fontWeight={600}>QR Code</Typography>

                                    <IconButton onClick={(e) => setQRImageAnchor(e.currentTarget)}>
                                        <MoreVertIcon />
                                    </IconButton>

                                    <Menu
                                        anchorEl={QRImageAnchor}
                                        open={Boolean(QRImageAnchor)}
                                        onClose={() => setQRImageAnchor(null)}
                                    >
                                        <MenuItem
                                            onClick={() =>
                                                window.open(
                                                    `https://wa.me/?text=${encodeURIComponent(getPayment(selectedDriver).QRImage)}`,
                                                    "_blank"
                                                )
                                            }
                                        >
                                            Share via WhatsApp
                                        </MenuItem>

                                        <MenuItem
                                            onClick={() => sendDocumentByEmail(getPayment(selectedDriver).QRImage)}

                                        >
                                            Share via Email
                                        </MenuItem>

                                        <MenuItem onClick={() => handleDownloadFile(getPayment(selectedDriver).QRImage, "QR_Image.png")}>
                                            Download Image
                                        </MenuItem>
                                    </Menu>
                                </Box>

                                <img
                                    src={getPayment(selectedDriver).QRImage}
                                    style={{
                                        width: "100%",
                                        height: "100px",
                                        borderRadius: "10px",
                                        background: "#fff",
                                        boxShadow: "0 2px 10px #3d79d9ff",
                                        objectFit: "cover",
                                    }}
                                    onClick={() => {
                                        setPreviewImage(getPayment(selectedDriver).QRImage);
                                        setOpenImage(true);
                                    }}
                                />
                            </Box>

                        </Box>

                    </div>



                </div>
            </div>

            <Dialog
                open={openImage}
                onClose={() => setOpenImage(false)}
                maxWidth="md"
            >
                <DialogContent
                    sx={{
                        p: 0,
                        background: "#000",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <img
                        src={previewImage}
                        alt="Preview"
                        style={{
                            maxWidth: "100%",
                            maxHeight: "90vh",
                            objectFit: "contain",
                        }}
                    />
                </DialogContent>
            </Dialog>

            {/* ================= PDF CONTENT ================= */}
            {showPdfContent && (
                <div ref={pdfRef} id="driverPdfContent" style={{
                    background: "#fff",
                    //   padding: "30px",
                    maxWidth: "900px",
                    margin: "0 auto",
                    fontSize: "14px",
                    lineHeight: "1.6"
                }}>


                    {/* ===== PERSONAL INFORMATION ===== */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "18px",
                            padding: "24px",
                            background: "#ffffff",
                            borderRadius: "8px",
                            width: "100%",
                            marginBottom: "20px",
                            fontFamily: "Arial, sans-serif",
                            pageBreakInside: "avoid"
                        }}
                    >
                        {/* ===== PROFILE SECTION ===== */}
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "16px",
                                paddingBottom: "16px",
                                borderBottom: "2px solid #000"
                            }}
                        >
                            <img
                                src={selectedDriver?.profilePhoto}
                                alt="Profile"
                                width="90"
                                height="90"
                                style={{
                                    borderRadius: "50%",
                                    objectFit: "cover",
                                    border: "2px solid #000"
                                }}
                                onError={(e) => {
                                    e.target.src = "https://via.placeholder.com/90?text=No+Image";
                                }}
                            />

                            <div>
                                <Typography sx={{ fontSize: "16px", fontWeight: 700 }}>
                                    {`${selectedDriver?.firstName} ${selectedDriver?.middleName || ""} ${selectedDriver?.lastName}`}
                                </Typography>

                                <Typography sx={{ fontSize: "13px", marginTop: "4px" }}>
                                    <b>Driver Type:</b> {selectedDriver?.drivertype?.name}
                                </Typography>
                            </div>
                        </div>

                        {/* ===== PERSONAL INFORMATION ===== */}
                        <Typography
                            sx={{
                                fontSize: "15px",
                                fontWeight: 700,
                                marginTop: "10px",
                                paddingBottom: "6px",
                                borderBottom: "1px solid #000"
                            }}
                        >
                            Personal Information
                        </Typography>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: "8px 20px",
                                fontSize: "13px"
                            }}
                        >
                            <div><b>Phone 1:</b> {selectedDriver?.phone1}</div>
                            <div><b>Phone 2:</b> {selectedDriver?.phone2}</div>
                            <div><b>Email:</b> {selectedDriver?.email}</div>
                            <div><b>DOB:</b> {formatDate(selectedDriver?.dob)}</div>
                            <div><b>Gender:</b> {selectedDriver?.gender}</div>
                            <div><b>Smoking:</b> {selectedDriver?.smoking}</div>
                            <div><b>Color:</b> {selectedDriver?.color}</div>
                            <div><b>Marital Status:</b> {selectedDriver?.maritalStatus}</div>
                            <div><b>Nationality:</b> {selectedDriver?.nationality}</div>
                            <div><b>Religion:</b> {selectedDriver?.religion}</div>
                            <div><b>License Type:</b> {selectedDriver?.licensetype?.name}</div>
                            <div><b>Body Type:</b> {selectedDriver?.bodyType}</div>
                            <div><b>Current Salary:</b> {selectedDriver?.currentSalary}</div>
                            <div><b>Expected Salary:</b> {selectedDriver?.expectedsalary?.salary}</div>
                        </div>

                        {/* ===== ADDRESS SECTION ===== */}
                        <Typography
                            sx={{
                                fontSize: "15px",
                                fontWeight: 700,
                                marginTop: "16px",
                                paddingBottom: "6px",
                                borderBottom: "1px solid #000"
                            }}
                        >
                            Address
                        </Typography>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "16px",
                                fontSize: "13px"
                            }}
                        >
                            <div
                                style={{
                                    border: "1px solid #000",
                                    padding: "12px",
                                    borderRadius: "6px",
                                    lineHeight: "1.6"
                                }}
                            >
                                <b>Current Address</b>
                                <div style={{ marginTop: "6px" }}>
                                    {selectedDriver?.house}, {selectedDriver?.street}, {selectedDriver?.landmark}<br />
                                    {selectedDriver?.city}, {selectedDriver?.state?.name}, {selectedDriver?.country?.name} - {selectedDriver?.pincode}
                                </div>
                            </div>

                            <div
                                style={{
                                    border: "1px solid #000",
                                    padding: "12px",
                                    borderRadius: "6px",
                                    lineHeight: "1.6"
                                }}
                            >
                                <b>Permanent Address</b>
                                <div style={{ marginTop: "6px" }}>
                                    {selectedDriver?.permanentHouse}, {selectedDriver?.permanentStreet}, {selectedDriver?.permanentLandmark}<br />
                                    {selectedDriver?.permanentCity}, {selectedDriver?.permanentstate?.name}, {selectedDriver?.permanentcountry?.name} - {selectedDriver?.permanentPincode}
                                </div>
                            </div>
                        </div>

                        {/* ===== EXPERIENCE SECTION ===== */}
                        <Typography
                            sx={{
                                fontSize: "15px",
                                fontWeight: 700,
                                marginTop: "16px",
                                paddingBottom: "6px",
                                borderBottom: "1px solid #000"
                            }}
                        >
                            Driver Experience
                        </Typography>

                        <Typography sx={{ fontSize: "13px" }}>
                            <b>Total Experience:</b> {selectedDriver?.totalExperience}
                        </Typography>

                        {selectedDriver?.driverExperience?.map((rel) => (
                            <div
                                key={rel.id}
                                style={{
                                    marginTop: "10px",
                                    padding: "12px",
                                    border: "1px solid #000",
                                    borderRadius: "6px",
                                    fontSize: "13px",
                                    lineHeight: "1.6",
                                    pageBreakInside: "avoid"
                                }}
                            >
                                <div><b>Company / Self:</b> {rel.componyName}</div>
                                <div><b>Job Type:</b> {rel?.jobtype?.name}</div>
                                <div><b>Vehicle Type:</b> {rel?.vehicletype?.name}</div>
                                <div><b>From:</b> {rel?.from_date}</div>
                                <div><b>To:</b> {rel?.to_date}</div>
                            </div>
                        ))}
                    </div>

                    {/* ===== EDUCATION ===== */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                            padding: "20px",
                            background: "#ffffff",
                            borderRadius: "8px",
                            width: "100%",
                            marginBottom: "20px",
                            fontFamily: "Arial, sans-serif",
                            pageBreakInside: "avoid"
                        }}
                    >
                        {/* ===== SECTION HEADING ===== */}
                        <Typography
                            sx={{
                                fontSize: "15px",
                                fontWeight: 700,
                                paddingBottom: "6px",
                                borderBottom: "1px solid #000"
                            }}
                        >
                            Education
                        </Typography>

                        {/* ===== EDUCATION DETAILS ===== */}
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: "10px 24px",
                                fontSize: "13px",
                                lineHeight: "1.6"
                            }}
                        >
                            <div>
                                <b>Qualification:</b> {getEdu(selectedDriver)?.qualification || "-"}
                            </div>

                            <div>
                                <b>Passing Year:</b> {getEdu(selectedDriver)?.passingYear || "-"}
                            </div>

                            <div style={{ gridColumn: "1 / -1" }}>
                                <b>Other Certifications:</b>{" "}
                                {getEdu(selectedDriver)?.otherCertifications || "-"}
                            </div>
                        </div>
                    </div>

                    {/* ===== HEALTH INFORMATION ===== */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                            padding: "20px",
                            background: "#ffffff",
                            borderRadius: "8px",
                            width: "100%",
                            marginBottom: "20px",
                            fontFamily: "Arial, sans-serif",
                            pageBreakInside: "avoid"
                        }}
                    >
                        {/* Heading */}
                        <Typography
                            sx={{
                                fontSize: "15px",
                                fontWeight: 700,
                                paddingBottom: "6px",
                                borderBottom: "1px solid #000"
                            }}
                        >
                            Health Information
                        </Typography>

                        {/* Details */}
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: "10px 24px",
                                fontSize: "13px",
                                lineHeight: "1.6"
                            }}
                        >
                            <div><b>Blood Group:</b> {getHealth(selectedDriver)?.bloodGroup || "-"}</div>
                            <div><b>Height:</b> {getHealth(selectedDriver)?.height || "-"} cm</div>
                            <div><b>Weight:</b> {getHealth(selectedDriver)?.weight || "-"} kg</div>
                            <div><b>Disability:</b> {getHealth(selectedDriver)?.disability || "-"}</div>
                            <div><b>Medical Condition:</b> {getHealth(selectedDriver)?.medicalCondition || "-"}</div>
                            <div><b>Medication:</b> {getHealth(selectedDriver)?.regularMedication || "-"}</div>
                            <div><b>Allergy Type:</b> {getHealth(selectedDriver)?.allergyType || "-"}</div>
                        </div>
                    </div>

                    {/* ===== FAMILY INFORMATION ===== */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                            padding: "20px",
                            background: "#ffffff",
                            borderRadius: "8px",
                            width: "100%",
                            marginBottom: "20px",
                            fontFamily: "Arial, sans-serif",
                            pageBreakInside: "avoid"
                        }}
                    >
                        {/* Main Heading */}
                        <Typography
                            sx={{
                                fontSize: "15px",
                                fontWeight: 700,
                                paddingBottom: "6px",
                                borderBottom: "1px solid #000"
                            }}
                        >
                            Family Information
                        </Typography>

                        {/* Basic Family Details */}
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: "10px 24px",
                                fontSize: "13px",
                                lineHeight: "1.6"
                            }}
                        >
                            <div><b>Children:</b> {getFam(selectedDriver)?.numberOfChildren || "-"}</div>
                            <div><b>Family Income:</b> {getFam(selectedDriver)?.familyIncome || "-"}</div>
                            <div><b>Residence Type:</b> {getFam(selectedDriver)?.residenceType || "-"}</div>
                            <div style={{ gridColumn: "1 / -1" }}>
                                <b>Address:</b> {getFam(selectedDriver)?.familyAddress || "-"}
                            </div>
                        </div>

                        {/* Family Relations */}
                        {selectedDriver?.familyRelations?.length > 0 && (
                            <>
                                <Typography
                                    sx={{
                                        fontSize: "14px",
                                        fontWeight: 700,
                                        marginTop: "14px",
                                        paddingBottom: "6px",
                                        borderBottom: "1px solid #000"
                                    }}
                                >
                                    Family Relations
                                </Typography>

                                {selectedDriver.familyRelations.map((rel) => (
                                    <div
                                        key={rel.id}
                                        style={{
                                            marginTop: "10px",
                                            padding: "12px",
                                            border: "1px solid #000",
                                            borderRadius: "6px",
                                            fontSize: "13px",
                                            lineHeight: "1.6",
                                            pageBreakInside: "avoid"
                                        }}
                                    >
                                        <div><b>Relation:</b> {rel.relation}</div>
                                        <div><b>Name:</b> {rel.name}</div>
                                        <div><b>Age:</b> {rel.age}</div>
                                        <div><b>Contact:</b> {rel.contact}</div>
                                    </div>
                                ))}
                            </>
                        )}
                    </div>

                    {/* ===== DOCUMENT INFORMATION ===== */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                            padding: "20px",
                            background: "#ffffff",
                            borderRadius: "8px",
                            width: "100%",
                            marginBottom: "20px",
                            fontFamily: "Arial, sans-serif",
                            pageBreakInside: "avoid"
                        }}
                    >
                        {/* Heading */}
                        <Typography
                            sx={{
                                fontSize: "15px",
                                fontWeight: 700,
                                paddingBottom: "6px",
                                borderBottom: "1px solid #000"
                            }}
                        >
                            Document Information
                        </Typography>

                        {/* Details */}
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: "10px 24px",
                                fontSize: "13px",
                                lineHeight: "1.6"
                            }}
                        >
                            <div><b>Aadhar Number:</b> {getDocs(selectedDriver)?.aadharNumber || "-"}</div>
                            <div><b>PAN Number:</b> {getDocs(selectedDriver)?.panNumber || "-"}</div>
                            <div><b>License Number:</b> {getDocs(selectedDriver)?.licenseNumber || "-"}</div>
                            <div><b>License Category:</b> {getDocs(selectedDriver)?.licenseCategory || "-"}</div>
                            <div><b>License Expiry:</b> {formatDate(getDocs(selectedDriver)?.licenseExpiry) || "-"}</div>
                            <div><b>Passport Number:</b> {getDocs(selectedDriver)?.passportNumber || "-"}</div>
                            <div><b>Passport Expiry:</b> {formatDate(getDocs(selectedDriver)?.passportExpiry) || "-"}</div>
                            <div><b>Visa Number:</b> {getDocs(selectedDriver)?.visaNumber || "-"}</div>
                            <div><b>Visa Expiry:</b> {formatDate(getDocs(selectedDriver)?.visaExpiry) || "-"}</div>
                        </div>
                    </div>

                    {/* ===== BANK INFORMATION ===== */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                            padding: "20px",
                            background: "#ffffff",
                            borderRadius: "8px",
                            width: "100%",
                            marginBottom: "20px",
                            fontFamily: "Arial, sans-serif",
                            pageBreakInside: "avoid"
                        }}
                    >
                        {/* Heading */}
                        <Typography
                            sx={{
                                fontSize: "15px",
                                fontWeight: 700,
                                paddingBottom: "6px",
                                borderBottom: "1px solid #000"
                            }}
                        >
                            Bank Information
                        </Typography>

                        {/* Details */}
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: "10px 24px",
                                fontSize: "13px",
                                lineHeight: "1.6"
                            }}
                        >
                            <div><b>Bank Name:</b> {getPayment(selectedDriver)?.bankName || "-"}</div>
                            <div><b>Branch Name:</b> {getPayment(selectedDriver)?.bankBranch || "-"}</div>
                            <div><b>Account Number:</b> {getPayment(selectedDriver)?.accountNumber || "-"}</div>
                            <div><b>IFSC Code:</b> {getPayment(selectedDriver)?.ifscCode || "-"}</div>
                            <div><b>Account Holder:</b> {getPayment(selectedDriver)?.accountHolderName || "-"}</div>
                            <div><b>Account Type:</b> {getPayment(selectedDriver)?.accountType || "-"}</div>
                            <div style={{ gridColumn: "1 / -1" }}>
                                <b>UPI:</b> {getPayment(selectedDriver)?.upiNumber || "-"}
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>


    );
};

export default ViewDriver;