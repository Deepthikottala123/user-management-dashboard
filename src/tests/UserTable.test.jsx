import { render, screen } from "@testing-library/react";
import UserTable from "../components/UserTable";

test("renders user details", () => {
  const users = [
    {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      email: "john@gmail.com",
      department: "IT",
    },
  ];

  render(
    <UserTable
      users={users}
      onEdit={() => {}}
      onDelete={() => {}}
    />
  );

  expect(screen.getByText("John")).toBeInTheDocument();
});