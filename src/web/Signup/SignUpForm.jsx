// import React, { useEffect, useState } from "react";
// import "./signuppage.css";
// import FacebookIcon from "@mui/icons-material/Facebook";
// import GoogleIcon from "@mui/icons-material/Google";
// import LinkedInIcon from "@mui/icons-material/LinkedIn";
// import video from "../../assets/video.mp4";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   LoginDriverClientByWeb,
//   SignUPDriverClientByWeb,
// } from "../../redux/slices/OtherSlice";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { getAllActiveRolePermissionByFilters } from "../../redux/slices/RolePermissionSlice.js";

// const SignUpForm = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const [type, setType] = useState("signIn"); // Start with signup
//   const [otp, setOtp] = useState(false);
//   const [selectedRole, setSelectedRole] = useState("Driver");
//   const [generatedOtp, setGeneratedOtp] = useState("");
//   const [isSignupFlow, setIsSignupFlow] = useState(false);

//   const [signup, setSignup] = useState({
//     role: "Driver",
//     name: "",
//     phone: "",
//   });

//   const [signin, setSignin] = useState({
//     role: "Driver",
//     phone: "",
//     otp: ["", "", "", "", "", ""],
//   });

//   // 🔹 VALIDATION — Only 10 digit phone allowed
//   const handleSignupChange = (e) => {
//     let { name, value } = e.target;

//     if (name === "phone") {
//       value = value.replace(/\D/g, "");
//       if (value.length > 10) return;
//     }
//     if (name === "name") {
//       value = value.replace(/[^A-Za-z ]/g, "");  // only alphabets + space
//     }
//     setSignup({ ...signup, [name]: value });
//   };

//   const handleSigninChange = (e) => {
//     let { name, value } = e.target;

//     if (name === "phone") {
//       value = value.replace(/\D/g, "");
//       if (value.length > 10) return;
//     }
//     if (name === "name") {
//       value = value.replace(/[^A-Za-z ]/g, "");  // only alphabets + space
//     }
//     setSignin({ ...signin, [name]: value });
//   };


//   const handleSignupSubmit = async (e) => {
//     e.preventDefault();

//     if (!signup.name.trim()) return toast.error("Name is required!");
//     if (signup.phone.length !== 10)
//       return toast.error("Phone must be 10 digits!");

//     try {
//       await dispatch(SignUPDriverClientByWeb({ signup })).unwrap();

//       toast.success(
//         `Signed up as ${signup.role} with Name: ${signup.name}, Phone: ${signup.phone}`
//       );

//       // Switch to signin screen
//       setType("signIn");

//       // Copy phone & role to signIn
//       setSignin((prev) => ({
//         ...prev,
//         role: signup.role,
//         phone: signup.phone,
//       }));

//       // Tell app that signup completed
//       setIsSignupFlow(true);

//     } catch (err) {
//       toast.error(err || "Signup failed!");
//     }
//   };


//   useEffect(() => {
//     if (isSignupFlow && type === "signIn" && signin.phone.length === 10) {
//       sendOTP();
//       setOtp(true);

//       // Reset flag so next time signIn won't auto trigger
//       setIsSignupFlow(false);
//     }
//   }, [signin.phone, isSignupFlow]);


//   // ============= SEND OTP =====================

//   // ⭐ SIGNIN SUBMIT — WITH OTP MATCHING
//   const handleSigninSubmit = async (e) => {
//     e.preventDefault();

//     if (signin.phone.length !== 10)
//       return toast.error("Phone must be 10 digits!");

//     const filledOtp = signin.otp.join("");
//     if (filledOtp !== generatedOtp) return toast.error("Invalid OTP!");

//     try {
//       const data = await dispatch(LoginDriverClientByWeb({ signin })).unwrap();

//       const roleResponse = await dispatch(
//         getAllActiveRolePermissionByFilters({ rolename: signin.role })
//       );

//       const roleData = roleResponse?.payload?.[0];
//       const permissions = roleData?.permissions || [];

