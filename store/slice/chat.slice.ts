import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../store';

interface chatHandlerState {
    selectedConversationDetails:any;
    unseen_count: number;
    conversation_unseen_count: number;
    notifications: number;
}

const initialState: chatHandlerState = {
    selectedConversationDetails: null,
    unseen_count: 0,
    conversation_unseen_count: 0,
    notifications: 0,
};

const chatHandlerSlice = createSlice({
    name: 'chatHandler',
    initialState,
    reducers: {
        selectConversationForChat: (state, action: PayloadAction<any>) => {
            state.selectedConversationDetails = action.payload;
        },
        setUnseenCount: (state, action: PayloadAction<number>) => {
            state.unseen_count = action.payload;
        },
        setConversationUnseenCount: (state, action: PayloadAction<number>) => {
            state.conversation_unseen_count = action.payload;
        },
        setNotifications: (state, action: PayloadAction<number>) => {
            state.notifications = action.payload;
        },
    },
});

export const {
    selectConversationForChat,
    setUnseenCount,
    setConversationUnseenCount,
    setNotifications
  } = chatHandlerSlice.actions;
  export default chatHandlerSlice.reducer;
