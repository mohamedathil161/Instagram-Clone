function Stories() {
  const users = Array.from({ length: 10 });

  return (
    <div className="card p-3 mb-3">
      <div className="d-flex overflow-auto">

        {users.map((_, i) => (
          <div key={i} className="text-center me-3">
            <img
              src={`https://i.pravatar.cc/60?img=${i}`}
              className="rounded-circle border border-danger p-1"
              style={{ width: "60px", height: "60px" }}
              alt="story"
            />
            <small>User</small>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Stories;