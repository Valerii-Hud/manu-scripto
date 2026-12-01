import DesktopNavBar from '../../components/nav-bars/DesktopNavBar';
import { Posts } from '../../components/posts/Posts';
import SuggestedUsers from '../../components/suggested-users/SuggestedUsers';
import './_home-page.scss';

const HomePage = () => {
  return (
    <div className="home">
      <DesktopNavBar />

      <div className="container">
        <Posts />
      </div>
      <SuggestedUsers />
    </div>
  );
};

export default HomePage;
