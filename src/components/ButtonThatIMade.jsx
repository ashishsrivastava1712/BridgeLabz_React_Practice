/*
 * Author : Ashish Srivastava
 * Date   : 26/11/2026
 * Module : ButtonThatIMade
 * Logic  : Minimal reusable button component accepting a label and click callback.
 */

function ButtonThatIMade({ label = 'Action', onClick }) {
  // Forwards user click events to the callback supplied by the parent
  return (
    <button type="button" onClick={onClick}>
      {label}
    </button>
  );
}

export default ButtonThatIMade;
