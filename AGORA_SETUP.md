# Agora Live Streaming Setup

This document explains how to set up Agora live streaming for the instructor live streaming feature.

## Prerequisites

1. Create an Agora account at [https://console.agora.io/](https://console.agora.io/)
2. Create a new project and get your App ID
3. Install the required dependencies (already done)

## Environment Variables

Add the following environment variables to your `.env.local` file:

```bash
# Agora Configuration
NEXT_PUBLIC_AGORA_APP_ID=your-agora-app-id-here

# Optional: Token server URL for generating dynamic tokens
# If not provided, the app will work without token (for testing only)
NEXT_PUBLIC_AGORA_TOKEN_SERVER_URL=https://your-token-server.com
```

## Getting Your Agora App ID

1. Go to [Agora Console](https://console.agora.io/)
2. Sign up or log in to your account
3. Create a new project
4. Copy the App ID from your project dashboard
5. Add it to your environment variables

## Features Implemented

### For Instructors (Host Role)
- Start/stop live streaming
- Toggle camera on/off
- Toggle microphone on/off
- Switch between front/back camera
- End live stream
- Real-time video and audio streaming

### For Students (Audience Role)
- Join live stream as audience
- View instructor's video
- Listen to instructor's audio
- Chat functionality (existing)

## Components Structure

- `AgoraVideoPlayer`: Main video component that handles the live streaming
- `VideoControls`: Control buttons for video/audio management
- `useAgoraLive`: Custom hook for Agora functionality
- `agoraConfig.ts`: Configuration file for Agora settings

## Usage

The instructor live streaming page now uses Agora instead of YouTube. The video player will:

1. Automatically join the channel when the component mounts
2. Allow the instructor to start streaming with video and audio
3. Provide controls to manage the stream
4. Handle connection states and errors

## Testing

For testing purposes, you can use the App ID without a token. However, for production use, you should implement a token server for security.

## Troubleshooting

1. **Connection Issues**: Check your internet connection and Agora App ID
2. **Camera/Microphone Access**: Ensure browser permissions are granted
3. **Token Errors**: For production, implement proper token generation
4. **SDK Errors**: Check the browser console for detailed error messages

## Security Notes

- Never expose your Agora App Secret in client-side code
- Implement token-based authentication for production
- Use HTTPS for all live streaming functionality
- Consider implementing user authentication before allowing streaming
