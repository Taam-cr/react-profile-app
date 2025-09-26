import "./ProfileCard.css";

function ProfileCard({ avatar, name, description }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} />
      <h3>{name}</h3>
      <p>{description}</p>
    </div>
  );
}

export default ProfileCard;

