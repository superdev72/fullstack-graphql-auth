import React, { useState } from "react";
import { gql, useMutation } from "@apollo/client";
import { useNavigate } from "react-router-dom";

const CREATE_POST = gql`
  mutation CreatePost($title: String!, $content: String) {
    createPost(title: $title, content: $content) {
      id
      title
      content
    }
  }
`;

export default function CreatePost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "" });
  const [createPost, { loading, error }] = useMutation(CREATE_POST, {
    onCompleted: () => navigate("/"),
  });

  return (
    <div>
      <h2>Create Post</h2>
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <br />
      <textarea
        placeholder="Content"
        value={form.content}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      />
      <br />
      <button
        onClick={() => createPost({ variables: form })}
        disabled={loading}
      >
        Create
      </button>
      {error && <p style={{ color: "red" }}>{error.message}</p>}
    </div>
  );
}
