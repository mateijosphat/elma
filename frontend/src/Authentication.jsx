import React, { useState } from 'react';
import { Stethoscope, Mail, Lock, User, UserPlus, LogIn, Eye, EyeOff, Phone } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./ElmaLogin.css";

const ElmaLogin = () => {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [userType, setUserType] = useState('user'); // 'receptionist' or 'doctor'
  const [showPassword, setShowPassword] = useState(false);
  const [details, setDetails] = useState({});

  const handleChange = (e) => {
    setDetails({
      ...details,
      [e.target.id]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('https://backend.elmahospital.co.ke/users/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(details),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.Message || 'Invalid credentials or server error');
      }
      if (data.Message == 2) {
        toast.success('You have not signed up!, Kindly sign up', {
          position: "top-right",
          autoClose: 5000,
          style: { backgroundColor: 'blue', color: 'white' },
        });
        setIsSignup(true);
      }
      if (data.Message == 1) {
        localStorage.setItem("email", data.Email);
        localStorage.setItem("name", data.Name);
        localStorage.setItem("phone", data.Phone);
        localStorage.setItem("role", data.Role);
        if (data.Role == "doctor") {
          toast.success('You have successfully signed in Dr.' + data.Name, {
            position: "top-right",
            autoClose: 5000,
            style: { backgroundColor: 'teal', color: 'white' },
          });
        } else {
          toast.success('You have successfully signed in ' + data.Name, {
            position: "top-right",
            autoClose: 5000,
            style: { backgroundColor: 'teal', color: 'white' },
          });
        }
        setTimeout(() => {
          navigate('/');
        }, 1000);
      }
      if (data.Message == 0) {
        toast.success('Failed to sign in. Kindly try again!!!', {
          position: "top-right",
          autoClose: 5000,
          style: { backgroundColor: 'teal', color: 'white' },
        });
      }
    } catch (error) {
      toast.error(error.message, {
        position: "top-right",
        autoClose: 5000,
        style: { backgroundColor: 'red', color: 'white' },
      });
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      details["usertype"] = userType;
      if (
        details["usertype"] == null ||
        details["usertype"] == "" ||
        details["usertype"] == " " ||
        details["usertype"] == "user"
      ) {
        toast.error("You have not selected your role!!!", {
          position: "top-right",
          autoClose: 5000,
          style: { backgroundColor: 'red', color: 'white' },
        });
        return;
      }
      const res = await fetch('https://backend.elmahospital.co.ke/users/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(details),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Invalid credentials or server error');
      }
      if (data.Message == 1) {
        toast.success('You have not signed up!.Kindly try again', {
          position: "top-right",
          autoClose: 5000,
          style: { backgroundColor: 'teal', color: 'white' },
        });
      }
      if (data.Message == 2) {
        toast.success('You have initially signed up. Kindly login', {
          position: "top-right",
          autoClose: 5000,
          style: { backgroundColor: 'teal', color: 'white' },
        });
        setIsSignup(false);
      }
      if (data.Message == 0) {
        if (details["usertype"] == "doctor") {
          toast.success('You have successfully signed up Dr.' + data.Name, {
            position: "top-right",
            autoClose: 5000,
            style: { backgroundColor: 'teal', color: 'white' },
          });
        } else {
          toast.success('You have successfully signed up ' + data.Name, {
            position: "top-right",
            autoClose: 5000,
            style: { backgroundColor: 'teal', color: 'white' },
          });
        }
        setIsSignup(false);
      }
    } catch (error) {
      alert(error);
      console.error(error.message);
      toast.error(error.message, {
        position: "top-right",
        autoClose: 5000,
        style: { backgroundColor: 'red', color: 'white' },
      });
    }
  };

  return (
    <div className="elma-container">
      <div className="elma-card">
        {/* Left Side - Branding */}
        <div className="elma-left">
          <div className="elma-logo-section">
            <div className="elma-logo-container">
              <div className="elma-logo-circle">
                <img src="/elma.jpg" alt="Elma Healthcare logo" className="elma-logo-image" />
              </div>
              <div>
                <h1 className="elma-logo-text">ELMA HEALTHCARE</h1>
                <p className="elma-logo-subtext">Mazeras - City side, Rabai</p>
              </div>
            </div>
            <p className="elma-tel">Tel: 0768433926</p>
            <p className="elma-tagline">Affordable health to all people</p>
            <ToastContainer />
          </div>

          <div className="elma-features">
            <div className="elma-feature-item">
              <div className="elma-feature-icon">
                <Stethoscope size={24} />
              </div>
              <div className="elma-feature-text">
                <h3 className="elma-feature-title">Quality Healthcare</h3>
                <p className="elma-feature-desc">Expert medical care</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="elma-right">
          <div className="elma-form-box">
            <h2 className="elma-form-title">
              {isSignup ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="elma-form-subtitle">
              {isSignup ? 'Sign up to access patient services' : 'Please login to continue'}
            </p>

            {/* User Type Toggle */}
            <div className="elma-user-toggle">
              <button
                type="button"
                onClick={() => setUserType('receptionist')}
                className={`elma-toggle-btn ${userType === 'receptionist' ? 'is-active' : ''}`}
              >
                <User size={16} />
                Receptionist
              </button>
              <button
                type="button"
                onClick={() => setUserType('doctor')}
                className={`elma-toggle-btn ${userType === 'doctor' ? 'is-active' : ''}`}
              >
                <Stethoscope size={16} />
                Doctor
              </button>
            </div>

            {isSignup ? (
              /* Signup Form */
              <form onSubmit={handleSignup} className="elma-form">
                <div className="elma-form-group">
                  <label htmlFor="fullname" className="elma-label">Full Name</label>
                  <div className="elma-input-container">
                    <User className="elma-input-icon" size={20} />
                    <input
                      type="text"
                      name="fullname"
                      id="fullname"
                      onChange={handleChange}
                      required
                      className="elma-input"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div className="elma-form-group">
                  <label htmlFor="email" className="elma-label">Email</label>
                  <div className="elma-input-container">
                    <Mail className="elma-input-icon" size={20} />
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      onChange={handleChange}
                      className="elma-input"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="elma-form-group">
                  <label htmlFor="phone" className="elma-label">Phone Number</label>
                  <div className="elma-input-container">
                    <Phone className="elma-input-icon" size={20} />
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      onChange={handleChange}
                      required
                      className="elma-input"
                      placeholder="+254..."
                    />
                  </div>
                </div>

                <div className="elma-form-group">
                  <label htmlFor="password" className="elma-label">Password</label>
                  <div className="elma-input-container">
                    <Lock className="elma-input-icon" size={20} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      id="password"
                      onChange={handleChange}
                      required
                      className="elma-input"
                      placeholder="Create a password"
                    />
                    <div className="elma-eye-icon" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </div>
                  </div>
                </div>

                <button type="submit" className="elma-submit-btn">
                  <UserPlus size={20} />
                  Sign Up
                </button>
              </form>
            ) : (
              /* Login Form */
              <form onSubmit={handleLogin} className="elma-form">
                <div className="elma-form-group">
                  <label htmlFor="email" className="elma-label">Email</label>
                  <div className="elma-input-container">
                    <User className="elma-input-icon" size={20} />
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      onChange={handleChange}
                      className="elma-input"
                      placeholder={userType === 'admin' ? 'admin' : 'user'}
                    />
                  </div>
                </div>

                <div className="elma-form-group">
                  <label htmlFor="password" className="elma-label">Password</label>
                  <div className="elma-input-container">
                    <Lock className="elma-input-icon" size={20} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      id="password"
                      onChange={handleChange}
                      required
                      className="elma-input"
                      placeholder="1234"
                    />
                    <div className="elma-eye-icon" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </div>
                  </div>
                </div>

                <div className="elma-form-options">
                  <label className="elma-remember-label">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="elma-forgot-link">
                    Forgot password?
                  </a>
                </div>

                <button type="submit" className="elma-submit-btn">
                  <LogIn size={20} />
                  Login
                </button>
              </form>
            )}

            <div className="elma-switch-text">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}
              <span onClick={() => setIsSignup(!isSignup)} className="elma-switch-link">
                {isSignup ? 'Login' : 'Sign Up'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ElmaLogin;