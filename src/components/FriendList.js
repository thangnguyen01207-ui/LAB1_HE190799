import { useState } from "react";
import FriendItem from "./FriendItem";

function FriendList({ friends: initialFriends }) {
  const [friends, setFriends] = useState(initialFriends);

  const handleToggleFollow = (id) => {
    setFriends(
      friends.map((friend) =>
        friend.id === id
          ? { ...friend, isFollowing: !friend.isFollowing }
          : friend
      )
    );
  };

  return (
    <section className="friends">
      <header className="friends__header">
        <h2>My friends</h2>
        <p>Total friends: {friends.length}</p>
      </header>

      <ul className="friends__list">
        {friends.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={handleToggleFollow}
          />
        ))}
      </ul>
    </section>
  );
}

export default FriendList;