const icons = {
      logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3.5 7.5 12 12l8.5-4.5L12 3Z"/><path d="M7 10v5c2.8 2.4 7.2 2.4 10 0v-5M20.5 8v6"/></svg>',
      home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1V10Z"/></svg>',
      book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5ZM4 17a2.5 2.5 0 0 1 2.5-2.5H20"/></svg>',
      calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
      clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 11h6M9 15h6"/></svg>',
      help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.4 1.6c-1.1 1.2-2 1.4-2 3M12 17.5h.01"/></svg>',
      users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4"/></svg>',
      chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M8 15l4-4 4 3 5-7"/></svg>',
      file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></svg>',
      upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>',
      search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
      bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>',
      chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></svg>',
      send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/></svg>',
      download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',
      dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
      clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
      plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
      trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/></svg>'
    };

    const courseOptions = [
      "Python Full Stack Web Development",
      "Logistics and Supply Chain Management",
      "Accounting",
      "Montessori",
      "Preprimary TTC",
      "Cyber Security",
      "DCA",
      "PGDCA",
      "Word Processing"
    ];
    const initialMaterials = [];
    const initialStudents = registeredStudents();
    const state = {
      role: "student",
      page: "Overview",
      screen: "landing",
      loginRole: "student",
      authenticated: false,
      authUser: null,
      materials: [...initialMaterials],
      students: [...initialStudents],
      courses: JSON.parse(localStorage.getItem("studentcare-courses") || "[]"),
      faculties: JSON.parse(localStorage.getItem("studentcare-faculties") || "[]"),
      assignments: JSON.parse(localStorage.getItem("studentcare-assignments") || "[]"),
      submissions: JSON.parse(localStorage.getItem("studentcare-submissions") || "[]"),
      reviews: JSON.parse(localStorage.getItem("studentcare-reviews") || "[]"),
      notifications: JSON.parse(localStorage.getItem("studentcare-notifications") || "[]"),
      notificationsOpen: false,
      chatOpen: false
    };

    function registeredStudents() {
      return JSON.parse(localStorage.getItem("studentcare-students") || "[]");
    }
    function renderAuth() {
      const app = document.getElementById("app");
      document.getElementById("overlay-root").innerHTML = "";
      app.innerHTML = state.screen === "landing" ? renderLanding() : renderLogin();
      bindAuthEvents();
    }
    function authBrand() {
      return `<a class="brand auth-brand" href="#" data-auth-screen="landing"><span class="brand-mark">${icons.logo}</span><span class="brand-name">Student<span>Care</span></span></a>`;
    }
    function renderLanding() {
      const roles = [
        ["student", "Student portal", "Open your registered course, study materials, and academic support.", "users"],
        ["faculty", "Faculty portal", "Share learning resources and support your students.", "book"],
        ["admin", "Admin portal", "Manage institution courses, students, and faculty accounts.", "building"]
      ];
      return `<div class="auth-page landing-page">
        <header class="landing-header">${authBrand()}<nav><a href="#portals">Portals</a><a href="#features">What you can do</a><button class="secondary-button" data-auth-screen="login" data-role="student">Sign in</button></nav></header>
        <main>
          <section class="landing-hero">
            <div class="hero-copy"><span class="hero-pill"><span></span> YOUR INSTITUTION, CONNECTED</span><h1>Everything you need<br>to thrive at <span>your institution.</span></h1><p>One welcoming place for learning resources, institution support, and the people who help you succeed.</p><div class="hero-actions"><button class="primary-button" data-auth-screen="login" data-role="student">${icons.users} Student sign in</button><button class="hero-link" data-auth-screen="login" data-role="admin">Administrator sign in <span>→</span></button></div><div class="hero-trust"><div class="trust-avatars"><span>✓</span><span>✓</span><span>✓</span></div><span>For students, faculty, and administrators</span></div></div>
            <div class="hero-visual"><div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div><div class="hero-dashboard"><div class="hero-dash-top"><span class="brand-mark">${icons.logo}</span><span><b>StudentCare</b><small>Your student portal</small></span><i>●</i></div><div class="hero-welcome"><small>YOUR LEARNING SPACE</small><h2>Learning, organized <span>✦</span></h2><p>Everything you need in one place.</p></div><div class="hero-mini-stats"><div><span class="mini-stat-icon">${icons.book}</span><b>Courses</b><small>Admin assigned</small></div><div><span class="mini-stat-icon mint">${icons.file}</span><b>Study notes</b><small>Faculty shared</small></div><div><span class="mini-stat-icon peach">${icons.help}</span><b>Support</b><small>Always available</small></div></div><div class="hero-resource"><span>${icons.file}</span><div><b>Study materials</b><small>Access resources for your course</small></div><i>↗</i></div><div class="hero-class"><span class="class-time">${icons.users}</span><span><b>Your course workspace</b><small>Available after registration</small></span><span class="class-dot"></span></div></div><div class="floating-note"><span class="floating-note-icon">${icons.chat}</span><span><b>Need a hand?</b><small>Your StudentCare assistant is here</small></span><i>↗</i></div><div class="floating-spark">✦</div></div>
          </section>
          <section class="portal-section" id="portals"><div class="auth-section-heading"><span class="eyebrow">A portal for everyone</span><h2>Pick up right where you belong.</h2><p>Sign in to your dedicated StudentCare workspace.</p></div><div class="portal-cards">${roles.map(([role, title, description, icon]) => `<article class="portal-card"><div class="portal-card-icon ${role}">${icons[icon]}</div><span class="portal-card-label">${role} access</span><h3>${title}</h3><p>${description}</p><button class="portal-link" data-auth-screen="login" data-role="${role}">Sign in as ${role} <span>→</span></button></article>`).join("")}</div></section>
          <section class="feature-strip" id="features"><div><span class="eyebrow">One connected institution</span><h2>Less searching.<br>More learning.</h2></div><div class="feature-point"><span>${icons.book}</span><b>Learn together</b><p>Access registered courses and study materials shared by faculty.</p></div><div class="feature-point"><span>${icons.help}</span><b>Get support</b><p>Ask the StudentCare assistant or find the right institutional resource.</p></div><div class="feature-point"><span>${icons.users}</span><b>Stay in sync</b><p>Keep students, faculty, and administrators connected.</p></div></section>
        </main><footer class="landing-footer">${authBrand()}<span>Supporting every step of your learning.</span><span>© 2026 StudentCare</span></footer>
      </div>`;
    }
    function renderLogin() {
      const roleNames = { student: "Student", faculty: "Faculty", admin: "Admin" };
      return `<div class="auth-page auth-form-page"><header class="auth-form-header">${authBrand()}<button class="hero-link" data-auth-screen="landing">← Back to home</button></header><main class="auth-layout">
        <section class="auth-aside"><span class="hero-pill"><span></span> WELCOME BACK</span><h1>Your studies<br>are waiting.</h1><p>Sign in to pick up where you left off and stay connected to your educational institution.</p><div class="auth-aside-points"><span>${icons.book}<b>All your learning resources</b></span><span>${icons.calendar}<b>Your classes and deadlines</b></span><span>${icons.chat}<b>Support when you need it</b></span></div><div class="auth-aside-decoration">✦</div></section>
        <section class="auth-form-card"><div class="auth-card-heading"><div class="auth-card-icon">${icons.logo}</div><span class="eyebrow">STUDENTCARE PORTAL</span><h2>Sign in to your account</h2><p>Choose your portal to continue.</p></div><div class="role-tabs" role="tablist" aria-label="Choose a portal">${Object.entries(roleNames).map(([role, label]) => `<button role="tab" aria-selected="${state.loginRole === role}" class="${state.loginRole === role ? "active" : ""}" data-login-role="${role}">${label}</button>`).join("")}</div><form id="login-form"><div class="form-field"><label for="login-email">${state.loginRole === "student" ? "Student email" : state.loginRole === "faculty" ? "Faculty email" : "Admin email"}</label><input id="login-email" name="email" type="email" placeholder="${state.loginRole === "student" ? "your-email@example.com" : state.loginRole === "faculty" ? "name@faculty.edu" : "admin@institution.edu"}" autocomplete="username" required></div><div class="form-field"><div class="password-label"><label for="login-password">${state.loginRole === "student" ? "Student ID" : "Password"}</label>${state.loginRole === "student" ? "" : '<a href="#" data-action="forgot-password">Forgot password?</a>'}</div><input id="login-password" name="password" type="${state.loginRole === "student" ? "text" : "password"}" placeholder="${state.loginRole === "student" ? "Enter your registered student ID" : "Enter your password"}" autocomplete="${state.loginRole === "student" ? "off" : "current-password"}" ${state.loginRole === "student" ? "" : "minlength=\"6\""} required></div><p class="auth-error" id="auth-error" role="alert"></p><button class="primary-button auth-submit" type="submit">Sign in to ${roleNames[state.loginRole]} portal <span>→</span></button></form><div class="demo-note">${icons.help}<span><b>Frontend preview</b> Sign-in is a UI demo and is not connected to your institution’s authentication service.</span></div>${state.loginRole === "student" ? '<p class="auth-switch">New students must be registered by the institution administrator.</p>' : '<p class="auth-switch">Need access? <button data-action="contact-admin">Contact your institution administrator</button></p>'}</section>
      </main><footer class="auth-simple-footer">© 2026 StudentCare . Your institution, connected</footer></div>`;
    }
    function bindAuthEvents() {
      document.querySelectorAll("[data-auth-screen]").forEach(button => button.addEventListener("click", event => {
        event.preventDefault();
        state.screen = button.dataset.authScreen;
        if (button.dataset.role) state.loginRole = button.dataset.role;
        renderAuth();
      }));
      document.querySelectorAll("[data-login-role]").forEach(button => button.addEventListener("click", () => {
        state.loginRole = button.dataset.loginRole;
        renderAuth();
      }));
      const loginForm = document.getElementById("login-form");
      if (loginForm) loginForm.addEventListener("submit", event => {
        event.preventDefault();
        const data = new FormData(loginForm);
        const email = String(data.get("email")).trim();
        const registered = state.loginRole === "student" ? state.students.find(user => user.email.toLowerCase() === email.toLowerCase()) : null;
        const faculty = state.loginRole === "faculty" ? state.faculties.find(user => user.email.toLowerCase() === email.toLowerCase()) : null;
        if (state.loginRole === "student" && !registered) {
          document.getElementById("auth-error").textContent = "No student profile is registered for this email. Please contact your administrator.";
          return;
        }
        if (state.loginRole === "student" && String(data.get("password")).trim().toLowerCase() !== registered.id.trim().toLowerCase()) {
          document.getElementById("auth-error").textContent = "The student ID does not match this registered email.";
          return;
        }
        if (state.loginRole === "faculty" && (!faculty || String(data.get("password")) !== faculty.password)) {
          document.getElementById("auth-error").textContent = "The faculty email or password is incorrect. Please contact your administrator if you need access.";
          return;
        }
        state.role = state.loginRole;
        if (faculty) {
          const { password, ...facultyProfile } = faculty;
          state.authUser = facultyProfile;
        } else {
          state.authUser = registered || { name: email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, char => char.toUpperCase()), email };
        }
        state.authenticated = true;
        state.screen = "portal";
        state.page = "Overview";
        renderShell();
      });
      document.querySelector('[data-action="forgot-password"]')?.addEventListener("click", event => {
        event.preventDefault();
        document.getElementById("auth-error").textContent = "Password reset is not connected in this frontend preview. Please contact your institution administrator.";
      });
      document.querySelector('[data-action="contact-admin"]')?.addEventListener("click", () => {
        document.getElementById("auth-error").textContent = "Please contact your institution administrator to request portal access.";
      });
    }

    function currentUser() {
      if (state.authUser) return { ...state.authUser, initials: initials(state.authUser.name) };
      const label = state.role === "admin" ? "Administrator" : state.role === "faculty" ? "Faculty member" : "Student";
      return { name: label, initials: initials(label) };
    }
    function navItems() {
      if (state.role === "faculty") return [
        ["Overview", "home"], ["Students", "users"], ["Assignments", "clipboard"], ["Study materials", "book"], ["My courses", "calendar"], ["Support", "help"]
      ];
      if (state.role === "admin") return [
        ["Overview", "home"], ["Courses", "book"], ["Students", "users"], ["Faculty", "users"]
      ];
      return [
        ["Overview", "home"], ["My courses", "calendar"], ["Assignments", "clipboard"], ["Study materials", "book"], ["Course reviews", "chart"], ["Support", "help"]
      ];
    }
    function initials(name) {
      return name.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
    }
    function esc(value) {
      return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
    }
    function materialIcon(kind) {
      const klass = kind === "slides" ? "slides" : kind === "notes" ? "notes" : kind === "link" ? "link-file" : "";
      return `<span class="file-icon ${klass}">${icons.file}</span>`;
    }
    function currentUserNotifications() {
      return state.notifications.filter(notification =>
        notification.recipientRole === state.role &&
        (state.role === "student"
          ? String(notification.recipientId) === String(state.authUser && state.authUser.id)
          : state.role !== "faculty" || !notification.recipientId || String(notification.recipientId) === String(state.authUser && state.authUser.id))
      );
    }
    function renderNotificationCenter() {
      const notifications = currentUserNotifications();
      const unreadCount = notifications.filter(notification => !notification.read).length;
      const entries = notifications.length
        ? notifications.slice(0, 20).map(notification => `<button class="notification-entry ${notification.read ? "" : "unread"}" data-action="open-notification" data-notification-id="${esc(notification.id)}"><span>${esc(notification.message)}</span><time>${esc(new Date(notification.createdAt).toLocaleString())}</time></button>`).join("")
        : '<div class="notification-empty">You’re all caught up. New assignment and upload updates will appear here.</div>';
      return `<div class="notification-menu"><button class="icon-button notification-button" data-action="toggle-notifications" aria-label="Notifications${unreadCount ? `, ${unreadCount} unread` : ""}" aria-expanded="${state.notificationsOpen}">${icons.bell}${unreadCount ? `<span class="notification-count">${unreadCount > 99 ? "99+" : unreadCount}</span>` : ""}</button>${state.notificationsOpen ? `<section class="notification-panel" aria-label="Notifications"><div class="notification-panel-head"><div><strong>Notifications</strong><span>${unreadCount} unread</span></div>${unreadCount ? '<button data-action="mark-notifications-read">Mark all read</button>' : ""}</div><div class="notification-list">${entries}</div></section>` : ""}</div>`;
    }
    function saveNotifications() {
      localStorage.setItem("studentcare-notifications", JSON.stringify(state.notifications));
    }
    function addNotifications(notifications) {
      state.notifications.unshift(...notifications.map(notification => ({
        ...notification,
        id: `notification-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        createdAt: new Date().toISOString(),
        read: false
      })));
      saveNotifications();
    }
    function addNotification(recipientRole, recipientId, message, page) {
      addNotifications([{ recipientRole, recipientId, message, page }]);
    }
    function isForCurrentUser(notification) {
      return notification && notification.recipientRole === state.role &&
        (state.role !== "student" || String(notification.recipientId) === String(state.authUser && state.authUser.id));
    }
    function renderShell() {
      if (!state.authenticated) {
        renderAuth();
        return;
      }
      const user = currentUser();
      const nav = navItems().map(([label, icon]) => `<button class="nav-item ${state.page === label ? "active" : ""}" data-page="${label}">${icons[icon]}<span>${label}</span></button>`).join("");
      document.getElementById("app").innerHTML = `
        <div class="app">
          <aside class="sidebar">
            <div class="brand"><div class="brand-mark">${icons.logo}</div><div class="brand-name">Student<span>Care</span></div></div>
            <p class="nav-label">Workspace</p>
            <nav class="nav-list" aria-label="Main navigation">${nav}</nav>
            <div class="sidebar-bottom">
              <div class="help-card"><div class="help-icon">${icons.help}</div><strong>Need a hand?</strong><p>Your StudentCare assistant is here to help you.</p><button data-action="chat">Chat with us →</button></div>
              <div class="profile-mini"><div class="avatar">${user.initials}</div><div class="profile-copy"><strong>${esc(user.name)}</strong><span>${state.role}</span></div></div>
            </div>
          </aside>
          <main class="main">
            <header class="topbar">
              <div class="breadcrumb">Institution portal <span style="padding:0 6px;color:#c3c4cf">/</span> <strong>${esc(state.page)}</strong></div>
              <div class="top-actions">
                ${renderNotificationCenter()}
                <div class="top-user"><div class="avatar">${user.initials}</div><div class="top-user-copy"><strong>${esc(user.name)}</strong><span>${state.role}</span></div></div>
                <button class="secondary-button sign-out-button" data-action="sign-out">Sign out</button>
              </div>
            </header>
            <section class="content" id="page-content">${renderPage()}</section>
          </main>
          ${state.chatOpen ? renderChat() : ""}
          <button class="chat-launcher" data-action="chat">${icons.chat}<span>Ask StudentCare</span></button>
        </div>`;
      bindShellEvents();
    }
    function heading(title, subtitle, action = "") {
      return `<div class="page-heading"><div><div class="eyebrow">${state.role} portal</div><h1>${title}</h1><p class="subheading">${subtitle}</p></div>${action}</div>`;
    }
    function stat(value, label, icon, color = "") {
      return `<article class="card stat-card"><div class="stat-icon ${color}">${icons[icon]}</div><div><span class="stat-value">${value}</span><span class="stat-label">${label}</span></div></article>`;
    }
    function materialRows(items, allowDelete = state.role === "faculty") {
      if (!items.length) return '<div class="empty-state">No study materials have been uploaded for this course yet.</div>';
      return items.map(item => `<div class="material-row">${materialIcon(item.kind)}<div class="material-info"><strong>${esc(item.title)}</strong><span>${esc(item.course)} · ${esc(item.date)}</span></div><span class="material-tag">${esc(item.type)}</span><button class="material-action" data-action="download" data-title="${esc(item.title)}" data-url="${esc(item.url || "")}" data-filename="${esc(item.filename || "")}" aria-label="Download ${esc(item.title)}">${icons.download}</button>${allowDelete ? `<button class="material-action delete-action" data-action="delete-material" data-index="${state.materials.indexOf(item)}" aria-label="Delete ${esc(item.title)}">${icons.trash}</button>` : ""}</div>`).join("");
    }
    function overviewStudent() {
      const student = state.authUser || {};
      const courseMaterials = state.materials.filter(item => !student.course || item.course === student.course);
      return `${heading(`Welcome, ${esc(currentUser().name)} 👋`, "Your study resources and registered course will appear here.")}
        <div class="grid stats-grid">${stat(student.course ? "01" : "00", "Registered courses", "book")}${stat(String(courseMaterials.length).padStart(2, "0"), "Available study materials", "file", "green")}</div>
        <div class="grid dashboard-grid">
          <section class="card section-card"><div class="section-head"><div><h2>My course</h2><p>Your institution-registered course</p></div></div>${student.course ? `<div class="course-card"><span class="stat-icon">${icons.book}</span><div><strong>${esc(student.course)}</strong><span>Registered by your institution administrator</span></div></div>` : '<div class="empty-state">No course has been assigned to your profile yet. Please contact your administrator.</div>'}</section>
          <section class="card section-card"><div class="section-head"><div><h2>Study materials</h2><p>Notes shared by your faculty</p><button class="text-button" data-page="Study materials">Browse materials →</button></div></div><div class="materials-list">${materialRows(courseMaterials.slice(0, 4))}</div></section>
        </div>`;
    }
    function overviewFaculty() {
      const course = state.authUser && state.authUser.course;
      const students = state.students.filter(student => student.course === course);
      const materials = state.materials.filter(material => material.course === course);
      const subject = state.authUser && state.authUser.subject;
      return `${heading("Faculty workspace", course ? `Subject: ${esc(subject || course)} · Your course: ${esc(course)}. Manage resources and students for this course.` : "No course has been assigned to your account.", `<button class="primary-button" data-action="upload" ${course ? "" : "disabled"}>${icons.upload} Upload material</button>`)}
        <div class="grid stats-grid">${stat(course ? "01" : "00", "Assigned course", "book")}${stat(String(students.length).padStart(2, "0"), "Your students", "users", "green")}${stat(String(materials.length).padStart(2, "0"), "Shared materials", "file", "blue")}</div>
        <section class="card section-card"><div class="section-head"><div><h2>Recently shared materials</h2><p>Resources for ${esc(course || "your assigned course")}</p></div><button class="text-button" data-page="Study materials">View all →</button></div><div class="materials-list">${materialRows(materials.slice(0, 4))}</div></section>`;
    }
    function overviewAdmin() {
      const actions = `<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="secondary-button" data-action="register-student" ${state.courses.length ? "" : "disabled"}>${icons.plus} Register student</button><button class="secondary-button" data-action="add-faculty" ${state.courses.length ? "" : "disabled"}>${icons.plus} Add faculty</button>${state.courses.length < 6 ? `<button class="primary-button" data-action="add-course">${icons.plus} Add course</button>` : ""}</div>`;
      return `${heading("Administration overview", "Manage institution courses, register students, and add faculty accounts.", actions)}
        <div class="grid stats-grid">${stat(`${state.courses.length} / 6`, "Courses in catalog", "book")}${stat(String(state.students.length).padStart(2, "0"), "Registered students", "users", "green")}${stat(String(state.faculties.length).padStart(2, "0"), "Faculty accounts", "users", "blue")}</div>
        <div class="grid dashboard-grid">
          <section class="card section-card"><div class="section-head"><div><h2>Courses</h2><p>Add up to six courses from your approved list.</p></div><button class="text-button" data-page="Courses">Manage courses →</button></div>${courseList(state.courses.slice(0, 4))}</section>
          <section class="card section-card"><div class="section-head"><div><h2>Students</h2><p>Student records entered by your admin team.</p></div><button class="text-button" data-page="Students">View students →</button></div>${studentTable(state.students.slice(0, 4))}</section>
          <section class="card section-card"><div class="section-head"><div><h2>Faculty</h2><p>Faculty assigned to institution courses.</p></div><button class="text-button" data-page="Faculty">Manage faculty →</button></div>${facultyTable(state.faculties.slice(0, 4))}</section>
        </div>`;
    }
    function overview() {
      return state.role === "student" ? overviewStudent() : state.role === "faculty" ? overviewFaculty() : overviewAdmin();
    }
    function materialsPage() {
      const uploadAction = state.role === "faculty" ? `<button class="primary-button" data-action="upload">${icons.upload} Upload material</button>` : "";
      const studentCourse = state.role === "student" && state.authUser ? state.authUser.course : null;
      const facultyCourse = state.role === "faculty" && state.authUser ? state.authUser.course : null;
      const visibleMaterials = state.role === "student" || state.role === "faculty"
        ? state.materials.filter(item => item.course === (studentCourse || facultyCourse))
        : state.materials;
      return `${heading("Study materials", state.role === "faculty" ? "Share and organize course resources for your students." : "All your course notes and learning resources, in one place.", uploadAction)}
        <section class="card section-card">
          <div class="toolbar"><div class="search-box">${icons.search}<input id="material-search" type="search" placeholder="Search materials or courses..." aria-label="Search materials"></div><select id="material-filter" class="filter-select" aria-label="Filter by resource type"><option value="all">All resources</option><option value="PDF">PDFs</option><option value="Slides">Slides</option><option value="Notes">Notes</option><option value="Link">Links</option></select></div>
          <div class="materials-list" id="materials-results">${materialRows(visibleMaterials)}</div>
        </section>`;
    }
    function studentTable(items, full = true) {
      if (!items.length) return '<div class="empty-state">No students registered yet. Add each student from the admin portal.</div>';
      return `<div class="table-wrap"><table><thead><tr><th>Student</th><th>Student ID</th><th>Course</th><th>Email</th><th>Start date</th><th>End date</th>${state.role === "admin" ? "<th>Actions</th>" : ""}</tr></thead><tbody>${items.map(student => {
        const index = state.students.indexOf(student);
        const actions = state.role === "admin" ? `<td><div class="student-row-actions"><button class="secondary-button" data-action="edit-student" data-index="${index}">Edit</button><button class="secondary-button delete-student-button" data-action="delete-student" data-index="${index}">Delete</button></div></td>` : "";
        return `<tr><td><div class="table-title">${esc(student.name)}</div></td><td>${esc(student.id)}</td><td>${esc(student.course || "Unassigned")}</td><td>${esc(student.email)}</td><td>${esc(student.startDate || "Not set")}</td><td>${esc(student.endDate || "Not set")}</td>${actions}</tr>`;
      }).join("")}</tbody></table></div>`;
    }
    function facultyTable(items) {
      if (!items.length) return '<div class="empty-state">No faculty accounts yet. Add a faculty member and assign a course.</div>';
      return `<div class="table-wrap"><table><thead><tr><th>Faculty</th><th>Subject</th><th>Assigned course</th><th>Email</th><th>Actions</th></tr></thead><tbody>${items.map(faculty => {
        const index = state.faculties.indexOf(faculty);
        return `<tr><td><div class="table-title">${esc(faculty.name)}</div></td><td>${esc(faculty.subject || faculty.course)}</td><td>${esc(faculty.course)}</td><td>${esc(faculty.email)}</td><td><div class="student-row-actions"><button class="secondary-button delete-student-button" data-action="delete-faculty" data-index="${index}">Remove</button></div></td></tr>`;
      }).join("")}</tbody></table></div>`;
    }
    function facultyPage() {
      const availableCourses = state.courses.some(course => !state.faculties.some(faculty => faculty.course === course));
      return `${heading("Faculty accounts", "Add faculty accounts and assign each person to one institution course.", `<button class="primary-button" data-action="add-faculty" ${availableCourses ? "" : "disabled"}>${icons.plus} Add faculty</button>`)}
        <section class="card section-card">${facultyTable(state.faculties)}</section>`;
    }
    function studentsPage() {
      return `${heading("Student registrations", "Register students one at a time and assign each to a course.", `<button class="primary-button" data-action="register-student" ${state.courses.length ? "" : "disabled"}>${icons.plus} Register student</button>`)}
        <section class="card section-card"><div class="toolbar"><div class="search-box">${icons.search}<input id="student-search" type="search" placeholder="Search name, ID, course, or email..." aria-label="Search students"></div></div><div id="student-results">${studentTable(state.students)}</div></section>`;
    }
    function facultyStudentsPage() {
      const course = state.authUser && state.authUser.course;
      const courseCards = course ? [course].map(course => {
        const students = state.students.filter(student => student.course === course);
        const rows = students.length
          ? `<div class="table-wrap"><table><thead><tr><th>Student</th><th>Student ID</th><th>Student email</th><th>Start date</th><th>End date</th></tr></thead><tbody>${students.map(student => `<tr><td>${esc(student.name)}</td><td>${esc(student.id)}</td><td>${esc(student.email)}</td><td>${esc(student.startDate || "Not set")}</td><td>${esc(student.endDate || "Not set")}</td></tr>`).join("")}</tbody></table></div>`
          : '<div class="empty-state">No students are registered in this course yet.</div>';
        return `<section class="card section-card"><div class="section-head"><div><h2>${esc(course)}</h2><p>${students.length} registered student${students.length === 1 ? "" : "s"}</p></div></div>${rows}</section>`;
      }).join("") : "";
      return `${heading("My students", "View students registered in your assigned course.")}${courseCards || '<section class="card section-card"><div class="empty-state">The administrator has not assigned a course to your account yet.</div></section>'}`;
    }
    function assignmentCard(assignment, isFaculty) {
      const submissions = state.submissions.filter(submission => submission.assignmentId === assignment.id);
      const dueDate = assignment.dueDate ? new Date(`${assignment.dueDate}T00:00:00`).toLocaleDateString() : "No due date";
      if (isFaculty) {
        const assignedStudent = assignment.studentId
          ? `${assignment.studentName || "Student"} (${assignment.studentId})`
          : "All students in course (existing assignment)";
        return `<article class="card assignment-card"><div class="assignment-card-top"><span class="stat-icon">${icons.clipboard}</span><span class="material-tag">${esc(assignment.course)}</span></div><h3>${esc(assignment.title)}</h3><p>${esc(assignment.instructions || "No additional instructions.")}</p><div class="assignment-meta"><span>Assigned to ${esc(assignedStudent)}</span><span>Due ${esc(dueDate)}</span><span>${submissions.length} submission${submissions.length === 1 ? "" : "s"}</span></div><button class="secondary-button" data-action="review-submissions" data-assignment-id="${esc(assignment.id)}">Review & mark submissions</button></article>`;
      }
      const student = state.authUser || {};
      const submission = submissions.find(item => item.studentId === student.id);
      return `<article class="card assignment-card"><div class="assignment-card-top"><span class="stat-icon orange">${icons.clipboard}</span><span class="material-tag">${esc(assignment.course)}</span></div><h3>${esc(assignment.title)}</h3><p>${esc(assignment.instructions || "No additional instructions.")}</p><div class="assignment-meta"><span>Due ${esc(dueDate)}</span>${submission ? `<span class="status ${submission.grade === null || submission.grade === undefined ? "pending" : ""}">${submission.grade === null || submission.grade === undefined ? "Submitted" : `Marked: ${submission.grade}%`}</span>` : '<span class="status pending">Not submitted</span>'}</div>${submission && submission.feedback ? `<p class="assignment-feedback"><strong>Faculty feedback:</strong> ${esc(submission.feedback)}</p>` : ""}<button class="primary-button" data-action="submit-assignment" data-assignment-id="${esc(assignment.id)}">${submission ? "Update submission" : "Upload assignment"}</button></article>`;
    }
    function assignmentsPage() {
      if (state.role === "faculty") {
        const course = state.authUser && state.authUser.course;
        const hasStudents = state.students.some(student => student.course === course);
        const assignments = state.assignments.filter(assignment => assignment.course === course);
        return `${heading("Assignments", "Assign work to your students, then review and mark their submissions.", `<button class="primary-button" data-action="create-assignment" ${hasStudents ? "" : "disabled"}>${icons.plus} Create assignment</button>`)}${assignments.length ? `<div class="grid department-grid">${assignments.map(assignment => assignmentCard(assignment, true)).join("")}</div>` : '<section class="card section-card"><div class="empty-state">No assignments have been created for your course yet.</div></section>'}`;
      }
      const course = state.authUser && state.authUser.course;
      const assignments = state.assignments.filter(assignment =>
        assignment.studentId
          ? String(assignment.studentId) === String(state.authUser.id)
          : assignment.course === course
      );
      return `${heading("My assignments", "View assignments assigned to you, upload your work, and check your marks.")}${assignments.length ? `<div class="grid department-grid">${assignments.map(assignment => assignmentCard(assignment, false)).join("")}</div>` : '<section class="card section-card"><div class="empty-state">There are no assignments assigned to you yet.</div></section>'}`;
    }
    function courseReviewsPage() {
      const student = state.authUser || {};
      const course = student.course;
      if (!course) return `${heading("Course reviews", "Share feedback about your course.")}<section class="card section-card"><div class="empty-state">A course must be assigned to your student profile before you can leave a review.</div></section>`;
      const ownReview = state.reviews.find(review => review.course === course && review.studentId === student.id);
      const reviews = state.reviews.filter(review => review.course === course);
      return `${heading("Course reviews", `Share feedback about ${course}.`)}
        <div class="grid dashboard-grid"><section class="card section-card"><div class="section-head"><div><h2>Review ${esc(course)}</h2><p>Your feedback helps improve the course.</p></div></div><form id="course-review-form" data-course="${esc(course)}"><div class="form-field"><label for="review-rating">Your rating</label><select id="review-rating" name="rating" required><option value="" disabled ${ownReview ? "" : "selected"}>Choose a rating</option>${[5, 4, 3, 2, 1].map(rating => `<option value="${rating}" ${ownReview && ownReview.rating === rating ? "selected" : ""}>${rating} / 5</option>`).join("")}</select></div><div class="form-field"><label for="review-comment">Your review</label><textarea id="review-comment" name="comment" maxlength="800" placeholder="What is working well? What could be improved?" required>${ownReview ? esc(ownReview.comment) : ""}</textarea></div><button class="primary-button" type="submit">${ownReview ? "Update review" : "Submit review"}</button></form></section><section class="card section-card"><div class="section-head"><div><h2>Student feedback</h2><p>${reviews.length} review${reviews.length === 1 ? "" : "s"} for this course</p></div></div>${reviews.length ? reviews.map(review => `<article class="course-review"><div><strong>${esc(review.studentName)}</strong><span>${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)} · ${esc(review.date)}</span></div><p>${esc(review.comment)}</p></article>`).join("") : '<div class="empty-state">No reviews yet. You can be the first to share feedback.</div>'}</section></div>`;
    }
    function courseList(courses) {
      if (!courses.length) {
        const message = state.role === "admin"
          ? "No courses added yet. Add courses one at a time from the approved list."
          : state.role === "student"
            ? "No course has been assigned to your profile yet. Please contact your administrator."
            : "The administrator has not assigned a course to your faculty account.";
        return `<section class="card section-card"><div class="empty-state">${message}</div></section>`;
      }
      return `<div class="grid department-grid">${courses.map(course => {
        const count = state.students.filter(student => student.course === course).length;
        return `<article class="card department-card"><div class="department-top"><div class="department-symbol">${icons.book}</div><span class="material-tag">Course</span></div><h3>${esc(course)}</h3><p>Institution course</p><div class="department-count"><strong>${count}</strong> registered students</div></article>`;
      }).join("")}</div>`;
    }
    function coursesPage() {
      if (state.role === "admin") {
        return `${heading("Courses", `Add up to six courses. ${state.courses.length} of 6 added.`, state.courses.length < 6 ? `<button class="primary-button" data-action="add-course">${icons.plus} Add course</button>` : "")}${courseList(state.courses)}`;
      }
      const courses = state.role === "student" || state.role === "faculty"
        ? [state.authUser && state.authUser.course].filter(Boolean)
        : state.courses;
      return `${heading("My courses", state.role === "student" ? "Your institution-registered course." : "Your assigned course.")}${courseList(courses)}`;
    }
    function supportPage() {
      const headingTitle = state.role === "admin" ? "Support requests" : "Student support";
      return `${heading(headingTitle, "Find help with institution services, classes, and your account.")}<div class="grid dashboard-grid"><section class="card section-card"><div class="section-head"><div><h2>How can we help?</h2><p>Choose a topic or talk to the StudentCare assistant.</p></div></div><div class="quick-card"><button class="quick-link" data-action="chat"><span class="stat-icon">${icons.chat}</span><span><strong>Chat with StudentCare</strong><span>Get quick answers, any time</span></span><span class="chevron">›</span></button>      <button class="quick-link" data-action="help-topic" data-topic="Academic support"><span class="stat-icon blue">${icons.book}</span><span><strong>Academic support</strong><span>Courses and study materials</span></span><span class="chevron">›</span></button><button class="quick-link" data-action="help-topic" data-topic="Institution services"><span class="stat-icon green">${icons.building}</span><span><strong>Institution services</strong><span>Library and student services</span></span><span class="chevron">›</span></button><button class="quick-link" data-action="help-topic" data-topic="Account and enrollment"><span class="stat-icon orange">${icons.users}</span><span><strong>Account & enrollment</strong><span>Profile and course registration</span></span><span class="chevron">›</span></button></div></section><section class="card section-card"><div class="section-head"><div><h2>Popular questions</h2></div></div><div class="announcement"><div class="announcement-marker"></div><div><strong>Where can I find study materials?</strong><p>Open Study materials to view files shared for your registered course.</p></div></div><div class="announcement"><div class="announcement-marker" style="background:#e2a04d"></div><div><strong>How do I get course access?</strong><p>Contact the administrator to register you for an institution course.</p></div></div><div class="announcement"><div class="announcement-marker" style="background:#51aa87"></div><div><strong>Need help with your account?</strong><p>Contact your institution’s student support office.</p></div></div></section></div>`;
    }
    function renderPage() {
      if (state.page === "Overview") return overview();
      if (state.page === "Study materials") return materialsPage();
      if (state.page === "Courses" || state.page === "My courses") return coursesPage();
      if (state.page === "Students") return state.role === "admin" ? studentsPage() : facultyStudentsPage();
      if (state.page === "Faculty" && state.role === "admin") return facultyPage();
      if (state.page === "Assignments") return assignmentsPage();
      if (state.page === "Course reviews") return courseReviewsPage();
      if (state.page === "Support") return supportPage();
      return overview();
    }
    function bindShellEvents() {
      document.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click", () => {
        state.page = button.dataset.page;
        renderShell();
      }));
      document.querySelectorAll('[data-action="chat"]').forEach(button => button.addEventListener("click", () => {
        state.chatOpen = !state.chatOpen;
        renderShell();
        if (state.chatOpen) document.getElementById("chat-input").focus();
      }));
      document.querySelector('[data-action="sign-out"]').addEventListener("click", () => {
        state.authenticated = false;
        state.authUser = null;
        state.chatOpen = false;
        state.notificationsOpen = false;
        state.screen = "landing";
        renderShell();
      });
      document.querySelector('[data-action="toggle-notifications"]').addEventListener("click", () => {
        state.notificationsOpen = !state.notificationsOpen;
        renderShell();
      });
      document.querySelectorAll('[data-action="open-notification"]').forEach(button => button.addEventListener("click", () => {
        const notification = state.notifications.find(item => item.id === button.dataset.notificationId);
        if (!isForCurrentUser(notification)) return;
        notification.read = true;
        saveNotifications();
        if (navItems().some(([label]) => label === notification.page)) state.page = notification.page;
        state.notificationsOpen = false;
        renderShell();
      }));
      const markNotificationsRead = document.querySelector('[data-action="mark-notifications-read"]');
      if (markNotificationsRead) markNotificationsRead.addEventListener("click", () => {
        currentUserNotifications().forEach(notification => { notification.read = true; });
        saveNotifications();
        renderShell();
      });
      document.querySelectorAll('[data-action="upload"]').forEach(button => button.addEventListener("click", openUploadModal));
      document.querySelectorAll('[data-action="add-course"]').forEach(button => button.addEventListener("click", openCourseModal));
      document.querySelectorAll('[data-action="register-student"]').forEach(button => button.addEventListener("click", openStudentRegistrationModal));
      document.querySelectorAll('[data-action="add-faculty"]').forEach(button => button.addEventListener("click", openFacultyRegistrationModal));
      bindAssignmentActions();
      const reviewForm = document.getElementById("course-review-form");
      if (reviewForm) reviewForm.addEventListener("submit", saveCourseReview);
      bindStudentActions();
      bindFacultyActions();
      bindDownloads();
      bindDeleteActions();
      document.querySelectorAll('[data-action="help-topic"]').forEach(button => button.addEventListener("click", () => {
        state.chatOpen = true;
        renderShell();
        document.getElementById("chat-input").value = `I need help with ${button.dataset.topic.toLowerCase()}`;
        document.getElementById("chat-form").requestSubmit();
      }));
      bindSearch();
      if (state.chatOpen) bindChat();
    }
    function bindSearch() {
      const materialSearch = document.getElementById("material-search");
      if (materialSearch) {
        const filter = document.getElementById("material-filter");
        const update = () => {
          const query = materialSearch.value.trim().toLowerCase();
          const type = filter.value;
          const scopedCourse = (state.role === "student" || state.role === "faculty") && state.authUser ? state.authUser.course : null;
          const available = state.role === "student" || state.role === "faculty"
            ? state.materials.filter(item => item.course === scopedCourse)
            : state.materials;
          const results = available.filter(item => `${item.title} ${item.course} ${item.type}`.toLowerCase().includes(query) && (type === "all" || item.type === type));
          document.getElementById("materials-results").innerHTML = materialRows(results);
          bindDownloads();
          bindDeleteActions();
        };
        materialSearch.addEventListener("input", update);
        filter.addEventListener("change", update);
      }
      const studentSearch = document.getElementById("student-search");
      if (studentSearch) {
        const update = () => {
          const query = studentSearch.value.trim().toLowerCase();
          const results = state.students.filter(student => `${student.name} ${student.id} ${student.course} ${student.email}`.toLowerCase().includes(query));
          document.getElementById("student-results").innerHTML = studentTable(results);
          bindStudentActions();
        };
        studentSearch.addEventListener("input", update);
      }
    }
    function bindDownloads() {
      document.querySelectorAll('[data-action="download"]').forEach(button => button.addEventListener("click", () => {
        if (!button.dataset.url) {
          showToast("No file is attached to this material yet.");
          return;
        }
        const link = document.createElement("a");
        link.href = button.dataset.url;
        link.download = button.dataset.filename || button.dataset.title;
        link.click();
        showToast(`Downloading “${button.dataset.title}”.`);
      }));
    }
    function bindDeleteActions() {
      document.querySelectorAll('[data-action="delete-material"]').forEach(button => button.addEventListener("click", () => {
        const index = Number(button.dataset.index);
        const material = state.materials[index];
        if (!material) return;
        if (!window.confirm(`Delete “${material.title}” from ${material.course}? Students will no longer be able to access it.`)) return;
        if (material.url) URL.revokeObjectURL(material.url);
        state.materials.splice(index, 1);
        renderShell();
        showToast("Study material deleted.");
      }));
    }
    function bindStudentActions() {
      document.querySelectorAll('[data-action="edit-student"]').forEach(button => button.addEventListener("click", () => openStudentEditModal(Number(button.dataset.index))));
      document.querySelectorAll('[data-action="delete-student"]').forEach(button => button.addEventListener("click", () => deleteStudent(Number(button.dataset.index))));
    }
    function bindFacultyActions() {
      document.querySelectorAll('[data-action="delete-faculty"]').forEach(button => button.addEventListener("click", () => {
        const index = Number(button.dataset.index);
        const faculty = state.faculties[index];
        if (!faculty || !window.confirm(`Remove faculty account for ${faculty.name}?`)) return;
        state.faculties.splice(index, 1);
        localStorage.setItem("studentcare-faculties", JSON.stringify(state.faculties));
        renderShell();
        showToast("Faculty account removed.");
      }));
    }
    function bindAssignmentActions() {
      document.querySelectorAll('[data-action="create-assignment"]').forEach(button => button.addEventListener("click", openAssignmentModal));
      document.querySelectorAll('[data-action="review-submissions"]').forEach(button => button.addEventListener("click", () => openSubmissionReview(button.dataset.assignmentId)));
      document.querySelectorAll('[data-action="submit-assignment"]').forEach(button => button.addEventListener("click", () => openSubmissionModal(button.dataset.assignmentId)));
    }
    function deleteStudent(index) {
      const student = state.students[index];
      if (!student) return;
      if (!window.confirm(`Delete the student record for ${student.name}? This cannot be undone.`)) return;
      state.students.splice(index, 1);
      localStorage.setItem("studentcare-students", JSON.stringify(state.students));
      renderShell();
      showToast("Student record deleted.");
    }
    function openUploadModal() {
      const course = state.authUser && state.authUser.course;
      if (!course) {
        showToast("The administrator must assign you a course before you can upload materials.");
        return;
      }
      document.getElementById("overlay-root").innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">Upload study material</h2><p>Share a resource with students in your course.</p></div><button class="close-button" data-close-modal aria-label="Close">×</button></div><form id="upload-form"><div class="form-field"><label for="material-title">Material title</label><input id="material-title" name="title" placeholder="Enter a material title" required maxlength="90"></div><div class="form-field"><label for="material-course">Course</label><input id="material-course" value="${esc(course)}" disabled><input name="course" type="hidden" value="${esc(course)}"></div><div class="form-field"><label for="material-type">Resource type</label><select id="material-type" name="type"><option>PDF</option><option>Slides</option><option>Notes</option><option>Link</option></select></div><div class="form-field"><label for="material-file">Choose a file</label><input id="material-file" name="file" type="file" accept=".pdf,.ppt,.pptx,.doc,.docx,.txt" required></div><div class="form-actions"><button type="button" class="secondary-button" data-close-modal>Cancel</button><button class="primary-button" type="submit">Share material</button></div></form></section></div>`;
      bindModalClose();
      document.getElementById("upload-form").addEventListener("submit", event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const type = data.get("type");
        const file = data.get("file");
        const fileName = file.name;
        const title = String(data.get("title")).trim();
        const course = String(data.get("course"));
        state.materials.unshift({
          title,
          course,
          type,
          date: "Just now",
          filename: fileName,
          url: URL.createObjectURL(file),
          kind: type === "Slides" ? "slides" : type === "Notes" ? "notes" : type === "Link" ? "link" : "pdf"
        });
        const recipients = state.students.filter(student => student.course === course);
        addNotifications(recipients.map(student => ({
          recipientRole: "student",
          recipientId: student.id,
          message: `New study material "${title}" is available for ${course}.`,
          page: "Study materials"
        })));
        document.getElementById("overlay-root").innerHTML = "";
        renderShell();
        showToast(`“${fileName}” is now available in the materials list.`);
      });
      document.getElementById("material-title").focus();
    }
    function openFacultyRegistrationModal() {
      const availableCourses = state.courses.filter(course => !state.faculties.some(faculty => faculty.course === course));
      if (!availableCourses.length) {
        showToast("Add an available course before registering another faculty member.");
        return;
      }
      const options = availableCourses.map(course => `<option value="${esc(course)}">${esc(course)}</option>`).join("");
      document.getElementById("overlay-root").innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">Add a faculty member</h2><p>Create a faculty sign-in and assign one course.</p></div><button class="close-button" data-close-modal aria-label="Close">×</button></div><form id="faculty-registration-form"><div class="form-field"><label for="faculty-name">Faculty name</label><input id="faculty-name" name="name" required maxlength="70"></div><div class="form-field"><label for="faculty-subject">Subject</label><input id="faculty-subject" name="subject" required maxlength="70" placeholder="e.g. Mathematics"></div><div class="form-field"><label for="faculty-course">Assigned course</label><select id="faculty-course" name="course" required>${options}</select></div><div class="form-field"><label for="faculty-email">Email address</label><input id="faculty-email" name="email" type="email" required maxlength="100" autocomplete="username"></div><div class="form-field"><label for="faculty-password">Password</label><input id="faculty-password" name="password" type="password" required minlength="6" autocomplete="new-password"></div><p class="auth-switch">Demo only: faculty accounts are saved in this browser. Use server-side authentication before production.</p><p class="auth-error" id="faculty-registration-error" role="alert"></p><div class="form-actions"><button type="button" class="secondary-button" data-close-modal>Cancel</button><button class="primary-button" type="submit">Add faculty</button></div></form></section></div>`;
      bindModalClose();
      document.getElementById("faculty-registration-form").addEventListener("submit", event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const faculty = {
          id: `faculty-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: String(data.get("name")).trim(),
          course: String(data.get("course")),
          subject: String(data.get("subject")).trim(),
          email: String(data.get("email")).trim().toLowerCase(),
          password: String(data.get("password"))
        };
        const duplicateEmail = state.faculties.some(existing => existing.email.toLowerCase() === faculty.email);
        const courseTaken = state.faculties.some(existing => existing.course === faculty.course);
        if (!faculty.name || !faculty.subject || duplicateEmail || courseTaken) {
          document.getElementById("faculty-registration-error").textContent = !faculty.name || !faculty.subject
            ? "Enter the faculty member’s name and subject."
            : duplicateEmail
              ? "A faculty account already uses this email."
              : "This course is already assigned to another faculty member.";
          return;
        }
        state.faculties.push(faculty);
        localStorage.setItem("studentcare-faculties", JSON.stringify(state.faculties));
        document.getElementById("overlay-root").innerHTML = "";
        state.page = "Faculty";
        renderShell();
        showToast(`${faculty.name} added as faculty for ${faculty.course}.`);
      });
      document.getElementById("faculty-name").focus();
    }
    function openCourseModal() {
      if (state.courses.length >= 6) {
        showToast("The course catalog is limited to six courses.");
        return;
      }
      const availableOptions = courseOptions.filter(course => !state.courses.includes(course));
      if (!availableOptions.length) {
        showToast("There are no other courses available in the approved list.");
        return;
      }
      const options = availableOptions.map(course => `<option value="${esc(course)}">${esc(course)}</option>`).join("");
      document.getElementById("overlay-root").innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">Add an institution course</h2><p>Select one course from the approved list. You can add up to six.</p></div><button class="close-button" data-close-modal aria-label="Close">×</button></div><form id="course-form"><div class="form-field"><label for="course-name">Course</label><select id="course-name" name="course" required>${options}</select></div><div class="form-actions"><button type="button" class="secondary-button" data-close-modal>Cancel</button><button class="primary-button" type="submit">Add course</button></div></form></section></div>`;
      bindModalClose();
      document.getElementById("course-form").addEventListener("submit", event => {
        event.preventDefault();
        const course = new FormData(event.currentTarget).get("course");
        if (state.courses.length >= 6 || state.courses.includes(course)) {
          showToast("This course is already added or the six-course limit has been reached.");
          return;
        }
        state.courses.push(course);
        localStorage.setItem("studentcare-courses", JSON.stringify(state.courses));
        state.page = "Courses";
        document.getElementById("overlay-root").innerHTML = "";
        renderShell();
        showToast(`${course} added to the course catalog.`);
      });
      document.getElementById("course-name").focus();
    }
    function openStudentRegistrationModal() {
      if (!state.courses.length) {
        showToast("Add at least one course before registering students.");
        return;
      }
      const options = state.courses.map(course => `<option value="${esc(course)}">${esc(course)}</option>`).join("");
      document.getElementById("overlay-root").innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">Register a student</h2><p>Enter one student and assign a course.</p></div><button class="close-button" data-close-modal aria-label="Close">×</button></div><form id="student-registration-form"><div class="form-field"><label for="student-name">Full name</label><input id="student-name" name="name" required maxlength="70"></div><div class="form-field"><label for="student-id">Student ID</label><input id="student-id" name="id" required maxlength="24"></div><div class="form-field"><label for="student-email">Student email</label><input id="student-email" name="email" type="email" required maxlength="100"></div><div class="form-field"><label for="student-course">Course</label><select id="student-course" name="course" required>${options}</select></div><div class="form-field"><label for="student-start-date">Start date (optional)</label><input id="student-start-date" name="startDate" type="date"></div><div class="form-field"><label for="student-end-date">End date (optional)</label><input id="student-end-date" name="endDate" type="date"></div><p class="auth-error" id="registration-error" role="alert"></p><div class="form-actions"><button type="button" class="secondary-button" data-close-modal>Cancel</button><button class="primary-button" type="submit">Register student</button></div></form></section></div>`;
      bindModalClose();
      document.getElementById("student-registration-form").addEventListener("submit", event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const student = {
          name: String(data.get("name")).trim(),
          id: String(data.get("id")).trim(),
          email: String(data.get("email")).trim().toLowerCase(),
          course: String(data.get("course")),
          startDate: String(data.get("startDate") || ""),
          endDate: String(data.get("endDate") || "")
        };
        if (student.startDate && student.endDate && student.startDate > student.endDate) {
          document.getElementById("registration-error").textContent = "The end date must be on or after the start date.";
          return;
        }
        const duplicate = state.students.some(existing => existing.id.toLowerCase() === student.id.toLowerCase() || existing.email.toLowerCase() === student.email);
        if (duplicate) {
          document.getElementById("registration-error").textContent = "A student with that ID or email is already registered.";
          return;
        }
        state.students.push(student);
        localStorage.setItem("studentcare-students", JSON.stringify(state.students));
        document.getElementById("overlay-root").innerHTML = "";
        state.page = "Students";
        renderShell();
        showToast(`${student.name} registered successfully.`);
      });
      document.getElementById("student-name").focus();
    }
    function openStudentEditModal(index) {
      const student = state.students[index];
      if (!student) return;
      const courseOptionsHtml = [
        `<option value="" ${student.course ? "" : "selected"}>Unassigned</option>`,
        ...state.courses.map(course => `<option value="${esc(course)}" ${student.course === course ? "selected" : ""}>${esc(course)}</option>`)
      ].join("");
      document.getElementById("overlay-root").innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">Edit student record</h2><p>Update this student’s details and course.</p></div><button class="close-button" data-close-modal aria-label="Close">×</button></div><form id="student-edit-form"><div class="form-field"><label for="edit-student-name">Full name</label><input id="edit-student-name" name="name" value="${esc(student.name)}" required maxlength="70"></div><div class="form-field"><label for="edit-student-id">Student ID</label><input id="edit-student-id" name="id" value="${esc(student.id)}" required maxlength="24"></div><div class="form-field"><label for="edit-student-email">Student email</label><input id="edit-student-email" name="email" type="email" value="${esc(student.email)}" required maxlength="100"></div><div class="form-field"><label for="edit-student-course">Course</label><select id="edit-student-course" name="course">${courseOptionsHtml}</select></div><div class="form-field"><label for="edit-student-start-date">Start date (optional)</label><input id="edit-student-start-date" name="startDate" type="date" value="${esc(student.startDate || "")}"></div><div class="form-field"><label for="edit-student-end-date">End date (optional)</label><input id="edit-student-end-date" name="endDate" type="date" value="${esc(student.endDate || "")}"></div><p class="auth-error" id="student-edit-error" role="alert"></p><div class="form-actions"><button type="button" class="secondary-button" data-close-modal>Cancel</button><button class="primary-button" type="submit">Save changes</button></div></form></section></div>`;
      bindModalClose();
      document.getElementById("student-edit-form").addEventListener("submit", event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const updatedStudent = {
          ...student,
          name: String(data.get("name")).trim(),
          id: String(data.get("id")).trim(),
          email: String(data.get("email")).trim().toLowerCase(),
          course: String(data.get("course")),
          startDate: String(data.get("startDate") || ""),
          endDate: String(data.get("endDate") || "")
        };
        if (updatedStudent.startDate && updatedStudent.endDate && updatedStudent.startDate > updatedStudent.endDate) {
          document.getElementById("student-edit-error").textContent = "The end date must be on or after the start date.";
          return;
        }
        const duplicate = state.students.some((existing, existingIndex) =>
          existingIndex !== index &&
          (existing.id.toLowerCase() === updatedStudent.id.toLowerCase() || existing.email.toLowerCase() === updatedStudent.email)
        );
        if (duplicate) {
          document.getElementById("student-edit-error").textContent = "Another student already uses that ID or email.";
          return;
        }
        state.students[index] = updatedStudent;
        localStorage.setItem("studentcare-students", JSON.stringify(state.students));
        document.getElementById("overlay-root").innerHTML = "";
        state.page = "Students";
        renderShell();
        showToast("Student record updated.");
      });
      document.getElementById("edit-student-name").focus();
    }
    function openAssignmentModal() {
      const course = state.authUser && state.authUser.course;
      const eligibleStudents = state.students.filter(student => student.course === course);
      if (!eligibleStudents.length) {
        showToast("There are no students registered in your assigned course yet.");
        return;
      }
      const studentOptions = eligibleStudents.map(student => `<option value="${esc(student.id)}">${esc(student.name)} · ${esc(student.id)} · ${esc(student.course)}</option>`).join("");
      document.getElementById("overlay-root").innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">Create assignment</h2><p>Assign this work to one registered student.</p></div><button class="close-button" data-close-modal aria-label="Close">×</button></div><form id="assignment-form"><div class="form-field"><label for="assignment-student">Assign to student</label><select id="assignment-student" name="studentId" required>${studentOptions}</select></div><div class="form-field"><label for="assignment-title">Assignment title</label><input id="assignment-title" name="title" maxlength="100" required></div><div class="form-field"><label for="assignment-instructions">Instructions</label><textarea id="assignment-instructions" name="instructions" maxlength="1200" placeholder="Describe the work this student needs to complete."></textarea></div><div class="form-field"><label for="assignment-due-date">Due date</label><input id="assignment-due-date" name="dueDate" type="date" required></div><div class="form-actions"><button type="button" class="secondary-button" data-close-modal>Cancel</button><button class="primary-button" type="submit">Assign to student</button></div></form></section></div>`;
      bindModalClose();
      document.getElementById("assignment-form").addEventListener("submit", event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const student = eligibleStudents.find(item => String(item.id) === String(data.get("studentId")));
        if (!student) {
          showToast("Select a registered student with an assigned course.");
          return;
        }
        const assignment = {
          id: `assignment-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          studentId: student.id,
          studentName: student.name,
          course: student.course,
          facultyId: state.authUser.id,
          title: String(data.get("title")).trim(),
          instructions: String(data.get("instructions")).trim(),
          dueDate: String(data.get("dueDate")),
          createdAt: new Date().toISOString()
        };
        state.assignments.unshift(assignment);
        localStorage.setItem("studentcare-assignments", JSON.stringify(state.assignments));
        addNotification("student", student.id, `New assignment "${assignment.title}" was assigned to you for ${assignment.course}.`, "Assignments");
        document.getElementById("overlay-root").innerHTML = "";
        renderShell();
        showToast("Assignment created.");
      });
      document.getElementById("assignment-title").focus();
    }
    function openSubmissionModal(assignmentId) {
      const assignment = state.assignments.find(item => item.id === assignmentId);
      if (!assignment || !state.authUser) return;
      if (assignment.studentId && String(assignment.studentId) !== String(state.authUser.id)) return;
      const priorSubmission = state.submissions.find(item => item.assignmentId === assignmentId && item.studentId === state.authUser.id);
      document.getElementById("overlay-root").innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">${priorSubmission ? "Update submission" : "Submit assignment"}</h2><p>${esc(assignment.title)} · ${esc(assignment.course)}</p></div><button class="close-button" data-close-modal aria-label="Close">×</button></div>${priorSubmission ? `<p class="submission-current-file">Current file: <strong>${esc(priorSubmission.filename)}</strong></p>` : ""}<form id="submission-form"><div class="form-field"><label for="submission-file">Choose your completed assignment</label><input id="submission-file" name="file" type="file" required></div><div class="form-actions"><button type="button" class="secondary-button" data-close-modal>Cancel</button><button class="primary-button" type="submit">${priorSubmission ? "Replace submission" : "Upload submission"}</button></div></form></section></div>`;
      bindModalClose();
      document.getElementById("submission-form").addEventListener("submit", event => {
        event.preventDefault();
        const file = new FormData(event.currentTarget).get("file");
        if (!(file instanceof File) || !file.size) {
          showToast("Choose a file before submitting your assignment.");
          return;
        }
        const existingIndex = state.submissions.findIndex(item => item.assignmentId === assignmentId && item.studentId === state.authUser.id);
        if (existingIndex !== -1 && state.submissions[existingIndex].fileUrl) URL.revokeObjectURL(state.submissions[existingIndex].fileUrl);
        const submission = {
          id: existingIndex !== -1 ? state.submissions[existingIndex].id : `submission-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          assignmentId,
          studentId: state.authUser.id,
          studentName: state.authUser.name,
          studentEmail: state.authUser.email,
          filename: file.name,
          submittedAt: new Date().toISOString(),
          fileUrl: URL.createObjectURL(file),
          grade: null,
          feedback: ""
        };
        if (existingIndex !== -1) {
          state.submissions[existingIndex] = submission;
        } else {
          state.submissions.push(submission);
        }
        localStorage.setItem("studentcare-submissions", JSON.stringify(state.submissions.map(({ fileUrl, ...saved }) => saved)));
        addNotification("faculty", assignment.facultyId || null, `${state.authUser.name} submitted "${assignment.title}" for ${assignment.course}.`, "Assignments");
        document.getElementById("overlay-root").innerHTML = "";
        renderShell();
        showToast("Assignment submitted successfully.");
      });
    }
    function openSubmissionReview(assignmentId) {
      const assignment = state.assignments.find(item => item.id === assignmentId);
      if (!assignment || (state.role === "faculty" && assignment.course !== (state.authUser && state.authUser.course))) return;
      const submissions = state.submissions.filter(item => item.assignmentId === assignmentId);
      const submissionContent = submissions.length ? submissions.map(submission => `<article class="submission-review"><div class="submission-student"><strong>${esc(submission.studentName)}</strong><span>${esc(submission.studentEmail)} · Submitted ${new Date(submission.submittedAt).toLocaleString()}</span><span class="submission-file">File: ${esc(submission.filename)}${submission.fileUrl ? ` · <a href="${esc(submission.fileUrl)}" download="${esc(submission.filename)}">Download</a>` : " · File needs to be uploaded again after a page reload."}</span></div><div class="mark-fields"><div class="form-field"><label for="grade-${esc(submission.id)}">Mark (0–100)</label><input id="grade-${esc(submission.id)}" type="number" min="0" max="100" step="1" value="${submission.grade === null || submission.grade === undefined ? "" : esc(submission.grade)}" placeholder="Not marked"></div><div class="form-field"><label for="feedback-${esc(submission.id)}">Feedback</label><textarea id="feedback-${esc(submission.id)}" maxlength="800" placeholder="Feedback for the student">${esc(submission.feedback || "")}</textarea></div><button class="primary-button" data-action="mark-submission" data-submission-id="${esc(submission.id)}">Save mark & feedback</button></div></article>`).join("") : '<div class="empty-state">No students have submitted this assignment yet.</div>';
      document.getElementById("overlay-root").innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><section class="modal modal-wide" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">Review submissions</h2><p>${esc(assignment.title)} · ${esc(assignment.course)}</p></div><button class="close-button" data-close-modal aria-label="Close">×</button></div><div class="submission-list">${submissionContent}</div></section></div>`;
      bindModalClose();
      document.querySelectorAll('[data-action="mark-submission"]').forEach(button => button.addEventListener("click", () => {
        const submission = state.submissions.find(item => item.id === button.dataset.submissionId);
        if (!submission) return;
        const gradeInput = document.getElementById(`grade-${submission.id}`);
        const grade = Number(gradeInput.value);
        if (gradeInput.value.trim() === "" || !Number.isInteger(grade) || grade < 0 || grade > 100) {
          gradeInput.setCustomValidity("Enter a whole-number mark from 0 to 100.");
          gradeInput.reportValidity();
          gradeInput.addEventListener("input", () => gradeInput.setCustomValidity(""), { once: true });
          return;
        }
        submission.grade = grade;
        submission.feedback = document.getElementById(`feedback-${submission.id}`).value.trim();
        localStorage.setItem("studentcare-submissions", JSON.stringify(state.submissions.map(({ fileUrl, ...saved }) => saved)));
        openSubmissionReview(assignmentId);
        showToast("Mark and feedback saved.");
      }));
    }
    function saveCourseReview(event) {
      event.preventDefault();
      if (!state.authUser) return;
      const data = new FormData(event.currentTarget);
      const course = String(data.get("course") || event.currentTarget.dataset.course);
      const studentId = state.authUser.id;
      const review = {
        course,
        studentId,
        studentName: state.authUser.name,
        rating: Number(data.get("rating")),
        comment: String(data.get("comment")).trim(),
        date: new Date().toLocaleDateString()
      };
      if (!Number.isInteger(review.rating) || review.rating < 1 || review.rating > 5 || !review.comment) {
        showToast("Choose a rating and write a review before submitting.");
        return;
      }
      const index = state.reviews.findIndex(item => item.course === course && item.studentId === studentId);
      if (index === -1) state.reviews.unshift(review);
      else state.reviews[index] = review;
      localStorage.setItem("studentcare-reviews", JSON.stringify(state.reviews));
      renderShell();
      showToast(index === -1 ? "Course review submitted." : "Course review updated.");
    }
    function bindModalClose() {
      document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", () => document.getElementById("overlay-root").innerHTML = ""));
      document.getElementById("modal-backdrop").addEventListener("click", event => {
        if (event.target.id === "modal-backdrop") document.getElementById("overlay-root").innerHTML = "";
      });
      document.addEventListener("keydown", handleEscape, { once: true });
    }
    function handleEscape(event) {
      if (event.key === "Escape") document.getElementById("overlay-root").innerHTML = "";
      else if (document.getElementById("overlay-root").innerHTML) document.addEventListener("keydown", handleEscape, { once: true });
    }
    function renderChat() {
      return `<section class="chat-window" aria-label="StudentCare support chatbot"><div class="chat-header"><div class="bot-avatar">${icons.chat}</div><div class="chat-header-copy"><strong>StudentCare Assistant</strong><span>● &nbsp;Here to help</span></div><button class="close-button" data-action="close-chat" aria-label="Close chat">×</button></div><div class="chat-messages" id="chat-messages"><div class="chat-message bot">Hi there! 👋 I’m your StudentCare assistant. Ask me about your course, study materials, student registration, or institution support.</div></div><div class="chat-suggestions"><button data-suggestion="Where can I find my notes?">Find my notes</button><button data-suggestion="How do I contact support?">Contact support</button></div><form class="chat-form" id="chat-form"><input id="chat-input" placeholder="Type your question..." aria-label="Type your question" autocomplete="off" required><button type="submit" aria-label="Send message">${icons.send}</button></form></section>`;
    }
    function bindChat() {
      document.querySelector('[data-action="close-chat"]').addEventListener("click", () => {
        state.chatOpen = false;
        renderShell();
      });
      document.querySelectorAll("[data-suggestion]").forEach(button => button.addEventListener("click", () => {
        document.getElementById("chat-input").value = button.dataset.suggestion;
        document.getElementById("chat-form").requestSubmit();
      }));
      document.getElementById("chat-form").addEventListener("submit", event => {
        event.preventDefault();
        const input = document.getElementById("chat-input");
        const message = input.value.trim();
        if (!message) return;
        addChatMessage(message, "user");
        input.value = "";
        window.setTimeout(() => addChatMessage(chatReply(message), "bot"), 280);
      });
    }
    function addChatMessage(text, kind) {
      const messages = document.getElementById("chat-messages");
      if (!messages) return;
      const message = document.createElement("div");
      message.className = `chat-message ${kind}`;
      message.textContent = text;
      messages.appendChild(message);
      messages.scrollTop = messages.scrollHeight;
    }
    function chatReply(message) {
      const text = message.toLowerCase();
      if (text.includes("note") || text.includes("material") || text.includes("lecture")) return "Open Study materials from the sidebar to browse course notes, slides, and other resources. Use the search box or type filter to find something specific.";
      if (text.includes("course") || text.includes("class") || text.includes("schedule")) return "Your institution-registered course is shown in My courses. Ask the administrator if you need to be registered or assigned a course.";
      if (text.includes("register") || text.includes("enroll") || text.includes("account")) return "Students are registered by the institution administrator. Contact them to create or update your student record.";
      if (text.includes("support") || text.includes("help") || text.includes("contact")) return "I can help with course access and study materials. For account or registration issues, contact your institution's administrator.";
      if (text.includes("hello") || text.includes("hi ") || text === "hi") return "Hello! 😊 What can I help you find today?";
      return "I can help with registered courses, study materials, student registration, or institution support. What would you like to know?";
    }
    function showToast(message) {
      const old = document.querySelector(".toast");
      if (old) old.remove();
      const toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.textContent = message;
      document.body.appendChild(toast);
      window.setTimeout(() => toast.remove(), 3200);
    }

    renderShell();
