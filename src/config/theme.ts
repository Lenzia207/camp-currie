import { Color } from "maplibre-gl";

const color = {
    background: "#F8F7F3",
    primary: "#5D735F",
    black: "#3A3A3A",
    white: "#ffffff",
    yellow: "#E5A130",
    foreground: "",
};

export const theme = {
    color,

    font: {
        titleLarge: {
            fontSize: "2.5rem",
            fontWeight: "bold",
        },
        titleSmall: {
            fontSize: "1rem",
            fontWeight: "bold",
        },
        paragraph: {
            fontFamily: "Roboto Flex",
            fontSize: "1.25rem",
            lineHeight: "1.75rem",
            fontWeight: "light",
        }
    }
}