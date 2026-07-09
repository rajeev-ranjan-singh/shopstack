import React, { useEffect, useState } from "react";
import "./CustomerProfile.css";
import {
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCamera,
  FaSave,
  FaTimes,
} from "react-icons/fa";
import { motion } from "framer-motion";
import {
  getCustomerProfile,
  updateCustomerProfile,
} from "../../services/profileService";

function CustomerProfile() {
  const [profile, setProfile] = useState({
    fullName: "",
    phone: "",
    email: "",
    shippingAddress: "",
    billingAddress: "",
    profilePicture: "",
  });

  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getCustomerProfile();

      setProfile({
        fullName: data.fullName || "",
        phone: data.phone || "",
        email: data.email || "",
        shippingAddress: data.shippingAddress || "",
        billingAddress: data.billingAddress || "",
        profilePicture: data.profilePicture || "",
      });

      if (data.profilePicture) {
        setPreview(data.profilePicture);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProfile((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setProfile((prev) => ({
      ...prev,
      profilePicture: file,
    }));

    setPreview(URL.createObjectURL(file));
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      await updateCustomerProfile(profile);

      alert("Profile updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    loadProfile();
  };

  if (loading) {
    return (
      <div className="customer-page">
        <div className="loading">
          Loading Profile...
        </div>
      </div>
    );
  }

  return (
    <div className="customer-page">

      <div className="banner"></div>

      <motion.div
        className="profile-card"
        initial={{ opacity: 0, y: 70 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >

        <div className="profile-image-section">

          <div className="image-wrapper">

            <img
              src={
                preview
                  ? preview
                  : "https://i.pravatar.cc/300?img=12"
              }
              alt="Profile"
            />

            <label className="upload-btn">

              <FaCamera />

              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImage}
              />

            </label>

          </div>

          <h2>Customer Profile</h2>

          <p>
            Update your personal information and addresses.
          </p>

        </div>

        <div className="profile-form">

          <div className="input-group">
            <label>
              <FaUser />
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={profile.fullName}
              onChange={handleChange}
              placeholder="Enter Full Name"
            />
          </div>

          <div className="input-group">
            <label>
              <FaPhoneAlt />
              Phone Number
            </label>

            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              placeholder="Enter Phone Number"
            />
          </div>

          <div className="input-group">
            <label>
              <FaEnvelope />
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="Enter Email Address"
            />
          </div>

          <div className="input-group">

            <label>
              <FaMapMarkerAlt />
              Shipping Address
            </label>

            <textarea
              rows="4"
              name="shippingAddress"
              value={profile.shippingAddress}
              onChange={handleChange}
              placeholder="Shipping Address"
            />

          </div>
                    <div className="input-group">

            <label>
              <FaMapMarkerAlt />
              Billing Address
            </label>

            <textarea
              rows="4"
              name="billingAddress"
              value={profile.billingAddress}
              onChange={handleChange}
              placeholder="Billing Address"
            />

          </div>

          <div className="button-group">

            <button
              className="save-btn"
              onClick={handleSave}
              disabled={saving}
            >
              <FaSave />

              {saving ? "Saving..." : "Save Profile"}

            </button>

            <button
              className="cancel-btn"
              onClick={handleReset}
              disabled={saving}
            >
              <FaTimes />
              Reset
            </button>

          </div>

        </div>

      </motion.div>

    </div>
  );
}

export default CustomerProfile;