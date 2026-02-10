

import React, { useState, useEffect } from "react";
import {
  Box, Drawer, List, ListItem, ListItemIcon, ListItemText, ListItemButton,
  Typography, Tooltip, Collapse
} from '@mui/material';
import {
  Dashboard as DashboardIcon, Logout as LogoutIcon, ExpandLess, ExpandMore, AccountCircle as PersonIcon,
  AddCircleOutline as AddIcon, ListAlt as ListAltIcon, CloudUpload as CloudUploadIcon,
  Description as DescriptionIcon, DirectionsCar as CarIcon, AssignmentInd as AssignmentIndIcon,
  Source as SourceIcon, Build as BuildIcon, DriveEta as DriveEtaIcon, Article as ArticleIcon,
  Message as MessageIcon, Star as StarIcon, Work as WorkIcon, Instagram as InstagramIcon,
  Group as GroupIcon, AdminPanelSettings as AdminPanelSettingsIcon, Person as ClientIcon,
  SupervisorAccount as SupervisorAccountIcon, ManageAccounts as ManageAccountsIcon,
  Handshake as HandshakeIcon, Dataset as DatasetIcon, ManageHistory as ManageHistoryIcon,
  HelpOutline as HelpIcon, MonetizationOn as MoneyIcon, VideoLibrary as VideoLibraryIcon
} from '@mui/icons-material';
import LoginIcon from "@mui/icons-material/Login";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from 'react-router-dom';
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

