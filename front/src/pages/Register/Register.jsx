import { Fragment, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Register.module.css";

const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confrimPassword, setConfirmPassword] = useState("");
    const navigate = useNavigate();
  
    const handleLogin = (e) => {
      e.preventDefault();
  
      // 🔹 Тимчасовий токен (імітація авторизації)
      localStorage.setItem("token", "test-token");
      
      // 🔹 Перехід на захищену сторінку
      navigate("/dashboard");
    };
  
    return (
      <Fragment>
        <h2>Реєстрація</h2>
        <form  className = {styles.registerForm} onSubmit={handleLogin}>
          <input className = {styles.inputField} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className = {styles.inputField} type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <input className = {styles.inputField} type="confirmPassword" placeholder="Підтвердити Пароль" value={confrimPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
          <button className = {styles.registerBtn} type="submit">Увійти</button>
        </form>
      </Fragment>
    );
  };;
export default Register;