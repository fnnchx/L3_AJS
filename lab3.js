function fetchData(url, callback) {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', url, true);
  xhr.onreadystatechange = function() {
    if (xhr.readyState === 4) {
      if (xhr.status === 200) {
        callback(null, JSON.parse(xhr.responseText));
      } else {
        callback(new Error(`HTTP error: ${xhr.status}`), null);
      }
    }
  };
  xhr.send();
}

function fetchWithPromise(url) {
  return new Promise((resolve, reject) => {
    fetchData(url, (error, data) => {
      if (error) {
        reject(error);
      } else {
        resolve(data);
      }
    });
  });
}

function getAndSortPosts(callback) {
  fetchData('https://jsonplaceholder.typicode.com/posts', (error, posts) => {
    if (error) {
      callback(error, null);
      return;
    }
    
    const sortedPosts = posts.sort((a, b) => b.title.length - a.title.length);
    callback(null, sortedPosts);
  });
}

function getAndSortComments(callback) {
  fetchData('https://jsonplaceholder.typicode.com/comments', (error, comments) => {
    if (error) {
      callback(error, null);
      return;
    }
    
    const sortedComments = comments.sort((a, b) => a.name.localeCompare(b.name));
    callback(null, sortedComments);
  });
}

function getFilteredUsers() {
  return fetchWithPromise('https://jsonplaceholder.typicode.com/users')
    .then(users => {
      return users.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone
      }));
    });
}

function getFilteredTodos() {
  return fetchWithPromise('https://jsonplaceholder.typicode.com/todos')
    .then(todos => {
      return todos.filter(todo => !todo.completed);
    });
}

async function getAndSortPostsAsync() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    return posts.sort((a, b) => b.title.length - a.title.length);
  } catch (error) {
    throw new Error(`Failed to fetch posts: ${error.message}`);
  }
}

async function getAndSortCommentsAsync() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/comments');
    const comments = await response.json();
    return comments.sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    throw new Error(`Failed to fetch comments: ${error.message}`);
  }
}

async function getFilteredUsersAsync() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
    return users.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone
    }));
  } catch (error) {
    throw new Error(`Failed to fetch users: ${error.message}`);
  }
}

async function getFilteredTodosAsync() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    const todos = await response.json();
    return todos.filter(todo => !todo.completed);
  } catch (error) {
    throw new Error(`Failed to fetch todos: ${error.message}`);
  }
}

async function testAllFunctions() {
  console.log('=== Тестирование коллбэков ===');
  
  getAndSortPosts((error, posts) => {
    if (error) {
      console.error('Error with posts:', error);
    } else {
      console.log('Sorted posts (first 3):', posts.slice(0, 3));
    }
  });
  
  getAndSortComments((error, comments) => {
    if (error) {
      console.error('Error with comments:', error);
    } else {
      console.log('Sorted comments (first 3):', comments.slice(0, 3));
    }
  });
  
  console.log('=== Тестирование промисов ===');
  
  getFilteredUsers()
    .then(users => {
      console.log('Filtered users (first 3):', users.slice(0, 3));
    })
    .catch(error => console.error('Error with users:', error));
  
  getFilteredTodos()
    .then(todos => {
      console.log('Filtered todos (first 3):', todos.slice(0, 3));
    })
    .catch(error => console.error('Error with todos:', error));
  
  console.log('=== Тестирование async/await ===');
  
  try {
    const postsAsync = await getAndSortPostsAsync();
    console.log('Async sorted posts (first 3):', postsAsync.slice(0, 3));
    
    const commentsAsync = await getAndSortCommentsAsync();
    console.log('Async sorted comments (first 3):', commentsAsync.slice(0, 3));
    
    const usersAsync = await getFilteredUsersAsync();
    console.log('Async filtered users (first 3):', usersAsync.slice(0, 3));
    
    const todosAsync = await getFilteredTodosAsync();
    console.log('Async filtered todos (first 3):', todosAsync.slice(0, 3));
  } catch (error) {
    console.error('Error with async functions:', error);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getAndSortPosts,
    getAndSortComments,
    getFilteredUsers,
    getFilteredTodos,
    getAndSortPostsAsync,
    getAndSortCommentsAsync,
    getFilteredUsersAsync,
    getFilteredTodosAsync,
    testAllFunctions
  };
}

if (typeof window === 'undefined') {
  testAllFunctions();
}
