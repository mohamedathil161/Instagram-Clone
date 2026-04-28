import { useState, useEffect } from "react";
import PostCard from "./PostCard";

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => {
        const updated = data.slice(0, 5).map(post => ({
          ...post,
          image: `https://picsum.photos/600/400?random=${post.id}`,
          likes: Math.floor(Math.random() * 200),
          liked: false
        }));
        setPosts(updated);
      });
  }, []);

  const toggleLike = (id) => {
    setPosts(posts.map(post =>
      post.id === id
        ? {
            ...post,
            liked: !post.liked,
            likes: post.liked ? post.likes - 1 : post.likes + 1
          }
        : post
    ));
  };

  return (
    <>
      {posts.map(post => (
        <PostCard key={post.id} post={post} toggleLike={toggleLike} />
      ))}
    </>
  );
}

export default Posts;