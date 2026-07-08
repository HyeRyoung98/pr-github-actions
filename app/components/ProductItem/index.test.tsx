import { render, screen } from "@testing-library/react";
import ProductItem from ".";

test("1번", () => {
  render(
    <ProductItem
      title={"물류 현황"}
      description={"물류 현황 화면"}
      isSoldOut={false}
    ></ProductItem>,
  );

  const titleText = screen.getByText("물류 현황");
  const descText = screen.getByText("물류 현황 화면");

  expect(titleText).toBeInTheDocument();
  expect(descText).toBeInTheDocument();
});

test("2번", () => {
  render(
    <ProductItem
      title={"물류 현황"}
      description={"물류 현황 화면"}
      isSoldOut={false}
    ></ProductItem>,
  );

  const addBtn = screen.getByRole("button", { name: "+" });
  const countText = screen.getByText("1");
  const minusBtn = screen.getByRole("button", { name: "-" });

  expect(addBtn).toBeInTheDocument();
  expect(countText).toBeInTheDocument();
  expect(minusBtn).toBeInTheDocument();
});

test("3번", () => {
  render(
    <ProductItem
      title={"물류 현황"}
      description={"물류 현황 화면"}
      isSoldOut={false}
    ></ProductItem>,
  );

  const orderBtn = screen.getByRole("button", { name: "구매하기" });

  expect(orderBtn).toBeInTheDocument();
});

test("4번", () => {
  render(
    <ProductItem
      title={"물류 현황"}
      description={"물류 현황 화면"}
      isSoldOut={true}
    ></ProductItem>,
  );

  const countText = screen.getByText("품절");

  expect(countText).toBeInTheDocument();
});

test("5번", () => {
  render(
    <ProductItem
      title={"물류 현황"}
      description={"물류 현황 화면"}
      isSoldOut={true}
    ></ProductItem>,
  );

  const orderBtn = screen.getByRole("button", { name: "구매하기" });

  expect(orderBtn).toBeDisabled();
  expect(orderBtn).toHaveClass("opacity-50");
  expect(orderBtn).toHaveClass("cursor-not-allowed");
});
