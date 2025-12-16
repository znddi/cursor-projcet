const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || '요청 처리 중 오류가 발생했습니다.');
  }
  return data.data || data;
}

export async function getPosts() {
  const response = await fetch(`${API_URL}/api/board`);
  return handleResponse(response);
}

export async function getPost(id) {
  const response = await fetch(`${API_URL}/api/board/${id}`);
  return handleResponse(response);
}

export async function createPost(postData) {
  const response = await fetch(`${API_URL}/api/board`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(postData),
  });
  return handleResponse(response);
}

export async function updatePost(id, postData) {
  const response = await fetch(`${API_URL}/api/board/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(postData),
  });
  return handleResponse(response);
}

export async function deletePost(id) {
  const response = await fetch(`${API_URL}/api/board/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}

