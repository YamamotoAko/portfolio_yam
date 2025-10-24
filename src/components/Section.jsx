export default function Section({ children }) {
  return (
    <>
      <section
        style={{
          marginInline: 'auto',
          width: 960,
          paddingInline: '4%',
          height: 'auto',
          paddingBlockStart: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {children}
      </section>
    </>
  );
}
