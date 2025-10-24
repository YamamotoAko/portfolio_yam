export default function ListItem({ listText, children }) {
  return (
    <>
      <li
        style={{
          display: 'flex',
          gap: 80,
        }}
      >
        {listText}
        {children}
      </li>
    </>
  );
}
