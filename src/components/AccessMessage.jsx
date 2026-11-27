/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : AccessMessage
 * Logic  : Renders role-specific authorization notice or returns null when inactive.
 */

function AccessMessage({ isAuthorized, role = 'guest' }) {
  if (!isAuthorized) {
    return <p>Access restricted. Please sign in with a valid account.</p>;
  }

  return <p>Signed in with active role: {role}</p>;
}

export default AccessMessage;
