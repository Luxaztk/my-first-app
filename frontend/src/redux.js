import { thunk as thunkMiddleware } from 'redux-thunk';
import { createBrowserHistory } from 'history';
import { configureStore } from '@reduxjs/toolkit';
import { persistStore } from 'redux-persist';
import { createStateSyncMiddleware } from 'redux-state-sync';
import { createRouterMiddleware } from '@lagunovsky/redux-react-router';

import createRootReducer from './store/reducers/rootReducer';
import actionTypes from './store/actions/actionTypes';

// ENV check
const environment = import.meta.env.MODE || 'development';
const isDevelopment = environment === 'development';

// ✅ History (dùng trong ReduxRouter)
export const history = createBrowserHistory({
  basename: import.meta.env.VITE_ROUTER_BASE_NAME || '',
});

// Redux state sync config
const reduxStateSyncConfig = {
  whitelist: [actionTypes.APP_START_UP_COMPLETE],
};

// Middlewares
const middleware = [createRouterMiddleware(history), createStateSyncMiddleware(reduxStateSyncConfig)];

// Root reducer
const rootReducer = createRootReducer(history);

// Store
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // cần tắt check vì dùng redux-persist
    }).concat(middleware),
  devTools: isDevelopment,
});

// Persistor
export const persistor = persistStore(store);

// Export dispatch tiện dùng
export const dispatch = store.dispatch;
