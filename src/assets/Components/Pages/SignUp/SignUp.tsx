import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik, FormikHelpers } from 'formik';
import axios from 'axios';

import { Header } from '../Homepage/Header/Header';
import { Footer } from '../Homepage/Footer/Footer';
import FormSign from './FormSign';

import { CiUser } from 'react-icons/ci';
import { MdLockOutline } from 'react-icons/md';
import WarningIcon from '@mui/icons-material/Warning';
import CloseIcon from '@mui/icons-material/Close';
import { Alert, IconButton } from '@mui/joy';

import './Signup.css';

interface FormValues {
  name: string;
  email: string;
  password: string;
}

interface User {
  id?: string;
  name: string;
  email: string;
  password: string;
}

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");

  const submit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
    setApiError("");
    try {
      const response = await axios.get<User[]>("https://6744c25db4e2e04abea38787.mockapi.io/login");
      const usernameExists = response.data.some(user => user.name === values.name);

      if (usernameExists) {
        setApiError("This username already exists. Please choose a different one.");
        return;
      }

      await axios.post("https://6744c25db4e2e04abea38787.mockapi.io/login", values);
      setSuccessMessage("You have successfully signed up! Please log in");
      actions.resetForm();
      setTimeout(() => navigate("/Login"), 1500);

    } catch (error) {
      console.error(error);
      setApiError("An error occurred during sign-up. Please try again later.");
    }
  };

  const formik = useFormik<FormValues>({
    initialValues: { name: "", email: "", password: "" },
    validationSchema: FormSign,
    onSubmit: submit
  });

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = formik;

  return (
    <>
      <Header />
      <section className="card-Section">
        <div className="card-section-center">
          <div className="about-left">
            <p>
              "Qarabagh Perfumery" Azərbaycan-da orijinal və brend ətirlərin satışı "Qarabagh Perfumery" Azərbaycan bazarında illərdir ki, ətirlərin satışı ilə məşğuldur. Sizə və sevdiyiniz insanlar üçün original və yüksək keyfiyyətli etir təqdim edirik. Bütün dünyada tanınmış Giorgio Armani, Christian Dior, Montale, Amouge, Dolce&Gabbana kimi məşhur brendlərin və ən əsası qalıcı ətirlərinin Bakıda İydə perfumery-dən əldə edə bilərsiniz. Bu illər ərzində yığdığımız təcrübə, qazandığımız sertifikatlar 100% orijinal ətir olduğunu sübut edir. Ən populyar, yeni və klassik qalıcı ətirlər kişi, qadın, unisex və uşaq üçün geniş formada Sizin üçün təklif edirik. Bahalı və keyfiyyətli parfüm İydə ilə hər bir şəxs üçün əlçatan oldu. Təqdim olunan ətirlərin xammalı Fransadan və İsveçrədən birbaşa tədarük olunur, bu o deməkdir ki birbaşa oradaki fabrikdən əldə olunur. Bu fabrikdən hətta dünyadakı bütün tanınmış brendlərin əksəriyyəti də ətirlərin xammalını oradan əldə edir.
            </p>
          </div>

          <div className="cardd-signup">
            <h2>Hesab yarat !</h2>
            <form onSubmit={handleSubmit}>
              <div className="type">
                {/* NAME */}
                <div className="user-name">
                  <label htmlFor="name"><span>İstifadəçi adı</span></label>
                  <div className="input anime">
                    <CiUser />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="İstifadəçi adınızı daxil edin"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </div>
                  {errors.name && touched.name && (
                    <Alert
                      startDecorator={<WarningIcon />}
                      variant="soft"
                      color="danger"
                      endDecorator={
                        <IconButton
                          variant="soft"
                          color="danger"
                          onClick={() => { }}
                        >
                          <CloseIcon />
                        </IconButton>
                      }
                    >
                      {errors.name}
                    </Alert>
                  )}
                </div>

                {/* EMAIL */}
                <div className="email">
                  <label htmlFor="email"><span>Email</span></label>
                  <div className="input anime">
                    <MdLockOutline />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Emailinizi daxil edin"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </div>
                  {errors.email && touched.email && (
                    <Alert
                      startDecorator={<WarningIcon />}
                      variant="soft"
                      color="danger"
                      endDecorator={<IconButton variant="soft" color="danger"><CloseIcon /></IconButton>}
                    >
                      {errors.email}
                    </Alert>
                  )}
                </div>

                {/* PASSWORD */}
                <div className="password">
                  <label htmlFor="password"><span>Şifrə</span></label>
                  <div className="input">
                    <MdLockOutline />
                    <input
                      type="password"
                      id="password"
                      name="password"
                      placeholder="Şifrənizi daxil edin"
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </div>
                  {errors.password && touched.password && (
                    <Alert
                      startDecorator={<WarningIcon />}
                      variant="soft"
                      color="danger"
                      endDecorator={<IconButton variant="soft" color="danger"><CloseIcon /></IconButton>}
                    >
                      {errors.password}
                    </Alert>
                  )}
                </div>
              </div>

              <div className="signup">
                <button type="submit">Qeydiyyat</button>
              </div>
            </form>

            {apiError && <Alert variant="soft" color="danger">{apiError}</Alert>}
            {successMessage && <Alert variant="soft" color="success">{successMessage}</Alert>}

            <div className="about">
              <div className="sign">
                <span onClick={() => navigate("/Login")}>Artıq hesabım var. Daxil ol !</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Signup;
