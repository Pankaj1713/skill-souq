import { combineReducers } from '@reduxjs/toolkit';
import exampleReducer from './slice/exampleSlice';
import authReducer from './slice/authSlice';
import chatHandlerReducer from './slice/chat.slice';
import profileReducer from './slice/profileSlice';

const rootReducer = combineReducers({
  example: exampleReducer,
  auth : authReducer,
  chatHandler: chatHandlerReducer,
  profile: profileReducer,
});

export default rootReducer;