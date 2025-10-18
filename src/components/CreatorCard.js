import React from "react";
import { useNavigate } from "react-router-dom";

function CreatorCard({ creator }) {
  const navigate = useNavigate();

  return (
    <div
      className="creator-card"
      onClick={() => navigate(`/creator/${creator.id}`)}
      role="button"
      aria-label={`Open profile of ${creator.fullName}`}
    >
      <div className="avatar">
        <img src={creator.profilePic} alt={creator.fullName} />
      </div>
      <div className="card-body">
        <div className="card-row">
          <div>
            <div className="name">{creator.fullName}</div>
            <div className="handle">@{creator.instaHandle}</div>
            <div className="channel">YouTube: {creator.youtubeChannel}</div>
          </div>
          <div className="badge">{creator.category}</div>
        </div>
      </div>
    </div>
  );
}

export default CreatorCard;

