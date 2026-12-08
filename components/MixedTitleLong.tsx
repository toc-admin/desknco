type MixedTitleLongProps = {
  text?: string;
  stil?: string;
};

const MixedTitleLong = ({ text, stil }: MixedTitleLongProps) => {
  if (!text) return null;

  const words = text.split(" ");
  return (
    <h1 className={`font-display ${stil ?? ""}`}>
      {words.map((word, index) => {
        if (index === 2 || index === 3) {
          // second word italic
          return (
            <span key={index} className="italic font-normal">
              {word}{" "}
            </span>
          );
        }
        return word + " ";
      })}
    </h1>
  );
};

export default MixedTitleLong;
