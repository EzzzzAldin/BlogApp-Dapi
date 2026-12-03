import Button from "../ui/Button";

function PostsTable({ posts }) {
  // L4 => View
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full min-w-2xl text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-ink/60">
          <tr>
            <th scope="col" className="px-4 py-3 text-left">
              Title
            </th>
            <th scope="col" className="px-4 py-3 text-left">
              Author
            </th>
            <th scope="col" className="px-4 py-3 text-left">
              Date
            </th>
            <th scope="col" className="px-4 py-3 text-left">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {posts.map((post) => (
            <tr key={post.title}>
              <td className="px-4 py-3 font-bold text-ink">{post.title}</td>
              <td className="px-4 py-3 text-ink/70">{post.author}</td>
              <td className="px-4 py-3 text-ink/70">
                <time>{post.date}</time>
              </td>
              <td className="px-4 py-3">
                <Button size="sm" variant="danger-ghost">
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PostsTable;
