
export default function Login() {
  return (
    <section className="login-section">
      <div className="login-card">

        <div className="login-heading">
          <h1>Welcome Back!</h1>
          <p>Login to your Little Lemon account</p>
        </div>

        <form className="login-form">

          <div className="login-field">
            <label htmlFor="login-email">Email Address</label>
            <input
              type="email"
              id="login-email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="login-password">Password</label>
            <input
              type="password"
              id="login-password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="login-button">
            Login
          </button>

        </form>

        <p className="login-signup">
          Don't have an account? <a href="/signup">Sign up</a>
        </p>

      </div>
    </section>
  );
}
