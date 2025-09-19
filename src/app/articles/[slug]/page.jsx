import { getPost } from "@/lib/serverMethods/postMethods";

const page = async ({ params }) => {
  const { slug } = await params;

  const post = await getPost(slug);
  return (
    <main className="u-main-container u-padding-content-container ">
      <h1 className="mb-4 text-4xl">{post.title}</h1>
      <p>{post.markdownArticle}</p>
    </main>
  );
};

export default page;
