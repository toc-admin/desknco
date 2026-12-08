type MixedTitleProps = {
  text?: string;
  stil?: string;
  number?: number;
};

const MixedTitle = ({ text, stil, number }: MixedTitleProps) => {
  if (!text) return null;

  const words = text.split(" ");
  return (
    <h2 className={`font-display ${stil ?? ""}`}>
      {words.map((word, index) => {
        if (index === number) {
          // second word italic
          return (
            <span key={index} className="italic">
              {word}{" "}
            </span>
          );
        }
        return word + " ";
      })}
    </h2>
  );
};

export default MixedTitle;
