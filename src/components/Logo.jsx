import LogoImg from './../assets/img/logo.svg';
export default function Logo(style) {
  return (
    <h1>
      <img
        src={LogoImg}
        alt="ロゴ"
        style={{
          width: 120,
          height: 27,
        }}
      />
    </h1>
  );
}
