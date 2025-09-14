import React, { useEffect, useState, useRef } from 'react';
import './TitleCard.css';
import { Link } from 'react-router';

const Title_Card = ({ title }) => {
  const [movies, setMovies] = useState([]);
  const rowRef = useRef(null);

  const API_BASE = 'https://api.themoviedb.org/3';
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNjMyNDNjMDBiMzQ4YzRhZGNlMjFhOTUxZDgwOTUzMyIsIm5iZiI6MTc1NjEwODM4MC4zNiwic3ViIjoiNjhhYzE2NWNjNDQ1ODc0ZTY3NzgyMDU0Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.dkNORnBlL3Pz5WKUtToaxz7urR0tNlbw8Wy4CtDXeKI',
    },
  };

  // Map title to endpoint
  const endpointMap = {
    'Popular On Netflix': '/movie/popular',
    'Blockbuster Movies': '/movie/top_rated',
    'Only On Netflix': '/movie/now_playing',
    Upcoming: '/movie/upcoming',
    'Tops Pics for You': '/movie/top_rated', // 👈 example, tum change kar sakte ho
  };

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const endpoint = endpointMap[title] || '/movie/popular'; // default
        const response = await fetch(
          `${API_BASE}${endpoint}?language=en-US&page=1`,
          options
        );
        const data = await response.json();
        setMovies(data.results || []);
      } catch (error) {
        console.error('Error fetching movies:', error);
      }
    };
    fetchMovies();
  }, [title]);

  // ⭐ Auto-scroll + drag code same as tumne likha tha ⭐
  useEffect(() => {
    const slider = rowRef.current;
    if (!slider) return;

    let autoScrollInterval;
    const scrollSpeed = 2;
    const intervalTime = 10;

    const startAutoScroll = () => {
      stopAutoScroll();
      autoScrollInterval = setInterval(() => {
        if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
          slider.scrollLeft = 0;
        } else {
          slider.scrollLeft += scrollSpeed;
        }
      }, intervalTime);
    };

    const stopAutoScroll = () => {
      if (autoScrollInterval) clearInterval(autoScrollInterval);
    };

    let isDown = false;
    let startX;
    let scrollLeft;

    const mouseDown = (e) => {
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
      stopAutoScroll();
    };

    const mouseLeave = () => {
      if (!isDown) startAutoScroll();
      isDown = false;
    };

    const mouseUp = () => {
      isDown = false;
      startAutoScroll();
    };

    const mouseMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2;
      slider.scrollLeft = scrollLeft - walk;
    };

    slider.addEventListener('mousedown', mouseDown);
    slider.addEventListener('mouseleave', mouseLeave);
    slider.addEventListener('mouseup', mouseUp);
    slider.addEventListener('mousemove', mouseMove);

    startAutoScroll();

    return () => {
      stopAutoScroll();
      slider.removeEventListener('mousedown', mouseDown);
      slider.removeEventListener('mouseleave', mouseLeave);
      slider.removeEventListener('mouseup', mouseUp);
      slider.removeEventListener('mousemove', mouseMove);
    };
  }, []);

  return (
    <div>
      <h2 className="title">{title}</h2>
      <div className="movie-row" ref={rowRef}>
        {movies.map((movie) => (
          <Link key={movie.id} to={`/player/${movie.id}`}>
            <div className="movie-card">
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : 'https://via.placeholder.com/500x750?text=No+Image'
                }
                alt={movie.title}
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Title_Card;
