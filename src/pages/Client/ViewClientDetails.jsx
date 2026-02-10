import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Divider,
} from "@mui/material";
import { Upload, User, GraduationCap, Heart, Users, FileText, CreditCard, Check } from 'lucide-react';
import { useDispatch, useSelector, } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getClientById } from "../../redux/slices/ClientSlice";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IconButton from "@mui/material/IconButton";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
const ViewClientDetails = () => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const { loading, error, success } = useSelector((state) => state.ClientSlice);

    const navigate = useNavigate();
    const [activeStep, setActiveStep] = useState(0);
    const [selectedClient, setSelectedClient] = useState(null);
  
    useEffect(() => {

        if (!id) return;

        dispatch(getClientById(id))
            .unwrap()
            .then(async (res) => {
       setSelectedClient(res);

            })
            .catch((err) => console.error("Error:", err));
    }, [id]);

    const formatDate = (date) => {
        if (!date) return "N/A";
        return new Date(date).toLocaleDateString("en-GB");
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
        if (localStorage.getItem("roleName") === "Client") {
            navigate("/dashboard");
            window.location.reload();
        } else {
            navigate("/client-list");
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
                    <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>Home / View Client</p>
                </div>

                <form >
                    <div style={{
                        background: 'white',
                        borderRadius: '16px',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                        overflow: 'hidden'
                    }}>
                        {/* Content */}
                        <div style={{ padding: '32px' }}>
                          <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "20px",
                                padding: "24px",
                                background: "#fff",
                                borderRadius: "16px",
                                boxShadow: "0 4px 20px #3d79d9ff",
                                width: "100%",
                            }}
                        >
                            {/* Profile Section */}
                            <Box display="flex" alignItems="center" gap={2}>
                                <img
                                    src={selectedClient?.profilePhoto}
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
                                />
                                <Box>
                                    <Typography variant="h6" fontWeight={700}>
                                        {`${selectedClient?.firstName} ${selectedClient?.middleName} ${selectedClient?.lastName}`}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: "gray",
                                            fontSize: "14px",
                                            fontWeight: 500,
                                        }}
                                    >
                                        Client
                                    </Typography>
                                </Box>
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
                                <Typography><b>Phone:</b> {selectedClient?.phone}</Typography>
                                <Typography><b>Email:</b> {selectedClient?.email}</Typography>
                                <Typography><b>DOB:</b> {formatDate(selectedClient?.dob)}</Typography>
                                <Typography><b>Gender:</b> {selectedClient?.gender}</Typography>
                                <Typography><b>Marital Status:</b> {selectedClient?.maritalStatus}</Typography>
                                <Typography><b>Nationality:</b> {selectedClient?.nationality}</Typography>
                                <Typography><b>Religion:</b> {selectedClient?.religion}</Typography>
                                <Typography><b>Driver Type:</b> {selectedClient?.drivertype?.name}</Typography>
                                <Typography><b>Source Type:</b> {selectedClient?.sourcetype?.name}</Typography>
                                <Typography><b>Job Type:</b> {selectedClient?.jobtype?.name}</Typography>
                                <Typography><b>Vehicle Type:</b> {selectedClient?.vehicletype?.name}</Typography>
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
                                        boxShadow: "0 4px 20px #3d79d9ff",
                                    }}
                                >
                                    {/* <Typography fontWeight={600} mb={1}>
                                        Current Address
                                    </Typography> */}
                                    <Typography>
                                        {selectedClient?.house}, {selectedClient?.street},{selectedClient?.landmark},<br />
                                        {selectedClient?.city}, {selectedClient?.state?.name}, {selectedClient?.country?.name} -{" "}
                                        {selectedClient?.pincode}
                                    </Typography>
                                </Box>

                            </Box>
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
                                    border: '2px solid #d1d5db',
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
                                        {loading ? 'Cancel...' : 'Cancel'}
                                    </button>
                            </div>
                        </div>

                    </div>
                </form>
            </div>
        </div>
    );
};

export default ViewClientDetails;