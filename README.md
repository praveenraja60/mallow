# React Users CRUD Application

A modern, responsive React application for managing users with full CRUD operations, built with TypeScript, Redux Toolkit, and Tailwind CSS.

## Features

- 🔐 **Authentication** - Login with demo credentials
- 👥 **User Management** - Create, read, update, and delete users
- 🔍 **Search & Filter** - Real-time search functionality
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🎨 **Modern UI** - Clean interface with Tailwind CSS and shadcn/ui
- 📊 **Dashboard** - Overview with statistics and quick actions
- ⚡ **Fast Performance** - Built with Vite for optimal speed
- 🔄 **State Management** - Redux Toolkit for predictable state updates

## Tech Stack

- **Frontend**: React 18, TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS, shadcn/ui components
- **Build Tool**: Vite
- **API**: RESTful API using reqres.in
- **HTTP Client**: Axios
- **Routing**: React Router DOM
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-users-crud
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

### Demo Credentials

- **Email**: eve.holt@reqres.in
- **Password**: cityslicka

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── UserCard.tsx    # User card component
│   ├── UsersList.tsx   # Users list component
│   └── ...
├── pages/              # Page components
│   ├── LoginPage.tsx   # Authentication page
│   ├── DashboardPage.tsx # Dashboard overview
│   ├── UsersPage.tsx   # Users management
│   └── ...
├── store/              # Redux store configuration
│   ├── slices/         # Redux slices
│   └── store.ts        # Store setup
├── services/           # API services
│   └── api.ts          # API client and endpoints
└── hooks/              # Custom React hooks
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Overview

### Authentication
- Secure login with form validation
- Token-based authentication
- Protected routes
- Automatic logout

### User Management
- View users in card or list format
- Create new users with form validation
- Edit existing user information
- Delete users with confirmation modal
- Real-time search by name
- Pagination for large datasets

### Dashboard
- User statistics overview
- Recent users display
- Quick action buttons
- Responsive layout

### UI/UX
- Modern, clean design
- Smooth animations and transitions
- Loading states and error handling
- Mobile-first responsive design
- Accessible components

## API Integration

The application uses the [reqres.in](https://reqres.in) API for demonstration purposes:

- `GET /api/users` - Fetch users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `POST /api/login` - User authentication

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [reqres.in](https://reqres.in) for providing the demo API
- [shadcn/ui](https://ui.shadcn.com) for the beautiful UI components
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework