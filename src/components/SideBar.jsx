function Sidebar() {
  return (
    <div className="p-3">
      
      <div className="d-flex align-items-center mb-3">
        <img
          src="https://i.pravatar.cc/50"
          className="rounded-circle me-2"
          alt="profile"
        />
        <div>
          <strong>YourName</strong>
          <p className="text-muted small mb-0">View Profile</p>
        </div>
      </div>

      <p className="text-muted">Suggestions For You</p>

      {[1,2,3].map(i => (
        <div key={i} className="d-flex justify-content-between mb-2">
          <span>User{i}</span>
          <button className="btn btn-sm btn-primary">Follow</button>
        </div>
      ))}

    </div>
  );
}

export default Sidebar;