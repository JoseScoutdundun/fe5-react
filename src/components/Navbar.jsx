import SocialLinks from "./SocialLinks";
import PageLink from "./PageLink";
import logo from "../assets/logo.png";
const Navbar = () => {
  const [isTogghled, setToggle] = useState(false);
  const handleToggle = () => {
    setToggle(!iToggled);
  };
  return (
    <nav className='navbar'>
      <div className='container navbar-flex'>
        <a href='./index.html' className='logo'>
          <img src={logo} alt='' />
        </a>
        <div className='main-menu'>
          <ul className='main-menu-list'>
            <PageLink/>
          </ul>

          <ul className='main-menu-icons'>
            <SocialLinks />
          </ul>
        </div>

        <div className='mobile-menu'>
          <div className='mobile-menu-toggle' onClick={handleToggle}>
            <i className='fa-solid fa-bars'></i>
          </div>
          <div className='mobile-menu-items'>
            <ul className={'mobile-menu-list ${isToggled ? "active" : "}'}>
              <PageLinks />
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;