const GlitchText = ({ children, className = "" }) => {
  return (
    <span
      className={`glitch-text inline-block ${className}`}
      data-text={children}
    >
      {children}
    </span>
  );
};

export default GlitchText;