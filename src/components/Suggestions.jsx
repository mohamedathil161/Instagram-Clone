import React from "react";

function Suggestions() {

  const users = [
    { id: 1, username: "john_doe", img: "https://i.pravatar.cc/40?img=1" },
    { id: 2, username: "emma_watson", img: "https://i.pravatar.cc/40?img=2" },
    { id: 3, username: "alex_lee", img: "https://i.pravatar.cc/40?img=3" },
    { id: 4, username: "sara_khan", img: "https://i.pravatar.cc/40?img=4" }
  ];

  return (
    <div className="p-3">

      <h6 className="text-muted">Suggestions For You</h6>

      {users.map((user) => (
        <div key={user.id} className="d-flex align-items-center justify-content-between mb-3">

          {/* Left side */}
          <div className="d-flex align-items-center">
            <img
              src={user.img}
              alt={user.username}
              className="rounded-circle me-2"
              style={{ width: "40px", height: "40px", objectFit: "cover" }}
            />
            <span>{user.username}</span>
          </div>

          {/* Follow button */}
          <button className="btn btn-sm btn-primary">
            Follow
          </button>

        </div>
      ))}

    </div>
  );
}

export default Suggestions;