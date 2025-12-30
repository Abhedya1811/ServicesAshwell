import React, { useState, useEffect } from "react";
import {
  Box, Card, CardContent, TextField, Typography, Button,
  IconButton, InputAdornment, FormControl, InputLabel, Select, MenuItem
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import RobotPopup from "../assets/RobotPopup.jsx";
import {
  saveCustomer,
  saveUser,
  defaultCustomer,
  defaultUser,
} from "../Services/customerServices.js";

const AddCustomerBox = ({ setShowBox }) => {
  const [showPasswordStep, setShowPasswordStep] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [confirmPassword, setConfirmPassword] = useState("");
  const [customer, setCustomer] = useState(defaultCustomer);
  const [user, setUser] = useState(defaultUser);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  // ✅ Auto update Full Name
  useEffect(() => {
    const fullName = `${customer.customerFirstName || ""} ${customer.customerMiddleName || ""} ${customer.customerLastName || ""}`.trim();
    setCustomer((prev) => ({ ...prev, customerFullName: fullName }));
  }, [customer.customerFirstName, customer.customerMiddleName, customer.customerLastName]);

  // ✅ Handle DOB → Auto-calculate age
  const handleDobChange = (e) => {
    const dob = e.target.value;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--;
    setCustomer((prev) => ({ ...prev, customerDob: dob, customerAge: age }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const handleUserChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Save Customer
  const handleSaveCustomer = async () => {
    try {
      const savedCustomer = await saveCustomer(customer);
      setUser({
        ...defaultUser,
        customerId: savedCustomer.customerId,
        userFirstName: savedCustomer.customerFirstName,
        userMiddleName: savedCustomer.customerMiddleName,
        userLastName: savedCustomer.customerLastName,
        userGender: savedCustomer.customerGender,
        userEmail: savedCustomer.customerEmail,
        userRole: "C",
        userStatus: "A",
      });
      setShowPasswordStep(true);
    } catch (error) {
      setPopupMessage(error.message);
      setShowPopup(true);
    }
  };

  // ✅ Save User
  const handleSaveUser = async () => {
    if (user.userPassword !== confirmPassword) {
      setPopupMessage("Passwords do not match!");
      setShowPopup(true);
      setShowBox(false);
      return;
    }

    try {
      await saveUser(user);
      alert("User created successfully!");
    } catch (error) {
      setPopupMessage("Error creating user!");
      setShowPopup(true);
    }
  };

  return (
    <>
      {showPopup && (
        <RobotPopup message={popupMessage} onClose={() => setShowPopup(false)} />
      )}

      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        sx={{ background: "radial-gradient(circle at top, #0f0f0f, #000)" }}
      >
        <Card
          sx={{
            width: 500,
            borderRadius: 3,
            boxShadow: "0px 0px 30px rgba(255,255,255,0.08)",
            backgroundColor: "rgba(25, 25, 25, 0.95)",
            color: "white",
            p: 2,
          }}
        >
          {!showPasswordStep && (
            <IconButton
              onClick={() => setShowBox(false)}
              title="Go Back"
              sx={{
                position: "absolute",
                top: "50%",
                left: "33%",
                transform: "translateY(-50%)",
                color: "#aaa",
                backgroundColor: "rgba(255,255,255,0.08)",
                "&:hover": {
                  color: "white",
                  backgroundColor: "rgba(255,255,255,0.18)",
                  transform: "translateY(-50%) scale(1.1)",
                },
                transition: "all 0.25s ease-in-out",
              }}
            >
              <ArrowBackIcon />
            </IconButton>
          )}

          <CardContent>
            {/* ================= STEP 1: CUSTOMER FORM ================= */}
            {!showPasswordStep ? (
              <>
                <Typography variant="h5" textAlign="center" fontWeight={600} sx={{ mb: 3 }}>
                  SIGN UP
                </Typography>

                <Box display="flex" gap={2}>
                  <TextField
                    name="customerFirstName"
                    label="First Name"
                    fullWidth
                    variant="filled"
                    value={customer.customerFirstName}
                    onChange={handleChange}
                    InputProps={{ sx: { color: "white", backgroundColor: "#1e1e1e" } }}
                    InputLabelProps={{ style: { color: "#aaa" } }}
                  />
                  <TextField
                    name="customerMiddleName"
                    label="Middle Name"
                    fullWidth
                    variant="filled"
                    value={customer.customerMiddleName}
                    onChange={handleChange}
                    InputProps={{ sx: { color: "white", backgroundColor: "#1e1e1e" } }}
                    InputLabelProps={{ style: { color: "#aaa" } }}
                  />
                  <TextField
                    name="customerLastName"
                    label="Last Name"
                    fullWidth
                    variant="filled"
                    value={customer.customerLastName}
                    onChange={handleChange}
                    InputProps={{ sx: { color: "white", backgroundColor: "#1e1e1e" } }}
                    InputLabelProps={{ style: { color: "#aaa" } }}
                  />
                </Box>

                {/* ✅ Full name auto-filled */}
                <TextField
                  label="Full Name"
                  fullWidth
                  variant="filled"
                  value={customer.customerFullName || ""}
                  sx={{ mt: 2 }}
                  InputProps={{
                    readOnly: true,
                    sx: {
                      color: "#999",
                      backgroundColor: "#1a1a1a",
                      cursor: "not-allowed",
                    },
                  }}
                />

                <FormControl fullWidth variant="filled" sx={{ mt: 2 }}>
                  <InputLabel sx={{ color: "#aaa" }}>Gender</InputLabel>
                  <Select
                    name="customerGender"
                    value={customer.customerGender}
                    onChange={handleChange}
                    sx={{
                      color: "white",
                      backgroundColor: "#1e1e1e",
                      "& .MuiSelect-icon": { color: "#aaa" },
                    }}
                  >
                    <MenuItem value="">Select Gender</MenuItem>
                    <MenuItem value="M">Male</MenuItem>
                    <MenuItem value="F">Female</MenuItem>
                    <MenuItem value="O">Other</MenuItem>
                  </Select>
                </FormControl>

                <Box display="flex" gap={2} mt={2}>
                  <TextField
                    type="date"
                    name="customerDob"
                    label="Date of Birth"
                    fullWidth
                    variant="filled"
                    value={customer.customerDob || ""}
                    onChange={handleDobChange}
                    InputLabelProps={{ shrink: true, style: { color: "#aaa" } }}
                    InputProps={{
                      sx: { color: "white", backgroundColor: "#1e1e1e" },
                    }}
                  />
                  <TextField
                    name="customerAge"
                    label="Age"
                    fullWidth
                    variant="filled"
                    value={customer.customerAge || ""}
                    InputProps={{
                      readOnly: true,
                      sx: { color: "#999", backgroundColor: "#1a1a1a" },
                    }}
                  />
                </Box>

                <TextField
                  name="customerEmail"
                  label="Email"
                  fullWidth
                  type="email"
                  variant="filled"
                  value={customer.customerEmail}
                  onChange={handleChange}
                  sx={{ mt: 2 }}
                  InputProps={{
                    sx: { color: "white", backgroundColor: "#1e1e1e" },
                  }}
                  InputLabelProps={{ style: { color: "#aaa" } }}
                />

                <TextField
                  name="customerPhone"
                  label="Phone Number"
                  fullWidth
                  variant="filled"
                  value={customer.customerPhone}
                  onChange={handleChange}
                  sx={{ mt: 2 }}
                  InputProps={{
                    sx: { color: "white", backgroundColor: "#1e1e1e" },
                  }}
                  InputLabelProps={{ style: { color: "#aaa" } }}
                />

                <Box display="flex" justifyContent="flex-end" mt={4}>
                  <Button variant="contained" sx={{ bgcolor: "gray" }} onClick={handleSaveCustomer}>
                    Next
                  </Button>
                </Box>
              </>
            ) : (
              <>
                {/* ================= STEP 2: CREATE LOGIN ================= */}
                <Typography variant="h5" textAlign="center" fontWeight={600} sx={{ mb: 3 }}>
                  Create Login
                </Typography>

                <TextField
                  name="userEmail"
                  label="Email"
                  fullWidth
                  variant="filled"
                  value={user.userEmail || ""}
                  InputProps={{
                    readOnly: true,
                    sx: { color: "#999", backgroundColor: "#1a1a1a" },
                  }}
                  sx={{ mb: 2 }}
                />

                <TextField
                  type={showPassword ? "text" : "password"}
                  name="userPassword"
                  label="Password"
                  fullWidth
                  variant="filled"
                  value={user.userPassword}
                  onChange={handleUserChange}
                  InputProps={{
                    sx: { color: "white", backgroundColor: "#1e1e1e" },
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} sx={{ color: "white" }}>
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{ mb: 2 }}
                />

                <TextField
                  type={showConfirm ? "text" : "password"}
                  label="Confirm Password"
                  fullWidth
                  variant="filled"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  InputProps={{
                    sx: { color: "white", backgroundColor: "#1e1e1e" },
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowConfirm(!showConfirm)} sx={{ color: "white" }}>
                          {showConfirm ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Box display="flex" justifyContent="center" gap={2} mt={4}>
                  <Button variant="contained" sx={{ bgcolor: "gray" }} onClick={() => setShowPasswordStep(false)}>
                    Back
                  </Button>
                  <Button variant="contained" sx={{ bgcolor: "#e50914" }} onClick={handleSaveUser}>
                    Save
                  </Button>
                </Box>
              </>
            )}
          </CardContent>
        </Card>
      </Box>
    </>
  );
};

export default AddCustomerBox;
