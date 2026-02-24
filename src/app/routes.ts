import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./components/HomePage";
import { AboutPage } from "./components/AboutPage";
import { BlogsPage } from "./components/BlogsPage";
import { FAQPage } from "./components/FAQPage";
import { CommutePage } from "./components/CommutePage";
import { NotFound } from "./components/NotFound";
import { XPage } from "./components/socials/XPage";
import { InstagramPage } from "./components/socials/InstagramPage";
import { LinkedInPage } from "./components/socials/LinkedInPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "blogs", Component: BlogsPage },
      { path: "faq", Component: FAQPage },
      { path: "commute", Component: CommutePage },
      { path: "social/x", Component: XPage },
      { path: "social/instagram", Component: InstagramPage },
      { path: "social/linkedin", Component: LinkedInPage },
      { path: "*", Component: NotFound },
    ],
  },
]);
