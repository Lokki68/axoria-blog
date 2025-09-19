import { getPosts } from "@/lib/serverMethods/postMethods";
import Link from "next/link";

export default async function Home() {
  const posts = await getPosts();

  return (
    <div className="u-main-container u-padding-content-container">
      <h1 className="t-main-title">Stay up to date with AXORIA</h1>
      <p className="t-main-subtitle">Tech new and useful knowledge</p>

      <p className="text-md text-zinc-900">Latest Articles</p>
      <ul className="u-articles-grid">
        {posts.map((post) => (
          <li
            className="p-4 border rounded-sm shadow-md hover:shadow-xl hover:border-zinc-300"
            key={post.id}
          >
            <div className="px-5 pt-5 pb-7">
              <div className="flex items-baseline text-xs gap-x-4">
                <time
                  dateTime={new Date().toISOString()}
                  className="text-sm text-gray-500"
                >
                  {new Date().toDateString("en-EN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <Link
                  href={`/categories/author/${post.author}`}
                  className="ml-auto text-base text-gray-700 truncate hover:text-gray-600 whitespace-nowrap "
                >
                  {post.author}
                </Link>
              </div>
              <Link
                href={`/articles/${post.slug}`}
                className="inline-block mt-6 text-xl font-semibold text-zinc-800 hover:text-zinc-600"
              >
                {post.title}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