const Sidebar = ({ isSidebarOpen }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const [AdminRoleList, setAdminRoleList] = useState("");
  const roleName = localStorage.getItem('roleName');
  const { singleAdminUserProfile } = useSelector((state) => state.AdminUserSlice);
const [hovered, setHovered] = useState(false);
  const [isFranchiseLoading, setIsFranchiseLoading] = useState(true); // ✅ NEW

   const localPermissions = (() => {
    try {
      const stored = localStorage.getItem("permissions");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  })();

    const permissions =
    (roleName === "Driver" || roleName === "Client")
      ? localPermissions
      : singleAdminUserProfile?.rolepermission?.permissions || [];


  useEffect(() => {
    if (localStorage.getItem("userId") && roleName !== "Driver" && roleName !== "Client" ) {
      dispatch(getAdminUserProfile(localStorage.getItem("userId")));
    }
  }, [dispatch]);

  useEffect(() => {
    if (roleName === "Franchise") {
     
      dispatch(getAllFranchiseComponyByFilter({ adminuserId: localStorage.getItem("userId") }))
        .then((res) => {
          const company = res?.payload;
          if (!company) return;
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
      setIsFranchiseLoading(false);  
    }
  }, [dispatch]);

 
    useEffect(() => {
    if (singleAdminUserProfile?.rolepermission?.role && roleName!=="Driver" && roleName!=="Client") {
      setAdminRoleList(singleAdminUserProfile.rolepermission.role.name);
    } else {
      setAdminRoleList(roleName || "");
    }
  }, [singleAdminUserProfile, roleName]);
  
  const permissionMap = {
    Dashboard: ["Dashboard"],
    "View Profile":["View Profile"],
    "Manage Drivers": ["Driver"],
    Franchise: ["Franchise"],
     Client: ["Client"],
    "Master Data": [
      "Source", "Driver Type", "Job Type", "Licence Type", "Vehicle Type",
      "Document Type", "Country", "State", "Master Service", "Master Sub Service",
      "FAQs", "Expected Salary"
    ],
    CMS: [
      "Testimonial", "Blogs", "Messages", "Service", "Sub Service",
      "Feed Back Video", "Instagram"
    ],
    "Admin Management": ["Admin User", "Role Permission", "Permission Management", "Role Management"],
  };

  const hasPermission = (menuText) => {
    if (roleName === "Super Admin") return true;
    const keywords = permissionMap[menuText] || [];
    return permissions.some((p) =>
      p.show === true &&
      keywords.some((key) => p.name.toLowerCase().includes(key.toLowerCase()))
    );
  };

const profileview = () => {
    if (roleName==="Driver") {
        navigate(`/driver-view/${localStorage.getItem('userId')}`);
    }
    else if (roleName==="Franchise") {
        navigate(`/franchise-view/${localStorage.getItem('userId')}`);
    }
     else if (roleName==="Client") {
        navigate(`/client-view/${localStorage.getItem('userId')}`);
    }
     else if (roleName==="Agent Driver") {
        navigate(`/admin-user-view/${localStorage.getItem('userId')}`);
    }
     else if (roleName==="Agent Customer") {
        navigate(`/admin-user-view/${localStorage.getItem('userId')}`);
    }
    else{

      //  navigate(`/admin-user-view/${localStorage.getItem('userId')}`);
    }
}

  const allMenus = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
     { text: 'View Profile', icon: <PersonIcon />, onClick: profileview   },
    {
      text: 'Manage Drivers',
      icon: <ManageAccountsIcon />,
      subMenus: [
        { text: 'Driver Dashboard', path: '/driver-dashboard', icon: <DashboardIcon /> },
        { text: 'Add Driver', path: '/add-driver', icon: <AddIcon /> },
        { text: 'Driver List', path: '/driver-list', icon: <ListAltIcon /> },
        { text: 'Bulk Upload', path: '/bulk-upload', icon: <CloudUploadIcon /> },
      ],
    },
    // {
    //   text: 'Franchise',
    //   icon: <HandshakeIcon />,
    //   subMenus: [{ text: 'Franchise List', path: '/franchise-list', icon: <ListAltIcon /> }],
    // },
      {
      text: 'Client',
      icon: <ClientIcon />,
      subMenus: [{ text: 'Client List', path: '/client-list', icon: <ListAltIcon /> }],
    },
    {
      text: 'Master Data',
      icon: <DatasetIcon />,
      subMenus: [
        { text: 'Source', path: '/source-list', icon: <SourceIcon /> },
        { text: 'Driver Type', path: '/driver-type-list', icon: <DriveEtaIcon /> },
        { text: 'Job Type', path: '/job-type-list', icon: <WorkIcon /> },
        { text: 'Licence Type', path: '/lisense-type-list', icon: <DescriptionIcon /> },
        { text: 'Vehicle Type', path: '/vehicle-type-list', icon: <CarIcon /> },
        { text: 'Document Type', path: '/document-type-list', icon: <ArticleIcon /> },
        { text: 'Country', path: '/country-list', icon: <GroupIcon /> },
        { text: 'State', path: '/state-list', icon: <GroupIcon /> },
        { text: 'Service', path: '/services-list', icon: <BuildIcon />, permissionKey: "Master Service" },
        { text: 'Sub Service', path: '/sub-services-list', icon: <BuildIcon />, permissionKey: "Master Sub Service" },
        { text: 'FAQs', path: '/faqs-list', icon: <HelpIcon /> },
        { text: 'Expected Salary', path: '/expected-salary-list', icon: <MoneyIcon /> },
      ],
    },
    {
      text: 'CMS',
      icon: <ManageHistoryIcon />,
      subMenus: [
        { text: 'Testimonial', path: '/testimonial-list', icon: <StarIcon /> },
        { text: 'Blogs', path: '/blogs-list', icon: <ArticleIcon /> },
        { text: 'Messages', path: '/messages-list', icon: <MessageIcon /> },
        { text: 'Service', path: '/cms-service-list', icon: <BuildIcon />, permissionKey: "CMS Service" },
        { text: 'Sub Service', path: '/cms-sub-service-list', icon: <BuildIcon />, permissionKey: "CMS Sub Service" },
        { text: 'Feed Back Video', path: '/feed-back-vedio-list', icon: <VideoLibraryIcon /> },
        { text: 'Instagram', path: '/instagram-list', icon: <InstagramIcon /> },
      ],
    },
    {
      text: 'Admin Management',
      icon: <SupervisorAccountIcon />,
      subMenus: [
        { text: 'Admin User', path: '/admin-user-list', icon: <AdminPanelSettingsIcon /> },
        { text: 'Role Permission', path: '/role-permission-list', icon: <AdminPanelSettingsIcon /> },
        { text: 'Permission Management', path: '/permission-list', icon: <AdminPanelSettingsIcon /> },
        { text: 'Role Management', path: '/role-list', icon: <AdminPanelSettingsIcon /> },
      ],
    },
  ];

  const normalize = (text) =>
    text?.toLowerCase().replace(/list|management/gi, "").replace(/\s+/g, "");


  const canAddDriver = () => {
  const driverListPermission = permissions.find(
    (p) => normalize(p.name) === normalize("Driver List")
  );

  // If no permission found, OR add:false → hide Add Driver
  if (!driverListPermission || driverListPermission.add === false) {
    return false;
  }

  return true;
};


const filteredMenus = allMenus
  .filter(menu => {

    // 🟦 Hide "View Profile" for Admin (or others)
    if (normalize(menu.text) === normalize("View Profile")) {
      if (roleName !== "Driver" && roleName !== "Franchise" && roleName !== "Client" 
         && roleName !== "Agent Driver" && roleName !== "Agent Customer" 
      ) {
        return false; // hide
      }
    }

    return hasPermission(menu.text);
  })
  .map(menu => ({
    ...menu,
    subMenus: menu.subMenus?.filter(sub => {
      const subName = normalize(sub.text);

      // Hide “Add Driver”
      if (subName === normalize("Add Driver") && !canAddDriver()) {
        return false;
      }

      return permissions.some(
        (p) =>
          p.show === true &&
          (sub.permissionKey
            ? normalize(p.name) === normalize(sub.permissionKey)
            : normalize(p.name) === normalize(sub.text))
      );
    }),
  }))
  .filter(menu => !menu.subMenus || menu.subMenus.length > 0);


  const handleItemClick = (item) => {
    if (isFranchiseLoading) return; // ✅ STOP CLICK DURING LOADING
    if (item.onClick) {
      item.onClick();
      return;
    }
    if (item.path === '/login') localStorage.clear();
    navigate(item.path);
  };

  const handleRevertToAdmin = () => {
    const originalUser = localStorage.getItem("originalUser");
    if (!originalUser) return;

    const parsed = JSON.parse(originalUser);
    localStorage.setItem("userId", parsed.userId);
    localStorage.setItem("roleId", parsed.roleId);
    localStorage.setItem("roleName", parsed.roleName);
    localStorage.setItem("userName", parsed.userName);
    localStorage.setItem("email", parsed.email);
    localStorage.setItem("phone_number", parsed.phone_number);
    localStorage.setItem("permissions", parsed.permissions);
    localStorage.setItem("lastLogin", parsed.lastLogin);
    localStorage.setItem("token", parsed.token);
    localStorage.removeItem("originalUser");


 navigate(`/dashboard`);
    window.location.reload();
  };
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };



  const RevertToAdminMenu =
    AdminRoleList !== "Super Admin" && localStorage.getItem("originalUser")
      ? [
          {
            text: "Revert To Admin",
            icon: <LoginIcon />,
            onClick: handleRevertToAdmin,
          },
        ]
      : [];

 const logoutMenu = [
  { text: "Logout", onClick: handleLogout, icon: <LogoutIcon />, path: "/login" },
];

 const LocationMap = [
  { text: "LocationMap" , icon: <DescriptionIcon />, path: "/LocationMap" },
];

const menuItems = [...filteredMenus, ...RevertToAdminMenu, ...logoutMenu];


  return (
  
     <Box component="nav" sx={{ flexShrink: 0 }}
    onMouseEnter={() => setHovered(true)}
    onMouseLeave={() => setHovered(false)}
  >
      <Drawer
        variant="permanent"
        sx={{
          "& .MuiDrawer-paper": {
            width: isSidebarOpen  || hovered ? 240 : 65,
            backgroundColor: "#275df5",
            color: "white",
            borderRight: "none",
            transition: "width 0.3s ease",
            overflow: "hidden",
            height: "100vh",
            position: "fixed",
            top: 0,
            boxSizing: "border-box",
            opacity: isFranchiseLoading ? 0.4 : 1, // ✅ Fade UI while loading
            pointerEvents: isFranchiseLoading ? "none" : "auto", // ✅ Disable interactions
          },
        }}
        open
      >
        <Box
          sx={{
            mt: "64px",
            overflowY: "auto",
            overflowX: "hidden",
            "& .MuiListItemButton-root": {
              minHeight: 48,
              position: "relative",
              borderBottom: "1px solid #1e4cd3",
            },
            "& .MuiListItem-root": {
              padding: 0,
            },
            "& .MuiListItemIcon-root": {
              minWidth: 0,
              mr: isSidebarOpen || hovered  ? 2 : "auto",
              justifyContent: "center",
              color: "rgba(255, 255, 255, 0.9)",
            },
          }}
        >
          <List>
            {menuItems.map((item) => (
              <React.Fragment key={item.text}>
                <ListItem disablePadding sx={{ display: "block" }}>
                  <Tooltip title={!isSidebarOpen &&  !hovered ? item.text : ""} placement="right">
                    <ListItemButton
                      onClick={() =>
                        item.subMenus
                          ? setOpenSubMenu(openSubMenu === item.text ? null : item.text)
                          : handleItemClick(item)
                      }
                      selected={location.pathname === item.path}
                    >
                      <ListItemIcon>
                        {item.icon}
                      </ListItemIcon>

                      <ListItemText
                        primary={
                          <Typography
                            variant="body1"
                            sx={{
                              color:
                                location.pathname === item.path ? "#000" : "#fff",
                              fontWeight:
                                location.pathname === item.path ? 600 : 500,
                              opacity: isSidebarOpen  || hovered ? 1 : 0,
                            }}
                          >
                            {item.text}
                          </Typography>
                        }
                      />
                      {item.subMenus &&
                        (openSubMenu === item.text ? (
                          <ExpandLess sx={{ color: "white"}} />
                        ) : (
                          <ExpandMore sx={{ color: "white" }} />
                        ))}
                    </ListItemButton>
                  </Tooltip>
                </ListItem>

                {item.subMenus && (
                  <Collapse in={openSubMenu === item.text} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {item.subMenus.map((sub) => (
                        <ListItemButton
                          key={sub.text}
                          sx={{ pl: isSidebarOpen  || hovered ? 6 : 3,
                            display:isSidebarOpen  || hovered ? "flex" : "none"
                           }}
                          onClick={() => handleItemClick(sub)}
                          selected={location.pathname === sub.path}
                        >
                          <ListItemIcon>
                            {sub.icon}
                          </ListItemIcon>
                          <ListItemText
                            primary={
                              <Typography
                                variant="body2"
                              >
                                {sub.text}
                              </Typography>
                            }
                          />
                        </ListItemButton>
                      ))}
                    </List>
                  </Collapse>
                )}
              </React.Fragment>
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
};

export default Sidebar;