//       // Save Logged-in data
//       localStorage.setItem("userId", data.id);
//       localStorage.setItem("roleId", roleData.roleId);
//       localStorage.setItem("roleName", roleData.role?.name);
//       localStorage.setItem("userName", data.firstName);
//       localStorage.setItem("email", data.email);
//       localStorage.setItem("phone_number", data.phone || data.phone1);
//       localStorage.setItem("permissions", JSON.stringify(permissions));

//       // NAVIGATION
//       if (signin.role === "Driver") {
//         navigate(`/driver-edit/${data.id}`);
//       } else if (signin.role === "Client") {
//         navigate(`/client-edit/${data.id}`);
//       } else {
//         navigate("/dashboard");
//       }

//       window.location.reload();
//     } catch (err) {
//       toast.error(err || "Login failed!");
//     }
//   };

//   const sendOTP = async () => {
//     if (!signin.phone || signin.phone.length !== 10)
//       return toast.error("Enter valid phone!");
//     try {
//       await dispatch(LoginDriverClientByWeb({ signin })).unwrap()
//       const otp = Math.floor(100000 + Math.random() * 900000).toString();
//       setGeneratedOtp(otp);
//       setOtp(true);

//       setSignin((prev) => ({
//         ...prev,
//         otp: ["", "", "", "", "", ""],
//       }));

//       console.log("Generated OTP:", otp);
//     } catch (err) {
//       toast.error(err);
//     }



//   };

//   const handleOTPChange = (value, index) => {
//     if (!/^[0-9]?$/.test(value)) return;

//     const newOtp = [...signin.otp];
//     newOtp[index] = value;
//     setSignin({ ...signin, otp: newOtp });

//     if (value && index < 5)
//       document.getElementById(`otp-${index + 1}`).focus();
//   };

//   const handleOTPKeyDown = (e, index) => {
//     if (e.key === "Backspace" && !signin.otp[index] && index > 0) {
//       document.getElementById(`otp-${index - 1}`).focus();
//     }
//   };

//   const handleSelectRole = (role) => {
//     setSelectedRole(role);
//     setSignup({ ...signup, role });
//     setSignin({ ...signin, role });
//   };

//   const back = () => setSelectedRole("");

//   const revertSignInPhone = () => {
//     setOtp(false);
//   };

//   return (
//     <div className="signSignup signbody" style={{ marginTop: 50 }}>
//       <ToastContainer position="top-right" autoClose={1500} />

//       {/* Background Video */}
//       <video className="signbg-video" autoPlay loop muted playsInline>
//         <source src={video} type="video/mp4" />
//       </video>

//       {/* SIGNUP / SIGNIN FORM */}
//       {selectedRole && (
//         <div
//           className={`signcontainer ${type === "signUp" ? "signright-panel-active" : ""
//             }`}
//           style={{ position: "fixed", marginBottom: 100 }}
//         >

//           {/* SIGN UP */}
//           <div className="signform-container signsign-up-container">
//             <form className="signform" onSubmit={handleSignupSubmit}>
//               <h1 className="signh1">Create {signup.role} Account</h1>
//               <div className="signsocial-container">
//                 {/* <a className="signsocial"><FacebookIcon /></a> */}
//                 <a className="signsocial"><GoogleIcon /></a>
//                 {/* <a className="signsocial"><LinkedInIcon /></a> */}
//               </div>

//               <span className="signspan">or use your phone</span>
//               <input
//                 className="signinput"
//                 type="text"
//                 name="name"
//                 placeholder="Name"
//                 value={signup.name}
//                 onChange={handleSignupChange}
//               />

//               <input
//                 className="signinput"
//                 type="text"
//                 name="phone"
//                 placeholder="Phone"
//                 value={signup.phone}
//                 maxLength="10"
//                 onChange={handleSignupChange}
//               />

//               <button className="signbutton">Sign Up</button>
//             </form>
//           </div>

//           {/* SIGN IN */}
//           <div className="signform-container signsign-in-container">
//             {otp === (false) && (
//               <div className="role-select-box">
//                 <h2 style={{
//                   marginTop: "12px",
//                   fontSize: "18px"
//                 }}>Select Your Role</h2>

