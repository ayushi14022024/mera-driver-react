import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";
import axiosInstance from "../../Config/axiosInstance";
import { Button, TextField, MenuItem } from "@mui/material";
import { useDispatch, useSelector, } from "react-redux";
import { getAllActiveService } from "../../redux/slices/ServiceSlice";
import { getAllActiveSubServiceByServiceId } from "../../redux/slices/SubServiceSlice";
const FollowUpForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  const location = useLocation();
  const driver = location.state?.driver;

  const { activeServiceList = [] } = useSelector((state) => state.ServiceSlice);
  const { ActiveSubServiceByIds = [] } = useSelector((state) => state.SubServiceSlice);

  const [formData, setFormData] = useState({
    nextCallDate: "",
    status: "",
    comments: "",
    serviceId: "",
    subServiceId: "",
    amount: "",
    discount: "",
    discountValue: "",
    paymentMode: "",
  });

  const [followUps, setFollowUps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paymentMode, setPaymentMode] = useState("");
  const [email, setEmail] = useState("");

  const handlePaymentModeChange = (e) => {
    setPaymentMode(e.target.value);
  };

  const handleChange = (field) => (e) => {
    if(field==="status"){
      if(e.target.value!=="Closed"){
          setPaymentMode("")
      }
    }
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  // 🧠 Fetch follow-ups by driver ID
  const fetchFollowUps = async () => {
    if (!driver?.id) return;
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/followup/driver/${driver.id}`);
     setFollowUps(response.data);
    } catch (error) {
      console.error("Error fetching follow-ups:", error);
      // toast.error("❌ Failed to fetch follow-ups");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFollowUps();
  }, [driver?.id]);

  useEffect(() => {
    dispatch(getAllActiveService());
  }, [dispatch]);

  useEffect(() => {
    if (formData.serviceId) {
      dispatch(getAllActiveSubServiceByServiceId(formData.serviceId));
    }
  }, [dispatch, formData.serviceId]);

  const handleSave = async () => {
    if (!formData.nextCallDate || !formData.status) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!driver?.id) {
      toast.error("Driver ID is missing");
      return;
    }

    try {
      const data = new FormData();
      Object.entries({
        driverId: driver.id,
        ...formData,
          paymentMode,
      }).forEach(([key, value]) => data.append(key, value));

      for (let [key, value] of data.entries()) {
  console.log(key, value);
}
      const response = await axiosInstance.post("/followup", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.status === 201) {
        toast.success("✅ Follow-up details saved successfully!");
        setFormData({
          nextCallDate: "",
          status: "",
          comments: "",
          serviceId: "",
          subServiceId: "",
          amount: "",
          discount: "",
          discountValue: "",
          paymentMode: "",
        });
        fetchFollowUps();
        setPaymentMode("")
      }
    } catch (error) {
      console.error("❌ Error:", error);
      toast.error("❌ Failed to save follow-up details");
    }
  };

  const handleMakePayment = async () => {
    if (!email && paymentMode === "Online") {
      toast.error("Please enter user's email for online payment");
      return;
    }

    try {
      const payload = {
        userId: driver.id,
        amount: formData.amount,
        paymentMode: paymentMode === "Offline" ? "Cash" : "Online",
        email,
        sentBy: "Manager", // or logged-in user's name
      };

      const res = await axiosInstance.post("/payment", payload);

      if (paymentMode === "Offline") {
        toast.success("✅ Cash payment recorded successfully!");
      } else {
        toast.success("📧 Payment link sent to user's email!");
      }

      console.log("Payment Response:", res.data);
    } catch (error) {
      console.error("Payment Error:", error);
      toast.error("❌ Failed to process payment");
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
        const back = () => {
   if (localStorage.getItem("roleName") === "Driver") {
        navigate("/dashboard");
        window.location.reload();
      } else {
        navigate("/driver-list");
      }

  };

  const categoryClassMap = {
  "New": {
    backgroundColor: "#0d6efd",
    color: "#fff",
  },
  "Blocklisted": {
    backgroundColor: "#dc3545",
    color: "#fff",
  },
  "Closed": {
    backgroundColor: "#198754",
    color: "#fff",
  },
  "Non Verified": {
    backgroundColor: "#ffc107",
    color: "#000",
  },
  "Not Useful": {
    backgroundColor: "#212529",
    color: "#fff",
  },
  "Partially Verified(K)": {
    backgroundColor: "#6f42c1", // purple
    color: "#fff",
  },
  "Partially Verified(P)": {
    backgroundColor: "#fd7e14", // orange
    color: "#fff",
  },
  "Verified": {
    backgroundColor: "#20c997", // teal
    color: "#fff",
  },
};

  return (
    <div className="container mt-5 mb-5">
      <ToastContainer position="top-right" autoClose={2500} />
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
      <h3 className="text-center mb-4 fw-bold text-primary">Driver Follow-Up</h3>

      <div className="row g-4">
        {/* Left Side: Driver Info */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-primary fw-semibold mb-3">
                Driver Information
              </h5>

              {driver ? (
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={`${driver.profilePhoto}`}
                    alt="Driver"
                    className="rounded-circle border border-primary"
                    width="90"
                    height="90"
                  />
                  <div>
                    <h6 className="fw-bold mb-1">
                      {`${driver.firstName || ""} ${driver.middleName || ""} ${driver.lastName || ""
                        }`}
                    </h6>
                    <p className="mb-1 text-secondary small">
                      <strong>License Type:</strong> {driver.licensetype.name}
                    </p>
                    <p className="mb-1 small">
                      📞 {driver.phone1} {driver.phone2 && `| ${driver.phone2}`}
                    </p>
                    <p className="mb-1 small">📧 {driver.email || "N/A"}</p>
                    <p className="mb-0 small">📍 {driver.address || "N/A"}</p>
                  </div>
                </div>
              ) : (
                <p className="text-danger text-center mt-3">
                  ⚠️ Driver details not found.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Follow-Up Form */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-primary fw-semibold mb-3">
                Follow-Up Details
              </h5>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Next Calling Date *
                </label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.nextCallDate}
                  onChange={handleChange("nextCallDate")}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Driver Followup Status *
                </label>
                <select
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange("status")}
                >
                  <option value="">Select Status</option>
                  <option value="Blocklisted">Blocklisted</option>
                  <option value="Closed">Closed</option>
                  <option value="Non Verified">Non Verified</option>
                  <option value="Not Useful">Not Useful</option>
                  <option value="Partially Verified(K)">
                    Partially Verified(K)
                  </option>
                  <option value="Partially Verified(P)">
                    Partially Verified(P)
                  </option>
                  <option value="Verified">Verified</option>
                </select>
              </div>

              {formData.status === "Closed" && (
                <div className="border rounded p-3 bg-light mb-3">
                  <h6 className="fw-semibold text-primary mb-3">
                    Closure Details
                  </h6>



                  <div >
                    <label className="form-label">Service</label>
                    <select
                      className="form-select"
                      value={formData.serviceId}
                      onChange={handleChange("serviceId")}
                      name="serviceId"
                    >
                       <option value="" disabled hidden>
                        Select Service
                      </option>
                      {activeServiceList.length > 0 ? (
                        activeServiceList.map((d) => (
                          <option key={d.id} value={String(d.id)}>
                            {d.name}
                          </option>
                        ))
                      ) : (
                        <option disabled>No Service available</option>
                      )}
                    </select>

                  </div>

                  <div>
                    <label className="form-label" style={{ marginTop: 10 }}>Sub Service</label>
                    <select
                      className="form-select"
                      value={formData.subServiceId}
                      onChange={handleChange("subServiceId")}
                      name="subServiceId"
                    >
                      <option value="" disabled hidden>
                        Select Sub Service
                      </option>
                      {ActiveSubServiceByIds.length > 0 ? (
                        ActiveSubServiceByIds.map((d) => (
                          <option key={d.id} value={String(d.id)}>
                            {d.name}
                          </option>
                        ))
                      ) : (
                        <option disabled>No Sub Service available</option>
                      )}
                    </select>
                  </div>



                  <div className="mb-3" style={{ marginTop: 10 }}>
                    <label className="form-label">Amount</label>
                    <input
                      type="number"
                      className="form-control"
                      value={formData.amount}
                      onChange={handleChange("amount")}
                      placeholder="Enter total amount"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Select Discount</label>
                    <select
                      className="form-select"
                      value={formData.discount}
                      onChange={handleChange("discount")}
                    >
                      <option value="">Select</option>
                      <option value="Percentage">Percentage (%)</option>
                      <option value="Flat">Flat (₹)</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      {formData.discount === "Percentage"
                        ? "Discount (%)"
                        : "Discount (₹)"}
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      value={formData.discountValue}
                      onChange={handleChange("discountValue")}
                      placeholder="Enter discount"
                    />
                  </div>

                  {/* 💳 Payment Mode Section */}
                  <div className="mb-3">
                    <TextField
                      select
                      label="Payment Mode"
                        value={paymentMode}
                      onChange={handlePaymentModeChange}
                      fullWidth
                      margin="normal"
                    >
                      <MenuItem value="Online">Online</MenuItem>
                      <MenuItem value="Offline">Offline</MenuItem>
                    </TextField>

                    {paymentMode === "Online" && (
                      <TextField
                        label="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        fullWidth
                        margin="normal"
                      />
                    )}

                    {paymentMode && (
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={handleMakePayment}
                      >
                        {paymentMode === "Offline"
                          ? "Confirm Cash Payment"
                          : "Send Payment Link"}
                      </Button>
                    )}
                  </div>
                </div>
              )}

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Comments & Notes
                </label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={formData.comments}
                  onChange={handleChange("comments")}
                  placeholder="Enter additional comments..."
                ></textarea>
              </div>

              <div className="d-flex gap-2">
                <button
                  className="btn btn-outline-secondary w-50"
                  onClick={() => navigate(-1)}
                >
                  Cancel
                </button>
                <button className="btn btn-primary w-50" onClick={handleSave}>
                  Save Follow-Up
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🧾 Follow-up History Table */}
      <div className="mt-5">
        <h5 className="fw-bold text-primary mb-3">
          📋 Previous Follow-Up History
        </h5>

        {loading ? (
          <p>Loading...</p>
        ) : followUps.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead className="table-primary text-center">
                <tr>
                  <th>#</th>
                  <th>Next Call Date</th>
                  <th>Status</th>
                  <th>Comments</th>
                  <th>Service</th>
                  <th>Sub Service</th>
                  <th>Amount</th>
                  <th>Payment Mode</th>
                  <th>Created On</th>
                </tr>
              </thead>
              <tbody className="text-center">
                {followUps.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.nextCallDate || "-"}</td>
                    <td>
                      {/* <span
                        className={`badge bg-${item.status === "Closed"
                            ? "success"
                            : item.status === "Blocklisted"
                              ? "danger"
                              : "info"
                          }`}
                      >
                        {item.status}
                      </span> */}
                                          <span
  style={{
    padding: "4px 8px",
    borderRadius: "20px",
    fontSize: "10px",
    fontWeight: 500,
    ...categoryClassMap[item.status],
  }}
>
  {item.status}
</span>
                    </td>
                    <td>{item.comments || "-"}</td>
                    <td>{item.service?.name || "-"}</td>
                    <td>{item.subservice?.name|| "-"}</td>
                    <td>{item.amount || "-"}</td>
                    <td>{item.paymentMode || "-"}</td>
                    <td>
                      {new Date(item.createdAt).toLocaleDateString("en-GB")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted">No follow-up records found.</p>
        )}
      </div>
    </div>
  );
};

export default FollowUpForm;

