import React from 'react';

function BoardList({ posts, onEdit, onDelete }) {
  if (posts.length === 0) {
    return (
      <div className="board-list">
        <div className="empty-state">
          <p>게시글이 없습니다.</p>
          <p>새 게시글을 작성해보세요!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="board-list">
      {posts.map((post) => (
        <div key={post.id} className="board-item">
          <div className="board-item-header">
            <h3 
              className="board-item-title"
              onClick={() => onEdit(post)}
            >
              {post.title}
            </h3>
            <div className="board-item-actions">
              <button
                className="btn btn-secondary"
                onClick={() => onEdit(post)}
              >
                수정
              </button>
              <button
                className="btn btn-danger"
                onClick={() => onDelete(post.id)}
              >
                삭제
              </button>
            </div>
          </div>
          <div className="board-item-meta">
            작성자: {post.author} | 작성일: {new Date(post.createdAt).toLocaleString('ko-KR')}
            {post.updatedAt !== post.createdAt && (
              <span> | 수정일: {new Date(post.updatedAt).toLocaleString('ko-KR')}</span>
            )}
          </div>
          <div className="board-item-content">
            {post.content}
          </div>
        </div>
      ))}
    </div>
  );
}

export default BoardList;

