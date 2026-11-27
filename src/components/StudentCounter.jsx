/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : StudentCounter
 * Logic  : Demonstrates reactive state updates using the useState hook with functional updaters.
 */

import { useState } from 'react';

function StudentCounter() {
  const [totalCount, setTotalCount] = useState(0);

  // Functional updater guarantees increment uses the latest queued state
  const handleIncrement = () => {
    setTotalCount((prev) => prev + 1);
  };

  return (
    <section>
      <h2>Student Count: {totalCount}</h2>
      <button type="button" onClick={handleIncrement}>
        Increase Count
      </button>
    </section>
  );
}

export default StudentCounter;
