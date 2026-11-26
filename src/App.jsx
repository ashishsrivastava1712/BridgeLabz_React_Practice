/*
 * Author : Ashish Srivastava
 * Date   : 26/11/2026
 * Module : App (Feature 02 - React Components)
 * Logic  : Assembles Header, WelcomeMessage, StudentDetails, and Footer via component composition.
 */

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StudentDetails from './components/StudentDetails.jsx';
import WelcomeMessage from './components/WelcomeMessage.jsx';

function App() {
  return (
    <div>
      <Header />
      <WelcomeMessage />
      <StudentDetails />
      <Footer />
    </div>
  );
}

export default App;
