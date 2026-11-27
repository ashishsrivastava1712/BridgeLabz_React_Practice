/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : Login
 * Logic  : Entry prompt shown when the user is unauthenticated.
 */

function Login({ onLogin }) {
  return (
    <section>
      <h2>Sign In Required</h2>
      <p>Authenticate to open the Student Management dashboard.</p>
      <button type="button" onClick={onLogin}>
        Sign In
      </button>
    </section>
  );
}

export default Login;
