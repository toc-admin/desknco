import Link from "next/link";

type ButtonProps = {
  text: string;
  to: string;
};

const Button = ({ text, to }: ButtonProps) => {
  return (
    <Link href={to}>
      <button className="button-home">{text}</button>
    </Link>
  );
};

export default Button;
