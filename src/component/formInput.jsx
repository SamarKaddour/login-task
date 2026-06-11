import { useState } from 'react';
import ValidatedInput from './input';


const PATTERNS = {
  // 3–16 chars: letters, numbers, underscore. Must start with a letter.
  username: /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/,

  // standard email
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

  // min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
  password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/,
};

export default function LoginForm() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirm: '',
  });

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  return (
    <div className="login">
      <h2>Create account</h2>

      <ValidatedInput
        label="Username"
        value={form.username}
        onChange={set('username')}
        validate={(v) =>
          !v
            ? 'Username is required'
            : !PATTERNS.username.test(v)
              ? '3–16 chars, start with a letter (letters, numbers, _)'
              : ''
        }
        successMessage="Username available format"
      />

      <ValidatedInput
        label="Email address"
        type="email"
        value={form.email}
        onChange={set('email')}
        validate={(v) =>
          !v
            ? 'Email is required'
            : !PATTERNS.email.test(v)
              ? 'Enter a valid email address'
              : ''
        }
        successMessage="Email looks valid"
      />

      <ValidatedInput
        label="Password"
        type="password"
        value={form.password}
        onChange={set('password')}
        validate={(v) =>
          !v
            ? 'Password is required'
            : !PATTERNS.password.test(v)
              ? '8+ chars with upper, lower, number & symbol'
              : ''
        }
        successMessage="Strong password"
      />

      <ValidatedInput
        label="Confirm password"
        type="password"
        value={form.confirm}
        onChange={set('confirm')}
        validate={(v) =>
          !v
            ? 'Please confirm your password'
            : v !== form.password
              ? 'Passwords do not match'
              : ''
        }
        successMessage="Passwords match"
      />

      <button
        className="login-btn"
        disabled={
          !PATTERNS.username.test(form.username) ||
          !PATTERNS.email.test(form.email) ||
          !PATTERNS.password.test(form.password) ||
          form.confirm !== form.password ||
          !form.confirm
        }
        onClick={() => console.log('Submit:', form)}
      >
       LOGIN
      </button>
    </div>
  );
}
