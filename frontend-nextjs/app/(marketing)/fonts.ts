import localFont from "next/font/local";

export const aeonik = localFont({
    src: [
        {
            path: "../../public/fonts/nvg8/Aeonik/Aeonik-Air.woff2",
            weight: "100",
            style: "normal",
        },
        {
            path: "../../public/fonts/nvg8/Aeonik/Aeonik-Thin.woff2",
            weight: "200",
            style: "normal",
        },
        {
            path: "../../public/fonts/nvg8/Aeonik/Aeonik-Light.woff2",
            weight: "300",
            style: "normal",
        },
        {
            path: "../../public/fonts/nvg8/Aeonik/Aeonik-Regular.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "../../public/fonts/nvg8/Aeonik/Aeonik-Medium.woff2",
            weight: "500",
            style: "normal",
        },
        {
            path: "../../public/fonts/nvg8/Aeonik/Aeonik-Bold.woff2",
            weight: "700",
            style: "normal",
        },
        {
            path: "../../public/fonts/nvg8/Aeonik/Aeonik-Black.woff2",
            weight: "900",
            style: "normal",
        },
    ],
    variable: "--font-aeonik",
    display: "swap",
    preload: true,
});

export const grotesk = localFont({
    src: [
        {
            path: "../../public/fonts/nvg8/OldschoolGrotesk/OldschoolGrotesk-ExtraBold.woff2",
            weight: "800",
            style: "normal",
        },
        {
            path: "../../public/fonts/nvg8/OldschoolGrotesk/OldschoolGrotesk-Heavy.woff2",
            weight: "900",
            style: "normal",
        },
    ],
    variable: "--font-grotesk",
    display: "swap",
    preload: true,
});

export const nvg8FontVariables = `${aeonik.variable} ${grotesk.variable}`;
