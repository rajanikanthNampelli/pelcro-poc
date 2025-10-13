import React, { useEffect, useState } from "react";
import client from "./contentfulClient";

const TopUsers = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .getEntries({
        content_type: "userProfile",
        include: 2,
      })
      .then((response) => {
        if (response.items.length > 0) {
          // Sort users by rank (assuming rank is a number, lower number = higher rank)
          const sortedProfiles = response.items
            .map((item) => item.fields)
            .sort((a, b) => (a.rank || 999) - (b.rank || 999))
            .slice(0, 10); // Get only top 10 users

          setProfiles(sortedProfiles);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching profiles:", error);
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

  if (loading) return <div>Loading User Profiles...</div>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2
        style={{
          textAlign: "center",
          color: "#2c3e50",
          marginBottom: "30px",
          fontSize: "28px",
          fontWeight: "600",
        }}
      >
        🏆 Top 10 User Rankings
      </h2>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
          borderRadius: "12px",
          overflow: "hidden",
          border: "2px solid #e3f2fd",
          backgroundColor: "#ffffff",
        }}
      >
        <thead>
          <tr
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderBottom: "3px solid #5a67d8",
            }}
          >
            <th
              style={{
                padding: "18px 15px",
                textAlign: "center",
                color: "white",
                fontWeight: "700",
                fontSize: "16px",
                letterSpacing: "0.5px",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              Rank
            </th>
            <th
              style={{
                padding: "18px 15px",
                textAlign: "center",
                color: "white",
                fontWeight: "700",
                fontSize: "16px",
                letterSpacing: "0.5px",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              Profile
            </th>
            <th
              style={{
                padding: "18px 15px",
                textAlign: "center",
                color: "white",
                fontWeight: "700",
                fontSize: "16px",
                letterSpacing: "0.5px",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              Name
            </th>
          </tr>
        </thead>
        <tbody>
          {profiles.map((profile, index) => {
            const imageUrl = getImageUrl(profile.profilePic);
            const isTopThree = index < 3;
            const rankColors = ["#ffd700", "#c0c0c0", "#cd7f32"]; // Gold, Silver, Bronze

            return (
              <tr
                key={index}
                style={{
                  borderBottom: "2px solid #e8f4fd",
                  backgroundColor: index % 2 === 0 ? "#fafbfc" : "#ffffff",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#e3f2fd";
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor =
                    index % 2 === 0 ? "#fafbfc" : "#ffffff";
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "none";
                }}
              >
                <td
                  style={{
                    padding: "20px 15px",
                    fontWeight: "bold",
                    fontSize: "20px",
                    color: isTopThree ? "#ffffff" : "#495057",
                    textAlign: "center",
                    backgroundColor: isTopThree
                      ? rankColors[index]
                      : "transparent",
                    border: "1px solid #dee2e6",
                    borderRadius: isTopThree ? "8px" : "0px",
                    boxShadow: isTopThree
                      ? "0 2px 8px rgba(0,0,0,0.2)"
                      : "none",
                  }}
                >
                  {isTopThree ? (
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}
                      <span style={{ marginLeft: "8px" }}>
                        #{profile.rank || index + 1}
                      </span>
                    </span>
                  ) : (
                    `#${profile.rank || index + 1}`
                  )}
                </td>
                <td
                  style={{
                    padding: "20px 15px",
                    textAlign: "center",
                    border: "1px solid #dee2e6",
                  }}
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={profile.name}
                      width="70"
                      height="70"
                      style={{
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: isTopThree
                          ? "4px solid " + rankColors[index]
                          : "3px solid #e9ecef",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                        transition: "all 0.3s ease",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "70px",
                        height: "70px",
                        borderRadius: "50%",
                        backgroundColor: isTopThree
                          ? rankColors[index]
                          : "#e9ecef",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "28px",
                        color: isTopThree ? "#ffffff" : "#6c757d",
                        fontWeight: "bold",
                        border: "3px solid #dee2e6",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                        margin: "0 auto",
                      }}
                    >
                      {profile.name
                        ? profile.name.charAt(0).toUpperCase()
                        : "?"}
                    </div>
                  )}
                </td>
                <td
                  style={{
                    padding: "20px 15px",
                    fontWeight: "600",
                    fontSize: "18px",
                    color: "#2c3e50",
                    textAlign: "center",
                    border: "1px solid #dee2e6",
                  }}
                >
                  {profile.name || "No name"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {profiles.length === 0 && (
        <div
          style={{
            textAlign: "center",
            marginTop: "40px",
            padding: "40px",
            backgroundColor: "#f8f9fa",
            borderRadius: "12px",
            border: "2px dashed #dee2e6",
          }}
        >
          <p
            style={{
              color: "#6c757d",
              fontSize: "18px",
              margin: "0",
            }}
          >
            📋 No user profiles found.
          </p>
        </div>
      )}
    </div>
  );
};

export default TopUsers;