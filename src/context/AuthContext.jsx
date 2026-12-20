/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const ACCOUNTS_KEY = 'nomad.accounts';
const REMEMBERED_SESSION_KEY = 'nomad.auth.remembered';
const TAB_SESSION_KEY = 'nomad.auth.session';
const ATTEMPTS_KEY = 'nomad.auth.attempts';
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000;

function readJson(key, storage) {
  try {
    const value = storage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function bytesToBase64(bytes) {
  let binary = '';
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return window.btoa(binary);
}

function base64ToBytes(value) {
  return Uint8Array.from(window.atob(value), (character) => character.charCodeAt(0));
}

async function deriveKey(password, salt) {
  const encoder = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = await window.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: 150000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256,
  );
  return new Uint8Array(bits);
}

async function hashPassword(password) {
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const hash = await deriveKey(password, salt);
  return { salt: bytesToBase64(salt), hash: bytesToBase64(hash) };
}

async function verifyPassword(password, account) {
  const hash = await deriveKey(password, base64ToBytes(account.salt));
  const expected = base64ToBytes(account.passwordHash);
  let difference = hash.length ^ expected.length;
  const length = Math.max(hash.length, expected.length);
  for (let index = 0; index < length; index += 1) {
    difference |= (hash[index] || 0) ^ (expected[index] || 0);
  }
  return difference === 0;
}

function loginAttempts() {
  const attempts = readJson(ATTEMPTS_KEY, window.localStorage);
  if (!attempts || typeof attempts.count !== 'number' || typeof attempts.until !== 'number') {
    return { count: 0, until: 0 };
  }
  return attempts.until <= Date.now() ? { count: 0, until: 0 } : attempts;
}

function saveLoginAttempts(attempts) {
  window.localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const remembered = readJson(REMEMBERED_SESSION_KEY, window.localStorage);
    const tabSession = readJson(TAB_SESSION_KEY, window.sessionStorage);
    return remembered || tabSession || null;
  });

  const register = useCallback(async ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    if (cleanName.length < 2 || cleanName.length > 80) {
      throw new Error('Enter a valid full name.');
    }
    if (password.length < 8 || password.length > 128) {
      throw new Error('Password must contain 8 to 128 characters.');
    }
    if ((readJson(ACCOUNTS_KEY, window.localStorage) || []).some((account) => account.email === normalizedEmail)) {
      throw new Error('An account with this email already exists.');
    }

    const passwordData = await hashPassword(password);
    const account = {
      id: window.crypto.randomUUID(),
      name: cleanName,
      email: normalizedEmail,
      salt: passwordData.salt,
      passwordHash: passwordData.hash,
      createdAt: new Date().toISOString(),
    };
    window.localStorage.setItem(
      ACCOUNTS_KEY,
      JSON.stringify([...(readJson(ACCOUNTS_KEY, window.localStorage) || []), account]),
    );
  }, []);

  const login = useCallback(async ({ email, password, rememberMe }) => {
    if (password.length > 128) {
      throw new Error('The email or password is incorrect.');
    }
    const attempts = loginAttempts();
    if (attempts.until > Date.now()) {
      const minutes = Math.max(1, Math.ceil((attempts.until - Date.now()) / 60000));
      throw new Error(`Too many attempts. Try again in about ${minutes} minute${minutes === 1 ? '' : 's'}.`);
    }
    const account = (readJson(ACCOUNTS_KEY, window.localStorage) || []).find(
      (item) => item.email === email.trim().toLowerCase(),
    );
    if (!account || !(await verifyPassword(password, account))) {
      const count = attempts.count + 1;
      saveLoginAttempts({
        count,
        until: count >= MAX_LOGIN_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0,
      });
      throw new Error('The email or password is incorrect.');
    }

    saveLoginAttempts({ count: 0, until: 0 });
    const session = { id: account.id, name: account.name, email: account.email };
    window.localStorage.removeItem(REMEMBERED_SESSION_KEY);
    window.sessionStorage.removeItem(TAB_SESSION_KEY);
    if (rememberMe) {
      window.localStorage.setItem(REMEMBERED_SESSION_KEY, JSON.stringify(session));
    } else {
      window.sessionStorage.setItem(TAB_SESSION_KEY, JSON.stringify(session));
    }
    setUser(session);
    return session;
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(REMEMBERED_SESSION_KEY);
    window.sessionStorage.removeItem(TAB_SESSION_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, register, login, logout }),
    [user, register, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
