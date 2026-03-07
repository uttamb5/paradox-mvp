/**
 * PARADOX Auth Helper
 * Uses localStorage to store/read/clear session and user registry.
 * Import this on every protected page via:
 *   <script src="../login/auth.js"></script>
 */

const PARADOX_SESSION_KEY = 'paradox_session';
const PARADOX_USERS_KEY = 'paradox_users';

// ─── User Registry ───────────────────────────────────────────────────────────

/**
 * Register a new user. Stores in the users registry.
 * @param {{ firstName, lastName, email, password, role, org }} user
 * @returns {{ ok: boolean, error?: string }}
 */
function paradoxRegisterUser(user) {
    try {
        const raw = localStorage.getItem(PARADOX_USERS_KEY);
        const users = raw ? JSON.parse(raw) : [];
        const exists = users.some(u => u.email.toLowerCase() === user.email.toLowerCase());
        if (exists) {
            return { ok: false, error: 'An account with this email already exists.' };
        }
        users.push({
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email.toLowerCase(),
            password: user.password,   // plain-text; no backend = no bcrypt
            role: user.role || 'analyst',
            org: user.org || 'FIBRA MX'
        });
        localStorage.setItem(PARADOX_USERS_KEY, JSON.stringify(users));
        return { ok: true };
    } catch (e) {
        return { ok: false, error: 'Could not save account. Please try again.' };
    }
}

/**
 * Find a user by email + password.
 * @returns user object (without password) or null if not found / wrong password
 */
function paradoxFindUser(email, password) {
    try {
        const raw = localStorage.getItem(PARADOX_USERS_KEY);
        if (!raw) return null;
        const users = JSON.parse(raw);
        const user = users.find(
            u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );
        if (!user) return null;
        const { password: _pw, ...safeUser } = user;
        return safeUser;
    } catch (e) {
        return null;
    }
}

/** Save a user session */
function paradoxSaveSession(user) {
    // user = { firstName, lastName, email, role, org }
    localStorage.setItem(PARADOX_SESSION_KEY, JSON.stringify(user));
}

/** Read the current session (returns null if not logged in) */
function paradoxGetSession() {
    try {
        const raw = localStorage.getItem(PARADOX_SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

/** Clear session (logout) */
function paradoxClearSession() {
    localStorage.removeItem(PARADOX_SESSION_KEY);
}

/**
 * Auth Guard — call this at the TOP of every protected page.
 * If no session exists, redirects to login.
 * loginPath: relative path to login.html from the calling page.
 */
function paradoxRequireAuth(loginPath) {
    const session = paradoxGetSession();
    if (!session) {
        window.location.replace(loginPath);
        return null;
    }
    return session;
}

/**
 * Logout — clears session and redirects to login.
 * loginPath: relative path to login.html from the calling page.
 */
function paradoxLogout(loginPath) {
    paradoxClearSession();
    window.location.href = loginPath;
}

/**
 * Populate user profile UI elements on a protected page.
 * Looks for elements with:
 *   id="user-display-name"   → header button name
 *   id="user-display-role"   → header button role/subtitle
 *   id="user-menu-name"      → dropdown menu full name
 *   id="user-menu-email"     → dropdown menu email
 *   id="user-avatar-initials"→ avatar initials (if no photo)
 */
function paradoxPopulateProfile(session) {
    const fullName = `${session.firstName} ${session.lastName}`.trim() || session.email;
    const role = session.role
        ? session.role.charAt(0).toUpperCase() + session.role.slice(1)
        : 'Analyst';

    const setEl = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    };

    setEl('user-display-name', fullName);
    setEl('user-display-role', `${session.org || 'FIBRA'} · ${role}`);
    setEl('user-menu-name', fullName);
    setEl('user-menu-email', session.email || '');
    setEl('user-avatar-initials', getInitials(fullName));
}

/** Get initials from a name string */
function getInitials(name) {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || '??';
}
