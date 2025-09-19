import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../assests/netflix-logo.svg';
import bell from '../assests/bell-icon.svg';
import profile from '../assests/profile-icon.png';
import caret from '../assests/caret-icon.svg';
import SearchIcon from '@mui/icons-material/Search';

const Navbar = () => {
  const navRef = useRef(null);   // ✅ useRef को बाहर लिखो

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;

      if (window.scrollY >= 80) {
        navRef.current.classList.add("nav-dark");
      } else {
        navRef.current.classList.remove("nav-dark");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={navRef} className='navbar'>   {/* ✅ ref यहाँ लगाओ */}
      <div className="navbar-left">
        <img src={logo} alt="" className='logo' />
        <ul>
          <li>Home</li>
          <li>Tv Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <SearchIcon style={{ fontSize: 25, color: "white", cursor: "pointer" }} />
        <p>children</p>
        <img src={bell} alt="" className='logo' />
        <div className="profile-container">
          <img src={profile} alt="" className='logo profile' />
          <img src={caret} alt="" className='logo caret' />
          <div className="drop_down">
            <p>Sign Out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar;
