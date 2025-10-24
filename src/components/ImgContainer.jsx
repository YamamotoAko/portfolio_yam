import WorksImg from './WorksImg';
import works1 from './../assets/img/works1.jpg';
import works2 from './../assets/img/works2.jpg';
import works3 from './../assets/img/works3.jpg';
import works4 from './../assets/img/works4.jpg';
import works5 from './../assets/img/works5.jpg';
import works6 from './../assets/img/works6.jpg';

export default function ImgContainer() {
  return (
    <div
      style={{
        width: 960,
        height: 'auto',
        paddingInline: '4%',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',

        paddingBlockStart: 70,
      }}
    >
      <WorksImg imgSrc={works1} />
      <WorksImg imgSrc={works2} />
      <WorksImg imgSrc={works3} />
      <WorksImg imgSrc={works4} />
      <WorksImg imgSrc={works5} />
      <WorksImg imgSrc={works6} />
    </div>
  );
}
