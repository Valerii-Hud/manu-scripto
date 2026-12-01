import './_suggested-users.scss';
import SuggestedUser from './SuggestedUser';
const SuggestedUsers = () => {
  return (
    <div className="suggested-users">
      <div className="suggested-users__top">
        <div className="suggested-users__top__text">Suggestions for you</div>
        <div className="suggested-users__top__all">See all</div>
      </div>
      <div className="suggested-users__content">
        <SuggestedUser />
        <SuggestedUser />
        <SuggestedUser />
        <SuggestedUser />
        <SuggestedUser />
      </div>
      <div className="suggested-users__footer">© 2026 Noviagram</div>
    </div>
  );
};

export default SuggestedUsers;
