import { ImageSourcePropType } from "react-native";

export type Exercise = {
  title: string;
  description: string;
  image: string | ImageSourcePropType;
  content?: string[];
};

export const excercises: Exercise[] = [
  {
    title: "Practice 1: Deploy a Static Website with GitHub Pages",
    description: "Goal: Deploy a simple HTML/CSS website to GitHub Pages.",
    image:
      "https://miro.medium.com/v2/resize:fit:1400/1*JLYlSLSK8-AZo8gt9UdYqA.jpeg",
    content: [
      "1. Create a basic website (e.g., index.html, style.css).",
      "2. Push the project to a public GitHub repository.",
      "3. Go to Settings > Pages, select the main branch and the / (root) folder.",
      "4. Save and access your live site at: https://your-username.github.io/project-name/",
    ],
  },
  {
    title: "Practice 2: Deploy a React App with Netlify",
    description: "Goal: Deploy a React application using Netlify.",
    image:
      "https://static.agilitycms.com/copy-of-copy-of-blog-covers-2021-11-11t105359.633.jpg?format=auto",
    content: [
      "1. Create a React project using create-react-app.",
      "2. Run npm run build to generate the build folder.",
      "3. Push the project to GitHub.",
      "4. Go to Netlify.com, sign in, and connect your GitHub repo.",
      "5. Select the repo, set the build command (npm run build) and publish folder (build).",
      "6. Deploy and share the live URL Netlify provides.",
    ],
  },
];
