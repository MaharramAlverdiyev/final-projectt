import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../../../assets/redux/app/store";
import { Header } from "../Homepage/Header/Header";
import { Footer } from "../Homepage/Footer/Footer";

export const UserProfile = () => {
  const { id } = useParams<{ id: string }>();
  const user = useSelector((state: RootState) => state.auth);

 
  if (!user.loggedIn || user.id !== id) {
    return (
      <>
        <Header />
        <div style={{ padding: "50px", textAlign: "center" }}>
          <h2>Əlçatan deyil. Zəhmət olmasa daxil olun.</h2>
        </div>
        <Footer />
      </>
    );
  } 

  return (
    <>
      <Header />
      <div style={{ padding: "50px", textAlign: "center" }}>
        <h1>Salam, {user.name}!</h1>
        <p>Sənin istifadəçi ID-n: {user.id}</p>
        <p>Email: {user.email}</p>

      </div>
      <Footer />
    </>
  );
};
