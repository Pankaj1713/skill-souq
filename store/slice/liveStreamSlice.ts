import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { goLive } from "@/api/instructor/ApiService";
import { isSessionValid } from "@/lib/liveStreamUtils";

// Local storage key for persisting live stream data
const LIVE_STREAM_STORAGE_KEY = 'liveStreamData';

// Types
interface LiveStreamUser {
  _id: string;
  name: string;
  email: string;
}

interface LiveStreamData {
  instructorId: string;
  channelName: string;
  isLive: boolean;
  isScheduled: boolean;
  rtcToken: string;
  appId: string;
  expireAt: string;
  uid: number;
  agoraRole: number;
  expire: boolean;
  notifiedBeforeStart: boolean;
  users: LiveStreamUser[];
  _id: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface LiveStreamResponse {
  message: string;
  data: LiveStreamData;
}

interface LiveStreamState {
  data: LiveStreamData | null;
  loading: boolean;
  error: string | null;
  isLive: boolean;
}

// Helper functions for localStorage
const saveToLocalStorage = (data: LiveStreamData) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(LIVE_STREAM_STORAGE_KEY, JSON.stringify(data));
  }
};

const loadFromLocalStorage = (): LiveStreamData | null => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(LIVE_STREAM_STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (error) {
        console.error('Error parsing stored live stream data:', error);
        localStorage.removeItem(LIVE_STREAM_STORAGE_KEY);
      }
    }
  }
  return null;
};

const clearLocalStorage = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(LIVE_STREAM_STORAGE_KEY);
  }
};

// Check if token is expired (using utility function)
const isTokenExpired = (expireAt: string): boolean => {
  return !isSessionValid(expireAt);
};

// Initialize state with data from localStorage
const getInitialState = (): LiveStreamState => {
  const storedData = loadFromLocalStorage();
  
  if (storedData && !isTokenExpired(storedData.expireAt)) {
    return {
      data: storedData,
      loading: false,
      error: null,
      isLive: storedData.isLive,
    };
  }
  
  // Clear expired data
  if (storedData) {
    clearLocalStorage();
  }
  
  return {
    data: null,
    loading: false,
    error: null,
    isLive: false,
  };
};

const initialState: LiveStreamState = getInitialState();

// Async thunk for going live
export const goLiveAsync = createAsyncThunk(
  'liveStream/goLive',
  async (params: { channelName: string; expireTime: number }, { rejectWithValue }) => {
    try {
      const response = await goLive(params);
      return response.data as LiveStreamResponse;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to go live');
    }
  }
);

const liveStreamSlice = createSlice({
  name: 'liveStream',
  initialState,
  reducers: {
    clearLiveStreamData: (state) => {
      state.data = null;
      state.isLive = false;
      state.error = null;
      // Don't clear localStorage - keep liveStreamData for restoration
      // clearLocalStorage();
    },
    setLiveStatus: (state, action) => {
      state.isLive = action.payload;
      if (state.data) {
        state.data.isLive = action.payload;
        saveToLocalStorage(state.data);
      }
    },
    updateViewerCount: (state, action) => {
      if (state.data) {
        // Update viewer count logic here if needed
        saveToLocalStorage(state.data);
      }
    },
    restoreLiveStreamData: (state) => {
      const storedData = loadFromLocalStorage();
      if (storedData && !isTokenExpired(storedData.expireAt)) {
        state.data = storedData;
        state.isLive = storedData.isLive;
        state.error = null;
        console.log('✅ Live stream session restored from localStorage');
      } else if (storedData) {
        // Don't clear expired data from localStorage - keep it for reference
        // clearLocalStorage();
        state.data = null;
        state.isLive = false;
        console.log('ℹ️ Expired live stream session found, but keeping data in localStorage');
      } else {
        console.log('ℹ️ No live stream session found in localStorage');
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(goLiveAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(goLiveAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.isLive = action.payload.data.isLive;
        state.error = null;
        // Save to localStorage for persistence
        saveToLocalStorage(action.payload.data);
      })
      .addCase(goLiveAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.isLive = false;
      });
  },
});

export const {
  clearLiveStreamData,
  setLiveStatus,
  updateViewerCount,
  restoreLiveStreamData,
} = liveStreamSlice.actions;

export default liveStreamSlice.reducer;
