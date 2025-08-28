import React, { useRef } from 'react'

export default function GotoContent() {
    const content = useRef<HTMLSpanElement>(null);
    const handleFocus = () => {
        content.current?.focus();
    }
  return (
    <div>
      <button onClick={handleFocus}>Đi tới phần nội dung</button>
      <span>Aduvip</span>
    </div>
  )
}
