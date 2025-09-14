import React, { useEffect, useState } from 'react';
import './Player.css';
import { FaArrowLeft } from 'react-icons/fa';
import { useParams, useNavigate } from 'react-router-dom';

export const Player = () => {
  const { id } = useParams();

  const [apidata, setapidata] = useState(null);
  let navigate = useNavigate();

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const videoRes = await fetch(
          `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
          {
            method: 'GET',
            headers: {
              accept: 'application/json',
              Authorization:
                'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNjMyNDNjMDBiMzQ4YzRhZGNlMjFhOTUxZDgwOTUzMyIsIm5iZiI6MTc1NjEwODM4MC4zNiwic3ViIjoiNjhhYzE2NWNjNDQ1ODc0ZTY3NzgyMDU0Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.dkNORnBlL3Pz5WKUtToaxz7urR0tNlbw8Wy4CtDXeKI',
            },
          }
        );

        const videoData = await videoRes.json();
        console.log('Videos:', videoData);

        if (videoData.results && videoData.results.length > 0) {
          // pick YouTube trailer if available
          const trailer = videoData.results.find(
            (v) => v.type === 'Trailer' && v.site === 'YouTube'
          );
          setapidata(trailer || videoData.results[0]);
        }
      } catch (err) {
        console.error('Error fetching videos:', err);
      }
    };

    if (id) {
      fetchVideos();
    }
  }, [id]); // re-run if id changes

  return (
    <div className="player">
      <div className="back-button" onClick={() => navigate(-1)}>
        <FaArrowLeft size={24} color="black" />
      </div>

      {apidata ? (
        <iframe
          width="90%"
          height="500"
          src={`https://www.youtube.com/embed/${apidata.key}`}
          title={apidata.name || 'Trailer'}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      ) : (
        <p>Loading trailer...</p>
      )}

      {apidata && (
        <div className="player-info">
          <p>Published: {new Date(apidata.published_at).toDateString()}</p>
          <p>Title: {apidata.name}</p>
          <p>Type: {apidata.type}</p>
        </div>
      )}
    </div>
  );
};

export default Player;
