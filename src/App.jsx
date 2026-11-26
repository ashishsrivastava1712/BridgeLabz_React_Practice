/*
 * Author : Ashish Srivastava
 * Date   : 26/11/2026
 * Module : App (Feature 01 - Getting Started)
 * Logic  : Demonstrates JSX expressions, child component rendering, local variable
 *          mutation vs React re-rendering, and useEffect lifecycle logging.
 */

import Header from './components/Header.jsx';
import LifecycleDemo from './components/LifecycleDemo.jsx';

function App() {
  const learnerName = 'Ashish Srivastava';
  const trackTitle = 'ReactJS Development Practice';
  const semester = 4;

  // Plain local variable: incrementing it will not trigger a React UI re-render
  let clickCount = 0;

  function incrementLocalCounter() {
    clickCount += 1;
    console.log('Local clickCount value:', clickCount);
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
