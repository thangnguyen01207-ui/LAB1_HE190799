const AVATAR_COLORS = ["#2447B8", "#0F766E", "#9A3412", "#6D28D9", "#BE185D"];

// "Nguyen Minh Anh" -> "MA"
function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function FriendItem({ friend, onToggleFollow }) {
  const { id, name, age, address, isFollowing } = friend;

  return (
    <li className="friend">
      <span
        className="friend__avatar"
        style={{ backgroundColor: AVATAR_COLORS[id % AVATAR_COLORS.length] }}
      >
        {getInitials(name)}
      </span>

      <div className="friend__body">
        <h3 className="friend__name">{name}</h3>
        <p className="friend__meta">
          {age} years old, from {address}
        </p>
      </div>

      <button
        className={`follow-btn ${isFollowing ? "is-following" : ""}`}
        onClick={() => onToggleFollow(id)}
      >
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </li>
  );
}

export default FriendItem;