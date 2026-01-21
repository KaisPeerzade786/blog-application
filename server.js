const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// In-memory storage for blog posts
let posts = [
  {
    id: 1,
    title: "Welcome to My Blog",
    content: "This is my first blog post. I'm excited to share my thoughts and experiences with you. This blog will cover topics ranging from technology to personal development.",
    author: "Blog Admin",
    date: new Date('2024-01-15')
  },
  {
    id: 2,
    title: "The Power of Learning",
    content: "Continuous learning is essential in today's fast-paced world. Whether you're diving into new technologies or exploring creative pursuits, the journey of learning never stops.",
    author: "Blog Admin",
    date: new Date('2024-01-18')
  }
];

let nextId = 3;

// Routes

// Home page - display all posts
app.get('/', (req, res) => {
  const sortedPosts = posts.sort((a, b) => b.date - a.date);
  res.render('index', { posts: sortedPosts });
});

// Create post page
app.get('/create', (req, res) => {
  res.render('create');
});

// Handle post creation
app.post('/create', (req, res) => {
  const { title, content, author } = req.body;
  
  if (title && content) {
    const newPost = {
      id: nextId++,
      title: title.trim(),
      content: content.trim(),
      author: author?.trim() || 'Anonymous',
      date: new Date()
    };
    posts.push(newPost);
  }
  
  res.redirect('/');
});

// View individual post
app.get('/post/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  
  if (post) {
    res.render('post', { post });
  } else {
    res.redirect('/');
  }
});

// Edit post page
app.get('/edit/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  
  if (post) {
    res.render('edit', { post });
  } else {
    res.redirect('/');
  }
});

// Handle post update
app.post('/edit/:id', (req, res) => {
  const postId = parseInt(req.params.id);
  const postIndex = posts.findIndex(p => p.id === postId);
  
  if (postIndex !== -1) {
    const { title, content, author } = req.body;
    posts[postIndex] = {
      ...posts[postIndex],
      title: title.trim(),
      content: content.trim(),
      author: author?.trim() || posts[postIndex].author
    };
  }
  
  res.redirect('/');
});

// Delete post
app.post('/delete/:id', (req, res) => {
  const postId = parseInt(req.params.id);
  posts = posts.filter(p => p.id !== postId);
  res.redirect('/');
});

// Start server
app.listen(PORT, () => {
  console.log(`Blog server running on http://localhost:${PORT}`);
});