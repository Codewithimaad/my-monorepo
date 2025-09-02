// apps/dashboard/pages/api/users.js
export default function handler(req, res) {
  res.status(200).json([
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "Active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User", status: "Inactive" },
    { id: 3, name: "Alice Johnson", email: "alice@example.com", role: "Editor", status: "Active" }
  ]);
}
