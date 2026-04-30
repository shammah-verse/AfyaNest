import {
  BsFacebook,
  BsInstagram,
  BsLinkedin,
  BsTwitter,
} from 'react-icons/bs';
const SocialsDiv = () => {
  return (
    <div className="flex gap-3 my-3 text-2xl ml-1">
      <a target="_blank" href="https://www.linkedin.com">
        <BsLinkedin />
      </a>
      <a target="_blank" href="https://www.facebook.com">
        <BsFacebook />
      </a>
      <a target="_blank" href="https://www.instagram.com">
        <BsInstagram />
      </a>
      <a target="_blank" href="https://twitter.com">
        <BsTwitter />
      </a>
    </div>
  );
};

export default SocialsDiv;
