import SignupForm from "./index";
import { render, screen } from "@testing-library/react";

test("1번 입력필드 확인", () => {
  render(<SignupForm />);

  const emailByLabel = screen.getByLabelText("이메일");
  const passwordByLabel = screen.getByLabelText("비밀번호");
  const passwordConfirmByLabel = screen.getByLabelText("비밀번호 확인");

  expect(emailByLabel).toBeInTheDocument();
  expect(passwordByLabel).toBeInTheDocument();
  expect(passwordConfirmByLabel).toBeInTheDocument();
});

test("2번 입력필드 타입 확인", () => {
  render(<SignupForm />);

  const passwordByPlaceholderText = screen.getByPlaceholderText("비밀번호");
  const passwordConfirmByPlaceholderText =
    screen.getByPlaceholderText("비밀번호 확인");

  expect(passwordByPlaceholderText).toHaveAttribute("type", "password");
  expect(passwordConfirmByPlaceholderText).toHaveAttribute("type", "password");
});

// 3. 회원가입 버튼이 렌더링되는지 확인
test("회원가입 버튼이 렌더링되어야 한다", () => {
  render(<SignupForm />);

  const submitButton = screen.getByRole("button", { name: "회원가입" });

  expect(submitButton).toBeInTheDocument();
});
