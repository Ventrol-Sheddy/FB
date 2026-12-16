/* ==========================================
   CONNECTLY SOCIAL NETWORK
========================================== */

let currentUser = null;

let posts = JSON.parse(localStorage.getItem("connectlyPosts")) || [];

let reels = JSON.parse(localStorage.getItem("connectlyReels")) || [];

let registeredUsers =
  JSON.parse(localStorage.getItem("connectlyUsers")) || [];


/* ==========================================
   DEFAULT POSTS
========================================== */

if (posts.length === 0) {

  posts = [

    {
      id: 1,
      name: "David Kim",
      avatar: "https://i.pravatar.cc/100?img=5",
      text: "Beautiful day! 🌍 What is everyone doing today?",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80",
      likes: 128,
      comments: 24,
      liked: false,
      date: "Today"
    },

    {
      id: 2,
      name: "Sarah James",
      avatar: "https://i.pravatar.cc/100?img=9",
      text: "Just finished an amazing hiking trip! 🏔️",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
      likes: 87,
      comments: 13,
      liked: false,
      date: "Yesterday"
    }

  ];

  savePosts();
}


/* ==========================================
   LOGIN
========================================== */

function login() {

  const name = document.getElementById("loginName").value.trim();

  const password =
    document.getElementById("loginPassword").value;

  if (!name || !password) {
    alert("Please enter your username/email and password.");
    return;
  }

  const existingUser = registeredUsers.find(
    user =>
      user.email === name ||
      user.name.toLowerCase() === name.toLowerCase()
  );

  if (existingUser) {

    if (existingUser.password !== password) {
      alert("Incorrect password.");
      return;
    }

    currentUser = existingUser;

  } else {

    currentUser = {
      name: name,
      email: name,
      avatar: "https://i.pravatar.cc/300?img=12"
    };

  }

  localStorage.setItem(
    "connectlyCurrentUser",
    JSON.stringify(currentUser)
  );

  showApp();

}


/* ==========================================
   REGISTER
========================================== */

function register() {

  const name =
    document.getElementById("registerName").value.trim();

  const email =
    document.getElementById("registerEmail").value.trim();

  const password =
    document.getElementById("registerPassword").value;

  if (!name || !email || !password) {

    alert("Please complete all fields.");

    return;
  }

  if (password.length < 6) {

    alert("Password should be at least 6 characters.");

    return;
  }

  if (
    registeredUsers.some(
      user => user.email.toLowerCase() === email.toLowerCase()
    )
  ) {

    alert("An account with that email already exists.");

    return;
  }

  const user = {
    id: Date.now(),
    name,
    email,
    password,
    avatar: "https://i.pravatar.cc/300?img=12"
  };

  registeredUsers.push(user);

  localStorage.setItem(
    "connectlyUsers",
    JSON.stringify(registeredUsers)
  );

  currentUser = user;

  localStorage.setItem(
    "connectlyCurrentUser",
    JSON.stringify(currentUser)
  );

  showApp();
}


/* ==========================================
   SCREEN SWITCHING
========================================== */

function showRegister() {

  document
    .getElementById("authScreen")
    .classList.add("hidden");

  document
    .getElementById("registerScreen")
    .classList.remove("hidden");
}


function showLogin() {

  document
    .getElementById("registerScreen")
    .classList.add("hidden");

  document
    .getElementById("authScreen")
    .classList.remove("hidden");
}


/* ==========================================
   SHOW APP
========================================== */

function showApp() {

  document
    .getElementById("authScreen")
    .classList.add("hidden");

  document
    .getElementById("registerScreen")
    .classList.add("hidden");

  document
    .getElementById("app")
    .classList.remove("hidden");

  updateUserInterface();

  renderFeed();

  renderReels();

  renderProfile();

}


/* ==========================================
   USER INTERFACE
========================================== */

function updateUserInterface() {

  if (!currentUser) return;

  document.getElementById("sideProfileName").textContent =
    currentUser.name;

  document.getElementById("profileName").textContent =
    currentUser.name;

  document.getElementById("sideProfileImage").src =
    currentUser.avatar;

  document.getElementById("navProfileImage").src =
    currentUser.avatar;

  document.getElementById("postProfileImage").src =
    currentUser.avatar;

  document.getElementById("profileLargeImage").src =
    currentUser.avatar;

  document.getElementById("settingsName").value =
    currentUser.name;

  document.getElementById("settingsEmail").value =
    currentUser.email || "";

}


