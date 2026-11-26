/*
 * Author : Ashish Srivastava
 * Date   : 26/11/2026
 * Module : LifecycleDemo
 * Logic  : Demonstrates mount and unmount lifecycle behavior using the useEffect hook.
 */

import { useEffect } from 'react';

function LifecycleDemo() {
  useEffect(() => {
    // Runs once when the component is mounted into the DOM
    console.log('LifecycleDemo mounted');

    // Cleanup runs before unmounting (and during StrictMode dev verification)
    return () => {
      console.log('LifecycleDemo unmounted');
    };
  }, []);

  return (
    <section>
      <h2>Component Lifecycle Check</h2>
      <p>Inspect the browser developer console to view mount and cleanup logs.</p>
    </section>
  );
}

export default LifecycleDemo;
