export default function TextBox({ children }) {
  return (
    <div
      className="textbox"
      style={{
        width: 857.6,
        paddingBlockStart: 60,
        display: 'flex',
        flexDirection: 'column',
        gap: 30,
      }}
    >
      {children}
    </div>
  );
}
