import { Trash2 } from "lucide-react";
import Avatar from "../ui/Avatar";

function CommentItem({ author, initials, time, content }) {
  // L4 => View
  return (
    <article className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
      <Avatar initials={initials} size="sm" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-bold text-ink">{author}</p>
          <time className="text-xs text-ink/60">{time}</time>
          <button
            type="button"
            aria-label={`Delete comment by ${author}`}
            className="ml-auto flex items-center gap-1 rounded-md px-1.5 py-1 text-xs font-bold text-red-600 hover:bg-red-50"
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </button>
        </div>
        <p className="text-sm text-ink">{content}</p>
      </div>
    </article>
  );
}

export default CommentItem;
