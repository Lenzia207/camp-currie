import { HomePageData } from "../types/types";

export const mockHomeData: HomePageData = {
  aboutSection: {
    cards: [
      {
        id: "1",
        title: "Geschichte",
        description:
          "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam …",
        icon: "BookOpenText",
      },
      {
        id: "2",
        title: "Vision",
        description:
          "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam …",
        icon: "Sun",
      },
      {
        id: "3",
        title: "Philosophie",
        description:
          "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam …",
        icon: "Shell",
      },
    ],
  },
  hofSection: {
    title: "Der Hof",
    description:
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam …",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=…",
  },
};
