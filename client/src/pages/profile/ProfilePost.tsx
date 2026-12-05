import './_profile-page.scss';
import { LuHeart, LuMessageCircle } from 'react-icons/lu';
const ProfilePost = () => {
  return (
    <div className="profile__post">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ15Vuka_BVHt4uOm9W1GjngYyRScoV9N-_n7yUFQtc-YXndICd6sPhUueO&s=10" />
      <div className="profile__post__stats">
        <div className="profile__post__likes">
          <LuHeart />
          <span>304</span>
        </div>
        <div className="profile__post__comments">
          <LuMessageCircle />
          <span>59</span>
        </div>
      </div>
    </div>
  );
};

export default ProfilePost;
