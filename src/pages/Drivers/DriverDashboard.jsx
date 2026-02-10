import React, { useEffect, useState } from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { getAllDrivers } from "../../redux/slices/addDriverSlice";
import { getAllRelocateDriverByFilters} from "../../redux/slices/RelocateDriverSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";
import PersonIcon from "@mui/icons-material/Person";

// ----------------------------
// Dashboard Card Component
// ----------------------------
const DashboardCard = ({ title, value, icon: IconCmp, color, onReadMore, read }) => (
  <Card
    sx={{
      width: "100%",
      backgroundColor: "white",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      borderRadius: 2,
      p: 1,
      cursor: read ? "pointer" : "not-allowed",
      opacity: read ? 1 : 0.5,
      "&:hover": read && {
        transform: "translateY(-4px)",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
      },
    }}
    onClick={read ? onReadMore : null}
  >
    <CardContent>
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <IconCmp sx={{ color: color, fontSize: 40, mr: 2 }} />
        <Typography variant="h6">{title}</Typography>
      </Box>

      <Typography variant="h4" sx={{ fontWeight: "bold", color: color }}>
        {value}
      </Typography>
    </CardContent>
  </Card>
);

const DriverDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { singleAdminUserProfile } = useSelector((state) => state.AdminUserSlice);
  const { driverList } = useSelector((state) => state.drivers);
    const { RelocateDriverListByIds } = useSelector((state) => state.RelocateDriverSlice);

  const [PermissionItemData, setPermissionItemData] = useState([]);
  const [counts, setCounts] = useState({});

 useEffect(() => {
  if (localStorage.getItem("roleName") === "Super Admin" || localStorage.getItem("roleName") === "Driver") {
    dispatch(getAllDrivers());
  } else {
    dispatch(getAllDrivers());
    dispatch(getAllRelocateDriverByFilters({ adminUserId: localStorage.getItem("userId") })).then(res=>{
      console.log(res,"relocate............");
      
    });
  }
}, [dispatch]);

const allowedDriverIds = React.useMemo(() => {
  if (!RelocateDriverListByIds || !Array.isArray(RelocateDriverListByIds)) return [];
  return RelocateDriverListByIds.map((item) => item.driverId);
}, [RelocateDriverListByIds]);

const accessibleDrivers = React.useMemo(() => {
  if (!driverList) return [];

  const role = localStorage.getItem("roleName");

  // Super Admin OR Driver → All Drivers
  if (role === "Super Admin" || role === "Driver") {
    return driverList;
  }

  // Other roles → Filter Allowed Driver IDs
  return driverList.filter((driver) =>
    allowedDriverIds.includes(driver.id)
  );
}, [driverList, allowedDriverIds]);



  // LOAD ADMIN USER PERMISSIONS
  useEffect(() => {
    const userId = localStorage.getItem("userId");
      const roleName = localStorage.getItem("roleName");
    if (userId) {
      if (roleName ==="Driver") {
         const RoleList = JSON.parse(localStorage.getItem("permissions") || "[]");
   const p = RoleList.find((p) => p.name === "Driver Dashboard");
    if (!p.view) return;

    const mapping = [
      { key: "total_drivers", title: "Total Drivers", status: "All" },
      { key: "verified_drivers", title: "Verified Drivers", status: "Verified" },
      { key: "non_verified_drivers", title: "Non Verified Drivers", status: "Non Verified" },
      { key: "active_drivers", title: "Active Drivers", status: "Active" },
      { key: "in_active_drivers", title: "Inactive Drivers", status: "Inactive" },
      { key: "new_drivers", title: "New Drivers", status: "New" },
       { key: "closed_drivers", title: "Closed Drivers", status: "Closed" },
      { key: "blocked_drivers", title: "Blocklisted Drivers", status: "Blocklisted" },
      { key: "partial_verified_drivers(KYC)", title: "Partially Verified (KYC)", status: "Partially Verified(K)" },
      { key: "partial_verified_drivers(Payment)", title: "Partially Verified (Payment)", status: "Partially Verified(P)" },
      { key: "not_usefull_drivers", title: "Not Useful Drivers", status: "Not Useful" },
    ];

    const allowed = mapping.filter((m) => p[m.key] === true);

    const finalCards = allowed.map((item) => ({
      ...item,
      icon: PersonIcon,
      color: "#2563eb",
      read: p.read === true,
      onReadMore: () =>
        p.read === true
          ? navigate(`/driver-list?status=${item.status}`)
          : null,
    }));

    setPermissionItemData(finalCards);

    
      }else{
      dispatch(getAdminUserProfile(userId));
      }
      
    }
  }, [dispatch]);

  // -----------------------------
  // COUNT DRIVERS BY categoryStatus
  // -----------------------------
