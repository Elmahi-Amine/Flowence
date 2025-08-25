//react
import React, { useContext, useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
// helmet
import { Helmet } from "react-helmet-async";
// mui
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import { CardActions, CardMedia } from "@mui/material";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Box from "@mui/material/Box"; // 
// icons
import LoginIcon from "@mui/icons-material/Login";
// app
import DarkModeToggle from "../components/navigation/DarkModeToggle";
import { DarkModeContext } from "../contexts/DarkModeContext";

const Login = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState<{ username?: string; password?: string }>(
    {}
  );
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const darkModeContext = useContext(DarkModeContext);
  const isDarkMode = darkModeContext?.isDarkMode ?? false;
  const navigate = useNavigate();

  // refs
  const passwordRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validateForm = () => {
    const formErrors: { username?: string; password?: string } = {};
    if (!formData.username.trim()) formErrors.username = "Username is required";
    if (!formData.password.trim()) formErrors.password = "Password is required";
    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (formData.username === "user" && formData.password === "user") {
      navigate("/dashboard");
    } else {
      setErrors({
        username: "Incorrect username or password",
        password: "Incorrect username or password",
      });
      setIsError(true);
      setErrorMessage("Invalid username or password");
    }
  };

  useEffect(() => {
    if (isError) {
      const timer = setInterval(() => console.log(errorMessage), 3000);
      return () => clearInterval(timer);
    }
  }, [isError, errorMessage]);

  return (
    // make this container cover the full viewport so centering works even if parent layout adds offsets
    <Box
      sx={{
        position: 'fixed',     // cover entire viewport
        inset: 0,              // top:0; right:0; bottom:0; left:0
        display: 'flex',
        alignItems: 'center',  // vertical center
        justifyContent: 'center', // horizontal center
        p: 2,
        zIndex: 1300,          // above most app elements (optional)
      }}
    >
      <Helmet>
        <title>Login</title>
        <meta name="description" content="Login to your FlowenceInvoices account" />
      </Helmet>

      <Card
        sx={{
          position: "relative",
          width: '100%',
          maxWidth: 400,
          minWidth: 300,
          borderRadius: 7,
          padding: 3,
          // removed margin & marginTop so flexbox centers it
          margin: 0,
          boxShadow:
            "0 4px 8px rgba(0,0,0,0.12), 0 6px 20px rgba(0,0,0,0.08)",
        }}
      >
        <CardActions
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            padding: 1,
          }}
        >
          <DarkModeToggle />
        </CardActions>
        <CardMedia>
          <img
            src={isDarkMode ? "/images/logo_dark.png" : "/images/logo_light.png"}
            alt="Logo"
            style={{
              width: "100px",
              height: "auto",
              objectFit: "contain",
              margin: "auto",
              display: "block",
              paddingTop: "20px",
            }}
          />
        </CardMedia>
        <CardHeader
          title="Login"
          subheader="Please enter your credentials"
        />

        {/* Wrap inputs + button in a real form */}
        <Box component="form" noValidate onSubmit={handleSubmit}>
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              margin: 3,
            }}
          >
            {/* Username Field */}
            <TextField
              label="Username"
              variant="standard"
              name="username"
              value={formData.username}
              onChange={handleChange}
              error={Boolean(errors.username)}
              helperText={errors.username}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault(); // prevent form submit here
                  passwordRef.current?.focus(); // jump to password
                }
              }}
            />

            {/* Password Field */}
            <TextField
              label="Password"
              variant="standard"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={Boolean(errors.password)}
              helperText={errors.password}
              inputRef={passwordRef} // <-- attach the ref to the input
              // no onKeyDown needed: Enter will submit the form by default
            />
          </CardContent>

          <CardActions sx={{ display: "flex", justifyContent: "space-between", padding: 2 }}>
            <Link
              component="button"
              variant="body2"
              onClick={() => {
                console.info("Forgot password clicked");
              }}
            >
              Forgot Password?
            </Link>

            <Button
              type="submit" // <-- make it a submit button
              variant="contained"
              sx={{
                borderRadius: 5,
                "&:active": { bgcolor: isDarkMode ? "grey.800" : "grey.600" },
              }}
            >
              Login
              <LoginIcon />
            </Button>
          </CardActions>
        </Box>
      </Card>
    </Box>
  );
};

export default Login;
