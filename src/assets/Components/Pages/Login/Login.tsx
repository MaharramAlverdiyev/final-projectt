import React, { useState } from "react";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../../../../assets/redux/features/authSlice";
import FormLogin from "./FormLogin";
import { Header } from "../Homepage/Header/Header";
import { Footer } from "../Homepage/Footer/Footer";
import axios from "axios";
import { Alert, IconButton } from "@mui/joy";
import WarningIcon from "@mui/icons-material/Warning";
import CloseIcon from "@mui/icons-material/Close";
import { CiUser } from "react-icons/ci";
import { MdLockOutline } from "react-icons/md";

const Login = () => {
  const [loginSuccess, setLoginSuccess] = useState<boolean | null>(null);
  const [showError, setShowError] = useState({ email: true, password: true });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = (values: { email: string; password: string }, actions: any) => {
    axios.get("https://6744c25db4e2e04abea38787.mockapi.io/login")
      .then((res) => {
        const matchedUser = res.data.find(
          (item: any) => item.email === values.email && item.password === values.password
        );
        if (matchedUser) {
          setLoginSuccess(true);
          actions.resetForm();
          dispatch(login({ id: matchedUser.id, name: matchedUser.name, email: matchedUser.email }));
          navigate(`/user/${matchedUser.id}`);
        } else {
          setLoginSuccess(false);
        }
      })
      .catch(() => setLoginSuccess(false));
  };

  const { values, errors, touched, handleChange, handleSubmit, handleBlur } = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: FormLogin,
    onSubmit: submit,
  });

  const handleCloseError = (field: "email" | "password") => {
    setShowError((prev) => ({ ...prev, [field]: false }));
  };

  return (
    <>
      <Header />
      <section className="card-Section">
        <div className="cardd">
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="user-name">
              <label htmlFor="email"><span>E-mail</span></label>
              <div className="input anime">
                <CiUser style={{ fontSize: "32px" }} />
                <input
                  type="text"
                  id="email"
                  name="email"
                  placeholder="E-maili daxil edin"
                  value={values.email}
                  onChange={(e) => {
                    handleChange(e);
                    setShowError((prev) => ({ ...prev, email: true }));
                  }}
                  onBlur={handleBlur}
                />
              </div>
              {errors.email && touched.email && showError.email && (
                <Alert
                  startDecorator={<WarningIcon />}
                  variant="soft"
                  color="danger"
                  endDecorator={
                    <IconButton
                      variant="soft"
                      size="m"
                      color="danger"
                      onClick={() => handleCloseError("email")}
                    >
                      <CloseIcon />
                    </IconButton>
                  }
                >
                  {errors.email}
                </Alert>
              )}
            </div>

            {/* Password Field */}
            <div className="password">
              <label htmlFor="password"><span>Şifrə</span></label>
              <div className="input">
                <MdLockOutline style={{ fontSize: "32px" }} />
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Şifrənizi daxil edin"
                  value={values.password}
                  onChange={(e) => {
                    handleChange(e);
                    setShowError((prev) => ({ ...prev, password: true }));
                  }}
                  onBlur={handleBlur}
                />
              </div>
              {errors.password && touched.password && showError.password && (
                <Alert
                  startDecorator={<WarningIcon />}
                  variant="soft"
                  color="danger"
                  endDecorator={
                    <IconButton
                      variant="soft"
                      size="m"
                      color="danger"
                      onClick={() => handleCloseError("password")}
                    >
                      <CloseIcon />
                    </IconButton>
                  }
                >
                  {errors.password}
                </Alert>
              )}
            </div>

            {/* Login failure */}
            {loginSuccess === false && (
              <Alert
                startDecorator={<WarningIcon />}
                variant="soft"
                color="danger"
                endDecorator={
                  <IconButton
                    variant="soft"
                    size="m"
                    color="danger"
                    onClick={() => setLoginSuccess(null)}
                  >
                    <CloseIcon />
                  </IconButton>
                }
              >
                E-mail və ya şifrə yalnışdır.
              </Alert>
            )}

            <div className="button">
              <button type="submit">LOGIN</button>
            </div>
          </form>

          <div className="about">
            <span
              onClick={() => navigate("/SignUp")}
              style={{ cursor: "pointer", color: "blue" }}
            >
              Or Sign Up
            </span>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Login;
