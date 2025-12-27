function ProfileCard({ user }) {
  return (
    <div className="profile-card">
      <img src={user.avatar_url} alt="avatar" />

      <h2>{user.name || "No Name Available"}</h2>
      <p><strong>Username:</strong> {user.login}</p>
      <p><strong>Bio:</strong> {user.bio || "No bio available"}</p>

      <div className="stats">
        <span>Repos: {user.public_repos}</span>
        <span>Followers: {user.followers}</span>
        <span>Following: {user.following}</span>
      </div>

      <a href={user.html_url} target="_blank" rel="noreferrer">
        View GitHub Profile
      </a>
    </div>
  );
}

export default ProfileCard;
