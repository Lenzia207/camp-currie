export type Area = {
  id: string;
  title: string;
  coords: string;
};

const polygonAreas: Area[] = [
  {
    id: "hasen",
    
    title: "Hasen",
    coords:
      "380,451,504,511,632,415,654,290,540,307,465,313,407,338",
  },
  {
    id: "wald",
    title: "Wald",
    coords:
      "129,239,108,305,107,389,182,482,247,524,358,529,326,392,182,235",
  },
  {
    id: "sumpf",
    title: "Sumpf",
    coords:
      "1269,260,1265,315,1237,352,1233,392,1334,448,1495,430,1503,289,1393,258",
  },
];

export default polygonAreas;