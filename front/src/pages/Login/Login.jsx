import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Fragment } from "react";
import styles from "./Login.module.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); // ✅ Зупиняємо перезавантаження сторінки

    // 🔹 Тимчасовий токен (імітація авторизації)
    localStorage.setItem("token", "test-token");
    
    // 🔹 Перехід на захищену сторінку
    navigate("/dashboard");
  };

  return (
    <Fragment>
      <h2>Вхід</h2>
      <form className={styles.loginForm} onSubmit={handleLogin}>
        <input className={styles.inputField} type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={styles.inputField} type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className={styles.loginBtn} type="submit">Увійти</button>
      </form>
    </Fragment>
  );
};

export default Login;