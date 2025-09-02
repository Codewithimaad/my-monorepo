import { render, screen, waitFor } from "@testing-library/react";
import Users from "../pages/users";

// Mock the fetch API
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve([
        { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "Active" },
      ]),
  })
);

describe("Users Page", () => {
  it("renders the table with user data", async () => {
    render(<Users />);
    await waitFor(() => screen.getByText("John Doe"));
    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });
});
