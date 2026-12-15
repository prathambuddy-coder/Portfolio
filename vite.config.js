import { defineConfig } from "vite";

export default defineConfig({
  optimizeDeps: {
    include: [
      "react",
      "react-dom/client",
      "lucide-react",
      "react-icons/si",
      "gsap",
      "@gsap/react",
      "gsap/ScrollTrigger",
      "gsap/SplitText",
    ],
  },
});
