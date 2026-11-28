const API_URL = 'https://jsonplaceholder.typicode.com/posts'
export async function getPosts(limit = 6) {
  const response = await fetch(`${API_URL}?_limit=${limit}`)
  if (!response.ok) throw new Error('Não foi possível carregar as ideias agora.')
  return response.json()
}
export async function getAllPosts() {
  const response = await fetch(API_URL)
  if (!response.ok) throw new Error('Não foi possível carregar a biblioteca agora.')
  return response.json()
}
