const state = {
    currentPage: 'dashboard',
    isLoggedIn: false,
    user: null,
    authView: 'login' // 'login' or 'register'
};

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = escapeHtml(message);

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function formatDate(dateString) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function renderLogin() {
    const content = document.getElementById('pageContent');
    content.innerHTML = `
        <div class="login-container">
            <div class="login-card">
                <svg class="login-logo" width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M6.5 2H20V22H6.5C5.83696 22 5.20107 21.7366 4.73223 21.2678C4.26339 20.7989 4 20.163 4 19.5V4.5C4 3.83696 4.26339 3.20107 4.73223 2.73223C5.20107 2.26339 5.83696 2 6.5 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <h2 class="login-title">ACT College Library</h2>
                <p class="login-subtitle">Sign in to manage the library</p>
                <form class="login-form" id="loginForm">
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-input" id="loginEmail" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-input" id="loginPassword" required>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 8px;">Sign In</button>
                </form>
                <div style="text-align: center; margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--border-color);">
                    <p style="font-size: 13px; color: var(--text-secondary);">
                        Don't have an account? 
                        <a href="#" id="switchToRegister" style="color: var(--accent); text-decoration: none; font-weight: 600;">Register here</a>
                    </p>
                </div>
            </div>
        </div>
    `;

    // Hide sidebar and top header for non-authenticated users
    document.getElementById('sidebar').style.display = 'none';
    document.querySelector('.top-header').style.display = 'none';
    document.querySelector('.main-content').style.marginLeft = '0';

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        try {
            const result = await authAPI.login({ email, password });
            if (result.success) {
                localStorage.setItem('token', result.data.token);
                localStorage.setItem('user', JSON.stringify(result.data.user));
                showToast('Login successful!', 'success');
                initApp();
            }
        } catch (error) {
            showToast(error.message || 'Login failed', 'error');
        }
    });

    // Add event listener for switch to register
    document.getElementById('switchToRegister').addEventListener('click', (e) => {
        e.preventDefault();
        state.authView = 'register';
        renderRegister();
    });
}

function renderRegister() {
    const content = document.getElementById('pageContent');
    content.innerHTML = `
        <div class="login-container">
            <div class="login-card">
                <svg class="login-logo" width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M6.5 2H20V22H6.5C5.83696 22 5.20107 21.7366 4.73223 21.2678C4.26339 20.7989 4 20.163 4 19.5V4.5C4 3.83696 4.26339 3.20107 4.73223 2.73223C5.20107 2.26339 5.83696 2 6.5 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <h2 class="login-title">Create Account</h2>
                <p class="login-subtitle">Register to access the library system</p>
                <form class="login-form" id="registerForm">
                    <div class="form-group">
                        <label class="form-label">Username</label>
                        <input type="text" class="form-input" id="registerUsername" required minlength="3">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-input" id="registerEmail" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-input" id="registerPassword" required minlength="6">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Confirm Password</label>
                        <input type="password" class="form-input" id="registerConfirmPassword" required minlength="6">
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 8px;">Register</button>
                </form>
                <div style="text-align: center; margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--border-color);">
                    <p style="font-size: 13px; color: var(--text-secondary);">
                        Already have an account? 
                        <a href="#" id="switchToLogin" style="color: var(--accent); text-decoration: none; font-weight: 600;">Sign in here</a>
                    </p>
                </div>
            </div>
        </div>
    `;

    // Hide sidebar and top header for non-authenticated users
    document.getElementById('sidebar').style.display = 'none';
    document.querySelector('.top-header').style.display = 'none';
    document.querySelector('.main-content').style.marginLeft = '0';

    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const username = document.getElementById('registerUsername').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;

        // Client-side validation
        if (username.length < 3) {
            showToast('Username must be at least 3 characters long', 'error');
            return;
        }

        if (password.length < 6) {
            showToast('Password must be at least 6 characters long', 'error');
            return;
        }

        if (password !== confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Please enter a valid email address', 'error');
            return;
        }

        try {
            const result = await authAPI.register({ 
                username, 
                email, 
                password,
                role: 'user' // Default role for security
            });
            
            if (result.success) {
                showToast('Registration successful! Please sign in.', 'success');
                // Switch to login view after successful registration
                setTimeout(() => {
                    state.authView = 'login';
                    renderLogin();
                }, 1500);
            }
        } catch (error) {
            showToast(error.message || 'Registration failed', 'error');
        }
    });

    // Add event listener for switch to login
    document.getElementById('switchToLogin').addEventListener('click', (e) => {
        e.preventDefault();
        state.authView = 'login';
        renderLogin();
    });
}

