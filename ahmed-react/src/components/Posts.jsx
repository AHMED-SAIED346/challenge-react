export default function Post({ title = "Title", body = "Body" }) {
  return (
    <div className="post-card">
      <h2>{title}</h2>
      <hr />
      <p>{body}</p>
    </div>
  );
}