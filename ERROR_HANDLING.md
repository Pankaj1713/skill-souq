# Error Handling System

This project includes a comprehensive error handling system with beautiful error pages that match the design shown in the reference image.

## Components

### 1. ErrorPage Component (`components/common/ErrorPage.tsx`)

The main error page component featuring:
- **Astronaut Illustration**: Custom SVG astronaut with hammer and tool pouch
- **Modern Design**: Clean, centered layout with proper spacing
- **Customizable Content**: Title, message, description, and button options
- **Action Buttons**: Reload, Home, and Back navigation options
- **Responsive Design**: Works on all screen sizes

#### Usage:
```tsx
import { ErrorPage } from "@/components/common";

<ErrorPage
  title="Custom Error Title"
  message="Custom error message"
  description="Additional description"
  showReloadButton={true}
  showHomeButton={true}
  showBackButton={false}
  onReload={() => window.location.reload()}
  onGoHome={() => router.push("/")}
/>
```

### 2. ErrorBoundary Component (`components/common/ErrorBoundary.tsx`)

React Error Boundary for catching JavaScript errors in component trees:
- Catches errors during rendering, lifecycle methods, and constructors
- Provides fallback UI when errors occur
- Logs errors to console for debugging
- Resets error state on retry

#### Usage:
```tsx
import { ErrorBoundary } from "@/components/common";

<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>
```

### 3. Specialized Error Components

#### NetworkError (`components/common/NetworkError.tsx`)
For network connectivity issues:
```tsx
import { NetworkError } from "@/components/common";

<NetworkError onRetry={handleRetry} onGoHome={handleGoHome} />
```

#### ServerError (`components/common/ServerError.tsx`)
For server-side errors (5xx):
```tsx
import { ServerError } from "@/components/common";

<ServerError onRetry={handleRetry} onGoHome={handleGoHome} />
```

### 4. Next.js Error Pages

#### Global Error Page (`app/error.tsx`)
Handles all unhandled errors in the app:
- Uses the ErrorPage component
- Provides reset functionality
- Includes home navigation

#### 404 Not Found (`app/not-found.tsx`)
Handles 404 errors:
- Customized for page not found scenarios
- Includes back and home navigation options

### 5. Error Handler Utility (`lib/errorHandler.ts`)

Utility class for consistent error handling:
```tsx
import { ErrorHandler } from "@/lib/errorHandler";

// Handle any error
ErrorHandler.handle(error, {
  showToast: true,
  logError: true,
  fallbackMessage: "Custom message"
});

// Check error types
if (ErrorHandler.isNetworkError(error)) {
  // Handle network error
}

if (ErrorHandler.isServerError(error)) {
  // Handle server error
}

// Get error type
const errorType = ErrorHandler.getErrorType(error);
```

## Integration

### 1. Global Error Boundary
The ErrorBoundary is integrated into the app's root layout via `ClientProviders.tsx`:

```tsx
<ErrorBoundary>
  <Wrapper>{children}</Wrapper>
</ErrorBoundary>
```

### 2. API Error Handling
Use the ErrorHandler utility in API calls:

```tsx
try {
  const response = await apiCall();
  // Handle success
} catch (error) {
  const errorType = ErrorHandler.getErrorType(error);
  
  if (errorType === 'network') {
    // Show NetworkError component
  } else if (errorType === 'server') {
    // Show ServerError component
  } else {
    // Use general ErrorHandler.handle()
  }
}
```

## Testing

Visit `/test-errors` to test all error page components and scenarios.

## Design Features

- **Astronaut Theme**: Friendly astronaut character with construction tools
- **Color Scheme**: Green primary button, gray text, white background
- **Typography**: Clear hierarchy with proper font weights
- **Spacing**: Consistent padding and margins
- **Accessibility**: Proper contrast ratios and focus states
- **Responsive**: Mobile-first design approach

## Customization

All error pages can be customized by:
1. Modifying the ErrorPage component props
2. Creating new specialized error components
3. Updating the SVG astronaut illustration
4. Changing color schemes in the CSS
5. Adding new action buttons or functionality

## Error Scenarios Covered

1. **JavaScript Errors**: Caught by ErrorBoundary
2. **Network Errors**: Connection issues, timeouts
3. **Server Errors**: 5xx HTTP status codes
4. **Client Errors**: 4xx HTTP status codes
5. **404 Errors**: Page not found
6. **Unhandled Errors**: Global error page
7. **Custom Errors**: Application-specific errors

This error handling system provides a comprehensive solution for all error scenarios while maintaining a consistent, user-friendly experience.
