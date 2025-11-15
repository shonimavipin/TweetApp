# Tweet Comment Fetch App

A React application that fetches and categorizes tweet comments based on length into green flags (short comments) and red flags (long comments).

## Features

- 🟢 **Green Flags** - Comments with text length ≤ 10 characters
- 🔴 **Red Flags** - Comments with text length > 10 characters
- 📢 **Toast Notifications** - User-friendly notifications instead of browser alerts
- 🎨 **Colored Sections** - Visual distinction with green and red themed backgrounds
- ⚙️ **Environment Configuration** - API base URL configured via `.env` file

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone or extract the project
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

Create a `.env` file in the root directory with the following variable:

```properties
REACT_APP_API_BASE_URL=http://localhost:5000/api
```

## Running the App

### Development Mode

```bash
npm start
```

- Opens the app at [http://localhost:3000](http://localhost:3000)
- App auto-reloads when you make changes

### Production Build

```bash
npm run build
```

- Creates optimized production build in the `build` folder

### Run Tests

```bash
npm test
```

## Project Structure

```
src/
├── App.js           - Main app component wrapper
├── Home.js          - Main comment fetch component
├── App.css          - Styling (includes toast notifications)
├── index.js         - React entry point
└── index.css        - Global styles
```

## API Requirements

The app expects a backend API running at the URL specified in `.env` with the following endpoint:

```
GET /api/comments/{tweetId}
```

Expected response format:
```json
[
  {
    "_id": "unique_id",
    "text": "comment text"
  }
]
```

## Usage

1. Enter a Tweet ID in the input field
2. Click "Fetch Comments" button
3. Comments will be automatically categorized:
   - **Green Flags** - Short comments (≤10 characters)
   - **Red Flags** - Long comments (>10 characters)
4. Use "Hide All" buttons to clear each section

## Notifications

- ✅ Success - Green toast (hide actions)
- ❌ Error - Red toast (validation errors)
- ℹ️ Info - Blue toast (general information)

Notifications auto-dismiss after 3 seconds.

## Technologies Used

- React 19.2.0
- Create React App
- CSS3 (Flexbox, Animations)

## Notes

- The app uses React hooks (useState) for state management
- Environment variables must start with `REACT_APP_` prefix (Create React App requirement)
- Make sure the backend API is running before fetching comments


### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
