const topics = [
  { title: 'Algorithms', description: 'Core algorithm strategies and problem-solving patterns.', pdf: 'ALGORITHMS.pdf', link: 'pdfs/ALGORITHMS.pdf' },
  { title: 'Arrays', description: 'Array traversal, two pointers, and subarray patterns.', pdf: 'ARRAYS.pdf', link: 'pdfs/ARRAYS.pdf' },
  { title: 'Backtracking', description: 'Recursive search for permutations, combinations, and paths.', pdf: 'BACKTRACKING.pdf', link: 'pdfs/BACKTRACKING.pdf' },
  { title: 'Binary Search Tree', description: 'BST traversal, design, and interview challenges.', pdf: 'BINARY SEARCH TREE.pdf', link: 'pdfs/BINARY SEARCH TREE.pdf' },
  { title: 'Binary Tree', description: 'Binary tree traversals, balance, and tree problems.', pdf: 'BINARY TREE.pdf', link: 'pdfs/BINARY TREE.pdf' },
  { title: 'Binary', description: 'Bitwise operations, binary conversions, and low-level logic.', pdf: 'BINARY.pdf', link: 'pdfs/BINARY.pdf' },
  { title: 'Divide & Conquer', description: 'Split-and-combine strategies for faster solutions.', pdf: 'DIVIDE & CONQUER.pdf', link: 'pdfs/DIVIDE & CONQUER.pdf' },
  { title: 'Dynamic Programming', description: 'Memoization, tabulation, and DP problem patterns.', pdf: 'DYNAMIC PROGRAMMING.pdf', link: 'pdfs/DYNAMIC PROGRAMMING.pdf' },
  { title: 'Graphs', description: 'Graph traversal, shortest paths, and connectivity problems.', pdf: 'GRAPHS.pdf', link: 'pdfs/GRAPHS.pdf' },
  { title: 'Greedy', description: 'Optimal selection strategies for interval and scheduling problems.', pdf: 'GREEDY.pdf', link: 'pdfs/GREEDY.pdf' },
  { title: 'Heap', description: 'Priority queue patterns and top-k solutions.', pdf: 'HEAP.pdf', link: 'pdfs/HEAP.pdf' },
  { title: 'Linked List', description: 'List manipulation, cycle detection, and merge techniques.', pdf: 'pdfs/LINKED LIST.pdf', link: 'pdfs/LINKED LIST.pdf' },
  { title: 'Matrix', description: 'Grid traversal, matrix search, and transformation patterns.', pdf: 'MATRIX.pdf', link: 'pdfs/MATRIX.pdf' },
  { title: 'Puzzles', description: 'Brain teasers and logic puzzles for interview readiness.', pdf: 'PUZZLES.pdf', link: 'pdfs/PUZZLES.pdf' },
  { title: 'Queue', description: 'FIFO structure patterns and sliding window problems.', pdf: 'QUEUE.pdf', link: 'pdfs/QUEUE.pdf' },
  { title: 'Sorting', description: 'Classic sorting techniques and optimization tricks.', pdf: 'SORTING.pdf', link: 'pdfs/SORTING.pdf' },
  { title: 'Stack', description: 'Stack operations, expressions, and monotonic stack ideas.', pdf: 'STACK.pdf', link: 'pdfs/STACK.pdf' },
  { title: 'String', description: 'String matching, substring search, and transformation problems.', pdf: 'STRING.pdf', link: 'pdfs/STRING.pdf' },
  { title: 'Time Complexity', description: 'Big-O analysis and complexity patterns for algorithms.', pdf: 'TIME COMPLEXITIES.pdf', link: 'pdfs/TIME COMPLEXITIES.pdf' },
  { title: 'Trie', description: 'Prefix tree concepts for fast lookup and autocomplete.', pdf: 'TRIE.pdf', link: 'pdfs/TRIE.pdf' }
];

