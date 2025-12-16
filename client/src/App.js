import React, { useState, useEffect } from 'react';
import './index.css';
import BoardList from './components/BoardList';
import BoardForm from './components/BoardForm';
import { getPosts, createPost, updatePost, deletePost } from './services/api';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      setError('게시글을 불러오는 중 오류가 발생했습니다.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (postData) => {
    try {
      await createPost(postData);
      await fetchPosts();
      setShowForm(false);
    } catch (err) {
      setError('게시글 작성 중 오류가 발생했습니다.');
      console.error(err);
    }
  };

  const handleUpdatePost = async (id, postData) => {
    try {
      await updatePost(id, postData);
      await fetchPosts();
      setEditingPost(null);
    } catch (err) {
      setError('게시글 수정 중 오류가 발생했습니다.');
      console.error(err);
    }
  };

  const handleDeletePost = async (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      try {
        await deletePost(id);
        await fetchPosts();
      } catch (err) {
        setError('게시글 삭제 중 오류가 발생했습니다.');
        console.error(err);
      }
    }
  };

  const handleEditClick = (post) => {
    setEditingPost(post);
  };

  const handleCancelEdit = () => {
    setEditingPost(null);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>게시판</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowForm(true)}
        >
          새 게시글 작성
        </button>
      </div>

      {error && (
        <div className="error">
          {error}
          <button 
            onClick={() => setError(null)}
            style={{ float: 'right', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            ×
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading">로딩 중...</div>
      ) : (
        <BoardList
          posts={posts}
          onEdit={handleEditClick}
          onDelete={handleDeletePost}
        />
      )}

      {showForm && (
        <BoardForm
          onSubmit={handleCreatePost}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingPost && (
        <BoardForm
          post={editingPost}
          onSubmit={(data) => handleUpdatePost(editingPost.id, data)}
          onCancel={handleCancelEdit}
        />
      )}
    </div>
  );
}

export default App;

