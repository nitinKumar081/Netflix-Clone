import React from 'react'
import './Navbar.css'
import logo from '../assests/netflix-logo.svg';
import bell from '../assests/bell-icon.svg';
import profile from '../assests/profile-icon.png';
import caret from '../assests/caret-icon.svg';
import search from '../assests/search-icon.svg';
// import logo from '../assests/netflix-logo.svg';
import SearchIcon from '@mui/icons-material/Search';




const Navbar = () => {
  return (
    <div className='navbar'>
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
        <img src={bell} alt="" className=' logo ' />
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

export default Navbar