const mockTests = {
  All: [
    // Algorithms
    { question: 'Which algorithm helps find a pair with target sum in a sorted array?', options: ['Two pointers', 'DFS', 'BFS', 'Quick select'], answer: 'Two pointers' },
    // Arrays
    { question: 'What is Kadane’s algorithm used for in an array?', options: ['Maximum subarray sum', 'Sorting', 'Reversing', 'Finding duplicates'], answer: 'Maximum subarray sum' },
    // Backtracking
    { question: 'Which problem is classically solved using backtracking?', options: ['N-Queens', 'Binary search', 'Merge sort', 'Dijkstra'], answer: 'N-Queens' },
    // Binary Search Tree
    { question: 'Which traversal is used for BST sorted order?', options: ['Inorder', 'Preorder', 'Postorder', 'Level order'], answer: 'Inorder' },
    // Binary Tree
    { question: 'Which traversal is best for calculating the depth of a tree?', options: ['Postorder', 'Inorder', 'Preorder', 'BFS'], answer: 'Postorder' },
    // Binary
    { question: 'What bitwise operation checks if a number is even or odd?', options: ['n & 1', 'n | 1', 'n ^ 1', 'n << 1'], answer: 'n & 1' },
    // Divide & Conquer
    { question: 'Which algorithm uses divide-and-conquer?', options: ['Merge sort', 'Bubble sort', 'Linear search', 'DFS'], answer: 'Merge sort' },
    // Dynamic Programming
    { question: 'What is the main DP pattern for overlapping subproblems?', options: ['Memoization', 'Greedy', 'Backtracking', 'Brute force'], answer: 'Memoization' },
    // Graphs
    { question: 'Which algorithm finds shortest paths in a weighted graph without negative cycles?', options: ['Dijkstra', 'Merge sort', 'Kruskal', 'Binary search'], answer: 'Dijkstra' },
    // Greedy
    { question: 'What approach is used for activity selection / scheduling problems?', options: ['Greedy', 'Backtracking', 'DFS', 'Matrix exponentiation'], answer: 'Greedy' },
    // Heap
    { question: 'What is the key property of a max-heap?', options: ['Parent is greater than children', 'Parent is smaller than children', 'Left child is larger than right', 'Graph has no cycles'], answer: 'Parent is greater than children' },
    // Linked List
    { question: 'Which algorithm detects a cycle in a linked list?', options: ['Floyd’s Cycle-Finding (Tortoise and Hare)', 'KMP Algorithm', 'Rabin-Karp', 'Kosaraju'], answer: 'Floyd’s Cycle-Finding (Tortoise and Hare)' },
    // Matrix
    { question: 'How is a 2D matrix typically traversed?', options: ['Nested loops', 'Binary tree inorder', 'A single stack', 'Min-heap'], answer: 'Nested loops' },
    // Puzzles
    { question: 'In the classic 100 doors puzzle, which doors remain open?', options: ['Perfect squares', 'Primes', 'Even numbers', 'Fibonacci numbers'], answer: 'Perfect squares' },
    // Queue
    { question: 'What data structure supports first-in-first-out behavior?', options: ['Queue', 'Stack', 'Heap', 'Graph'], answer: 'Queue' },
    // Sorting
    { question: 'What is the average time complexity of quicksort?', options: ['O(n log n)', 'O(n^2)', 'O(n)', 'O(log n)'], answer: 'O(n log n)' },
    // Stack
    { question: 'Which structure is ideal for checking balanced parentheses?', options: ['Stack', 'Queue', 'Trie', 'Linked List'], answer: 'Stack' },
    // String
    { question: 'KMP algorithm is used for?', options: ['Pattern matching', 'Matrix multiplication', 'Graph coloring', 'Heap sorting'], answer: 'Pattern matching' },
    // Time Complexity
    { question: 'What does Big-O notation describe?', options: ['Growth rate of time or space', 'Exact runtime', 'Memory layout', 'CPU frequency'], answer: 'Growth rate of time or space' },
    // Trie
    { question: 'A trie is best used for which operation?', options: ['Prefix search', 'Shortest path', 'Sorting', 'Heapify'], answer: 'Prefix search' }
  ]
};

let quizState = {
  questions: [],
  currentIndex: 0,
  score: 0,
  selectedAnswer: null
};

let completedCourses = [];

const apiBase = 'http://localhost:3000';

