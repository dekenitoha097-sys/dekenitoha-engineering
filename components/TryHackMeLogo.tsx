type TryHackMeLogoProps = {
  width?: number;
  height?: number;
};

export default function TryHackMeLogo({ width = 30, height = 18 }: TryHackMeLogoProps) {
  return (
    <img
      src="/tryhackme-logo.svg"
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      style={{ display: "block", objectFit: "contain" }}
    />
  );
}
