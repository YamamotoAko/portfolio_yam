export default function Header({ children }) {
  return (
    <header
      style={{
        width: 960,
        height: 270,
        paddingInline: '4%',
        marginInline: 'auto',
        backgroundColor: '#fff',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      {children}
    </header>
  );
}
