import './_profile-page.scss';

const ProfilePage = () => {
  return (
    <div className="profile">
      <div className="profile__header">
        <div className="profile__img">
          <img src="https://img.magnific.com/premium-vector/man-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4841.jpg?semt=ais_hybrid&w=740&q=80" />
        </div>
        <div className="profile__info">
          <div className="profile__fullname">Dogot</div>
          <div className="profile__username">dogot</div>
          <div className="profile__stats">
            <div className="profile__posts">
              Posts: <span>5</span>
            </div>
            <div className="profile__followers">
              <span>40,521</span> followers
            </div>
            <div className="profile__following">
              Following: <span>50</span>
            </div>
          </div>
          <div className="profile__bio">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
