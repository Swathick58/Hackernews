type Post = {
  id: number;
  title: string;
  content: string;
  author: {
    email: string;
  };
};

export default function PostCard({ post }: { post: Post }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <small>{post.author.email}</small>
    </div>
  );
}