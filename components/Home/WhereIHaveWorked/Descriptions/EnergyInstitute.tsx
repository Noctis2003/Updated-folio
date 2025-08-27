// components/Experience/EnergyInstitute.js (or wherever you place it)

import React from "react";
import ArrowIcon from "../../../Icons/ArrowIcon"; // Adjust path as needed
import { getTasksTextWithHighlightedKeyword } from "./taskAndType"; // Adjust path

export default function EnergyInstitute() {
  const tasks = [
    {
      text: "Founded NoctisGroup and built their complete website from scratch using Next.js with full SEO optimization for maximum visibility.",
      keywords: ["Founded", "NoctisGroup", "Next.js", "SEO optimization"],
    },
    {
      text: "Created Triberary, the flagship project under NoctisGroup where users can buy and sell items, tweet, make confessions, and collaborate seamlessly.",
      keywords: ["Triberary", "flagship project", "buy and sell", "collaborate"],
    },
    {
      text: "Implemented secure OAuth authentication system and built the entire backend using NestJS with robust API architecture.",
      keywords: ["OAuth", "NestJS", "backend", "API architecture"],
    },
    {
      text: "Deployed backend infrastructure on Azure and frontend on Google Cloud Platform, with everything containerized using Docker for scalability.",
      keywords: ["Azure", "Google Cloud Platform", "Docker", "containerized"],
    },
    {
      text: "Developed the entire platform as a solo developer, handling everything from database design to deployment and maintenance.",
      keywords: ["solo developer", "database design", "deployment", "full-stack"],
    },
  ];

  return (
    <>
      <div className="flex flex-col space-y-5 max-w-xl px-4 md:px-0">
        <div className="flex flex-col spacey-y-2">
          {/* Title */}
          <span className="text-gray-100 sm:text-lg text-sm font-Arimo tracking-wide">
            Founder<span className="text-AAsecondary"> @ NoctisGroup</span>{" "}
            {/* Or your preferred color */}
          </span>
          {/* Date */}
          <span className="font-mono text-xs text-gray-500">Jan 2025 - Present</span>
          <span
            className="font-mono text-xs text-AAsecondary hover:cursor-pointer"
            style={{ fontSize: "0.6rem" }}
            // set on click to open the website
            onClick={() => window.open("https://noctisgroup.online/", "_blank")}
          >
            www.noctisgroup.online
          </span>
        </div>
        <div className="flex flex-col space-y-4 sm:text-sm text-xs">
          {tasks.map((item, index) => {
            return (
              <div key={index} className="flex flex-row space-x-2">
                <ArrowIcon className={"h-5 w-4 text-AAsecondary flex-none"} /> {/* Or your preferred color */}
                <span
                  className="text-gray-500 sm:text-sm text-xs"
                  dangerouslySetInnerHTML={{
                    __html: getTasksTextWithHighlightedKeyword(item.text, item.keywords),
                  }}
                ></span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
