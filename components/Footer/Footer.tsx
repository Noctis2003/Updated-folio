import React from "react";
import GithubIcon from "../Icons/GithubIcon";
import LinkedinIcon from "../Icons/LinkedinIcon";
import InstagramIcon from "../Icons/InstagramIcon";
import YoutubeIcon from "../Icons/YoutubeIcon";
const ClickableIcon = props => {
  return (
    <a href={props.href} className="" target={"_blank"} rel="noreferrer">
      <props.Icon className={"w-5 h-5 text-gray-400 hover:text-AAsecondary fill-current hover:cursor-pointer"} />
    </a>
  );
};
const IconsData = [
  { href: "https://github.com/noctis2003", Icon: GithubIcon },
  { href: "https://www.linkedin.com/in/manjot-singh-1571b325b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app/", Icon: LinkedinIcon },
  { href: "https://www.instagram.com/manjot._.singh5/", Icon: InstagramIcon },
  
];

export default function Fotter(props: { githubUrl: string; hideSocialsInDesktop: boolean }) {
  return (
    <div className="backdrop-blur-md bg-gradient-to-r from-blue-900/20 via-purple-900/15 to-black/25 border-t border-purple-500/20 flex flex-col justify-center items-center py-8 space-y-4">
      {/* // ? Reach me at */}
      <div className={`flex flex-row space-x-8 ${props.hideSocialsInDesktop ? "lg:hidden" : ""}`}>
        {IconsData.map((iconData, index) => {
          return <ClickableIcon key={index} href={iconData.href} Icon={iconData.Icon} />;
        })}
      </div>
      <a href={props.githubUrl} className="" target={"_blank"} rel="noreferrer">
        <div
          className="group flex flex-col font-mono justify-center items-center  text-gray-400 
    text-sm  space-y-2  "
        >
          

          <span className="text-xs flex flex-row items-center space-x-2 group-hover:text-AAsecondary">
         
            <span className="">www.manjot.site</span>
          </span>
        </div>
      </a>
    </div>
  );
}