//                 <div className="role-row">
//                   <button className="role-btn" onClick={() => handleSelectRole("Client")}>
//                     Client
//                   </button>
//                   <button className="role-btn" onClick={() => handleSelectRole("Driver")}>
//                     Driver
//                   </button>
//                 </div>
//               </div>
//             )}
//             <form className="signform" onSubmit={handleSigninSubmit} style={otp ? {} : { height: "350px" }}>
//               {/* <button className="back-btn" type="button" onClick={back}>
//                 ← Back
//               </button> */}
//               <h1 className="signh1">Sign in as {signin.role}</h1>

//               <div className="signsocial-container">
//                 {/* <a className="signsocial"><FacebookIcon /></a> */}
//                 <a className="signsocial"><GoogleIcon /></a>
//                 {/* <a className="signsocial"><LinkedInIcon /></a> */}
//               </div>
//               {!otp ? (
//                 <>
//                   <input
//                     className="signinput"
//                     type="text"
//                     name="phone"
//                     placeholder="Phone"
//                     maxLength="10"
//                     value={signin.phone}
//                     onChange={handleSigninChange}
//                   />

//                   <button
//                     className="signbutton"
//                     type="button"
//                     onClick={sendOTP}
//                   >
//                     Send OTP
//                   </button>
//                 </>
//               ) : (
//                 <>
//                   <div className="signotp-container">
//                     {signin.otp.map((digit, index) => (
//                       <input
//                         key={index}
//                         id={`otp-${index}`}
//                         type="text"
//                         maxLength="1"
//                         className="signotp-box signinput"
//                         value={digit}
//                         onChange={(e) => handleOTPChange(e.target.value, index)}
//                         onKeyDown={(e) => handleOTPKeyDown(e, index)}
//                         onInput={(e) => {
//                           e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
//                         }}
//                       />
//                     ))}
//                   </div>

//                   <a className="signa" onClick={sendOTP}>
//                     Resend OTP?
//                   </a>

//                   <button className="signbutton" type="submit" >
//                     Verify & Login
//                   </button>
//                   <a className="signa" onClick={revertSignInPhone}>Change Phone?</a>
//                 </>
//               )}
//             </form>
//           </div>

//           {/* Overlay */}
//           <div className="signoverlay-container">
//             <div className="signoverlay">
//               <div className="signoverlay-panel signoverlay-left">
//                 <h1 className="signh1">Welcome Back!</h1>
//                 <p className="signp">Login with your details</p>
//                 <button
//                   className="signbutton signghost"
//                   onClick={() => setType("signIn")}
//                 >
//                   Sign In
//                 </button>
//               </div>

//               <div className="signoverlay-panel signoverlay-right">
//                 <h1 className="signh1">Hello, Friend!</h1>
//                 <p className="signp">Start your journey with us</p>
//                 <button
//                   className="signbutton signghost"
//                   onClick={() => setType("signUp")}
//                 >
//                   Sign Up
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SignUpForm;









import React, { useEffect, useState } from "react";
import "./signuppage.css";
import FacebookIcon from "@mui/icons-material/Facebook";
import GoogleIcon from "@mui/icons-material/Google";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import video from "../../assets/video.mp4";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  LoginDriverClientByWeb,
  SignUPDriverClientByWeb,
} from "../../redux/slices/OtherSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAllActiveRolePermissionByFilters } from "../../redux/slices/RolePermissionSlice.js";

const SignUpForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [type, setType] = useState("signUp"); // Start with signup
  const [otp, setOtp] = useState(false);
  const [selectedRole, setSelectedRole] = useState("Driver");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [isSignupFlow, setIsSignupFlow] = useState(false);

  const [signup, setSignup] = useState({
    role: "Driver",
    phone: "",
  });

  const [signin, setSignin] = useState({
    role: "Driver",
    phone: "",
    otp: ["", "", "", "", "", ""],
  });

  // 🔹 VALIDATION — Only 10 digit phone allowed
  const handleSignupChange = (e) => {
    let { name, value } = e.target;

    if (name === "phone") {
      value = value.replace(/\D/g, "");
      if (value.length > 10) return;
    }
    setSignup({ ...signup, [name]: value });
  };

  const handleSigninChange = (e) => {
    let { name, value } = e.target;

    if (name === "phone") {
      value = value.replace(/\D/g, "");
      if (value.length > 10) return;
    }
 
    setSignin({ ...signin, [name]: value });
  };


  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (signup.phone.length !== 10)
      return toast.error("Phone must be 10 digits!");

    try {
      await dispatch(SignUPDriverClientByWeb({ signup })).unwrap();

      toast.success(
        `OTP Sent On Phone: ${signup.phone} for Role: ${signup.role} `
      );

      // Switch to signin screen
      setType("signIn");

      // Copy phone & role to signIn
      setSignin((prev) => ({
        ...prev,
        role: signup.role,
        phone: signup.phone,
      }));

      // Tell app that signup completed
      setIsSignupFlow(true);

    } catch (err) {
      toast.error(err || "Signup failed!");
    }
  };


  useEffect(() => {
    if (isSignupFlow && type === "signIn" && signin.phone.length === 10) {
      sendOTP();
      setOtp(true);

      // Reset flag so next time signIn won't auto trigger
      setIsSignupFlow(false);
    }
  }, [signin.phone, isSignupFlow]);


  // ============= SEND OTP =====================

  // ⭐ SIGNIN SUBMIT — WITH OTP MATCHING
  const handleSigninSubmit = async (e) => {
    e.preventDefault();

    if (signin.phone.length !== 10)
      return toast.error("Phone must be 10 digits!");

    const filledOtp = signin.otp.join("");
    if (filledOtp !== generatedOtp) return toast.error("Invalid OTP!");

    try {
      const data = await dispatch(LoginDriverClientByWeb({ signin })).unwrap();

      const roleResponse = await dispatch(
        getAllActiveRolePermissionByFilters({ rolename: signin.role })
      );

      const roleData = roleResponse?.payload?.[0];
      const permissions = roleData?.permissions || [];

      // Save Logged-in data
      localStorage.setItem("userId", data.id);
      localStorage.setItem("roleId", roleData.roleId);
      localStorage.setItem("roleName", roleData.role?.name);
      localStorage.setItem("userName", data.firstName);
      localStorage.setItem("email", data.email);
      localStorage.setItem("phone_number", data.phone || data.phone1);
      localStorage.setItem("permissions", JSON.stringify(permissions));

      // NAVIGATION
      if (signin.role === "Driver") {
        navigate(`/driver-edit/${data.id}`);
      } else if (signin.role === "Client") {
        navigate(`/client-edit/${data.id}`);
      } else {
        navigate("/dashboard");
      }

      window.location.reload();
    } catch (err) {
      toast.error(err || "Login failed!");
    }
  };

  const sendOTP = async () => {
    if (!signin.phone || signin.phone.length !== 10)
      return toast.error("Enter valid phone!");
    try {
      await dispatch(LoginDriverClientByWeb({ signin })).unwrap()
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otp);
      setOtp(true);

      setSignin((prev) => ({
        ...prev,
        otp: ["", "", "", "", "", ""],
      }));

      console.log("Generated OTP:", otp);
    } catch (err) {
      toast.error(err);
    }



  };

  const handleOTPChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...signin.otp];
    newOtp[index] = value;
    setSignin({ ...signin, otp: newOtp });

    if (value && index < 5)
      document.getElementById(`otp-${index + 1}`).focus();
  };

  const handleOTPKeyDown = (e, index) => {
    if (e.key === "Backspace" && !signin.otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    setSignup({ ...signup, role });
    setSignin({ ...signin, role });
  };

  const back = () => setSelectedRole("");

  const revertSignInPhone = () => {
    setOtp(false);
  };

  return (
    <div className="signSignup signbody" style={{ marginTop: 50 }}>
      <ToastContainer position="top-right" autoClose={1500} />

      {/* Background Video */}
      <video className="signbg-video" autoPlay loop muted playsInline>
        <source src={video} type="video/mp4" />
      </video>

      {/* SIGNUP / SIGNIN FORM */}
      {selectedRole && (
        <div
          className={`signcontainer ${type === "signUp" ? "signright-panel-active" : ""
            }`}
          style={{ position: "fixed", marginBottom: 100 }}
        >

          {/* SIGN UP */}
          <div className="signform-container signsign-up-container">
              {otp === (false) && (
              <div className="role-select-box">
                <h2 style={{
                  marginTop: "12px",
                  fontSize: "18px"
                }}>Select Your Role</h2>

                <div className="role-row">
                  <button className="role-btn" onClick={() => handleSelectRole("Client")}>
                    Client
                  </button>
                  <button className="role-btn" onClick={() => handleSelectRole("Driver")}>
                    Driver
                  </button>
                </div>
              </div>
            )}
            <form className="signform" onSubmit={handleSignupSubmit}>
                  <h1 className="signh1">Sign in as {signup.role}</h1>
              <div className="signsocial-container">
                {/* <a className="signsocial"><FacebookIcon /></a> */}
                <a className="signsocial"><GoogleIcon /></a>
                {/* <a className="signsocial"><LinkedInIcon /></a> */}
              </div>

              <input
                className="signinput"
                type="text"
                name="phone"
                placeholder="Phone"
                value={signup.phone}
                maxLength="10"
                onChange={handleSignupChange}
              />

              <button className="signbutton">Sign In</button>
            </form>
          </div>

          {/* SIGN IN */}
          <div className="signform-container signsign-in-container">
            {otp === (false) && (
              <div className="role-select-box">
                <h2 style={{
                  marginTop: "12px",
                  fontSize: "18px"
                }}>Select Your Role</h2>

                <div className="role-row">
                  <button className="role-btn" onClick={() => handleSelectRole("Client")}>
                    Client
                  </button>
                  <button className="role-btn" onClick={() => handleSelectRole("Driver")}>
                    Driver
                  </button>
                </div>
              </div>
            )}
            <form className="signform" onSubmit={handleSigninSubmit} style={otp ? {} : { height: "350px" }}>
            
              <h1 className="signh1">Sign in as {signin.role}</h1>

              <div className="signsocial-container">
                <a className="signsocial"><GoogleIcon /></a>
              </div>
              {!otp ? (
                <>
                  <input
                    className="signinput"
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    maxLength="10"
                    value={signin.phone}
                    onChange={handleSigninChange}
                  />

                  <button
                    className="signbutton"
                    type="button"
                    onClick={sendOTP}
                  >
                    Send OTP
                  </button>
                </>
              ) : (
                <>
                  <div className="signotp-container">
                    {signin.otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        maxLength="1"
                        className="signotp-box signinput"
                        value={digit}
                        onChange={(e) => handleOTPChange(e.target.value, index)}
                        onKeyDown={(e) => handleOTPKeyDown(e, index)}
                        onInput={(e) => {
                          e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
                        }}
                      />
                    ))}
                  </div>

                  <a className="signa" onClick={sendOTP}>
                    Resend OTP?
                  </a>

                  <button className="signbutton" type="submit" >
                    Verify & Login
                  </button>
                  <a className="signa" onClick={revertSignInPhone}>Change Phone?</a>
                </>
              )}
            </form>
          </div>

          {/* Overlay */}
          <div className="signoverlay-container">
            <div className="signoverlay">
              <div className="signoverlay-panel signoverlay-left">
             <h1 className="signh1">Hello, Friend!</h1>
                <p className="signp">Start your journey with us</p>
                {/* <button
                  className="signbutton signghost"
                  onClick={() => setType("signIn")}
                >
                  Sign In
                </button> */}
              </div>

              <div className="signoverlay-panel signoverlay-right">
                <h1 className="signh1">Hello, Friend!</h1>
                <p className="signp">Start your journey with us</p>
                <button
                  className="signbutton signghost"
                  onClick={() => setType("signUp")}
                >
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignUpForm;