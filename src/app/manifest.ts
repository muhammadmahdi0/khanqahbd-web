import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name:"KhanqahBD", short_name:"KhanqahBD",
    description:"Bayan, live majlis, kobita and books — Khanqah Imdadia Ashrafia Akhtaria",
    start_url:"/", display:"standalone", background_color:"#faf6ec", theme_color:"#132232",
    icons:[{src:"/icon.svg",sizes:"any",type:"image/svg+xml"}] };
}
