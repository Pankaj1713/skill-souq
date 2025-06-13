import { combineReducers } from '@reduxjs/toolkit';
import exampleReducer from './slice/exampleSlice';
import authReducer from './slice/authSlice';

const rootReducer = combineReducers({
  example: exampleReducer,
  auth : authReducer,
});

export default rootReducer;