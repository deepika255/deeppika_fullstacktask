import { useState } from "react";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Sign-in form submitted. Connect an authentication service to log in.");
  }

  return (
    <section className="login-panel" aria-labelledby="login-title">
      <div className="brand-mark" aria-hidden="true">L</div>

      <p className="eyebrow">YOUR WORKSPACE</p>
      <h1 id="login-title">Welcome back</h1>
      <p className="intro">Sign in to continue to your account.</p>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            required
          />
        </div>

        <div className="field">
          <div className="password-heading">
            <label htmlFor="password">Password</label>
            <button
              className="text-button"
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />
        </div>

        <div className="form-options">
          <label className="remember-option">
            <input type="checkbox" name="remember" />
            <span>Remember me</span>
          </label>
          <span className="forgot-note">Forgot password?</span>
        </div>

        <button className="submit-button" type="submit">
          Sign in
        </button>
      </form>

      {message && (
        <p className="form-message" role="status">
          {message}
        </p>
      )}

      <p className="signup-note">
        Don’t have an account? <span>Contact your administrator</span>
      </p>
    </section>
  );
}

export default LoginForm;