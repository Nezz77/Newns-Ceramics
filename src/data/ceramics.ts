export type Collection = "utilitarian-ware" | "houses";
export type Ceramic = {
  slug: string; name: string; collection: Collection; category: string;
  description: string; images: {src:string; alt:string}[];
  dimensions?: string; materials?: string; glaze?: string;
  availability?: "Available" | "Sold" | "On request";
  featured: boolean; isPlaceholder: boolean;
};
export const filters = ["All","Mugs and Cups","Bowls","Plates","Other Ceramics"];
const photo = (id:number|string,alt:string) => ({
  src: "/studio/" + (typeof id==="number" ? "IMG_"+id : id) + ".webp", alt
});
function piece(slug:string,name:string,category:string,description:string,images:Ceramic["images"],featured=true):Ceramic {
  const collection = filters.includes(category) ? "utilitarian-ware" : "houses";
  return {slug,name,collection,category,description,images,featured,isPlaceholder:false};
}
export const ceramics:Ceramic[] = [
  piece("cup-and-saucer","Cup and saucer","Mugs and Cups","A low, wide cup with a loop handle and a matching saucer. A fine brown line traces the pale rim.",[
    photo(3359,"Pale glazed cup resting on its saucer"),photo(3358,"Cup with the saucer upright behind it")
  ]),
  piece("arched-house","House with an arched doorway","Houses","A recessed entrance sits between a tall arched window and a projecting garage. Follow the design from the building to the cut clay walls.",[
    photo(2923,"Ochre ceramic house with a central arch and garage"),photo("reference","The original building with a tall arched window"),photo(3110,"Window and door outlines marked in clay"),photo(3332,"Arches cut into the clay panels"),photo(2797,"Clay walls assembled before finishing")
  ]),
  piece("blue-mug","Blue spiral mug","Mugs and Cups","Raised spirals curl around a deep blue mug, catching lighter tones along their edges.",[
    photo(2668,"Blue mug with applied spiral decoration and a curved handle")
  ]),
  piece("bowls","Bowls in progress","Bowls","A row of round bowls dries beside shallow dishes on the studio table.",[photo(2960,"Unfinished bowls and small dishes arranged on a board")]),
  piece("shopfront","Clay shopfront","Facades","A projecting bay and a pediment above the door give depth to this two-storey facade.",[
    photo(3374,"Clay facade with two upper windows and a bay below"),photo(3337,"Measured pencil drawing of the facade")
  ]),
  piece("plates","Plates in progress","Plates","Concentric throwing marks follow the shallow rims of these freshly formed plates.",[
    photo(2624,"A line of newly thrown plates"),photo(2940,"Small plates drying on individual boards")
  ]),
  piece("lizards","Clay lizards","Other Ceramics","Small clay lizards with curling tails spread across a circular board.",[photo(3255,"Clay lizards arranged together on a round work surface")],false)
];
export const collectionNames:Record<Collection,string>={"utilitarian-ware":"Utilitarian Ware",houses:"Houses"};
