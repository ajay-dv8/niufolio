import React from "react";

interface ButtonProp {
  text?: string
  image?: any

}

export default function Button({text}:ButtonProp) {
  return (
    <button >
      {text}
    </button>
  );
}
