import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from ".";

test("renders sign in page", () => {
  render(<LoginForm />);
  expect(screen.getByText("Sign in")).toBeInTheDocument();
});

test("shows email error for invalid email", async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  await user.type(screen.getByLabelText(/Email Address/i), "not-an-email");
  await user.type(screen.getByLabelText(/Password/i), "Abcd123!");
  await user.click(screen.getByRole("button", { name: /sign in/i }));

  expect(await screen.findByText("Enter a valid email address.")).toBeInTheDocument();
  expect(screen.queryByText("Login Successful")).not.toBeInTheDocument();
});

test("shows password error when password rules fail", async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  await user.type(screen.getByLabelText(/Email Address/i), "test@email.com");
  await user.type(screen.getByLabelText(/Password/i), "abcd1234"); // missing uppercase + missing special
  await user.click(screen.getByRole("button", { name: /sign in/i }));

  expect(await screen.findByText("Password must include an uppercase letter.")).toBeInTheDocument();
  expect(screen.queryByText("Login Successful")).not.toBeInTheDocument();
});

test("shows success snackbar when validation passes", async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  await user.type(screen.getByLabelText(/Email Address/i), "test@email.com");
  await user.type(screen.getByLabelText(/Password/i), "Abcd123!");
  await user.click(screen.getByRole("button", { name: /sign in/i }));

  expect(await screen.findByText("Login Successful")).toBeInTheDocument();
});