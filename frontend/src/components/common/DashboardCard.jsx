const DashboardCard = ({ title, value, icon }) => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px #ddd",
      }}
    >
      <h3>
        {icon} {title}
      </h3>

      <h1>{value}</h1>
    </div>
  );
};

export default DashboardCard;