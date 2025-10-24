export default function WorksImg({ imgSrc }) {
  return (
    <div
      style={{
        width: 266,
        height: 173,
        objectFit: 'contain',
      }}
    >
      <img
        src={imgSrc}
        style={{
          width: '100%',
          height: 'auto',
        }}
      />
    </div>
  );
}
