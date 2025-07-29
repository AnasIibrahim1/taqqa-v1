// Utility to set up test user data for development
export const setupTestUsers = () => {
  const testUsers = [
    {
      id: "1",
      email: "test@example.com",
      password: "123456",
      firstName: "John",
      lastName: "Doe",
      phone: "+1234567890",
      createdAt: "2024-01-01T00:00:00.000Z"
    },
    {
      id: "2", 
      email: "admin@example.com",
      password: "admin123",
      firstName: "Admin",
      lastName: "User",
      phone: "+0987654321",
      createdAt: "2024-01-01T00:00:00.000Z"
    }
  ];

  // Only set up test data if no users exist
  const existingUsers = localStorage.getItem("users");
  if (!existingUsers || JSON.parse(existingUsers).length === 0) {
    localStorage.setItem("users", JSON.stringify(testUsers));
    console.log("Test users set up successfully!");
    console.log("Test accounts:");
    console.log("Email: test@example.com, Password: 123456");
    console.log("Email: admin@example.com, Password: admin123");
  }
};

// Call this function to set up test data
if (typeof window !== "undefined") {
  setupTestUsers();
} 