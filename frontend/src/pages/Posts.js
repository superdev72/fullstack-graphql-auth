import React, { useState } from "react";
import { gql, useQuery, useMutation } from "@apollo/client";

const POSTS = gql`
  query Posts {
    posts {
      id
      title
      content
      author {
        id
        name
        email
      }
      createdAt
    }
  }
`;
const DELETE_POST = gql`
  mutation DeletePost($id: Int!) {
    deletePost(id: $id)
  }
`;

export default function Posts() {
  const { data, loading, error, refetch } = useQuery(POSTS);
  const [deletePost] = useMutation(DELETE_POST, {
    onCompleted: () => refetch(),
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error.message}</p>;

  return (
    <div>
      <h2>Posts</h2>
      {data.posts.map((p) => (
        <div
          key={p.id}
          style={{ border: "1px solid #ddd", padding: 10, marginBottom: 10 }}
        >
          <h3>{p.title}</h3>
          <p>{p.content}</p>
          <small>
            By: {p.author?.name || p.author?.email} —{" "}
            {new Date(p.createdAt).toLocaleString()}
          </small>
          <br />
          <button
            onClick={() => {
              if (!confirm("Delete?")) return;
              deletePost({ variables: { id: Number(p.id) } });
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