useEffect(() => {
  if (!accessibleDrivers) return;

  const temp = {
    total_drivers: accessibleDrivers.length,
    verified_drivers: accessibleDrivers.filter((d) => d.categoryStatus === "Verified").length,
    non_verified_drivers: accessibleDrivers.filter((d) => d.categoryStatus === "Non Verified").length,
    active_drivers: accessibleDrivers.filter((d) => d.status === "active").length,
    in_active_drivers: accessibleDrivers.filter((d) => d.status === "inactive").length,
      closed_drivers: accessibleDrivers.filter((d) => d.categoryStatus === "Closed").length,
    blocked_drivers: accessibleDrivers.filter((d) => d.categoryStatus === "Blocklisted").length,
    new_drivers: accessibleDrivers.filter((d) => d.categoryStatus === "New").length,
    "partial_verified_drivers(KYC)": accessibleDrivers.filter(
      (d) => d.categoryStatus === "Partially Verified(K)"
    ).length,
    "partial_verified_drivers(Payment)": accessibleDrivers.filter(
      (d) => d.categoryStatus === "Partially Verified(P)"
    ).length,
    not_usefull_drivers: accessibleDrivers.filter(
      (d) => d.categoryStatus === "Not Useful"
    ).length,
  };

  setCounts(temp);
}, [accessibleDrivers]);


  // --------------------------------
  // MAP PERMISSIONS → DASHBOARD CARDS
  // --------------------------------
  useEffect(() => {
   
    
    if (!singleAdminUserProfile?.rolepermission?.permissions) return;

    const sourcePerm = singleAdminUserProfile?.rolepermission?.permissions;
    // check main view permission
   const p = sourcePerm.find((p) => p.name === "Driver Dashboard");
    if (!p.view) return;

    const mapping = [
      { key: "total_drivers", title: "Total Drivers", status: "All" },
      { key: "verified_drivers", title: "Verified Drivers", status: "Verified" },
      { key: "non_verified_drivers", title: "Non Verified Drivers", status: "Non Verified" },
      { key: "active_drivers", title: "Active Drivers", status: "Active" },
      { key: "in_active_drivers", title: "Inactive Drivers", status: "Inactive" },
      { key: "new_drivers", title: "New Drivers", status: "New" },
           { key: "closed_drivers", title: "Closed Drivers", status: "Closed" },
      { key: "blocked_drivers", title: "Blocklisted Drivers", status: "Blocklisted" },
      { key: "partial_verified_drivers(KYC)", title: "Partially Verified (KYC)", status: "Partially Verified(K)" },
      { key: "partial_verified_drivers(Payment)", title: "Partially Verified (Payment)", status: "Partially Verified(P)" },
      { key: "not_usefull_drivers", title: "Not Useful Drivers", status: "Not Useful" },
    ];

    const allowed = mapping.filter((m) => p[m.key] === true);

    const finalCards = allowed.map((item) => ({
      ...item,
      icon: PersonIcon,
      color: "#2563eb",
      read: p.read === true,
      onReadMore: () =>
        p.read === true
          ? navigate(`/driver-list/${item.status}`)
          : null,
    }));

    setPermissionItemData(finalCards);
  }, [singleAdminUserProfile, navigate]);

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
      {PermissionItemData.map((item, index) => (
        <Box key={index} sx={{ flex: "1 1 300px" }}>
          <DashboardCard
            title={item.title}
            value={counts[item.key] ?? 0}
            icon={item.icon}
            color={item.color}
            read={item.read}
            onReadMore={item.onReadMore}
          />
        </Box>
      ))}
    </Box>
  );
};

export default DriverDashboard;
