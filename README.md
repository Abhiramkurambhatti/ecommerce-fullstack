# MORYA E-Commerce Full-Stack Application

A complete e-commerce website for premium fashion clothing for men and kids, built with Next.js (frontend) and Express.js (backend).

## 🚀 Features

- **Frontend**: Next.js 14 with TypeScript, TailwindCSS, responsive design
- **Backend**: Express.js with JWT authentication, RESTful APIs
- **UI**: Pixel-perfect match to Figma design
- **Database**: Ready for PostgreSQL/MongoDB integration
- **Authentication**: JWT-based login/register system
- **Products**: Mock product data with categories (Gents, Boys, Kids)

## 📋 Prerequisites

- **Node.js**: Version 20.x or higher
- **npm**: Latest version
- **Git**: For cloning the repository

## 🛠️ Installation

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd ecommerce-fullstack
```

### 2. Install NVM (Node Version Manager)
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc
```

### 3. Install Node.js 20
```bash
nvm install 20
nvm use 20
node --version  # Should show v20.x.x
```

### 4. Backend Setup
```bash
cd backend
npm install
```

### 5. Frontend Setup
```bash
cd ../frontend
npm install
```

## 🚀 Running the Application

### Development Mode

1. **Start Backend** (Terminal 1):
```bash
cd backend
npm run dev
```
Backend runs on: `http://localhost:5000`

2. **Start Frontend** (Terminal 2):
```bash
cd frontend
npm run dev
```
Frontend runs on: `http://localhost:3000`

### Production Build

1. **Build Frontend**:
```bash
cd frontend
npm run build
npm start
```

2. **Build Backend**:
```bash
cd backend
npm start
```

## 🌐 Accessing the Application

- **Website**: `http://localhost:3000`
- **API Base**: `http://localhost:5000`
- **API Docs**: `http://localhost:5000/` (shows available endpoints)

## 📄 Available Pages

### Public Pages
- **Home** (`/`): Hero section, categories, featured products, features
- **Product Details** (`/product/[id]`): Individual product view with options
- **Category Pages** (`/category/[slug]`): Products by category (gents, boys, kids, all)
- **Login** (`/login`): User authentication
- **Register** (`/register`): User registration

### Protected Pages (Mock)
- **Cart** (`/cart`): Shopping cart with items and totals
- **Checkout** (`/checkout`): Order form with shipping and payment
- **Order Confirmation** (`/order-confirmation`): Order success page

### System Pages
- **404 Not Found**: Custom error page for invalid routes

## 📁 Project Structure

```
ecommerce-fullstack/
├── backend/                 # Express.js API server
│   ├── controllers/         # Route controllers
│   ├── middleware/          # Authentication middleware
│   ├── models/             # Data models (mock data)
│   ├── routes/             # API routes
│   ├── server.js           # Main server file
│   ├── package.json
│   └── .env                # Environment variables
└── frontend/               # Next.js application
    ├── src/
    │   ├── app/            # Next.js app router
    │   ├── components/     # React components
    │   └── ...
    ├── package.json
    └── next.config.js
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/forgot-password` - Password reset request

### Products
- `GET /api/products` - Get all products
- `GET /api/products/featured` - Get featured products
- `GET /api/products/new-arrivals` - Get new arrivals
- `GET /api/products/:id` - Get product by ID

### Users
- `GET /api/users/profile` - Get user profile (authenticated)
- `PUT /api/users/profile` - Update user profile (authenticated)

### Contact
- `POST /api/contact` - Submit contact form

### System
- `GET /api/health` - Health check
- `GET /` - API information

## 🔐 Environment Variables

Create `.env` file in backend directory:

```env
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm run test
```

### Backend Tests
```bash
cd backend
npm test
```

## 🚀 Deployment

### Docker (Future Implementation)
```bash
# Will be added in next phase
docker-compose up
```

### Manual Deployment
1. Build frontend: `npm run build`
2. Start backend: `npm start`
3. Serve frontend build files

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 📞 Support

For questions or issues:
- Check the API documentation at `http://localhost:5000/`
- Review the code comments
- Open an issue in the repository

---

**Built with ❤️ for fashion lovers**