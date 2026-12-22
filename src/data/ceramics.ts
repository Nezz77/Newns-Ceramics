export type Collection = "utilitarian-ware" | "houses";
export type Ceramic = {
  slug: string; name: string; collection: Collection; category: string;
  description: string; images: {src:string; alt:string}[];
  dimensions?: string; materials?: string; glaze?: string;
  availability?: "Available" | "Sold" | "On request";
  featured: boolean; isPlaceholder: boolean;
};
export const filters = ["All","Mugs and Cups","Bowls","Plates","Jugs","Vessels","Other Ceramics"];
const specimen = (slug:string,name:string,collection:Collection,category:string,description:string,photo:string):Ceramic => ({
  slug,name,collection,category,description,images:[{src:"/images/ceramics/"+photo+".webp",alt:"Illustrative reference of "+name.toLowerCase()}],featured:true,isPlaceholder:true
});
export const ceramics:Ceramic[] = [
  specimen("stoneware-mug","Speckled stoneware mug","utilitarian-ware","Mugs and Cups","A tactile vessel with softly rounded edges and a speckled finish.","mug"),
  specimen("earth-glazed-bowl","Earth-glazed bowl","utilitarian-ware","Bowls","A generous bowl with an earthy surface and a gently curved silhouette.","bowl"),
  specimen("glazed-plate","Glazed dinner plate","utilitarian-ware","Plates","A simple, wide form with a softly textured surface.","plate"),
  specimen("rustic-pitcher","Rustic pitcher","utilitarian-ware","Jugs","A sculptural pouring vessel with an organic profile.","pitcher"),
  specimen("cottage","Ceramic cottage","houses","Cottages","A small architectural form with a pitched roof and textured walls.","cottage"),
  specimen("townhouses","A pair of houses","houses","Townhouses","Two miniature architectural forms with distinct proportions and surface detail.","townhouses")
];
export const collectionNames:Record<Collection,string>={"utilitarian-ware":"Utilitarian Ware",houses:"Houses"};
