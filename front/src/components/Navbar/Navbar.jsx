import { Link, useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className={styles.navbar}>
      <Link className={styles.linkItem} to="/">Головна</Link>
      {isAuthenticated ? (
        <>
          <Link className={styles.linkItem} to="/dashboard">Кабінет</Link>
          <Link className={styles.linkItem} to="/map">Мапа</Link>
          <button className={styles.logoutBtn} onClick={handleLogout}>Вийти</button>
        </>
      ) : (
        <>
          <Link className={styles.linkItem} to="/login">Увійти</Link>
          <Link className={styles.linkItem} to="/register">Реєстрація</Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;