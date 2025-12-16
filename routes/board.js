const express = require('express');
const router = express.Router();

// 메모리 기반 데이터 저장소 (실제 프로덕션에서는 데이터베이스 사용)
let posts = [];
let postIdCounter = 1;

// 모든 게시글 조회
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      data: posts,
      count: posts.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '게시글 조회 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// 특정 게시글 조회
router.get('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: '게시글을 찾을 수 없습니다.'
      });
    }
    
    res.json({
      success: true,
      data: post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '게시글 조회 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// 게시글 작성
router.post('/', (req, res) => {
  try {
    const { title, content, author } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: '제목과 내용은 필수입니다.'
      });
    }
    
    const newPost = {
      id: postIdCounter++,
      title,
      content,
      author: author || '익명',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    posts.push(newPost);
    
    res.status(201).json({
      success: true,
      message: '게시글이 작성되었습니다.',
      data: newPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '게시글 작성 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// 게시글 수정
router.put('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, content, author } = req.body;
    
    const postIndex = posts.findIndex(p => p.id === id);
    
    if (postIndex === -1) {
      return res.status(404).json({
        success: false,
        message: '게시글을 찾을 수 없습니다.'
      });
    }
    
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: '제목과 내용은 필수입니다.'
      });
    }
    
    posts[postIndex] = {
      ...posts[postIndex],
      title,
      content,
      author: author || posts[postIndex].author,
      updatedAt: new Date().toISOString()
    };
    
    res.json({
      success: true,
      message: '게시글이 수정되었습니다.',
      data: posts[postIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '게시글 수정 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// 게시글 삭제
router.delete('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const postIndex = posts.findIndex(p => p.id === id);
    
    if (postIndex === -1) {
      return res.status(404).json({
        success: false,
        message: '게시글을 찾을 수 없습니다.'
      });
    }
    
    const deletedPost = posts.splice(postIndex, 1)[0];
    
    res.json({
      success: true,
      message: '게시글이 삭제되었습니다.',
      data: deletedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '게시글 삭제 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

module.exports = router;

