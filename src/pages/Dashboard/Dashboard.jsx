// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   Icon,
// } from '@mui/material';
// import {
//   Business as BusinessIcon,
//   Work as WorkIcon,
//   Person as PersonIcon,
//   Handshake as HandshakeIcon,
//   AssignmentAdd as AssignmentAddIcon,
// } from '@mui/icons-material';
 
// import {
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Legend,
//   Cell,
//   LabelList,
// } from 'recharts';
//  import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";
//  import { useNavigate } from "react-router-dom";
//  import { useDispatch, useSelector } from "react-redux";
// // Card Component
// const DashboardCard = ({ title, value, icon, color }) => (
//   <Card
//     sx={{
//       width: '100%',
//       backgroundColor: 'white',
//       boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
//       borderRadius: 2,
//       transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
//       '&:hover': {
//         transform: 'translateY(-4px)',
//         boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
//       },
//     }}
//   >
//     <CardContent>
//       <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//         <Icon component={icon} sx={{ color: color, fontSize: 40, mr: 2 }} />
//         <Typography variant="h6" color="text.secondary">
//           {title}
//         </Typography>
//       </Box>
//       <Typography
//         variant="h4"
//         component="div"
//         sx={{ fontWeight: 'bold', color: color }}
//       >
//         {value}
//       </Typography>
//     </CardContent>
//   </Card>
// );
 
// // Dashboard Data
// const dashboardData = [
//   { name: 'Sectors', value: 45, color: '#2563eb', icon: BusinessIcon },
//   { name: 'Job Role', value: 38, color: '#10b981', icon: WorkIcon },
//   { name: 'Trainers', value: 7, color: '#ef4444', icon: PersonIcon },
// ];
 
// const Dashboard = () => {
//     const navigate = useNavigate();
//     const dispatch = useDispatch();
//        const [PermissionItemData, setPermissionItemData] = useState(null);
  
//     const { singleAdminUserProfile } = useSelector(
//       (state) => state.AdminUserSlice
//     );
//     useEffect(() => {
//       if (localStorage.getItem("userId")) {
//         dispatch(getAdminUserProfile(localStorage.getItem("userId")))
//       }
//     }, [localStorage.getItem("userId"), dispatch]);
  
 
//     const generateDashboardItems = (permissions) => {
//   const items = [];

//   Object.keys(permissions).forEach((key) => {
//     if (permissions[key] === true && key.includes("_view")) {
//       const title = key
//         .replace("Total_", "")  // "Total_Agent_view" → "Agent_view"
//         .replace("_view", "")   // "Agent_view" → "Agent"
//         .replace(/_/g, " ");    // Replace "_" → " "
      
//       items.push({
//         title: `Total ${title}`,
//         value: 0,   // You will replace with count API later
//         icon: PersonIcon,
//         color: "#2563eb",
//       });
//     }
//   });

//   return items;
// };

//     useEffect(() => {
//       if (singleAdminUserProfile?.rolepermission?.permissions) {
//         const RoleList = singleAdminUserProfile.rolepermission.permissions;
//         const sourcePerm = RoleList.find((p) => p.name === "Dashboard");
//        if (sourcePerm) {
//         const dashboardItems = generateDashboardItems(sourcePerm);
//         setPermissionItemData(dashboardItems);
//       }
//       }
//     }, [singleAdminUserProfile]);

    
//   return (
//     <Box>
//       <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
//         Dashboard
//       </Typography>
 
//       {/* Cards Section */}
//       <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
//         {PermissionItemData.map((item, index) => (
//           <Box key={index} sx={{ flex: '1 1 300px' }}>
//             <DashboardCard
//               title={item.name}
//               value={item.value}
//               icon={item.icon}
//               color={item.color}
//             />
//           </Box>
//         ))}
//       </Box>
 
//       {/* Chart Section */}
//       <Box
//         sx={{
//           mt: 6,
//           p: 3,
//           backgroundColor: 'white',
//           borderRadius: 2,
//           boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
//           display: 'flex',
//           flexDirection: 'row',
//           gap: 4,
//           justifyContent: 'space-between',
//           flexWrap: 'wrap',
//         }}
//       >
//         {/* Pie Chart */}
//         <Box sx={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//           <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
//             Distribution Overview
//           </Typography>
//           <ResponsiveContainer width="100%" height={300}>
//             <PieChart>
//               <Pie
//                 data={dashboardData}
//                 dataKey="value"
//                 cx="50%"
//                 cy="50%"
//                 outerRadius={100}
               
//               >
//                 {dashboardData.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={entry.color} />
//                 ))}
//               </Pie>
//               {/* Tooltip and Name removed */}
//               {/* <Legend /> if you want to keep legend, uncomment this */}
//             </PieChart>
//           </ResponsiveContainer>
//         </Box>
 
//         {/* Bar Chart */}
//         <Box sx={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//           <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
//             Category Counts
//           </Typography>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={dashboardData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               {/* <XAxis dataKey="name" /> */}
//               <YAxis allowDecimals={false} />
//               {/* Tooltip removed */}
//               {/* <Legend /> if needed */}
//               <Bar dataKey="value" barSize={40}>
//                 {dashboardData.map((entry, index) => (
//                   <Cell key={`bar-cell-${index}`} fill={entry.color} />
//                 ))}
//               </Bar>
//             </BarChart>
//           </ResponsiveContainer>
//         </Box>
//       </Box>
//     </Box>
//   );
// };
 
// export default Dashboard;


import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Icon,
} from "@mui/material";

import { Person as PersonIcon } from "@mui/icons-material";

