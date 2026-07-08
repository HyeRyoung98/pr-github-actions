import { fireEvent, render, screen } from "@testing-library/react";
import { LikeButton } from ".";

test("1. '좋아요' 버튼을 누르기 전에는 버튼에 '좋아요'가 표시, bg-gray-400 클래스가 적용", () => {
  render(<LikeButton />);

  const likeBtn = screen.getByRole("button", { name: "좋아요" });

  expect(likeBtn).toBeInTheDocument();
  expect(likeBtn).toHaveClass("bg-gray-400");
});

test("2. '좋아요' 버튼을 클릭하면 '좋아요 취소'로 텍스트가 변경, bg-red-400 클래스가 적용", () => {
  render(<LikeButton />);

  const likeBtn = screen.getByRole("button", { name: "좋아요" });

  fireEvent.click(likeBtn);

  const unLikeBtn = screen.getByRole("button", { name: "좋아요 취소" });

  expect(unLikeBtn).toBeInTheDocument();
  expect(unLikeBtn).toHaveClass("bg-red-400");
});

test("3. '좋아요' 버튼을 한 번 클릭 후 다시 클릭하면 '좋아요' 버튼으로 되돌아와야 한다.", () => {
  render(<LikeButton />);

  const likeBtn = screen.getByRole("button", { name: "좋아요" });

  fireEvent.click(likeBtn);
  fireEvent.click(likeBtn);

  const reLikeBtn = screen.getByRole("button", { name: "좋아요" });
  expect(reLikeBtn).toBeInTheDocument();
});
