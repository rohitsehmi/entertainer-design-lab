import type { Preview } from "@storybook/nextjs-vite";
import { Geist_Mono, Inter_Tight, Noto_Sans, Noto_Sans_Arabic } from "next/font/google";
import { useLayoutEffect, type ReactNode } from "react";
import "../app/globals.css";
import "./preview.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
});

const fontVariables = `${interTight.variable} ${notoSans.variable} ${geistMono.variable} ${notoArabic.variable}`;

function ThemeFrame({
  theme,
  density,
  product,
  children,
}: {
  theme: string;
  density: string;
  product: string;
  children: ReactNode;
}) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme === "dark" ? "dark" : "light";
    root.dataset.density = density === "compact" ? "compact" : "comfortable";
    root.lang = "en";
    root.dir = "ltr";
    root.classList.add(...fontVariables.split(" "));
  }, [density, theme]);

  return (
    <div className="story-frame" data-product-theme={product === "lab" ? undefined : product}>
      {children}
    </div>
  );
}

const preview: Preview = {
  initialGlobals: {
    theme: "light",
    product: "lab",
    density: "comfortable",
  },
  globalTypes: {
    theme: {
      description: "Default theme. Same roles as the Figma Light and Dark modes.",
      toolbar: {
        title: "Theme",
        dynamicTitle: true,
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
      },
    },
    product: {
      description: "Product frame. Same roles as the Figma Consumer, Premium and Partner modes.",
      toolbar: {
        title: "Frame",
        dynamicTitle: true,
        items: [
          { value: "lab", title: "Marquee" },
          { value: "consumer", title: "Consumer" },
          { value: "premium", title: "Premium" },
          { value: "partner", title: "Partner" },
        ],
      },
    },
    density: {
      description: "Space scale. Hit targets and type stay the same.",
      toolbar: {
        title: "Density",
        dynamicTitle: true,
        items: [
          { value: "comfortable", title: "Comfortable" },
          { value: "compact", title: "Compact" },
        ],
      },
    },
  },
  decorators: [
    (Story, context) => (
      <ThemeFrame
        theme={String(context.globals.theme ?? "light")}
        density={String(context.globals.density ?? "comfortable")}
        product={String(context.globals.product ?? "lab")}
      >
        <Story />
      </ThemeFrame>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    controls: { expanded: true },
  },
};

export default preview;
