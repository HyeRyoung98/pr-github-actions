// src/components/PasswordInput/index.tsx

"use client";

import { useState } from "react";

export const PasswordInput = () => {
  const [isDisplay, setisDisplay] = useState(false);
  return (
    <div>
      <input
        type={isDisplay ? "text" : "password"}
        placeholder="비밀번호를 입력하세요."
      />
      <button
        onClick={() => {
          setisDisplay(!isDisplay);
        }}
      >
        {isDisplay ? "숨기기" : "보기"}
      </button>
    </div>
  );
};
