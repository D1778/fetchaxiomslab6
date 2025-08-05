import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


/*
1st-import react library so that you can use jsx syntax like </app>
2nd-import react-dom to render the app into the root element in index.html
2nd-react-dom/client gives access to the new React 18 rendering API (createRoot).
In React, rendering means displaying your React components (like <App />) as real HTML elements inside the web page — usually inside the <div id="root">.
3rd- oads your main component called App, which is the root of your UI.
4th- loads your global css styles.
6th-document.getElementById('root'): Finds the <div id="root"> in index.html.
 createRoot(...): Creates a React root container to start rendering the app.
 render(...): Actually displays the app in the browser.

  <React.StrictMode> is a development tool. It:

Detects unsafe lifecycle methods

Shows warnings for deprecated code

<App /> is your main app component that holds all your pages and UI.
*/