import { combineReducers } from '@reduxjs/toolkit';
import exampleReducer from './slice/exampleSlice';
import authReducer from './slice/authSlice';
import chatHandlerReducer from './slice/chat.slice';

const rootReducer = combineReducers({
  example: exampleReducer,
  auth : authReducer,
  chatHandler: chatHandlerReducer,
});

export default rootReducer;