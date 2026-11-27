/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : ErrorMessage
 * Logic  : Renders a structured error fallback panel when data retrieval fails.
 */

function ErrorMessage({ message }) {
  return (
    <div role="alert">
      <h2>Something Went Wrong</h2>
      <p>{message || 'An unexpected error occurred.'}</p>
    </div>
  );
}

export default ErrorMessage;
