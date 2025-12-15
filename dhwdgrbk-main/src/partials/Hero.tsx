import {
  GradientText,
  HeroAvatar,
  HeroSocial,
  Section,
} from 'astro-boilerplate-components';

const Hero = () => (
  <Section>
    <HeroAvatar
      title={
        <>
          安雪宝宝，见字如面，我是最爱最爱最爱你的{' '}
          <GradientText>邓浩伟呀</GradientText> 👋
        </>
      }
      description={
        <>
          今天是2025年12月15日，宝宝，当你看到这个的时候我想宝宝你已经知道我说的准备是什么了，我本来是准备在今天12月15日我身份证上的生日这天跟宝宝表白，嘻嘻但是太想跟宝宝在一起了所以就忍不住提前说啦{' '}
          <a
            className="text-cyan-400 hover:underline"
            href="https://xinghuo.xfyun.cn/desk"
          >
            安雪宝宝
          </a>{' '}
          我想当宝宝的引导型恋人引导宝宝偶尔拧巴的情绪好不好呀~宝宝我是越谈越爱的那种你要相信我，我们会一直好好的在一起的，宝宝我愿意陪你做很多很多事情，陪宝宝看海、陪宝宝牵手手逛街、在宝宝最脆弱的时候给宝宝一个怀抱、为宝宝洗头发吹头发、给宝宝做饭饭（嘻嘻虽然我做的慢，但是我会加油的），我要带宝宝吃很多很多好吃的{' '}
          <a className="text-cyan-400 hover:underline" href="/">
            亲爱的宝宝
          </a>{' '}
          不用担心我会变，如果一定要变，我只会变的越来越爱你，我喜欢宝宝你跟我分享生活中的酸甜苦辣，我也想跟宝宝分享一辈子呀(嘻嘻就是俺要照顾宝宝一辈子的意思啦~)，所以税安雪宝宝~我想认真的跟你说一句：“我爱你，做我女朋友好吗”。
        </>
      }
      avatar={
        <img
          className="w-50 h-80"
          src="/assets/images/biaobai.svg"
          alt="Avatar image"
          loading="lazy"
        />
      }
      socialButtons={
        <>
          <a href="/">
            <HeroSocial
              src="/assets/images/twitter-icon.png"
              alt="Twitter icon"
            />
          </a>
          <a href="/">
            <HeroSocial
              src="/assets/images/facebook-icon.png"
              alt="Facebook icon"
            />
          </a>
          <a href="/">
            <HeroSocial
              src="/assets/images/linkedin-icon.png"
              alt="Linkedin icon"
            />
          </a>
          <a href="/">
            <HeroSocial
              src="/assets/images/youtube-icon.png"
              alt="Youtube icon"
            />
          </a>
        </>
      }
    />
  </Section>
);

export { Hero };
