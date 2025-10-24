import FirstView from './FirstView';
import ImgContainer from './ImgContainer';
import Infomation from './Information';
import ListItem from './ListItem';
import NewsContainer from './NewsContainer';
import Section from './Section';
import SecTitle from './SecTitle';
import SmallText from './SmallText';
import TextBox from './TextBox';
import WorksImg from './WorksImg';

export default function Main() {
  return (
    <main>
      <FirstView />
      <Section>
        <SecTitle sectitle="About" />
        <TextBox>
          <SmallText ptagText="Xxxxx Ashley" />
          <Infomation>
            <ListItem listText="2th Floor xxxxx Building x-x-x Nishiazabu, Minato-ku, Tokyo 106-0031 Japan" />
            <ListItem listText="tel: 000-0000-0000" />
            <ListItem listText="url: www.xxxxxx.jp" />
            <ListItem listText="mail: xxx@xxxxxx.jp" />
          </Infomation>
          <SmallText ptagText="プロフィールテキストテキストテキストテキストテキストテキストテキストテキストテキストストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト" />
        </TextBox>
      </Section>
      <Section>
        <SecTitle sectitle="Works" />
        <ImgContainer />
      </Section>
      <Section>
        <SecTitle sectitle="News" />
        <NewsContainer />
      </Section>
    </main>
  );
}
