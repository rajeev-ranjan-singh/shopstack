import { useState } from "react";
import CustomerProfile from "./pages/CustomerProfile/CustomerProfile";
import VendorProfile from "./pages/VendorProfile/VendorProfile";

function App() {
  const [page, setPage] = useState("customer");

  return (
    <>
      <div
        style={{
          padding: "20px",
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          background: "#f5f5f5",
        }}
      >
        <button onClick={() => setPage("customer")}>
          Customer Profile
        </button>

        <button onClick={() => setPage("vendor")}>
          Vendor Profile
        </button>
      </div>

      {page === "customer" ? (
        <CustomerProfile />
      ) : (
        <VendorProfile />
      )}
    </>
  );
}

export default App;