/* ==========================================
   PAGE NAVIGATION
========================================== */

function showPage(page) {

  document
    .querySelectorAll(".page")
    .forEach(p => p.classList.add("hidden"));

  const target =
    document.getElementById(page + "Page");

  if (target) {
    target.classList.remove("hidden");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (page === "reels") {
    renderReels();
  }

  if (page === "profile") {
    renderProfile();
  }

}


/* ==========================================
   CREATE POST MODAL
========================================== */

function openPostModal() {

  document
    .getElementById("postModal")
    .classList.remove("hidden");

}


function closePostModal() {

  document
    .getElementById("postModal")
    .classList.add("hidden");

}


/* ==========================================
   CREATE POST
========================================== */

function createPost() {

  const text =
    document.getElementById("postText").value.trim();

  const imageInput =
    document.getElementById("postImage");

  if (!text && !imageInput.files.length) {

    alert("Write something or choose an image.");

    return;
  }

  const post = {

    id: Date.now(),

    name: currentUser.name,

    avatar: currentUser.avatar,

    text,

    image: "",

    likes: 0,

    comments: 0,

    liked: false,

    date: "Just now"

  };


  if (imageInput.files.length) {

    const reader = new FileReader();

    reader.onload = function(e) {

      post.image = e.target.result;

      posts.unshift(post);

      savePosts();

      renderFeed();

      closePostModal();

    };

    reader.readAsDataURL(imageInput.files[0]);

  } else {

    posts.unshift(post);

    savePosts();

    renderFeed();

    closePostModal();

  }

  document.getElementById("postText").value = "";

  document.getElementById("postImage").value = "";

}


/* ==========================================
   RENDER FEED
========================================== */

function renderFeed() {

  const feed =
    document.getElementById("feed");

  if (!feed) return;

  feed.innerHTML = "";

  posts.forEach(post => {

    const postElement =
      document.createElement("article");

    postElement.className = "post";

    postElement.innerHTML = `

      <div class="post-author">

        <img src="${post.avatar}">

        <div>

          <strong>${escapeHTML(post.name)}</strong>

          <div class="post-date">
            ${post.date} · 🌍
          </div>

        </div>

      </div>

      <div class="post-content">
        ${escapeHTML(post.text)}
      </div>

      ${
        post.image
          ? `<img class="post-image" src="${post.image}">`
          : ""
      }

      <div class="post-stats">
        ❤️ ${post.likes} · ${post.comments} comments
      </div>

      <div class="post-buttons">

        <button
          class="${post.liked ? "liked" : ""}"
          onclick="toggleLike(${post.id})"
        >
          ❤️ Like
        </button>

        <button onclick="commentPost(${post.id})">
          💬 Comment
        </button>

        <button onclick="sharePost(${post.id})">
          🔁 Share
        </button>

      </div>

    `;

    feed.appendChild(postElement);

  });

}


/* ==========================================
   LIKE
========================================== */

function toggleLike(id) {

  const post = posts.find(p => p.id === id);

  if (!post) return;

  post.liked = !post.liked;

  post.likes += post.liked ? 1 : -1;

  savePosts();

  renderFeed();

}


/* ==========================================
   COMMENT
========================================== */

function commentPost(id) {

  const comment =
    prompt("Write your comment:");

  if (!comment) return;

  const post =
    posts.find(p => p.id === id);

  if (!post) return;

  post.comments++;

  savePosts();

  renderFeed();

  alert("Comment added!");

}


/* ==========================================
   SHARE
========================================== */

function sharePost(id) {

  const post =
    posts.find(p => p.id === id);

  if (!post) return;

  if (navigator.share) {

    navigator.share({

      title: "Connectly post",

      text: post.text

    });

  } else {

    navigator.clipboard.writeText(post.text);

    alert("Post text copied.");

  }

}


/* ==========================================
   SAVE POSTS
========================================== */

function savePosts() {

  localStorage.setItem(
    "connectlyPosts",
    JSON.stringify(posts)
  );

}


/* ==========================================
   REELS
========================================== */

function openReelRecorder() {

  document
    .getElementById("reelModal")
    .classList.remove("hidden");

  startCamera();

}


function closeReelRecorder() {

  document
    .getElementById("reelModal")
    .classList.add("hidden");

  stopCamera();

}


/* ==========================================
   CAMERA
========================================== */

let cameraStream = null;

async function startCamera() {

  try {

    cameraStream =
      await navigator.mediaDevices.getUserMedia({

        video: true,

        audio: true

      });

    document.getElementById("cameraPreview").srcObject =
      cameraStream;

  } catch (error) {

    console.log("Camera unavailable:", error);

  }

}


function stopCamera() {

  if (!cameraStream) return;

  cameraStream
    .getTracks()
    .forEach(track => track.stop());

  cameraStream = null;

}


/* ==========================================
   VIDEO RECORDING
========================================== */

let mediaRecorder;

let recordedChunks = [];


function startRecording() {

  if (!cameraStream) {

    alert("Camera is not available.");

    return;

  }

  recordedChunks = [];

  mediaRecorder =
    new MediaRecorder(cameraStream);

  mediaRecorder.ondataavailable =
    event => {

      if (event.data.size > 0) {

        recordedChunks.push(event.data);

      }

    };

  mediaRecorder.onstop =
    saveRecordedReel;

  mediaRecorder.start();

  alert("Recording started. Click Stop when finished.");

}


function stopRecording() {

  if (
    mediaRecorder &&
    mediaRecorder.state !== "inactive"
  ) {

    mediaRecorder.stop();

  }

}


function saveRecordedReel() {

  const blob =
    new Blob(
      recordedChunks,
      { type: "video/webm" }
    );

  const reader =
    new FileReader();

  reader.onload = function() {

    reels.unshift({

      id: Date.now(),

      name: currentUser.name,

      avatar: currentUser.avatar,

      video: reader.result,

      likes: 0,

      views: 0

    });

    saveReels();

    renderReels();

    closeReelRecorder();

  };

  reader.readAsDataURL(blob);

}


/* ==========================================
   UPLOAD REEL
========================================== */

function uploadReel(event) {

  const file =
    event.target.files[0];

  if (!file) return;

  const reader =
    new FileReader();

  reader.onload = function(e) {

    reels.unshift({

      id: Date.now(),

      name: currentUser.name,

      avatar: currentUser.avatar,

      video: e.target.result,

      likes: 0,

      views: 0

    });

    saveReels();

    renderReels();

    closeReelRecorder();

  };

  reader.readAsDataURL(file);

}


/* ==========================================
   SAVE REELS
========================================== */

function saveReels() {

  localStorage.setItem(
    "connectlyReels",
    JSON.stringify(reels)
  );

}


/* ==========================================
   RENDER REELS
========================================== */

function renderReels() {

  const container =
    document.getElementById("reelsContainer");

  if (!container) return;

  container.innerHTML = "";

  if (reels.length === 0) {

    container.innerHTML = `

      <div class="card">

        <h2>No reels yet</h2>

        <p>
          Create the first daily reel!
        </p>

      </div>

    `;

    return;

  }

  reels.forEach(reel => {

    const card =
      document.createElement("div");

    card.className = "reel-card";

    card.innerHTML = `

      <video
        src="${reel.video}"
        controls
        playsinline
        loop
      ></video>

      <div class="reel-info">

        <strong>
          ${escapeHTML(reel.name)}
        </strong>

        <div>
          Daily Reel 🎬
        </div>

        <div class="reel-actions">

          <button onclick="likeReel(${reel.id})">
            ❤️ ${reel.likes}
          </button>

          <button onclick="shareReel(${reel.id})">
            🔁 Share
          </button>

        </div>

      </div>

    `;

    container.appendChild(card);

  });

}


/* ==========================================
   REEL LIKE
========================================== */

function likeReel(id) {

  const reel =
    reels.find(r => r.id === id);

  if (!reel) return;

  reel.likes++;

  saveReels();

  renderReels();

}


/* ==========================================
   SHARE REEL
========================================== */

function shareReel(id) {

  const reel =
    reels.find(r => r.id === id);

  if (!reel) return;

  if (navigator.share) {

    navigator.share({

      title: "Connectly Reel",

      text: "Check out this reel!"

    });

  } else {

    alert("Reel ready to share!");

  }

}


/* ==========================================
   MESSAGING
========================================== */

function sendMessage() {

  const input =
    document.getElementById("messageInput");

  const text =
    input.value.trim();

  if (!text) return;

  const messages =
    document.getElementById("messages");

  const message =
    document.createElement("div");

  message.className = "message sent";

  message.textContent = text;

  messages.appendChild(message);

  input.value = "";

  messages.scrollTop =
    messages.scrollHeight;

}


/* ==========================================
   PROFILE
========================================== */

function renderProfile() {

  const profileFeed =
    document.getElementById("profileFeed");

  if (!profileFeed) return;

  profileFeed.innerHTML = "";

  const myPosts =
    posts.filter(
      post => post.name === currentUser.name
    );

  myPosts.forEach(post => {

    const div =
      document.createElement("article");

    div.className = "post";

    div.innerHTML = `

      <strong>${escapeHTML(post.name)}</strong>

      <p class="post-content">
        ${escapeHTML(post.text)}
      </p>

      ${
        post.image
          ? `<img class="post-image" src="${post.image}">`
          : ""
      }

    `;

    profileFeed.appendChild(div);

  });

}


/* ==========================================
   SETTINGS
========================================== */

function saveSettings() {

  const name =
    document.getElementById("settingsName").value.trim();

  const email =
    document.getElementById("settingsEmail").value.trim();

  if (!name || !email) {

    alert("Please fill in all fields.");

    return;

  }

  currentUser.name = name;

  currentUser.email = email;

  localStorage.setItem(
    "connectlyCurrentUser",
    JSON.stringify(currentUser)
  );

  registeredUsers =
    registeredUsers.map(user => {

      if (user.id === currentUser.id) {

        return {
          ...user,
          name,
          email
        };

      }

      return user;

    });

  localStorage.setItem(
    "connectlyUsers",
    JSON.stringify(registeredUsers)
  );

  updateUserInterface();

  alert("Settings saved.");

}


/* ==========================================
   DARK MODE
========================================== */

function toggleDarkMode() {

  document.body.classList.toggle("dark");

  localStorage.setItem(
    "connectlyDarkMode",
    document.body.classList.contains("dark")
  );

}


/* ==========================================
   SEARCH
========================================== */

function searchSite() {

  const query =
    document
      .getElementById("searchInput")
      .value
      .toLowerCase()
      .trim();

  if (!query) {

    renderFeed();

    return;

  }

  const filtered =
    posts.filter(post =>
      post.name.toLowerCase().includes(query) ||
      post.text.toLowerCase().includes(query)
    );

  const feed =
    document.getElementById("feed");

  feed.innerHTML = "";

  filtered.forEach(post => {

    const element =
      document.createElement("article");

    element.className = "post";

    element.innerHTML = `

      <div class="post-author">

        <img src="${post.avatar}">

        <strong>
          ${escapeHTML(post.name)}
        </strong>

      </div>

      <div class="post-content">
        ${escapeHTML(post.text)}
      </div>

    `;

    feed.appendChild(element);

  });

}


/* ==========================================
   LOGOUT
========================================== */

function logout() {

  localStorage.removeItem(
    "connectlyCurrentUser"
  );

  currentUser = null;

  document
    .getElementById("app")
    .classList.add("hidden");

  document
    .getElementById("authScreen")
    .classList.remove("hidden");

}


/* ==========================================
   SECURITY HELPER
========================================== */

function escapeHTML(text) {

  const div =
    document.createElement("div");

  div.textContent = text;

  return div.innerHTML;

}


/* ==========================================
   LOAD SAVED SESSION
========================================== */

window.addEventListener("DOMContentLoaded", () => {

  const savedUser =
    localStorage.getItem(
      "connectlyCurrentUser"
    );

  if (savedUser) {

    currentUser =
      JSON.parse(savedUser);

    showApp();

  }

  const darkMode =
    localStorage.getItem(
      "connectlyDarkMode"
    );

  if (darkMode === "true") {

    document.body.classList.add("dark");

  }

});