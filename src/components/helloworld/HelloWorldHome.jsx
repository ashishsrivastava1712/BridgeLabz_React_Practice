/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : HelloWorldHome (UC 1 - UC 9)
 * Logic  : Demonstrates JSX one-way data binding, image property binding,
 *          click event navigation, controlled input binding, regex validation
 *          (^[A-Z][a-zA-Z\s]{2,}$), and BridgeLabz themed layout.
 */

import React from 'react';
import brandLogo from '../../assets/img/BL-logo.svg';
import './HelloWorldHome.css';

const BRIDGELABZ_URL = 'https://www.bridgelabz.com/';
const NAME_PATTERN = /^[A-Z][a-zA-Z\s]{2,}$/;

class HelloWorldHome extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      defaultGreeting: 'Hello from BridgeLabz',
      visitorName: '',
      validationError: '',
    };
  }

  // Opens the official BridgeLabz website in a safe new tab on logo click
  handleLogoClick = () => {
    window.open(BRIDGELABZ_URL, '_blank', 'noopener,noreferrer');
  };

  // Updates visitorName state and validates capitalization and minimum length
  handleVisitorNameChange = (event) => {
    const inputText = event.target.value;
    const isValid = inputText === '' || NAME_PATTERN.test(inputText);

    this.setState({
      visitorName: inputText,
      validationError: isValid ? '' : 'Name is Incorrect',
    });
  };

  render() {
    const { defaultGreeting, visitorName, validationError } = this.state;
    const headingText = visitorName
      ? `Hello ${visitorName} from BridgeLabz`
      : defaultGreeting;

    return (
      <div className="bl-viewport">
        <section className="bl-panel">
          <h1>{headingText}</h1>

          <img
            className="bl-brand-logo"
            src={brandLogo}
            onClick={this.handleLogoClick}
            alt="BridgeLabz logo representing tech employability"
            title="Open BridgeLabz homepage"
          />

          <div className="bl-name-field">
            <input
              type="text"
              value={visitorName}
              onChange={this.handleVisitorNameChange}
              placeholder="Enter your name (e.g. Ashish)"
              aria-label="Visitor name"
            />
            {validationError && (
              <span className="error-output">{validationError}</span>
            )}
          </div>

          <p>At BridgeLabz, we are a collaborative community of:</p>
          <ul>
            <li>technologists</li>
            <li>thinkers</li>
            <li>builders</li>
          </ul>

          <p>
            Working together to keep engineering employability practical and accessible
            so technology organizations worldwide gain strong builders and problem solvers.
            Hands-on lab collaboration strengthens both individual mastery and team outcomes.
          </p>

          <p>
            Learn more about our mission at{' '}
            <a href={BRIDGELABZ_URL} target="_blank" rel="noopener noreferrer">
              BridgeLabz
            </a>{' '}
            &mdash; <strong>Employability to all</strong>.
          </p>
        </section>
      </div>
    );
  }
}

export default HelloWorldHome;
