import './_suggested-users.scss';
const SuggestedUser = () => {
  return (
    <div className="suggested-users__user">
      <img
        src="https://static.probusiness.io/n/03/d/38097027_439276526579800_2735888197547458560_n.jpg"
        className="suggested-users__user__img"
      />
      <div className="suggested-users__user__info">
        <div className="suggested-users__user__username">Dogot</div>
        <div className="suggested-users__user__suggested">
          Recommended by Noviagram
        </div>
      </div>
      <button className="suggested-users__user__follow">Follow</button>
    </div>
  );
};

export default SuggestedUser;
