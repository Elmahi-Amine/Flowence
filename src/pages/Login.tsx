//react
import React, { useContext, useEffect, useState } from "react";
//helmet
import { Helmet } from 'react-helmet-async';
//mui
import  Card  from '@mui/material/Card';
import  CardHeader  from '@mui/material/CardHeader';
import  CardContent from '@mui/material/CardContent';
import  { CardActions } from "@mui/material";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Link from '@mui/material/Link';

// mui icons
import LoginIcon from '@mui/icons-material/Login';

//app components
import  ActionBar  from "../components/navigation/ActionBar";
import DarkModeToggle from "../components/navigation/DarkModeToggle";
import { DarkModeContext } from "../contexts/DarkModeContext";


const Login = () => {
  
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [isError, setError] = useState(false);
  const darkModeContext = useContext(DarkModeContext);
  const isDarkMode = darkModeContext?.isDarkMode ?? false;

  // handle form input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  // handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('submit:', formData);
  };
  useEffect(() => {
    if (isError) {
      const timer = setTimeout(() => alert('error'), 5000);
      return () => clearTimeout(timer);
    }
  }, [isError]);

  return (
    <>
      <Helmet>
        <title>Login</title>
        <meta name="description" content="Login to your account" />
      </Helmet>
      <ActionBar />
      <Card sx={{ 
          position: 'relative',  
          maxWidth: 400,
          minWidth:300,
          borderRadius: 5,
          margin: 'auto',
          fontSize: '12px',
          marginTop: '10%' ,
          boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)'}}
      >
        <CardActions sx={{           
          position: "absolute",
          top: 0,
          left: 0,
          padding: 1}}>
          <DarkModeToggle/>
        </CardActions>
        <CardHeader
          title="Login"
          subheader="Please enter your credentials"
         />
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2,margin:3 }}>
          <TextField label="Username" variant="standard" value={formData.username} onChange={handleChange} name="username" />
        
          <TextField label="Password" variant="standard" type="password" value={formData.password} onChange={handleChange} name="password" />
        </CardContent>
        <CardActions sx={{ display: 'flex', justifyContent: 'space-between', padding: 2 }}>

          <Link
            component="button"
            variant="body2"
            onClick={() => {
              console.info("I'm a button.");
            }}
          >
            Forgot Password?
          </Link>
          <Button variant='contained' sx={{ borderRadius: 5,
            '&:active': { bgcolor: isDarkMode ? 'grey.800' : 'grey.600' }
          }} onClick={handleSubmit}>
            Login
            <LoginIcon />
          </Button>            
        </CardActions>
      </Card>
      
    </>
  );
}
export default Login;