async function renderDashboard() {
    const content = document.getElementById('pageContent');
    content.innerHTML = `<div class="page-title">Dashboard</div><div class="stats-grid" id="statsGrid"></div>`;

    try {
        let totalBooks = 0, totalMembers = 0, borrowedBooks = 0, overdueBooks = 0, totalFines = 0;

        try {
            const statsResult = await loansAPI.getStats();
            if (statsResult.success && statsResult.data) {
                totalBooks = Number(statsResult.data.totalBooks);
                totalMembers = Number(statsResult.data.totalMembers);
                borrowedBooks = Number(statsResult.data.borrowedBooks);
                overdueBooks = Number(statsResult.data.overdueBooks);
                totalFines = Number(statsResult.data.totalFines);
            }
        } catch (_) {
            const result = await loansAPI.getAll();
            const loans = result.data || [];
            borrowedBooks = loans.filter(l => l.status === 'Borrowed').length;
            overdueBooks = loans.filter(l => l.status === 'Borrowed' && new Date(l.due_date) < new Date()).length;
            totalFines = loans.reduce((sum, l) => sum + (l.fine || 0), 0);
        }

        const stats = [
            { label: 'Total Books', value: String(totalBooks), icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 2H20V22H6.5C5.83696 22 5.20107 21.7366 4.73223 21.2678C4.26339 20.7989 4 20.163 4 19.5V4.5C4 3.83696 4.26339 3.20107 4.73223 2.73223C5.20107 2.26339 5.83696 2 6.5 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
            { label: 'Members', value: String(totalMembers), icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
            { label: 'Borrowed', value: String(borrowedBooks), icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M23 4V10H17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.49 15C19.9828 16.8404 18.8481 18.4202 17.2823 19.4893C15.7165 20.5584 13.8145 21.0519 11.8969 20.8889C9.97929 20.7259 8.17804 19.9161 6.78269 18.5991C5.38734 17.282 4.48351 15.5417 4.22068 13.6501C3.95786 11.7586 4.35207 9.83 5.33922 8.19019C6.32637 6.55039 7.84898 5.29233 9.65655 4.6358C11.4641 3.97928 13.4458 3.95768 15.2675 4.57423C17.0892 5.19078 18.6405 6.41221 19.66 8.04999L23 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
            { label: 'Overdue', value: String(overdueBooks), icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
            { label: 'Total Fines', value: `${totalFines} Birr`, icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 1V23" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' }
        ];

        document.getElementById('statsGrid').innerHTML = stats.map(s => `
            <div class="stat-card">
                <div class="stat-header">
                    <span class="stat-label">${escapeHtml(s.label)}</span>
                    <span class="stat-icon">${s.icon}</span>
                </div>
                <div class="stat-value">${escapeHtml(s.value)}</div>
            </div>
        `).join('');

    } catch (error) {
        showToast('Failed to load dashboard', 'error');
    }
}

async function renderBooks(search) {
    const content = document.getElementById('pageContent');
    content.innerHTML = `
        <h2 class="page-title">Books</h2>
        <div class="table-card">
            <div class="table-header">
                <h3 class="table-title">All Books</h3>
                <button class="btn btn-primary" onclick="showAddBookModal()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 5V19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Add Book
                </button>
            </div>
            <div id="booksTableContainer"></div>
        </div>
    `;

    try {
        const result = await booksAPI.getAll(search || '');
        const books = result.data || [];

        if (books.length === 0) {
            document.getElementById('booksTableContainer').innerHTML = `
                <div class="empty-state"><div class="empty-state-title">No books found</div></div>
            `;
            return;
        }

        document.getElementById('booksTableContainer').innerHTML = `
            <table class="data-table">
                <thead><tr><th>Title</th><th>Author</th><th>Category</th><th>Available</th><th>Actions</th></tr></thead>
                <tbody>${books.map(b => `
                    <tr>
                        <td style="color: var(--text-primary); font-weight: 500;">${escapeHtml(b.title)}</td>
                        <td>${escapeHtml(b.author)}</td>
                        <td>${escapeHtml(b.category || '-')}</td>
                        <td>${b.available_copies}/${b.total_copies}</td>
                        <td>
                            <button class="btn btn-sm btn-secondary" onclick="editBook(${b.id})">Edit</button>
                            <button class="btn btn-sm btn-danger" onclick="deleteBook(${b.id})">Delete</button>
                        </td>
                    </tr>
                `).join('')}</tbody>
            </table>
        `;
    } catch (error) {
        showToast('Failed to load books', 'error');
    }
}

async function renderMembers(search) {
    const content = document.getElementById('pageContent');
    content.innerHTML = `
        <h2 class="page-title">Members</h2>
        <div class="table-card">
            <div class="table-header">
                <h3 class="table-title">All Members</h3>
                <button class="btn btn-primary" onclick="showAddMemberModal()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 5V19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Add Member
                </button>
            </div>
            <div id="membersTableContainer"></div>
        </div>
    `;

    try {
        const result = await membersAPI.getAll(search || '');
        const members = result.data || [];

        if (members.length === 0) {
            document.getElementById('membersTableContainer').innerHTML = `
                <div class="empty-state"><div class="empty-state-title">No members yet.</div></div>
            `;
            return;
        }

        document.getElementById('membersTableContainer').innerHTML = `
            <table class="data-table">
                <thead><tr><th>Name</th><th>Email</th><th>Type</th><th>Actions</th></tr></thead>
                <tbody>${members.map(m => `
                    <tr>
                        <td style="color: var(--text-primary); font-weight: 500;">${escapeHtml(m.full_name)}</td>
                        <td>${escapeHtml(m.email || '-')}</td>
                        <td><span class="badge">${escapeHtml(m.member_type)}</span></td>
                        <td>
                            <button class="btn btn-sm btn-secondary" onclick="editMember(${m.id})">Edit</button>
                            <button class="btn btn-sm btn-danger" onclick="deleteMember(${m.id})">Delete</button>
                        </td>
                    </tr>
                `).join('')}</tbody>
            </table>
        `;
    } catch (error) {
        showToast('Failed to load members', 'error');
    }
}

async function renderLoans() {
    const content = document.getElementById('pageContent');
    content.innerHTML = `
        <h2 class="page-title">Loans</h2>
        <div class="table-card">
            <div class="table-header">
                <h3 class="table-title">All Loans</h3>
                <button class="btn btn-primary" onclick="showBorrowModal()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 5V19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Borrow Book
                </button>
            </div>
            <div id="loansTableContainer"></div>
        </div>
    `;

    try {
        const result = await loansAPI.getAll();
        const loans = result.data || [];

        if (loans.length === 0) {
            document.getElementById('loansTableContainer').innerHTML = `<div class="empty-state">No loans yet.</div>`;
            return;
        }

        document.getElementById('loansTableContainer').innerHTML = `
            <table class="data-table">
                <thead><tr><th>Book</th><th>Member</th><th>Due Date</th><th>Status</th><th>Fine</th><th>Action</th></tr></thead>
                <tbody>${loans.map(l => {
                    const isOverdue = l.status === 'Borrowed' && new Date(l.due_date) < new Date();
                    const fine = isOverdue ? l.fine : 0;
                    return `
                        <tr>
                            <td style="color: var(--text-primary); font-weight: 500;">${escapeHtml(l.book_title)}</td>
                            <td>${escapeHtml(l.member_name)}</td>
                            <td>${formatDate(l.due_date)}</td>
                            <td><span class="badge badge-${l.status === 'Returned' ? 'returned' : isOverdue ? 'overdue' : 'borrowed'}">${isOverdue ? 'Overdue' : escapeHtml(l.status)}</span></td>
                            <td style="color: ${fine > 0 ? 'var(--danger)' : 'var(--text-secondary)'}; font-weight: 600;">${fine > 0 ? fine + ' Birr' : '-'}</td>
                            <td>${l.status === 'Borrowed' ? `<button class="btn btn-sm btn-secondary" onclick="returnBook(${l.id})">Return</button>` : '-'}</td>
                        </tr>
                    `;
                }).join('')}</tbody>
            </table>
        `;
    } catch (error) {
        showToast('Failed to load loans', 'error');
    }
}

async function renderOverdue() {
    const content = document.getElementById('pageContent');
    content.innerHTML = `<h2 class="page-title">Overdue Books & Fines</h2><div id="overdueContent"></div>`;

    try {
        const result = await loansAPI.getOverdue();
        const { overdue, summary } = result.data;

        if (overdue.length === 0) {
            document.getElementById('overdueContent').innerHTML = `
                <div class="empty-state">
                    <svg class="empty-state-icon" width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.76489 14.1003 1.98232 16.07 2.86" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M22 4L12 14.01L9 11.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <div class="empty-state-title">No overdue books!</div>
                    <p>Everyone returned their books on time. Great job!</p>
                </div>
            `;
            return;
        }

        document.getElementById('overdueContent').innerHTML = `
            <div class="stats-grid" style="margin-bottom: 24px;">
                <div class="stat-card">
                    <div class="stat-header">
                        <span class="stat-label">Overdue Books</span>
                        <span class="stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
                    </div>
                    <div class="stat-value">${overdue.length}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-header">
                        <span class="stat-label">Students Affected</span>
                        <span class="stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
                    </div>
                    <div class="stat-value">${summary.length}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-header">
                        <span class="stat-label">Total Fines</span>
                        <span class="stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 1V23" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
                    </div>
                    <div class="stat-value">${summary.reduce((sum, s) => sum + s.totalFine, 0)} Birr</div>
                </div>
            </div>
            <div class="table-card">
                <div class="table-header"><h3 class="table-title">Overdue Books</h3></div>
                <table class="data-table">
                    <thead><tr><th>Book</th><th>Member</th><th>Due Date</th><th>Days Late</th><th>Fine</th></tr></thead>
                    <tbody>${overdue.map(o => `
                        <tr>
                            <td style="color: var(--text-primary); font-weight: 500;">${escapeHtml(o.book_title)}</td>
                            <td>${escapeHtml(o.member_name)}</td>
                            <td>${formatDate(o.due_date)}</td>
                            <td style="color: var(--danger);">${o.days_late} days</td>
                            <td style="color: var(--danger); font-weight: 600;">${o.fine} Birr</td>
                        </tr>
                    `).join('')}</tbody>
                </table>
            </div>
        `;
    } catch (error) {
        showToast('Failed to load overdue data', 'error');
    }
}

async function deleteBook(id) {
    if (!confirm('Are you sure you want to delete this book?')) return;
    try {
        const result = await booksAPI.delete(id);
        showToast(result.message || 'Book deleted', 'success');
        renderBooks();
    } catch (error) {
        if (error.status === 401) { showToast('You must be logged in as admin to delete', 'error'); }
        else { showToast(error.message, 'error'); }
    }
}

async function deleteMember(id) {
    if (!confirm('Are you sure you want to delete this member?')) return;
    try {
        const result = await membersAPI.delete(id);
        showToast(result.message || 'Member deleted', 'success');
        renderMembers();
    } catch (error) {
        if (error.status === 401) { showToast('You must be logged in as admin to delete', 'error'); }
        else { showToast(error.message, 'error'); }
    }
}

async function returnBook(id) {
    try {
        const result = await loansAPI.returnBook(id);
        showToast(result.message || 'Book returned', 'success');
        renderLoans();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

function showAddBookModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header"><h3 class="modal-title">Add New Book</h3><button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button></div>
            <div class="modal-body">
                <div class="form-group"><label class="form-label">Title</label><input class="form-input" id="addBookTitle" required></div>
                <div class="form-group"><label class="form-label">Author</label><input class="form-input" id="addBookAuthor" required></div>
                <div class="form-group"><label class="form-label">ISBN</label><input class="form-input" id="addBookIsbn"></div>
                <div class="form-group"><label class="form-label">Category</label><input class="form-input" id="addBookCategory"></div>
                <div class="form-group"><label class="form-label">Total Copies</label><input type="number" class="form-input" id="addBookCopies" value="1" min="1"></div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-primary" id="confirmAddBook">Add Book</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('confirmAddBook').addEventListener('click', async () => {
        try {
            const book = {
                title: document.getElementById('addBookTitle').value,
                author: document.getElementById('addBookAuthor').value,
                isbn: document.getElementById('addBookIsbn').value,
                category: document.getElementById('addBookCategory').value,
                total_copies: parseInt(document.getElementById('addBookCopies').value)
            };
            const result = await booksAPI.create(book);
            showToast(result.message, 'success');
            modal.remove();
            renderBooks();
        } catch (error) { showToast(error.message, 'error'); }
    });
}

function editBook(id) {
    showToast(`Edit book ${id} — coming soon`, 'warning');
}

function showAddMemberModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header"><h3 class="modal-title">Add New Member</h3><button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button></div>
            <div class="modal-body">
                <div class="form-group"><label class="form-label">Full Name</label><input class="form-input" id="addMemberName" required></div>
                <div class="form-group"><label class="form-label">Email</label><input type="email" class="form-input" id="addMemberEmail"></div>
                <div class="form-group"><label class="form-label">Phone</label><input class="form-input" id="addMemberPhone"></div>
                <div class="form-group"><label class="form-label">Type</label>
                    <select class="form-input" id="addMemberType">
                        <option value="Student">Student</option>
                        <option value="Teacher">Teacher</option>
                        <option value="Staff">Staff</option>
                    </select>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-primary" id="confirmAddMember">Add Member</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('confirmAddMember').addEventListener('click', async () => {
        try {
            const member = {
                full_name: document.getElementById('addMemberName').value,
                email: document.getElementById('addMemberEmail').value,
                phone: document.getElementById('addMemberPhone').value,
                member_type: document.getElementById('addMemberType').value
            };
            const result = await membersAPI.create(member);
            showToast(result.message, 'success');
            modal.remove();
            renderMembers();
        } catch (error) { showToast(error.message, 'error'); }
    });
}

function editMember(id) {
    showToast(`Edit member ${id} — coming soon`, 'warning');
}

function showBorrowModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header"><h3 class="modal-title">Borrow a Book</h3><button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button></div>
            <div class="modal-body">
                <div class="form-group"><label class="form-label">Member ID</label><input class="form-input" id="borrowMemberId" type="number" required></div>
                <div class="form-group"><label class="form-label">Book ID</label><input class="form-input" id="borrowBookId" type="number" required></div>
                <div class="form-group"><label class="form-label">Due Date</label><input class="form-input" id="borrowDueDate" type="date" required></div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-primary" id="confirmBorrow">Borrow</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('confirmBorrow').addEventListener('click', async () => {
        try {
            const loan = {
                member_id: parseInt(document.getElementById('borrowMemberId').value),
                book_id: parseInt(document.getElementById('borrowBookId').value),
                due_date: document.getElementById('borrowDueDate').value
            };
            const result = await loansAPI.create(loan);
            showToast(result.message, 'success');
            modal.remove();
            renderLoans();
        } catch (error) { showToast(error.message, 'error'); }
    });
}