import {
  getAdminUserProfile,
  getAllActiveAdminUser,
} from "../../redux/slices/AdminUserSlice";

import { getAllDrivers } from "../../redux/slices/addDriverSlice.js";
import { getAllClient } from "../../redux/slices/ClientSlice.js";
import { getAllRelocateDriverByFilters} from "../../redux/slices/RelocateDriverSlice.js";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";


// ---------------------- CARD COMPONENT -----------------------
const DashboardCard = ({ title, value, icon, color, onReadMore, read }) => (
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
        <Icon component={icon} sx={{ color: color, fontSize: 40, mr: 2 }} />
        <Typography variant="h6" color="text.secondary">
          {title}
        </Typography>
      </Box>

      <Typography variant="h4" sx={{ fontWeight: "bold", color: color }}>
        {value}
      </Typography>
    </CardContent>
  </Card>
);


// ---------------------- MAIN DASHBOARD -----------------------
const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [PermissionItemData, setPermissionItemData] = useState([]);

  const { singleAdminUserProfile } = useSelector(
    (state) => state.AdminUserSlice
  );
   const { RelocateDriverListByIds } = useSelector((state) => state.RelocateDriverSlice);
  

  // -------- Generate dashboard items dynamically -----------
  const generateDashboardItems = (permissions) => {
    const items = [];

    Object.keys(permissions).forEach((key) => {
      if (permissions[key] === true && key.includes("_view")) {
        const roleName = key
          .replace("Total_", "")
          .replace("_view", "")
          .replace(/_/g, " ");

        items.push({
          roleName,
          title: `Total ${roleName}`,
          value: 0,
          icon: PersonIcon,
          color: "#2563eb",
          read: permissions.read === true,   // ▶ route only if read:true

          onReadMore: () => {
            if (permissions.read !== true) return;
           if (roleName === "Driver") navigate("/driver-list");
            else if (roleName === "Franchise") navigate("/franchise-list");
               else if (roleName === "Client") navigate("/client-list");
            else navigate(`/admin-user-list/${roleName}`);
          },
        });
      }
    });

    return items;
  };

  // ----------- Load profile of logged-in user -----------
  useEffect(() => {
    const userId = localStorage.getItem("userId");
      const roleName = localStorage.getItem("roleName");
    if (userId) {
      if (roleName ==="Driver" || roleName ==="Client") {
         const RoleList = JSON.parse(localStorage.getItem("permissions") || "[]");
          const sourcePerm = RoleList.find((p) => p.name === "Dashboard");
             if (sourcePerm) {
       if (sourcePerm.view === true) {
          const dashboardItems = generateDashboardItems(sourcePerm);
          setPermissionItemData(dashboardItems);
        }
      }
      }
      else{
      dispatch(getAdminUserProfile(userId));
      }
      
    }
  }, [dispatch]);

  // --------- Detect permissions & generate cards ---------
  useEffect(() => {
   if (singleAdminUserProfile?.rolepermission?.permissions) {
      const RoleList = singleAdminUserProfile.rolepermission.permissions;

      const sourcePerm = RoleList.find((p) => p.name === "Dashboard");

      if (sourcePerm) {
         if (sourcePerm.view === true) {
          const dashboardItems = generateDashboardItems(sourcePerm);
          setPermissionItemData(dashboardItems);
        }
      }
    }
  }, [singleAdminUserProfile]);



  // -------- FETCH COUNTS BASED ON ROLE NAME -----------
  useEffect(() => {
    if (PermissionItemData.length === 0) return;

    PermissionItemData.forEach((item) => {
      if (item.roleName === "Driver") {
        if (localStorage.getItem("roleName") === "Super Admin" || localStorage.getItem("roleName") === "Driver") {
              dispatch(getAllDrivers()).then((res) => {
          const count = res?.payload?.length || 0;

          setPermissionItemData((prev) =>
            prev.map((p) =>
              p.roleName === "Driver" ? { ...p, value: count } : p
            )
          );
        });
        } else {
 dispatch(getAllRelocateDriverByFilters({ adminUserId: localStorage.getItem("userId") })).then(res=>{
  const count = res?.payload?.length || 0;

          setPermissionItemData((prev) =>
            prev.map((p) =>
              p.roleName === "Driver" ? { ...p, value: count } : p
            )
          );
        });

        }
    
      }
       else if (item.roleName === "Client") {
        if (localStorage.getItem("roleName") === "Super Admin" || localStorage.getItem("roleName") === "Client") {
              dispatch(getAllClient()).then((res) => {
          const count = res?.payload?.length || 0;

          setPermissionItemData((prev) =>
            prev.map((p) =>
              p.roleName === "Client" ? { ...p, value: count } : p
            )
          );
        });
        }   }
       else {
        dispatch(getAllActiveAdminUser()).then((res) => {
          const list = res?.payload || [];

          const count = list.filter(
            (u) =>
              u?.rolepermission?.role?.name?.toLowerCase() ===
              item.roleName.toLowerCase()
          ).length;

          setPermissionItemData((prev) =>
            prev.map((p) =>
              p.roleName === item.roleName ? { ...p, value: count } : p
            )
          );
        });
      }
    });
  }, [PermissionItemData.length]);


  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: "bold" }}>
        Dashboard
      </Typography>

      {/* ⭐ Show cards only when view === true */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
        {PermissionItemData.map((item, index) => (
          <Box key={index} sx={{ flex: "1 1 300px" }}>
            <DashboardCard
              title={item.title}
              value={item.value}
              icon={item.icon}
              color={item.color}
              read={item.read}
              onReadMore={item.onReadMore}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Dashboard;
