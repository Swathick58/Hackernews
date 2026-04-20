"use client";

import { useState } from "react";
import { API } from "../lib/api";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async () => {
    try {
      await API.post("/posts", { title, content });
      alert("Post created!");
    } catch (err) {
      console.error(err);
      alert("Error creating post");
    }
  };

  return (
    <div>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button onClick={handleSubmit}>Create Post</button>
    </div>
  );
}