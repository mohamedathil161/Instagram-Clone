function PostCard({ post, toggleLike }) {
  return (
    <div className="card mb-4">

      {/* Header */}
      <div className="card-header d-flex align-items-center">
        <img
          src={`https://i.pravatar.cc/40?u=${post.id}`}
          className="rounded-circle me-2"
          alt="user"
        />
        <strong>User {post.userId}</strong>
      </div>

      {/* Image */}
      <img
        src={post.image}
        className="card-img-top"
        style={{ height: "400px", objectFit: "cover" }}
        alt="post"
      />

      {/* Body */}
      <div className="card-body">

        {/* Icons */}
        <div className="mb-2">
          <i
            className={`bi ${post.liked ? "bi-heart-fill text-danger" : "bi-heart"} me-3`}
            onClick={() => toggleLike(post.id)}
            style={{ cursor: "pointer" }}
          ></i>
          <i className="bi bi-chat me-3"></i>
          <i className="bi bi-send"></i>
        </div>

        {/* Likes */}
        <p className="fw-bold small">{post.likes} likes</p>

        {/* Caption */}
        <p>
          <strong>User {post.userId}</strong> {post.title}
        </p>

      </div>
    </div>
  );
}

export default PostCard;