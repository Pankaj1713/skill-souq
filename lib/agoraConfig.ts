// Agora configuration
export const AGORA_CONFIG = {
  // Replace with your actual Agora App ID
  // Note: The current App ID might be invalid. Please verify it in your Agora Console
  APP_ID: typeof window !== 'undefined' ? (process.env.NEXT_PUBLIC_AGORA_APP_ID || 'aa44592bf92d40acb69025a2d6177e9a') : 'aa44592bf92d40acb69025a2d6177e9a',
  
  // Default channel name - you can make this dynamic
  DEFAULT_CHANNEL: 'skillsouq-live',
  
  // Token server URL for generating tokens (optional for testing)
  TOKEN_SERVER_URL: process.env.NEXT_PUBLIC_AGORA_TOKEN_SERVER_URL || 'http://192.168.1.93:8080',
  
  // Default user role - 'host' for instructor, 'audience' for students
  DEFAULT_ROLE: 'host' as const,
  
  // Video and audio settings
  VIDEO_CONFIG: {
    width: 1280,
    height: 720,
    frameRate: 30,
    bitrate: 2000,
  },
  
  AUDIO_CONFIG: {
    sampleRate: 48000,
    stereo: true,
    bitrate: 128,
  },
};

// Agora client configuration
export const CLIENT_CONFIG = {
  mode: 'live' as const,
  codec: 'vp8' as const,
};

// User roles
export enum UserRole {
  HOST = 'host',
  AUDIENCE = 'audience',
}

// Stream types
export enum StreamType {
  VIDEO = 'video',
  AUDIO = 'audio',
  BOTH = 'both',
}
