import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import './styles/styles.scss';
import App from './containers/App.jsx';
import IntlProviderWrapper from './hoc/IntlProviderWrapper.jsx';
import { store, persistor } from './redux';

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <IntlProviderWrapper>
        <App />
      </IntlProviderWrapper>
    </PersistGate>
  </Provider>
);
