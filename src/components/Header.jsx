

import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Divider,
} from "@mui/material";
import {
  Logout as LogoutIcon,
  Person as PersonIcon,
  Menu as MenuIcon,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import { getAdminUserProfile } from "../redux/slices/AdminUserSlice";

import {
  getAllActiveFranchiseAdminSectionInfoByBankId
} from "../redux/slices/FranchiseAdminSectionSlice.js";

import {
  getAllActiveFranchiseBankInfoByContactId
} from "../redux/slices/FranchiseBankInfoSlice.js";

import {
  getAllActiveFranchiseContactInfoByComponyId
} from "../redux/slices/FranchiseContactInfoSlice.js";

import {
  getAllFranchiseComponyByFilter
} from "../redux/slices/FranchiseComponyInfoSlice";
import {
  getClientById
} from "../redux/slices/ClientSlice";
import { getDriverById } from "../redux/slices/addDriverSlice.js";

const Header = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [isFranchiseLoading, setIsFranchiseLoading] = useState(true); // ✅ NEW
  const [componyid, setComponyid] = useState(true);

  const { singleAdminUserProfile } = useSelector(
    (state) => state.AdminUserSlice
  );
  const { singleClient } = useSelector((state) => state.ClientSlice);
  const { driver, driverId} = useSelector((state) => state.drivers);

  const [userInfo, setUserInfo] = useState({
    userName: "",
    email: "",
    roleName: "",
    userId: "",
    phone_number: "",
    lastLogin: "",
  });

  useEffect(() => {
    if (localStorage.getItem("userId") && localStorage.getItem('roleName') !== "Driver" && localStorage.getItem('roleName') !== "Client") {
      dispatch(getAdminUserProfile(localStorage.getItem("userId"))).then(res => {
        console.log(res);

      })
    }
  }, [localStorage.getItem("userId"), dispatch]);

  useEffect(() => {
if (localStorage.getItem("userId") && (localStorage.getItem('roleName') === "Driver" || localStorage.getItem('roleName') === "Client" )) {
if( localStorage.getItem('roleName') === "Client" ){
  dispatch(getClientById(localStorage.getItem("userId"))).then(res => {
        console.log(res,"Client...............");
          setUserInfo({
        userName: res?.payload?.firstName +" "+ res?.payload?.middleName + " " + res?.payload?.lastName|| "",
        email: res?.payload?.email || "",
        roleId: localStorage.getItem("roleId") || "",
        roleName: localStorage.getItem("roleName") || "",
        userId: localStorage.getItem("userId") || "",
        phone_number: localStorage.getItem("phone_number") || "",
        permissions: localStorage.getItem("permissions") ? localStorage.getItem("permissions") : "[]",
        lastLogin: res?.payload?.updatedAt || "",
      });
      });
}
else if(localStorage.getItem('roleName') === "Driver"){
  dispatch(getDriverById(localStorage.getItem("userId"))).then(res => {
        console.log(res,"Driver.............");
          setUserInfo({
        userName:  res?.payload?.firstName +" "+ res?.payload?.middleName + " " + res?.payload?.lastName|| "",
        email: res?.payload?.email || "",
        roleId: localStorage.getItem("roleId") || "",
        roleName: localStorage.getItem("roleName") || "",
        userId: localStorage.getItem("userId") || "",
        phone_number: localStorage.getItem("phone_number") || "",
        permissions: localStorage.getItem("permissions") ? localStorage.getItem("permissions") : "[]",
          lastLogin: res?.payload?.updatedAt || "",
      });
      })
}   
else{
  setUserInfo({
        userName: localStorage.getItem("userName") || "",
        email: localStorage.getItem("email") || "",
        roleId: localStorage.getItem("roleId") || "",
        roleName: localStorage.getItem("roleName") || "",
        userId: localStorage.getItem("userId") || "",
        phone_number: localStorage.getItem("phone_number") || "",
        permissions: localStorage.getItem("permissions") ? localStorage.getItem("permissions") : "[]",
        lastLogin: localStorage.getItem("lastLogin") || "",
      });
    }
    }
   
  }, [localStorage.getItem("userId"), dispatch]);

  useEffect(() => {
    if (localStorage.getItem('roleName') === "Franchise") {
      dispatch(getAllFranchiseComponyByFilter({ adminuserId: localStorage.getItem("userId") }))
        .then((res) => {
          const company = res?.payload;
          if (!company) return;
          setComponyid(company[0].id);
          dispatch(getAllActiveFranchiseContactInfoByComponyId({
            franchisecomponyinfoId: company[0].id
          })).then((res2) => {
            const contacts = Array.isArray(res2?.payload) ? res2.payload : [];
            if (!contacts.length) return;

            const contact = contacts[0];

            dispatch(getAllActiveFranchiseBankInfoByContactId({
              franchisecontactinfoId: contact.id
            })).then((res3) => {
              const banks = Array.isArray(res3?.payload) ? res3.payload : [];
              if (!banks.length) return;

              const bank = banks[0];

              dispatch(getAllActiveFranchiseAdminSectionInfoByBankId({
                franchisebankinfoId: bank.id
              })).then((res4) => {
                const admins = Array.isArray(res4?.payload) ? res4.payload : [];
                if (!admins.length) return;

                const admin = admins[0];
                setIsFranchiseLoading(false); // ✅ ENABLE SIDEBAR NOW ✅
              });
            });
          });
        });
    } else {
      setIsFranchiseLoading(false); // ✅ SuperAdmin & others no wait
    }
  }, [dispatch]);



  const [PermissionItemData, setPermissionItemData] = useState(null);

    useEffect(() => {
    if (localStorage.getItem('roleName') === "Franchise") {
      if (singleAdminUserProfile?.rolepermission?.permissions) {
        const FranchiseRoleList = singleAdminUserProfile.rolepermission.permissions;
        const franchisePerm = FranchiseRoleList.find((p) => p.name === "Franchise");
        setPermissionItemData(franchisePerm);
      }
    }
    else if (localStorage.getItem('roleName') === "Driver") {
      if (localStorage.getItem('permissions')) {
        let DriverRoleList = JSON.parse(localStorage.getItem('permissions'));
        const driverPerm = DriverRoleList.find((p) => p.name === "Driver List");
       setPermissionItemData(driverPerm);
      }
    }
    else if (localStorage.getItem('roleName') === "Client") {
      if (localStorage.getItem('permissions')) {
        let ClientRoleList = JSON.parse(localStorage.getItem('permissions'));
        const ClientPerm = ClientRoleList.find((p) => p.name === "Client");
       setPermissionItemData(ClientPerm);
      }
    }
    else{
      if (singleAdminUserProfile?.rolepermission?.permissions) {
        const AllRoleList = singleAdminUserProfile.rolepermission.permissions;
         const AllPerm = AllRoleList.find((p) => p.name === "Admin User");
        setPermissionItemData(AllPerm);
      }
    }
  }, [singleAdminUserProfile]);

  useEffect(() => {
    if (localStorage.getItem('roleName') !== "Driver" && localStorage.getItem('roleName') !== "Client") {
      if (!singleAdminUserProfile) return;

      const roleData = singleAdminUserProfile.rolepermission?.role;
      const permissionsData = singleAdminUserProfile.rolepermission?.permissions;

      // ✅ Update State
      setUserInfo({
        userName: singleAdminUserProfile.name || "",
        email: singleAdminUserProfile.email || "",
        roleId: roleData?.id || "",
        roleName: roleData?.name || "",
        userId: singleAdminUserProfile.id || "",
        phone_number: singleAdminUserProfile.phone_number || "",
        permissions: permissionsData ? JSON.stringify(permissionsData) : "[]",
        lastLogin: singleAdminUserProfile.updatedAt || "",
      });

      // ✅ Update LocalStorage
      localStorage.setItem("userId", singleAdminUserProfile.id || "");
      localStorage.setItem("roleId", roleData?.id || "");
      localStorage.setItem("roleName", roleData?.name || "");
      localStorage.setItem("userName", singleAdminUserProfile.name || "");
      localStorage.setItem("email", singleAdminUserProfile.email || "");
      localStorage.setItem("phone_number", singleAdminUserProfile.phone_number || "");
      localStorage.setItem("permissions", JSON.stringify(permissionsData || []));
      localStorage.setItem("lastLogin", singleAdminUserProfile.updatedAt || "");
      localStorage.setItem("token", singleAdminUserProfile.token || "");

    }

  }, [singleAdminUserProfile]);


  const handleDrawerToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const handleEdit = (Data) => {
    if (isFranchiseLoading) return;
    if (localStorage.getItem("roleName") === "Franchise") {
      navigate(`/franchise-edit/${componyid}`);
    }
    else if (localStorage.getItem("roleName") === "Driver") {
      navigate(`/driver-edit/${Data.userId}`);
    }
      else if (localStorage.getItem("roleName") === "Client") {
      navigate(`/client-edit/${Data.userId}`);
    }
    else {
      navigate(`/admin-user-edit/${Data.userId}`);
    }
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0"); // Months start at 0
    const yyyy = date.getFullYear();
    const hh = String(date.getHours()).padStart(2, "0");
    const min = String(date.getMinutes()).padStart(2, "0");
    return `${dd}-${mm}-${yyyy} ${hh}:${min}`;
  };

  return (
    <AppBar
      position="fixed"
      elevation={2}
      sx={{
        background: "white",
        color: "#fff",
        zIndex: (theme) => theme.zIndex.drawer + 1,
        height: "64px",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: { xs: 1, sm: 3 } }}>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            color="inherit"
            onClick={handleDrawerToggle}
            edge="start"
            sx={{
              mr: 2,
              color: "#275df5",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.1)",
              },
            }}
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            noWrap
            sx={{ fontWeight: 600, fontSize: { xs: 16, sm: 20 }, color: "#275df5" }}
          >
            Mera Driver
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2, color: '#275df5' }}>
          <Typography variant="body1" sx={{ fontWeight: 500 }}>
            {userInfo.roleName}
          </Typography>

          <IconButton
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{
              p: 0.5,
              border: "2px solid rgba(255, 255, 255, 0.2)",
              backgroundColor: "#275df5",
            }}
          >
            <Avatar
              src="/default-logo.png"
              alt="User Avatar"
              sx={{ width: 32, height: 32, bgcolor: "rgba(255, 255, 255, 0.2)" }}
            >
              <PersonIcon sx={{ color: "#fff" }} />
            </Avatar>
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}



            sx={{
              "& .MuiPaper-root": {
                backgroundColor: "#ffffff",
                color: "#333",
                fontFamily: "Poppins, sans-serif",
                padding: 2,
              },
            }}
          >

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Typography sx={{ fontSize: "20px", fontWeight: 500 }}>
                {userInfo.userName}
              </Typography>
              {PermissionItemData?.update && (
                <IconButton sx={{
                  opacity: isFranchiseLoading ? 0.4 : 1,
                  pointerEvents: isFranchiseLoading ? "none" : "auto",

                }}
                  onClick={() => handleEdit(userInfo)}>
                  <EditIcon color="primary" />
                </IconButton>
              )}

            </div>


            <Typography sx={{ fontSize: '0.9rem', fontWeight: 500 }}>
              <strong> {userInfo.roleName}</strong>
            </Typography>


            <Typography sx={{ fontSize: '0.9rem', fontWeight: 500 }}>
              <strong>Mobile :</strong>  {userInfo.phone_number}
            </Typography>
            <Typography sx={{ fontSize: '0.9rem', fontWeight: 500 }}>
              <strong>Email :</strong>   {userInfo.email}
            </Typography>



            <Typography sx={{ fontSize: '0.9rem', fontWeight: 500 }}>
              <strong>Last Login :</strong>  {formatDateTime(userInfo.lastLogin)}
            </Typography>
            <Divider sx={{ padding: 1 }} />
            <MenuItem
              onClick={handleLogout}
              sx={{
                color: 'error.main',
                fontWeight: 500,
                fontSize: '0.9rem',
                '&:hover': {
                  backgroundColor: '#ffe5e5',
                },
              }}
            >
              <LogoutIcon sx={{ mr: 1 }} /> Logout
            </MenuItem>
          </Menu>

        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default Header;
