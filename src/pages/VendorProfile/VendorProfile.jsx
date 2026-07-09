import React, { useState } from "react";
import "./VendorProfile.css";
import {
  FaBuilding,
  FaUserTie,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaUniversity,
  FaMoneyCheckAlt,
  FaIdCard,
  FaCamera,
  FaSave,
  FaTimes,
} from "react-icons/fa";
import { motion } from "framer-motion";

function VendorProfile() {
  const [vendor, setVendor] = useState({
    companyName: "",
    ownerName: "",
    email: "",
    phone: "",
    gst: "",
    address: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    upi: "",
    logo: null,
  });

  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    setVendor({
      ...vendor,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogo = (e) => {
    const file = e.target.files[0];

    if (file) {
      setVendor({
        ...vendor,
        logo: file,
      });

      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = () => {
    console.log(vendor);
    alert("Vendor Profile Saved Successfully!");
  };

  const handleReset = () => {
    setVendor({
      companyName: "",
      ownerName: "",
      email: "",
      phone: "",
      gst: "",
      address: "",
      bankName: "",
      accountNumber: "",
      ifsc: "",
      upi: "",
      logo: null,
    });

    setPreview(null);
  };

  return (
    <div className="vendor-page">

      <div className="vendor-banner"></div>

      <motion.div
        className="vendor-card"
        initial={{ opacity: 0, y: 70 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >

        <div className="vendor-logo-section">

          <div className="vendor-logo-wrapper">

            <img
              src={
                preview
                  ? preview
                  : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              }
              alt="logo"
            />

            <label className="vendor-upload-btn">
              <FaCamera />
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleLogo}
              />
            </label>

          </div>

          <h2>Vendor Profile</h2>

          <p>Manage your business information</p>

        </div>

        <div className="vendor-form">

          <div className="vendor-input">

            <label>
              <FaBuilding /> Company Name
            </label>

            <input
              type="text"
              name="companyName"
              value={vendor.companyName}
              onChange={handleChange}
              placeholder="Enter Company Name"
            />

          </div>

          <div className="vendor-input">

            <label>
              <FaUserTie /> Owner Name
            </label>

            <input
              type="text"
              name="ownerName"
              value={vendor.ownerName}
              onChange={handleChange}
              placeholder="Owner Name"
            />

          </div>

          <div className="vendor-input">

            <label>
              <FaEnvelope /> Email
            </label>

            <input
              type="email"
              name="email"
              value={vendor.email}
              onChange={handleChange}
              placeholder="Business Email"
            />

          </div>

          <div className="vendor-input">

            <label>
              <FaPhoneAlt /> Phone
            </label>

            <input
              type="text"
              name="phone"
              value={vendor.phone}
              onChange={handleChange}
              placeholder="Phone Number"
            />

          </div>

          <div className="vendor-input">

            <label>
              <FaIdCard /> GST Number
            </label>

            <input
              type="text"
              name="gst"
              value={vendor.gst}
              onChange={handleChange}
              placeholder="GST Number"
            />

          </div>

          <div className="vendor-input">

            <label>
              <FaUniversity /> Bank Name
            </label>

            <input
              type="text"
              name="bankName"
              value={vendor.bankName}
              onChange={handleChange}
              placeholder="Bank Name"
            />

          </div>

          <div className="vendor-input">

            <label>
              <FaMoneyCheckAlt /> Account Number
            </label>

            <input
              type="text"
              name="accountNumber"
              value={vendor.accountNumber}
              onChange={handleChange}
              placeholder="Account Number"
            />

          </div>

          <div className="vendor-input">

            <label>IFSC Code</label>

            <input
              type="text"
              name="ifsc"
              value={vendor.ifsc}
              onChange={handleChange}
              placeholder="IFSC"
            />

          </div>

          <div className="vendor-input">

            <label>UPI ID</label>

            <input
              type="text"
              name="upi"
              value={vendor.upi}
              onChange={handleChange}
              placeholder="example@upi"
            />

          </div>

          <div className="vendor-input full-width">

            <label>
              <FaMapMarkerAlt /> Business Address
            </label>

            <textarea
              rows="4"
              name="address"
              value={vendor.address}
              onChange={handleChange}
              placeholder="Business Address"
            ></textarea>

          </div>

          <div className="vendor-buttons">

            <button
              className="vendor-save"
              onClick={handleSave}
            >
              <FaSave /> Save
            </button>

            <button
              className="vendor-reset"
              onClick={handleReset}
            >
              <FaTimes /> Reset
            </button>

          </div>

        </div>

      </motion.div>

    </div>
  );
}

export default VendorProfile;