import { combineReducers } from 'redux';
import { createRouterReducerMapObject } from '@lagunovsky/redux-react-router';

import appReducer from './appReducer';
import adminReducer from './adminReducer';
// import userReducer from './userReducer';

import autoMergeLevel2 from 'redux-persist/lib/stateReconciler/autoMergeLevel2';
import storage from 'redux-persist/lib/storage';
import { persistReducer } from 'redux-persist';

const persistCommonConfig = {
  storage,
  stateReconciler: autoMergeLevel2,
};

const adminPersistConfig = {
  ...persistCommonConfig,
  key: 'admin',
  whitelist: ['isLoggedIn', 'adminInfo'],
};

const createRootReducer = (history) =>
  combineReducers({
    ...createRouterReducerMapObject(history), // ✅ thay cho createRouterReducer
    admin: persistReducer(adminPersistConfig, adminReducer),
    app: appReducer,
    // user: userReducer,
  });

export default createRootReducer;
