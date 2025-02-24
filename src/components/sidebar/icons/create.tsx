const IconCreate = ({ isActive }: { isActive: boolean }) => {
  const colorStroke = isActive ? "#fff" : "#1b1b1b";

  const colorFill = !isActive ? "#fff" : "#1b1b1b";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M10 18.3333C14.5834 18.3333 18.3334 14.5833 18.3334 10C18.3334 5.41666 14.5834 1.66666 10 1.66666C5.41669 1.66666 1.66669 5.41666 1.66669 10C1.66669 14.5833 5.41669 18.3333 10 18.3333Z"
        stroke="#0684F9"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.66669 10H13.3334"
        stroke="#0684F9"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 13.3333V6.66666"
        stroke="#0684F9"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default IconCreate;
