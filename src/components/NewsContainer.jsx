import Infomation from './Information';
import ListItem from './ListItem';
import SmallText from './SmallText';

export default function NewsContainer() {
  return (
    <>
      <Infomation>
        <ListItem>
          <time datetime="2020-10-01">2020.XX.XX</time>
          <SmallText ptagText="デザイン雑誌「ＸＸＸＸＸＸ Vol.11』に掲載していただきました。" />
        </ListItem>
        <ListItem>
          <time datetime="2020-10-01">2020.XX.XX</time>
          <SmallText ptagText="デザイン雑誌「ＸＸＸＸＸＸ Vol.11』に掲載していただきました。" />
        </ListItem>
        <ListItem>
          <time datetime="2020-10-01">2020.XX.XX</time>
          <SmallText ptagText="デザイン雑誌「ＸＸＸＸＸＸ Vol.11』に掲載していただきました。" />
        </ListItem>
        <ListItem>
          <time datetime="2020-10-01">2020.XX.XX</time>
          <SmallText ptagText="デザイン雑誌「ＸＸＸＸＸＸ Vol.11』に掲載していただきました。" />
        </ListItem>
        <ListItem>
          <time datetime="2020-10-01">2020.XX.XX</time>
          <SmallText ptagText="デザイン雑誌「ＸＸＸＸＸＸ Vol.11』に掲載していただきました。" />
        </ListItem>
      </Infomation>
    </>
  );
}
