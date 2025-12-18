"use client";

export default function ScrollButton({ targetId, children, className }) {
  const scrollToTarget = () => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <button onClick={scrollToTarget} className={className}>
      {children}
    </button>
  );
}