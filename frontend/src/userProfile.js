import React, { useEffect, useState } from "react";
import client from "./contentfulClient";

const UserProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .getEntries({
        content_type: "userProfile",
        include: 2,
      })
      .then((response) => {
        if (response.items.length > 0) {
          // Get the first user profile
          setProfile(response.items[0].fields);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching profile:", error);
        setLoading(false);
      });
  }, []);

  // Helper function to get image URL
  const getImageUrl = (image) => {
    if (!image) {
      return null;
    }

    // Handle different possible image structures from Contentful
    if (image.fields && image.fields.file && image.fields.file.url) {
      // Add https: protocol if missing
      const url = image.fields.file.url;
      const finalUrl = url.startsWith("//") ? `https:${url}` : url;
      return finalUrl;
    }

    if (image.url) {
      const url = image.url;
      const finalUrl = url.startsWith("//") ? `https:${url}` : url;
      return finalUrl;
    }

    return null;
  };

  if (loading)
    return (
      <div
        style={{
          textAlign: "center",
          padding: "40px",
          fontSize: "18px",
          color: "#6c757d",
        }}
      >
        Loading User Profile...
      </div>
    );

  if (!profile)
    return (
      <div
        style={{
          textAlign: "center",
          padding: "40px",
          fontSize: "18px",
          color: "#6c757d",
        }}
      >
        No user profile found.
      </div>
    );

  const imageUrl = getImageUrl(profile.profilePic);

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "400px",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "20px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
          padding: "40px",
          textAlign: "center",
          maxWidth: "400px",
          width: "100%",
          border: "2px solid #e3f2fd",
        }}
      >
        {/* Profile Image */}
        <div style={{ marginBottom: "25px" }}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={profile.name}
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "5px solid #667eea",
                boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                transition: "all 0.3s ease",
              }}
            />
          ) : (
            <div
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "50%",
                backgroundColor: "#667eea",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "60px",
                color: "#ffffff",
                fontWeight: "bold",
                border: "5px solid #e9ecef",
                boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                margin: "0 auto",
              }}
            >
              {profile.name ? profile.name.charAt(0).toUpperCase() : "?"}
            </div>
          )}
        </div>

        {/* User Name */}
        <h2
          style={{
            color: "#2c3e50",
            fontSize: "28px",
            fontWeight: "700",
            marginBottom: "15px",
            marginTop: "0",
          }}
        >
          {profile.name || "No Name"}
        </h2>

        {/* User Rank */}
        {profile.rank && (
          <div
            style={{
              backgroundColor: "#667eea",
              color: "#ffffff",
              padding: "8px 20px",
              borderRadius: "25px",
              display: "inline-block",
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: "20px",
            }}
          >
            Rank #{profile.rank}
          </div>
        )}

        {/* User Bio */}
        {profile.bio && (
          <p
            style={{
              color: "#6c757d",
              fontSize: "16px",
              lineHeight: "1.6",
              margin: "0",
              fontStyle: "italic",
            }}
          >
            "{profile.bio}"
          </p>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
