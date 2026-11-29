import noviagramLogo from '../../assets/logos/noviagram_logo_512x512.svg';
import './_dekstop-nav-bar.scss';
import {
  LuHouse,
  LuSearch,
  LuHeart,
  LuPlus,
  LuAlignJustify,
} from 'react-icons/lu';

const DesktopNavBar = () => {
  return (
    <aside className="desktop-nav-bar">
      <div className="desktop-nav-bar__logo">
        <img src={noviagramLogo} />
      </div>
      <div className="desktop-nav-bar__icons">
        <div className="desktop-nav-bar__icon">
          <div>
            <LuHouse />
          </div>
          <div className="desktop-nav-bar__hover">Home Page</div>
        </div>
        <div className="desktop-nav-bar__icon">
          <div>
            <LuSearch />
          </div>
          <div className="desktop-nav-bar__hover">Search</div>
        </div>
        <div className="desktop-nav-bar__icon">
          <div>
            <LuHeart />
          </div>
          <div className="desktop-nav-bar__hover">Notifications</div>
        </div>
        <div className="desktop-nav-bar__icon">
          <div>
            <LuPlus />
          </div>
          <div className="desktop-nav-bar__hover">Create</div>
        </div>
        <div className="desktop-nav-bar__icon">
          <div className="desktop-nav-bar__profile-image">
            <img src="https://img.magnific.com/free-photo/closeup-shot-beautiful-ginger-domestic-kitten-sitting-white-surface_181624-35913.jpg?semt=ais_hybrid&w=740&q=80" />
          </div>
          <div className="desktop-nav-bar__hover">Profile</div>
        </div>
      </div>
      <div className="desktop-nav-bar__more">
        <div className="desktop-nav-bar__icon">
          <div>
            <LuAlignJustify />
          </div>
          <div className="desktop-nav-bar__hover">More</div>
        </div>
      </div>
    </aside>
  );
};

export default DesktopNavBar;
