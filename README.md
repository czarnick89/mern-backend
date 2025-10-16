# MERN Backend

A Node.js/Express backend application for debt management, built with MongoDB and Mongoose.

## 🚀 Features

- **User Management**: CRUD operations for users with financial profiles
- **Debt Tracking**: Manage debts with relationships to users
- **Data Validation**: Comprehensive input validation with Mongoose
- **Error Handling**: Centralized error handling middleware
- **Testing**: Complete test suite with Jest and MongoDB Memory Server
- **Virtual Properties**: Calculated fields like age and payment progress

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Testing**: Jest, Supertest, MongoDB Memory Server
- **Validation**: Mongoose schema validation

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd mern-backend

# Install dependencies
npm install

# Start MongoDB (if using local installation)
sudo systemctl start mongod

# Start development server
npm run dev

# Run tests
npm test
```

## 🗂️ Project Structure

```
├── models/
│   ├── User.js          # User schema with financial data
│   └── Debt.js          # Debt schema with relationships
├── routes/
│   ├── users.js         # User CRUD endpoints
│   └── debts.js         # Debt CRUD endpoints
├── middleware/
│   └── errorHandler.js  # Centralized error handling
├── tests/
│   ├── users.test.js    # User API tests
│   └── debts.test.js    # Debt API tests
└── server.js            # Main application entry point
```

## 📝 API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Debts
- `GET /api/debts` - Get all debts (with optional userId filter)
- `GET /api/debts/:id` - Get debt by ID
- `POST /api/debts` - Create new debt
- `PUT /api/debts/:id` - Update debt
- `DELETE /api/debts/:id` - Delete debt

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage
```

## 🚀 Usage Examples

### Create User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "dateOfBirth": "1990-01-01",
    "monthlyIncome": 5000,
    "creditScore": 720
  }'
```

### Create Debt
```bash
curl -X POST http://localhost:3000/api/debts \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID_HERE",
    "creditorName": "Chase Bank",
    "debtType": "credit_card",
    "originalAmount": 5000,
    "currentBalance": 3000,
    "interestRate": 18.5,
    "minimumPayment": 150,
    "dueDate": "2024-12-01"
  }'
```

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/mern_backend
NODE_ENV=development
```

## ✅ Features Checklist

- [x] Express server setup
- [x] MongoDB connection with Mongoose
- [x] User model with validation
- [x] Debt model with relationships
- [x] CRUD operations for both models
- [x] Error handling middleware
- [x] Population of relationships
- [x] Virtual properties
- [x] Comprehensive test suite
- [x] API documentation

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
