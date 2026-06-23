const Arrow = ({ open }: { open: boolean }) => (
  <svg width="120" height="120" viewBox="0 0 100 100">
    <defs>
      <filter id="softBlur">
        <feGaussianBlur stdDeviation="2.5" />
      </filter>
    </defs>

    <polygon
      points="50,75 15,20 85,20"
      fill="#4A3BD6"
      filter="url(#softBlur)"
      transform={open ? "rotate(180 50 50)" : ""}
    />
  </svg>
);

export default Arrow;
