import React from 'react';
import './Player.css';

const Player = ({ id, name, position, club, rating, jerseynumber, image, nationality, age, onDelete, onEdit }) => {
  return (
    <div className="player-card">
      <div className="player-image">
        <img src={image || 'https://via.placeholder.com/150'} alt={name} />
      </div>
      <div className="player-info">
        <h3 className="player-name">{name}</h3>
        <p className="player-position">{position}</p>
        <div className="player-stats">
          <div className="stat">
            <span className="stat-label">Club:</span>
            <span className="stat-value">{club}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Rating:</span>
            <span className="stat-value">{rating}</span>
          </div>
          <div className="stat">
            <span className="stat-label">jersey number:</span>
            <span className="stat-value">{jerseynumber}</span>
          </div>
          <div className="stat">
            <span className="stat-label">nationality:</span>
            <span className="stat-value">{nationality}</span>
          </div>
          <div className="stat">
            <span className="stat-label">age:</span>
            <span className="stat-value">{age}</span>
          </div>
        </div>
      </div>
      <div className="player-actions">
        <button className="btn-edit" onClick={() => onEdit && onEdit({ id, name, position, club, rating, jerseynumber, image, nationality, age })}>Edit</button>
        <button className="btn-delete" onClick={() => onDelete && onDelete(id)}>Delete</button>
      </div>
    </div>
  );
};

export default Player;