function renderPage() {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    switch (state.currentPage) {
        case 'dashboard': renderDashboard(); break;
        case 'books': renderBooks(); break;
        case 'members': renderMembers(); break;
        case 'loans': renderLoans(); break;
        case 'overdue': renderOverdue(); break;
        default: renderLogin(); break;
    }

    const activeLink = document.querySelector(`.nav-link[data-page="${state.currentPage}"]`);
    if (activeLink) activeLink.classList.add('active');
}

function setupEventListeners() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            state.currentPage = link.dataset.page;
            renderPage();
        });
    });

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            state.isLoggedIn = false;
            state.user = null;
            state.authView = 'login'; // Reset to login view
            window.location.href = '#login';
            initApp();
        });
    }

    const search = document.getElementById('globalSearch');
    if (search) {
        search.addEventListener('input', (e) => {
            const value = e.target.value;
            if (state.currentPage === 'books') {
                renderBooks(value);
            } else if (state.currentPage === 'members') {
                renderMembers(value);
            }
        });
    }

    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const sidebar = document.getElementById('sidebar');
            sidebar.classList.toggle('active');
        });
    }
}

function initApp() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    if (token && user) {
        state.isLoggedIn = true;
        state.user = user;

        // Show sidebar and top header for authenticated users
        document.getElementById('sidebar').style.display = 'flex';
        document.querySelector('.top-header').style.display = 'flex';
        document.querySelector('.main-content').style.marginLeft = '280px';

        const userInfo = document.getElementById('userInfo');
        if (userInfo) {
            userInfo.style.display = 'flex';
            document.getElementById('userName').textContent = user.username;
            document.getElementById('userRole').textContent = user.role;
        }
        document.getElementById('logoutBtn').style.display = 'flex';

        renderPage();
        setupEventListeners();
    } else {
        // User not logged in, show appropriate auth view
        if (state.authView === 'register') {
            renderRegister();
        } else {
            renderLogin();
        }
    }
}

document.addEventListener('DOMContentLoaded', initApp);
