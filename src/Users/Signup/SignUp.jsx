import React from "react";
import styles from "./SignUp.module.css";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/users"); // بيرجع على Partener
  };
  return (
      <div
        className={styles.signupContainer}
        style={{ backgroundImage: "url('/background.jpg')" }}
        >
      <div className={styles.formBox}>
        <h1 className={styles.logo}>C</h1>
        <h2 className={styles.title}>Sign Up</h2>
        <form>
          <input
            type="text"
            placeholder="Username"
            required
            className={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            required
            className={styles.input}
          />
          <input
            type="password"
            placeholder="Confirm password"
            required
            className={styles.input}
          />
          <select required className={styles.select}>
            <option value="">Role</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
          <div className={styles.buttons}>
          <button className={styles.signUpBtn} type="submit">
            Sign Up
          </button>
          <button 
              type="button" 
              className={styles.back}
              onClick={handleBack}
            >
              Back
            </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
