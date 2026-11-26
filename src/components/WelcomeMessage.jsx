/*
 * Author : Ashish Srivastava
 * Date   : 26/11/2026
 * Module : WelcomeMessage
 * Logic  : Class-based React component illustrating ES6 class syntax and render().
 */

import { Component } from 'react';

class WelcomeMessage extends Component {
  render() {
    return (
      <section>
        <h2>Welcome to the Student Dashboard</h2>
        <p>This banner is implemented using a React Class Component.</p>
      </section>
    );
  }
}

export default WelcomeMessage;
