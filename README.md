# Next.js Google SSO Integration with OAuth Token

This project demonstrates how to implement Google Single Sign-On (SSO) in a Next.js frontend, which communicates with a Laravel 12 backend using the Socialite package. The frontend captures the user's OAuth token and redirects them to a dashboard upon successful authentication.

## Screenshot
![Login](login.png)
![dashboard](dashboard.png)
![credential key](credential-key.png)
![allowed host](allow.png)
## Project Structure

```md
root/
├── pages/
│   ├── _app.js       # Global styles and Bootstrap setup
│   ├── index.js      # Google Sign-In page
│   └── dashboard.js  # Authenticated user dashboard
├── public/           # Static assets
├── package.json      # Project dependencies
└── README.md         # This documentation

```

## Key Feature

1. **Google OAuth 2.0 Integration**: Users can sign in using their Google accounts.
2. **Token Handling**: The frontend captures and stores the OAuth token in `localStorage`.
3. **Bootstrap Styling**: Minimal UI enhancements using **Bootstrap 5** for a clean, responsive design.
4. **Error Handling**: Graceful handling of token decoding and `localStorage` issues.

## Setup Instruction

1. **Install Dependencies**

```bash
npm install next react react-dom bootstrap jwt-decode
```

## **Environment Variables**

```bash
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
NEXT_PUBLIC_LARAVEL_BACKEND_URL=http://your-laravel-backend.com

```

## License

This project is open-source under the **MIT License**. See the `LICENSE` file for details.
