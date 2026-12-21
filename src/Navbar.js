
import { Link, NavLink } from "react-router-dom";

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 20px",
    backgroundColor: "#007bff",
    color: "#fff",
    flexWrap: "wrap",
  },

  siteTitle: {
    fontSize: "30px",
    fontWeight: "bold",
    textDecoration: "none",
    color: "#fff",
  },

  linkList: {
    display: "flex",
    listStyle: "none",
    margin: 0,
    padding: 0,
    flexWrap: "wrap",
  },

  listItem: {
    marginLeft: "20px",
  },

  link: {
    textDecoration: "none",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    transition: "color 0.3s ease",
  },

  activeLink: {
    color: "#ffc107",
  },
};

export default function Navbar() {
  return (
    <nav style={styles.nav}>

      <Link to="/" style={styles.siteTitle}>
        WQM
      </Link>

      <ul style={styles.linkList}>

        <li style={styles.listItem}>
          <NavLink
            to="/Complaint"
            style={({ isActive }) =>
              isActive
                ? { ...styles.link, ...styles.activeLink }
                : styles.link
            }
          >
            Raise Complaint
          </NavLink>
        </li>

        <li style={styles.listItem}>
          <NavLink
            to="/TrackComplaint"
            style={({ isActive }) =>
              isActive
                ? { ...styles.link, ...styles.activeLink }
                : styles.link
            }
          >
            Track Complaint
          </NavLink>
        </li>

        <li style={styles.listItem}>
          <NavLink
            to="/StayAware"
            style={({ isActive }) =>
              isActive
                ? { ...styles.link, ...styles.activeLink }
                : styles.link
            }
          >
            Stay Aware
          </NavLink>
        </li>

        <li style={styles.listItem}>
          <NavLink
            to="/About"
            style={({ isActive }) =>
              isActive
                ? { ...styles.link, ...styles.activeLink }
                : styles.link
            }
          >
            About
          </NavLink>
        </li>

        <li style={styles.listItem}>
          <NavLink
            to="/Login"
            style={({ isActive }) =>
              isActive
                ? { ...styles.link, ...styles.activeLink }
                : styles.link
            }
          >
            Admin
          </NavLink>
        </li>

      </ul>
    </nav>
  );
}
