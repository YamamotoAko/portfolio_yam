import firstViewImg from './../assets/img/firstView.jpg';
export default function FirstView() {
  return (
    <>
      <div
        style={{
          width: 1280,
          height: 420,
          objectFit: 'cover',
        }}
      >
        <img src={firstViewImg} alt="" />
      </div>
    </>
  );
}
