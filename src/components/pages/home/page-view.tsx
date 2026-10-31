import { templateStyle as s } from "@/lib/template-style";

import { BlogFilterProvider } from "@/components/ui/blog-filter";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { Hero } from "./Hero";
import { About } from "./About";
import { Metrics } from "./Metrics";
import { Services } from "./Services";
import { Featured } from "./Featured";
import { Testimonials } from "./Testimonials";
import { Press } from "./Press";
import { Spotlight } from "./Spotlight";
import { LatestArticles } from "./LatestArticles";
import { FrequentlyAskedQuestions } from "./FrequentlyAskedQuestions";
import { ClosingSection } from "./ClosingSection";

export function PageView() {
  return (
    <BlogFilterProvider>
      <div data-template-page="home">
        <link rel="stylesheet" href="/template/fonts.css" precedence="fonts" />
        <link
          rel="stylesheet"
          href="/template/home.css"
          precedence="template"
        />
        <div id="main">
          <div
            className={"framer-tixZK framer-ab92r9"}
            style={{ minHeight: "100vh", width: "100%" }}
          >
            <SiteHeader light={false} />
            <div
              className={
                "framer-lcBIT framer-2hBw8 framer-egmTh framer-Qu55w framer-3WdHB framer-V5Wmi framer-EczYv framer-w4Cps framer-qkojj framer-TaQF5 framer-Xa0yN framer-1wttr4k"
              }
              style={{ width: "100%" }}
            >
              <main id="main-content" className={"framer-1q0sg48"}>
                <Hero />
                <About />
                <Metrics />
                <Services />
                <Featured />
                <Testimonials />
                <Press />
                <Spotlight />
                <LatestArticles />
                <FrequentlyAskedQuestions />
                <ClosingSection />
              </main>
            </div>
            <SiteFooter />
          </div>
        </div>
        <div
          id={"svg-templates"}
          style={s({
            position: "absolute",
            overflow: "hidden",
            bottom: "0",
            left: "0",
            width: "0",
            height: "0",
            zIndex: "0",
            contain: "strict",
          })}
          aria-hidden={"true"}
        >
          <svg
            width={"16"}
            height={"16"}
            viewBox={"0 0 16 16"}
            fill={"none"}
            id={"svg329408760_302"}
          >
            <path
              d={
                "M15.5303 7.46973C15.8232 7.76262 15.8232 8.23738 15.5303 8.53027L9.53027 14.5303L8.46973 13.4697L13.1895 8.75H1V7.25H13.1895L8.46973 2.53027L9.53027 1.46973L15.5303 7.46973Z"
              }
              fill={"white"}
            ></path>
          </svg>

          <svg
            width={"6"}
            height={"14"}
            viewBox={"0 0 6 14"}
            fill={"none"}
            id={"svg1650045600_154"}
          >
            <path opacity={"0.5"} d={"M5 1L1 13"} stroke={"#8E8E8E"}></path>
          </svg>

          <svg
            display={"block"}
            id={"1500478530"}
            role={"presentation"}
            viewBox={"0 0 24 24"}
            xmlns={"http://www.w3.org/2000/svg"}
          >
            <path
              d={"M 10 0 L 0 10 L 10 20"}
              fill={"transparent"}
              height={"20px"}
              id={"sH0_bd2WJ"}
              strokeDasharray={""}
              strokeLinecap={"butt"}
              strokeLinejoin={"round"}
              strokeWidth={"var(--10eomss, 1.5)"}
              stroke={
                "var(--1d3cxyp, var(--token-1d1ea943-1744-4c31-a451-65d4c25fbbfe, rgb(27, 31, 75)))"
              }
              transform={"translate(6 2)"}
              width={"10px"}
            ></path>
          </svg>

          <svg
            display={"block"}
            id={"2458945330"}
            role={"presentation"}
            viewBox={"0 0 24 24"}
            xmlns={"http://www.w3.org/2000/svg"}
          >
            <path
              d={"M 0 0 L 10 10 L 0 20"}
              fill={"transparent"}
              height={"20px"}
              id={"It6Kb6jZ2"}
              strokeDasharray={""}
              strokeLinecap={"butt"}
              strokeLinejoin={"round"}
              strokeWidth={"var(--10eomss, 1.5)"}
              stroke={
                "var(--1d3cxyp, var(--token-1d1ea943-1744-4c31-a451-65d4c25fbbfe, rgb(27, 31, 75)))"
              }
              transform={"translate(8 2)"}
              width={"10px"}
            ></path>
          </svg>

          <svg
            display={"block"}
            id={"697413964"}
            role={"presentation"}
            viewBox={"0 0 24 24"}
            xmlns={"http://www.w3.org/2000/svg"}
          >
            <path
              d={"M 0 0 L 0 17"}
              fill={"transparent"}
              height={"17px"}
              id={"jrf1MySaP"}
              strokeDasharray={""}
              strokeLinecap={"butt"}
              strokeLinejoin={"miter"}
              strokeMiterlimit={"10"}
              strokeWidth={"var(--10eomss, 1.5)"}
              stroke={
                "var(--1d3cxyp, var(--token-1d1ea943-1744-4c31-a451-65d4c25fbbfe, rgb(27, 31, 75)))"
              }
              transform={"translate(12 3.5)"}
              width={"1px"}
            ></path>
            <path
              d={"M 17 0 L 0 0"}
              fill={"transparent"}
              height={"1px"}
              id={"xtY6uE7HI"}
              strokeDasharray={""}
              strokeLinecap={"butt"}
              strokeLinejoin={"miter"}
              strokeMiterlimit={"10"}
              strokeWidth={"var(--10eomss, 1.5)"}
              stroke={
                "var(--1d3cxyp, var(--token-1d1ea943-1744-4c31-a451-65d4c25fbbfe, rgb(27, 31, 75)))"
              }
              transform={"translate(3.5 12)"}
              width={"17px"}
            ></path>
          </svg>

          <svg
            display={"block"}
            id={"2620154442"}
            role={"presentation"}
            viewBox={"0 0 24 24"}
            xmlns={"http://www.w3.org/2000/svg"}
          >
            <path
              d={"M 0 15 L 15 0 M 15 11 L 15 0 L 4 0"}
              fill={"transparent"}
              height={"15px"}
              id={"Qoy1B1zYP"}
              strokeDasharray={""}
              strokeLinecap={"butt"}
              strokeLinejoin={"miter"}
              strokeMiterlimit={"10"}
              strokeWidth={"var(--10eomss, 1.5)"}
              stroke={
                "var(--1d3cxyp, var(--token-1d1ea943-1744-4c31-a451-65d4c25fbbfe, rgb(27, 31, 75)))"
              }
              transform={"translate(4 5)"}
              width={"15px"}
            ></path>
          </svg>
        </div>
      </div>
    </BlogFilterProvider>
  );
}
