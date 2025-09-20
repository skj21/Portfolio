import React, { useRef } from "react";
import "./Nav.css";
import { Link } from "react-scroll";
import {FaGithub,FaLinkedin} from "react-icons/fa"
function Nav() {

let Menu=useRef()
let mobile=useRef()


  return (
    <nav>
      
      <h1>PORTFOLIO</h1>

      {/*desktop Menu */}

      <ul className="desktopMenu">
        <li>
          <Link to="home" activeClass="active" spy={true} smooth={true} duration={500}>
            Home
          </Link>
        </li>
        <li>
          <Link to="about" activeClass="active" spy={true} smooth={true} duration={500} offset={-50}>
            About
          </Link>
        </li>
        <li>
          <Link to="skills" activeClass="active" spy={true} smooth={true} duration={500}>
            Skills
          </Link>
        </li>
        <li>
          <Link to="project" activeClass="active" spy={true} smooth={true} duration={500}>
            Projects
          </Link>
        </li>
        <li>
          <Link to="contact" activeClass="active" spy={true} smooth={true} duration={500}>
            Contact
          </Link>
        </li>
      </ul>

     {/* Desktop Social Links */}
      <div className="desktopSocial">
        <a href="https://github.com/skj21" target="_blank" rel="noopener noreferrer">
          <FaGithub size={22} />
        </a>
        <a href="http://www.linkedin.com/in/shashank-241881244" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={22} />
        </a>
      </div>

        {/* Hamburger Button */}

      <div className="hamburger" ref={Menu} onClick={()=>{
        mobile.current.classList.toggle("activemobile")
        Menu.current.classList.toggle("activeham")


      }
      } >
        <div className="ham"></div>
        <div className="ham"></div>
        <div className="ham"></div>
        </div>   

       {/*Mobile Menu */}
      
      <ul className="mobileMenu" ref={mobile}>
        <li>
          <Link to="home" activeClass="active" spy={true} smooth={true} duration={500}>
            Home
          </Link>
        </li>
        <li>
          <Link to="about" activeClass="active" spy={true} smooth={true} duration={500}>
            About
          </Link>
        </li>
        <li>
          <Link to="skills" activeClass="active" spy={true} smooth={true} duration={500}>
            Skills
          </Link>
        </li>
        <li>
          <Link to="project" activeClass="active" spy={true} smooth={true} duration={500}>
            Projects
          </Link>
        </li>
        <li>
          <Link to="contact" activeClass="active" spy={true} smooth={true} duration={500}>
            Contact
          </Link>
        </li>
      </ul>
      
     
    </nav>

    
  );
}

export default Nav;