async function fetchJson(url, options = {}) {
  const response = await fetch(`${apiBase}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const text = await response.text();
    throw new Error(`Expected JSON response but received: ${text.slice(0, 250)}`);
  }

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || 'Server request failed');
  }
  return result;
}

async function loadUserProfile() {
  const email = getCurrentUser();
  if (!email) {
    completedCourses = [];
    return null;
  }

  try {
    const profile = await fetchJson(`/api/profile?email=${encodeURIComponent(email)}`);
    completedCourses = profile.completedCourses || [];
    return profile;
  } catch (error) {
    console.error('Unable to load profile:', error);
    completedCourses = [];
    return null;
  }
}

async function completeCourseOnBackend(courseTitle) {
  const email = getCurrentUser();
  if (!email || !courseTitle || courseTitle === 'All') return;

  try {
    const response = await fetchJson('/api/complete-course', {
      method: 'POST',
      body: JSON.stringify({ email, topic: courseTitle })
    });
    completedCourses = response.completedCourses || completedCourses;
  } catch (error) {
    console.error('Could not save completed course:', error);
  }
}

function renderTopicCards(container, topicList) {
  if (!container) return;
  container.innerHTML = topicList
    .map(topic => `
      <article class="topic-card">
        <h3>${topic.title}</h3>
        <p>${topic.description}</p>
      </article>
    `)
    .join('');
}

function renderCourseCards(container, topicList) {
  if (!container) return;
  container.innerHTML = topicList
    .map(topic => {
      const completedBadge = completedCourses.includes(topic.title)
        ? '<span class="course-badge">Completed</span>'
        : '';
      return `
      <article class="course-card">
        <div>
          <h3>${topic.title} ${completedBadge}</h3>
          <p>${topic.description}</p>
        </div>
        <div class="course-meta">
          <a href="${topic.link}" target="_blank" rel="noreferrer">Open PDF</a>
          <button class="button button-secondary practice-button" type="button" data-topic="${topic.title}">Practice</button>
        </div>
      </article>
    `;
    })
    .join('');
}

function attachPracticeButtons() {
  document.querySelectorAll('.practice-button').forEach(button => {
    button.addEventListener('click', () => {
      const topic = button.dataset.topic || 'All';
      startMockTest(topic);
    });
  });
}

function getQuizQuestions(topic) {
  return mockTests[topic] || mockTests.All;
}

function startMockTest(topic = 'All') {
  localStorage.setItem('selectedTopic', topic);
  window.location.href = 'mocktest.html';
}

function showMessage(message, isError = true) {
  const messageNode = document.querySelector('#authMessage');
  if (!messageNode) return;
  messageNode.textContent = message;
  messageNode.style.color = isError ? 'var(--danger)' : 'var(--success)';
}

function validateEmail(email) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('placementUsers') || '{}');
  } catch (error) {
    localStorage.removeItem('placementUsers');
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem('placementUsers', JSON.stringify(users));
}

function setCurrentUser(email, name) {
  localStorage.setItem('placementCurrent', email);
  if (name) {
    localStorage.setItem('placementCurrentName', name);
  }
}

function getCurrentUser() {
  return localStorage.getItem('placementCurrent');
}

function getCurrentUserName() {
  return localStorage.getItem('placementCurrentName');
}

function renderHeaderAuthLinks() {
  const authLinks = document.querySelector('#headerAuthLinks');
  if (!authLinks) return;
  const currentEmail = getCurrentUser();
  const currentName = getCurrentUserName();

  if (currentEmail) {
    authLinks.innerHTML = `
      <a href="dashboard.html" class="nav-user button button-secondary" style="display:inline-flex; align-items:center; gap:0.5rem; text-decoration:none;">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
        Profile (${currentName || currentEmail.split('@')[0]})
      </a>
      <button id="headerLogoutButton" class="button">Logout</button>
    `;
    const logoutButton = document.querySelector('#headerLogoutButton');
    if (logoutButton) {
      logoutButton.addEventListener('click', () => {
        localStorage.removeItem('placementCurrent');
        localStorage.removeItem('placementCurrentName');
        window.location.href = 'login.html';
      });
    }
  } else {
    authLinks.innerHTML = `
      <a href="login.html">Login</a>
      <a href="signup.html" class="button button-secondary">Sign Up</a>
    `;
  }
}

function handleSignup() {
  const form = document.querySelector('#signupForm');
  if (!form) return;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const name = document.querySelector('#signupName').value.trim();
    const email = document.querySelector('#signupEmail').value.trim().toLowerCase();
    const password = document.querySelector('#signupPassword').value;
    const confirm = document.querySelector('#signupConfirm').value;

    if (!name || !validateEmail(email) || password.length < 6) {
      showMessage('Please provide a valid name, email, and password with 6+ characters.');
      return;
    }

    if (password !== confirm) {
      showMessage('Passwords do not match.');
      return;
    }

    try {
      await fetchJson('/api/signup', {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
      });
      showMessage('Account created successfully! Redirecting...', false);
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 900);
    } catch (error) {
      showMessage(error.message);
    }
  });
}

function handleLogin() {
  const form = document.querySelector('#loginForm');
  if (!form) return;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const email = document.querySelector('#loginEmail').value.trim().toLowerCase();
    const password = document.querySelector('#loginPassword').value;

    if (!validateEmail(email) || password.length < 6) {
      showMessage('Please enter a valid email and password.');
      return;
    }

    try {
      const result = await fetchJson('/api/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      setCurrentUser(email, result.name);
      window.location.href = 'dashboard.html';
    } catch (error) {
      showMessage(error.message);
    }
  });
}

async function setupDashboard() {
  const currentEmail = getCurrentUser();
  if (!currentEmail) {
    window.location.href = 'login.html';
    return;
  }

  const profile = await loadUserProfile();
  const user = profile || { name: getCurrentUserName() || 'Learner', completedCourses: [] };
  const heading = document.querySelector('#welcomeHeading');
  if (heading) heading.textContent = `Hello, ${user.name}`;

  const summary = document.querySelector('#dashboardSummary');
  if (summary) {
    summary.innerHTML = `
      <p><strong>Topics available:</strong> ${topics.length}</p>
      <p><strong>Completed courses:</strong> ${user.completedCourses.length}</p>
      <p><strong>Quick start:</strong> Open a course to review its PDF and practice a mock test.</p>
    `;
  }

  const completedContainer = document.querySelector('#completedCourses');
  if (completedContainer) {
    if (user.completedCourses.length) {
      completedContainer.innerHTML = `<div class="completed-list">${user.completedCourses.map(course => `<span class="course-badge">${course}</span>`).join('')}</div>`;
    } else {
      completedContainer.innerHTML = `<p class="section-copy">No completed courses yet. Open a PDF or finish a mock test to add one.</p>`;
    }
  }

  const topicCards = document.querySelector('#topicCards');
  renderCourseCards(topicCards, topics);
  attachPracticeButtons();

  const searchInput = document.querySelector('#topicSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const searchTerm = searchInput.value.toLowerCase();
      const filtered = topics.filter(topic =>
        topic.title.toLowerCase().includes(searchTerm) || topic.description.toLowerCase().includes(searchTerm)
      );
      renderCourseCards(topicCards, filtered);
      attachPracticeButtons();
    });
  }

  const logoutButton = document.querySelector('#logoutButton');
  if (logoutButton) {
    logoutButton.addEventListener('click', () => {
      localStorage.removeItem('placementCurrent');
      localStorage.removeItem('placementCurrentName');
      window.location.href = 'login.html';
    });
  }
}

function initPreview() {
  const previewCards = document.querySelector('#previewCards');
  if (!previewCards) return;
  renderCourseCards(previewCards, topics.slice(0, 6));
  attachPracticeButtons();
}

function getQuizQuestions(topic) {
  return mockTests[topic] || mockTests.All;
}

function renderQuizQuestion() {
  const questionContainer = document.querySelector('#questionContainer');
  const progress = document.querySelector('#questionProgress');
  const nextButton = document.querySelector('#nextButton');
  if (!questionContainer || !progress || !nextButton) return;

  const question = quizState.questions[quizState.currentIndex];
  questionContainer.innerHTML = `
    <div class="question-card">
      <div class="question-title"><strong>Question ${quizState.currentIndex + 1}:</strong> ${question.question}</div>
      <div class="question-meta">
        ${question.options.map(option => `<button type="button" class="option-button" data-value="${option}">${option}</button>`).join('')}
      </div>
    </div>
  `;

  nextButton.disabled = true;
  quizState.selectedAnswer = null;

  document.querySelectorAll('.option-button').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.option-button').forEach(btn => btn.classList.remove('selected'));
      button.classList.add('selected');
      quizState.selectedAnswer = button.dataset.value;
      nextButton.disabled = false;
    });
  });

  progress.textContent = `Question ${quizState.currentIndex + 1} of ${quizState.questions.length}`;
}

function showQuizResult() {
  const quizContainer = document.querySelector('#quizArea');
  if (!quizContainer) return;
  quizContainer.innerHTML = `
    <div class="section-block">
      <h2>Test complete</h2>
      <div class="feature-card">
        <p class="section-copy">You scored <strong>${quizState.score}</strong> out of <strong>${quizState.questions.length}</strong>.</p>
        <p class="section-copy">Review the PDF course material, then try a second attempt to improve your score.</p>
        <button class="button" id="retryButton">Try Another Test</button>
      </div>
    </div>
  `;
  const retryButton = document.querySelector('#retryButton');
  const completedTopic = localStorage.getItem('selectedTopic');
  if (completedTopic && completedTopic !== 'All') {
    completeCourseOnBackend(completedTopic);
  }

  if (retryButton) {
    retryButton.addEventListener('click', () => {
      window.location.href = 'courses.html';
    });
  }
}

function startNextQuestion() {
  const currentQuestion = quizState.questions[quizState.currentIndex];
  if (quizState.selectedAnswer === currentQuestion.answer) {
    quizState.score += 1;
  }

  quizState.currentIndex += 1;
  if (quizState.currentIndex >= quizState.questions.length) {
    showQuizResult();
    return;
  }

  renderQuizQuestion();
}

function initMockTest() {
  const testTopic = localStorage.getItem('selectedTopic') || 'All';
  const topicTitle = testTopic === 'All' ? 'All Topics' : testTopic;
  const titleElement = document.querySelector('#mockTestTitle');
  const topicElement = document.querySelector('#mockTestTopic');
  const nextButton = document.querySelector('#nextButton');
  if (titleElement) titleElement.textContent = `Mock test: ${topicTitle}`;
  if (topicElement) topicElement.textContent = topicTitle;

  quizState.questions = getQuizQuestions(testTopic);
  quizState.currentIndex = 0;
  quizState.score = 0;
  quizState.selectedAnswer = null;

  if (nextButton) {
    nextButton.addEventListener('click', startNextQuestion);
  }

  renderQuizQuestion();
}

async function initCourses() {
  const courseCards = document.querySelector('#courseCards');
  if (!courseCards) return;
  await loadUserProfile();
  renderCourseCards(courseCards, topics);
  attachPracticeButtons();

  const searchInput = document.querySelector('#courseSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const searchTerm = searchInput.value.toLowerCase();
      const filtered = topics.filter(topic =>
        topic.title.toLowerCase().includes(searchTerm) || topic.description.toLowerCase().includes(searchTerm)
      );
      renderCourseCards(courseCards, filtered);
      attachPracticeButtons();
    });
  }
}

async function setupDashboard() {
  const currentEmail = getCurrentUser();
  if (!currentEmail) {
    window.location.href = 'login.html';
    return;
  }

  const profile = await loadUserProfile();
  const user = profile || { name: 'Learner', completedCourses: [] };
  const heading = document.querySelector('#welcomeHeading');
  if (heading) heading.textContent = `Hello, ${user.name}`;

  const summary = document.querySelector('#dashboardSummary');
  if (summary) {
    summary.innerHTML = `
      <p><strong>Topics available:</strong> ${topics.length}</p>
      <p><strong>Completed courses:</strong> ${user.completedCourses.length}</p>
      <p><strong>Quick start:</strong> Open a course to review its PDF and practice a mock test.</p>
    `;
  }

  const completedContainer = document.querySelector('#completedCourses');
  if (completedContainer) {
    if (user.completedCourses.length) {
      completedContainer.innerHTML = `<div class="completed-list">${user.completedCourses.map(course => `<span class="course-badge">${course}</span>`).join('')}</div>`;
    } else {
      completedContainer.innerHTML = `<p class="section-copy">No completed courses yet. Open a PDF or finish a mock test to add one.</p>`;
    }
  }

  const topicCards = document.querySelector('#topicCards');
  renderCourseCards(topicCards, topics);

  const searchInput = document.querySelector('#topicSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const searchTerm = searchInput.value.toLowerCase();
      const filtered = topics.filter(topic =>
        topic.title.toLowerCase().includes(searchTerm) || topic.description.toLowerCase().includes(searchTerm)
      );
      renderCourseCards(topicCards, filtered);
      attachPracticeButtons();
    });
  }
}

async function init() {
  try {
    const body = document.body;
    renderHeaderAuthLinks();

    if (body.classList.contains('page-login') || body.classList.contains('page-signup')) {
      if (getCurrentUser()) {
        window.location.href = 'dashboard.html';
        return;
      }
    }

    if (body.classList.contains('page-home')) {
      document.title = 'Placement Prep Portal';
      initPreview();
    }

    if (body.classList.contains('page-login')) {
      document.title = 'Login - Placement Prep';
      handleLogin();
    }

    if (body.classList.contains('page-signup')) {
      document.title = 'Sign Up - Placement Prep';
      handleSignup();
    }

    if (body.classList.contains('page-dashboard')) {
      document.title = 'Dashboard - Placement Prep';
      await setupDashboard();
    }

    if (body.classList.contains('page-courses')) {
      document.title = 'Courses - Placement Prep';
      await initCourses();
    }

    if (body.classList.contains('page-mocktest')) {
      document.title = 'Mock Test - Placement Prep';
      initMockTest();
    }
  } catch (error) {
    console.error('Initialization error:', error);
  }
}

document.addEventListener('DOMContentLoaded', init);
