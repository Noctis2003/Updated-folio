import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import ArrowIcon from "../../Icons/ArrowIcon";
import Img from "../../smallComp/image/Img";
import GithubIcon from "../../Icons/GithubIconForSomethingIveBuild";
import ExternalLink from "../../Icons/ExternalLink";

export default function SomethingIveBuilt() {
  const router = useRouter();
  return (
    <div
      id="SomethingIveBuiltSection"
      className=" flex flex-col xl:space-y-28 space-y-12  w-full
      2xl:px-72 lg:px-24 md:px-16 sm:px-16 py-32 px-4"
    >
      {/* // ? Title   */}
      <div data-aos="fade-up" className=" flex flex-row  items-center md:px-0">
        <ArrowIcon className={"flex-none h-5 md:h-6 w-5 md:w-5 translate-y-[2px] text-AAsecondary"} />
        <div className="flex-none flex-row space-x-2 items-center pr-2">
          <span className="text-AAsecondary font-sans text-sm  sm:text-xl"> 03.</span>
          <span className=" font-bold tracking-wider text-gray-200 text-lg md:text-2xl w-44 md:w-56 opacity-85">
            {" "}
            Some Things I&apos;ve Built
          </span>
        </div>
        <div className="bg-gray-400 h-[0.2px] w-full xl:w-1/3 md:w-1/2"></div>
      </div>

      <div className="flex flex-col   xl:space-y-36 space-y-8 md:space-y-28">
        {/* // ?  Project  1 Ens Vision */}
        <div data-aos="fade-up" className="relative md:grid md:grid-cols-12 w-full md:h-96  ">
          {/* Left image */}
          <div
            className="hidden bg-transparent z-10  py-6 px-4
          absolute md:grid grid-cols-12 w-full h-full  content-center "
          >
            <div className="relative rounded-xl w-full h-full col-start-6 col-span-7 shadow-2xl overflow-hidden group m-2">
              <a href={"https://github/Noctis2003/illusionary"} target="_blank" rel="noreferrer">
                <div
                  className="absolute w-full h-full rounded-xl
                hover:cursor-pointer duration-500 z-10
                group-hover:scale-105 transform"
                ></div>
              </a>
              <Img src={"/pink.jpg"} alt={"Project Screen shot"} className={`w-full rounded-xl h-full object-cover
                transition-transform duration-500 group-hover:scale-110`} />
              <div className="absolute inset-0 rounded-xl ring-1 ring-white/20"></div>
            </div>
          </div>

          {/* right Content */}
          <div className=" md:absolute py-4  md:grid md:grid-cols-12 w-full h-full  content-center ">
            {/* background for text in mobile responsive */}
            <div className="absolute w-full h-full bg-opacity-70 z-0 md:order-2">
              <div className="relative w-full h-full">
                <div className="absolute w-full h-full   z-10"></div>
                <div className="absolute w-full h-full z-10"></div>
              </div>
            </div>

            <div
              className="px-8 pt-8 sm:pt-12 md:py-0 xl:col-span-6
              col-span-8 flex flex-col items-start  space-y-3 md:order-1"
            >
              <div className="flex flex-col space-y-1  z-10">
                <span className="text-AAsecondary text-base">Open source</span>
                <a href="https://github.com/Noctis2003/illusionary/releases/tag/New" target="_blank" rel="noopener noreferrer">
                  <span className=" md:text-gray-200 text-AAsecondary font-bold text-xl hover:cursor-pointer">
                    Pink player
                  </span>
                </a>
              </div>
              <div className="w-full md:backdrop-blur-lg  md:bg-white/10  rounded-md py-6 md:p-6  z-10">
                <p className="text-gray-300 md:text-gray-400 text-left md:text-left ">
                  I developed a <span className="text-AAsecondary">free and open-source music player</span> that enables users to share and stream music seamlessly. The application implements <span className="text-AAsecondary">Fast Fourier Transform (FFT)</span> algorithms to generate stunning real-time visualizations synchronized with the audio. It leverages <span className="text-AAsecondary">yt-dlp</span> to extract stream URLs and employs a custom backend to resolve CORS issues. Built as a <span className="text-AAsecondary">desktop application using Electron</span>, it&apos;s currently being rebuilt in <span className="text-AAsecondary">Rust</span> for enhanced performance. The player utilizes <span className="text-AAsecondary">Chrome Web Audio API</span> to capture FFT data and sophisticated algorithms to render <span className="text-AAsecondary">WebGL GPU-accelerated visuals</span>, creating an immersive audio-visual experience.
                </p>
              </div>
              <ul
                className="flex flex-wrap w-full text-gray-300 md:text-gray-400
               text-sm font-Text2 md:justify-start"
              >
                <span className="pr-4 z-10">Electron</span>
                <span className="pr-4 z-10">Rust</span>
                <span className="pr-4 z-10">FFT</span>
                <span className="pr-4 z-10">WebGL</span>
                <span className="pr-4 z-10">Web Audio API</span>
              </ul>
              <div className="z-10 flex fle-row space-x-5 ">
                <a href="https://github.com/Noctis2003/illusionary" target={"_blank"} rel="noreferrer">
                  <ExternalLink url={""} router={router} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* // ?  Project 2 - YpredictAI */}
        <div data-aos="fade-up" className="relative md:grid md:grid-cols-12 w-full md:h-96 ">
          {/* Left image */}
          <div
            className="hidden bg-transparent z-10  py-6 px-4
          absolute md:grid grid-cols-12 w-full h-full  content-center"
          >
            <div className="relative rounded-xl w-full h-full col-span-7 shadow-2xl overflow-hidden group m-2">
              <a href="https://github.com/Noctis2003/nitapp" target={"_blank"} rel="noreferrer">
                <div
                  className="absolute w-full h-full rounded-xl bg-gradient-to-br from-AAprimary/60 to-AAsecondary/30
                transition-all opacity-30 hover:opacity-0 hover:cursor-pointer duration-500 z-10
                group-hover:scale-105 transform"
                ></div>
              </a>
              <Img src={"/tribe.jpg"} alt={"Project Screen shot"} className={`w-full rounded-xl h-full object-cover
                transition-transform duration-500 group-hover:scale-110`} />
              <div className="absolute inset-0 rounded-xl ring-1 ring-white/20"></div>
            </div>
          </div>

          {/* right Content */}
          <div className=" md:absolute py-4  md:grid md:grid-cols-12 w-full h-full  content-center ">
            {/* background for text in mobile responsive */}
            <div className="absolute w-full h-full bg-opacity-70 z-0">
              <div className="relative w-full h-full">
                <div className="absolute w-full h-full   z-10"></div>
                <div className="absolute w-full h-full z-10"></div>
              </div>
            </div>

            <div
              className="px-8 pt-8 sm:pt-12 md:py-0 xl:col-span-6 xl:col-start-7 col-start-5
              col-span-8 flex flex-col items-start md:items-end space-y-3"
            >
              <div className="flex flex-col space-y-1 md:items-end z-10">
                <span className="text-AAsecondary text-base">Recent Project</span>
                <a href="https://github.com/Noctis2003/nitapp" target="_blank" rel="noopener noreferrer">
                  <span className=" md:text-gray-200 text-AAsecondary font-bold text-xl hover:cursor-pointer">
                    Triberary
                  </span>
                </a>
              </div>
              <div className="w-full md:backdrop-blur-lg  md:bg-white/10  rounded-md py-6 md:p-6  z-10">
                <p className="text-gray-300 md:text-gray-400 text-left ">
                  I developed a comprehensive <span className="text-AAsecondary">web application to connect college students</span> across India, creating a unified platform for academic and social interaction. The platform enables students to <span className="text-AAsecondary">buy and sell</span> items, <span className="text-AAsecondary">collaborate on projects</span>, share anonymous <span className="text-AAsecondary">confessions</span>, and engage through a <span className="text-AAsecondary">Twitter-like feed</span>. Built with <span className="text-AAsecondary">OAuth authentication</span> for secure access, the application features a <span className="text-AAsecondary">Next.js frontend</span> and robust <span className="text-AAsecondary">NestJS API backend</span>. Both components are <span className="text-AAsecondary">Dockerized</span> to support <span className="text-AAsecondary">serverless scaling</span> and the platform is fully <span className="text-AAsecondary">SEO optimized</span> for enhanced discoverability and performance.
                </p>
              </div>
              <ul
                className="flex flex-wrap w-full text-gray-300 md:text-gray-400
               text-sm font-Text2 md:justify-end"
              >
                <span className="pr-4 z-10">Next.js</span>
                <span className="pr-4 z-10">NestJS</span>
                <span className="pr-4 z-10">OAuth</span>
                <span className="pr-4 z-10">Docker</span>
                <span className="pr-4 z-10">SEO</span>
              </ul>
              <div className="z-10 flex fle-row space-x-5 ">
                <div className="z-10 flex fle-row space-x-5 ">
                  <GithubIcon link="https://github.com/Noctis2003/nitapp" />
                  <a href="https://github.com/Noctis2003/nitapp" target={"_blank"} rel="noreferrer">
                    <ExternalLink url={"https://nitapp-ysdi.vercel.app/"} router={router} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* // ?  Project 2 - FeverTokens */}
        <div data-aos="fade-up" className="relative md:grid md:grid-cols-12 w-full md:h-96  ">
          {/* Left image */}
          <div
            className="hidden bg-transparent z-10  py-6 px-4
          absolute md:grid grid-cols-12 w-full h-full  content-center "
          >
            <div className="relative rounded-xl w-full h-full col-start-6 col-span-7 shadow-2xl overflow-hidden group m-2">
              <a href={"https://nitj.shop/"} target="_blank" rel="noreferrer">
                <div
                  className="absolute w-full h-full rounded-xl bg-gradient-to-br from-AAprimary/60 to-AAsecondary/30
                transition-all opacity-50 hover:opacity-0 hover:cursor-pointer duration-500 z-10
                group-hover:scale-105 transform"
                ></div>
              </a>
              <Img src={"/img/nitjshop.png"} alt={"Project Screen shot"} className={`w-full rounded-xl h-full object-cover
                transition-transform duration-500 group-hover:scale-110`} />
              <div className="absolute inset-0 rounded-xl ring-1 ring-white/20"></div>
            </div>
          </div>

          {/* right Content */}
          <div className=" md:absolute py-4  md:grid md:grid-cols-12 w-full h-full  content-center ">
            {/* background for text in mobile responsive */}
            <div className="absolute w-full h-full bg-opacity-70 z-0 md:order-2">
              <div className="relative w-full h-full">
                <div className="absolute w-full h-full   z-10"></div>
                <div className="absolute w-full h-full z-10"></div>
              </div>
            </div>

            <div
              className="px-8 pt-8 sm:pt-12 md:py-0 xl:col-span-6
              col-span-8 flex flex-col items-start  space-y-3 md:order-1"
            >
              <div className="flex flex-col space-y-1  z-10">
                <span className="text-AAsecondary text-base">Recent Project</span>
                <a href="https://nitj.shop/" target="_blank" rel="noopener noreferrer">
                  <span className=" md:text-gray-200 text-AAsecondary font-bold text-xl hover:cursor-pointer">
                    nitj.shop
                  </span>
                </a>
              </div>
              <div className="w-full md:backdrop-blur-lg  md:bg-white/10  rounded-md py-6 md:p-6  z-10">
                <p className="text-gray-300 md:text-gray-400 text-left">
                  I created a comprehensive <span className="text-AAsecondary">buy and sell platform</span> for my college where students can <span className="text-AAsecondary">buy and sell anything</span> they need. Built with <span className="text-AAsecondary">Next.js</span> and deployed on <span className="text-AAsecondary">Vercel</span>, the platform is fully <span className="text-AAsecondary">serverless</span> and <span className="text-AAsecondary">scalable</span>. It features <span className="text-AAsecondary">Google OAuth</span> authentication, <span className="text-AAsecondary">Cloudinary</span> for image management, and <span className="text-AAsecondary">in-browser compression</span> for optimal performance. The application uses <span className="text-AAsecondary">MongoDB</span> as the database and is completely <span className="text-AAsecondary">free</span> for students to use. The platform is <span className="text-AAsecondary">SEO optimized</span> and has successfully attracted active users from the college community.
                </p>
              </div>
              <ul
                className="flex flex-wrap w-full text-gray-300 md:text-gray-400
               text-sm font-Text2 md:justify-start"
              >
                <span className="pr-4 z-10">Next.js</span>
                <span className="pr-4 z-10">Vercel</span>
                <span className="pr-4 z-10">MongoDB</span>
                <span className="pr-4 z-10">Google OAuth</span>
                <span className="pr-4 z-10">Cloudinary</span>
              </ul>
              <div className="z-10 flex fle-row space-x-5 ">
                <a href="https://nitj.shop/" target={"_blank"} rel="noreferrer">
                  <ExternalLink url={""} router={router} />
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* // ?  Project  3*/}
        <div data-aos="fade-up" className="relative md:grid md:grid-cols-12 w-full md:h-96 ">
          {/* Left image */}
          <div
            className="hidden bg-transparent z-10  py-6 px-4
          absolute md:grid grid-cols-12 w-full h-full  content-center"
          >
            <div className="relative rounded-xl w-full h-full col-span-7 shadow-2xl overflow-hidden group m-2">
              <Link href={"/"}>
                <div
                  className="absolute w-full h-full rounded-xl bg-gradient-to-br from-AAsecondary/30 to-AAprimary/20
                transition-all opacity-10 hover:opacity-0 hover:cursor-pointer duration-500 z-10
                group-hover:scale-105 transform"
                ></div>
              </Link>
              <Img src={"/posthmous.jpg"} alt={"Project Screen shot"} className={`w-full rounded-xl h-full object-cover
                transition-transform duration-500 group-hover:scale-110`} />
              <div className="absolute inset-0 rounded-xl ring-1 ring-white/20"></div>
            </div>
          </div>

          {/* right Content */}
          <div className=" md:absolute py-4  md:grid md:grid-cols-12 w-full h-full  content-center ">
            {/* background for text in mobile responsive */}
            <div className="absolute w-full h-full bg-opacity-70 z-0">
              <div className="relative w-full h-full">
                <div className="absolute w-full h-full   z-10"></div>
                <div className="absolute w-full h-full z-10"></div>
              </div>
            </div>

            <div
              className="px-8 pt-8 sm:pt-12 md:py-0 xl:col-span-6 xl:col-start-7 col-start-5
              col-span-8 flex flex-col items-start md:items-end space-y-3"
            >
              <div className="flex flex-col space-y-1 md:items-end z-10">
                <span className="text-AAsecondary text-base">In progess</span>
                <Link href={"/"}>
                  <span className=" md:text-gray-200 text-AAsecondary font-bold text-xl hover:cursor-pointer">
                    Posthmous AI
                  </span>
                </Link>
              </div>
              <div className="w-full md:backdrop-blur-lg  md:bg-white/10  rounded-md py-6 md:p-6  z-10">
                <p className="text-gray-300 md:text-gray-400 text-left md:text-right">
                  This is an ongoing project where we <span className="text-AAsecondary">model a person&apos;s personality</span> using their <span className="text-AAsecondary">social media profile</span> data and create a <span className="text-AAsecondary">virtual clone</span> using advanced <span className="text-AAsecondary">deepfake technology</span>. The system analyzes behavioral patterns, communication styles, and personal preferences to build an accurate digital representation that can interact authentically as the original person.
                </p>
              </div>
              <ul
                className="flex flex-wrap w-full text-gray-300 md:text-gray-400
               text-sm font-Text2 md:justify-end"
              >
                <span className="pr-4 z-10">AI/ML</span>
                <span className="pr-4 z-10">Deepfake</span>
                <span className="pr-4 z-10">Personality Modeling</span>
                <span className="pr-4 z-10">Social Media Analysis</span>
              </ul>
              <div className="z-10 flex fle-row space-x-5 ">
               {/* <GithubIcon link="" /> */}
               {/* <ExternalLink url={"typing"} router={router} /> */}
              </div>
            </div>
          </div>
        </div>

        {/* // ?  Project 4 */}
        <div data-aos="fade-up" className="relative md:grid md:grid-cols-12 w-full md:h-96  ">
          {/* Left image */}
          <div
            className="hidden bg-transparent z-10  py-6 px-4
          absolute md:grid grid-cols-12 w-full h-full  content-center "
          >
            <div className="relative rounded-xl w-full h-full col-start-6 col-span-7 shadow-2xl overflow-hidden group m-2">
              <Link href={"/"}>
                <div
                  className="absolute w-full h-full rounded-xl bg-gradient-to-br from-AAsecondary/30 to-AAprimary/20
                transition-all opacity-10 hover:opacity-0 hover:cursor-pointer duration-500 z-10
                group-hover:scale-105 transform"
                ></div>
              </Link>
              <Img src={"/NLP.jpg"} alt={"Project Screen shot"} className={`w-full rounded-xl h-full object-cover
                transition-transform duration-500 group-hover:scale-110`} />
              <div className="absolute inset-0 rounded-xl ring-1 ring-white/20"></div>
            </div>
          </div>

          {/* right Content */}
          <div className=" md:absolute py-4  md:grid md:grid-cols-12 w-full h-full  content-center ">
            {/* background for text in mobile responsive */}
            <div className="absolute w-full h-full bg-opacity-70 z-0 md:order-2">
              <div className="relative w-full h-full">
                <div className="absolute w-full h-full   z-10"></div>
                <div className="absolute w-full h-full z-10"></div>
              </div>
            </div>

            <div
              className="px-8 pt-8 sm:pt-12 md:py-0 xl:col-span-6
              col-span-8 flex flex-col items-start  space-y-3 md:order-1"
            >
              <div className="flex flex-col space-y-1  z-10">
                <span className="text-AAsecondary text-base">In progess</span>
                <Link href={"/"}>
                  <span className=" md:text-gray-200 text-AAsecondary font-bold text-xl hover:cursor-pointer">
                    Financial NLP
                  </span>
                </Link>
              </div>
              <div className="w-full md:backdrop-blur-lg  md:bg-white/10  rounded-md py-6 md:p-6  z-10">
                <p className="text-gray-300 md:text-gray-400 text-left ">
                  This project leverages advanced <span className="text-AAsecondary">Natural Language Processing</span> to analyze <span className="text-AAsecondary">company documents and financial reports</span> to determine if they are <span className="text-AAsecondary">investment worthy</span>. The system processes earnings reports, SEC filings, and quarterly statements using <span className="text-AAsecondary">sentiment analysis</span> and <span className="text-AAsecondary">financial entity extraction</span>. It identifies key financial metrics, risk factors, and management sentiment to generate comprehensive <span className="text-AAsecondary">investment scores</span>. The AI model can detect subtle language patterns that indicate company performance trends, helping investors make <span className="text-AAsecondary">data-driven decisions</span> by automating the analysis of complex financial documents.
                </p>
              </div>
              <ul
                className="flex flex-wrap w-full text-gray-300 md:text-gray-400
               text-sm font-Text2 md:justify-start"
              >
                <span className="pr-4 z-10">NLP</span>
                <span className="pr-4 z-10">Financial Analysis</span>
                <span className="pr-4 z-10">Sentiment Analysis</span>
                <span className="pr-4 z-10">Machine Learning</span>
                <span className="pr-4 z-10">Document Processing</span>
              </ul>
              <div className="z-10 flex fle-row space-x-5 ">
               {/* <GithubIcon link="" /> */}
               {/* <ExternalLink url={""} router={router} /> */}
              </div>
            </div>
          </div>
        </div>

        {/* // ?  Project 6 */}
      
      </div>
    </div>
  );
}