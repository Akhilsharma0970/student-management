const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        background: "#fff",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
        borderBottom: "1px solid #ddd",
      }}
    >
      <h2>Student Management System</h2>

      <h3>{user?.name}</h3>
    </div>
  );
};

export default Navbar;