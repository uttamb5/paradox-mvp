// src/utils/auth.js
const PARADOX_SESSION_KEY = 'paradox_session';
const PARADOX_USERS_KEY = 'paradox_users';

export const paradoxRegisterUser = (user) => {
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
            password: user.password,
            role: user.role || 'analyst',
            org: user.org || 'FIBRA MX'
        });
        localStorage.setItem(PARADOX_USERS_KEY, JSON.stringify(users));
        return { ok: true };
    } catch (e) {
        return { ok: false, error: 'Could not save account. Please try again.' };
    }
};

export const paradoxFindUser = (email, password) => {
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
};

export const paradoxSaveSession = (user) => {
    localStorage.setItem(PARADOX_SESSION_KEY, JSON.stringify(user));
};

export const paradoxGetSession = () => {
    try {
        const raw = localStorage.getItem(PARADOX_SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
};

export const paradoxClearSession = () => {
    localStorage.removeItem(PARADOX_SESSION_KEY);
};

export const getInitials = (name) => {
    if (!name) return '??';
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || '??';
};
