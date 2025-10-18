import React from "react";
import { useParams, Link } from "react-router-dom";
import creators from "../data/creators";
import { FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";

function CreatorDetails() {
  const { id } = useParams();
  const creator = creators.find(c => c.id === id);

  if (!creator) {
    return (
      <div className="center">
        <h3>Creator not found</h3>
        <p><Link to="/">Return to home</Link></p>
      </div>
    );
  }

  return (
    <div>
      <Link to="/" style={{ display: "inline-block", marginBottom: 12, color: "#0b1b4d" }}>&larr; Back to discover</Link>

      <div className="detail-wrap">
        <div className="detail-card">
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div className="detail-avatar">
              <img src={creator.profilePic} alt={creator.fullName} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div>
              <h2 className="h-name">{creator.fullName}</h2>
              <div style={{ color: "#6b7280", marginTop: 6 }}>@{creator.instaHandle} • {creator.category}</div>
              <div className="stats" style={{ marginTop: 12 }}>
                <div className="stat">
                  <div className="num">{Intl.NumberFormat().format(creator.followers)}</div>
                  <div className="label">Followers</div>
                </div>
                <div className="stat">
                  <div className="num">{Intl.NumberFormat().format(creator.youtubeMostViewed.views)}</div>
                  <div className="label">Top video views</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bio" style={{ marginTop: 18 }}>{creator.bio}</div>

          <div className="social-row">
            {creator.platforms.includes("instagram") && (
              <a className="social-btn" href={`https://instagram.com/${creator.instaHandle}`} target="_blank" rel="noreferrer">
                <FaInstagram /> Instagram
              </a>
            )}
            {creator.platforms.includes("youtube") && (
              <a className="social-btn" href={creator.youtubeMostViewed.url} target="_blank" rel="noreferrer">
                <FaYoutube /> YouTube
              </a>
            )}
            {creator.platforms.includes("x") && (
              <a className="social-btn" href={`https://x.com/${creator.instaHandle}`} target="_blank" rel="noreferrer">
                <FaTwitter /> X
              </a>
            )}
          </div>
        </div>

        <div>
          <div className="detail-card">
            <h3 style={{ marginTop: 0 }}>Most viewed video</h3>
            <div className="video-card">
              <div className="video-thumb">
                <img src={creator.youtubeMostViewed.thumbnail} alt={creator.youtubeMostViewed.title} />
              </div>
              <div className="video-info">
                <div className="video-title">{creator.youtubeMostViewed.title}</div>
                <div style={{ color: "#6b7280", marginTop: 6 }}>{Intl.NumberFormat().format(creator.youtubeMostViewed.views)} views</div>
                <a className="video-link" href={creator.youtubeMostViewed.url} target="_blank" rel="noreferrer">Watch on YouTube →</a>
              </div>
            </div>
          </div>

          {/* Additional area: quick details / tags */}
          <div className="detail-card" style={{ marginTop: 16 }}>
            <h4 style={{ marginTop: 0 }}>Quick details</h4>
            <p style={{ margin: 0, color: "#6b7280" }}>
              Platforms: {creator.platforms.join(", ")} <br />
              Category: {creator.category} <br />
              Followers: {Intl.NumberFormat().format(creator.followers)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreatorDetails;
