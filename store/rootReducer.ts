import { combineReducers } from '@reduxjs/toolkit';
import exampleReducer from './slice/exampleSlice';
import authReducer from './slice/authSlice';
import chatHandlerReducer from './slice/chat.slice';
import profileReducer from './slice/profileSlice';
import liveStreamReducer from './slice/liveStreamSlice';

const rootReducer = combineReducers({
  example: exampleReducer,
  auth : authReducer,
  chatHandler: chatHandlerReducer,
  profile: profileReducer,
  liveStream: liveStreamReducer,
});

export default rootReducer;