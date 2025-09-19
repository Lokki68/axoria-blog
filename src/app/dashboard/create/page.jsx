"use client";

import { addPost } from "@/lib/serverActions/blog/postServerActions";
import { useRef, useState } from "react";

const page = () => {
  const [tags, setTags] = useState(["css", "javascript"]);

  const tagInputRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    await addPost(formData);
  }

  function handleAddTag(e) {
    e.preventDefault();

    const newTag = tagInputRef.current.value.trim().toLowerCase();

    if (newTag !== "" && !tags.includes(newTag)) {
    }
  }

  async function handleRemoveTag(tag) {}

  return (
    <main className="mt-32 bg-white u-main-container p-7 mb-44">
      <h1 className="mb-4 text-4xl">Write an Article 📝</h1>

      <form onSubmit={handleSubmit} className="mb-6">
        <label htmlFor="title" className="f-label">
          Title
        </label>
        <input
          type="text"
          name="title"
          id="title"
          className="w-full p-3 border rounded shadow focus:outline-slate-400 mb-7"
          placeholder="Title"
          required
        />

        <div className="mb-10">
          <label htmlFor="tag" className="f-label">
            Add tag(s) (optional, max 5)
          </label>
          <div className="flex">
            <input
              type="text"
              ref={tagInputRef}
              className="p-3 text-gray-700 border rounded shadow focus:outline-slate-400"
              id="tag"
              placeholder="Add tag ..."
            />
            <button
              className="p-4 mx-4 font-bold text-white bg-indigo-500 rounded hover:bg-indigo-700 "
              onClick={handleAddTag}
              type="button"
            >
              Add
            </button>
            <div className="flex items-center px-3 overflow-y-auto border rounded shadow grow whitespace-nowrap">
              {tags.map((tag) => (
                <span
                  className="inline-block px-3 py-1 mr-2 text-sm font-semibold text-gray-700 bg-gray-200 rounded-full whitespace-nowrap "
                  key={tag}
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-2 text-red-500"
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <label htmlFor="markdownArticle" className="f-label">
          Write your article using markdown - Do not repeat the already given
          title
        </label>
        <a
          href="https://www.markdownguide.org/cheat-sheet/"
          target="_blank"
          className="block mb-4 text-blue-600"
        >
          How to use the markdown syntax ?
        </a>
        <textarea
          name="markdownArticle"
          id="markdownArticle"
          required
          className="w-full p-8 mb-4 text-xl text-gray-700 border rounded shadow appearance-none min-h-44 focus:outline-slate-400"
        ></textarea>
        <button className="px-4 py-3 mb-4 font-bold text-white bg-indigo-500 border-none rounded min-w-44 hover:bg-indigo-700">
          Submit
        </button>
      </form>
    </main>
  );
};

export default page;
