/*
 * Author : Ashish Srivastava
 * Date   : 26/11/2026
 * Module : App (Feature 01 - Getting Started)
 * Logic  : Demonstrates JSX expression interpolation, default imports, non-reactive
 *          local variables vs React state, and mount/unmount lifecycle hooks.
 */

import Header from './components/Header.jsx';
import LifecycleDemo from './components/LifecycleDemo.jsx';

// Note on ES Module imports:
// Default exports can be imported under any local alias (e.g., Header from './components/Header.jsx'),
// whereas named exports must match the exported identifier inside curly braces.
function App() {
  const learnerName = 'Ashish Srivastava';
  const trackTitle = 'ReactJS Development Practice';
  const semester = 4;

  // Regular variable updates stay in memory and do not notify React to re-render the UI;
  // reactive UI updates require the useState hook covered in later modules.
  let clickCount = 0;

  function incrementLocalCounter() {
    clickCount += 1;
    console.log('Updated local clickCount (UI remains unchanged):', clickCount);
  }

  const greetingBanner = <h2>Hello from React and Vite</h2>;

  return (
    <main>
      {greetingBanner}
      <Header />
      <section>
        <h2>Learner Profile</h2>
        <p>Name: {learnerName}</p>
        <p>Track: {trackTitle}</p>
        <p>Term: {semester}</p>
        <p>Local Counter (non-state): {clickCount}</p>
        <p>Welcome to {trackTitle}, {learnerName}.</p>
        <button type="button" onClick={incrementLocalCounter}>
          Increment Counter
        </button>
      </section>
      <LifecycleDemo />
    </main>
  );
}

export default App;
