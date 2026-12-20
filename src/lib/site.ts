export const SITE = {
  name: "KhanqahBD",
  khanqah: "Khanqah Imdadia Ashrafia Akhtaria",
  hazrat: "Hazrat Maulana Shah Abdul Matin Bin Hussain Sahib (db)",
  hazratBanner: "HAZRAT MAULANA SHAH ABDUL MATEEN Bin Hussain Saheb",
  titles: ["Tarjuman-e-Akabir","Shaikh-ul-Hadith","Shaikh-ul-Ulama","Arifbillah","Rumi-e-Zamana"],
  lineage: "Khalifa Mujaaz-e-bayt of Shaikh-ul-Arab wal Ajam, Arifbillah, Mujaddid-e-Zamana Hazrat Maulana Shah Hakeem Muhammad Akhtar Saheb رحمة الله عليه",
  whatsapp: "https://wa.me/+8801715801869",
  whatsappLabel: "(+880)-1715-80-18-69",
  telegram: "https://t.me/KhanqahBD",
  email: "info@khanqahbd.com",
  play: "https://play.google.com/store/apps/details?id=com.khanqahbd",
  appStore: "https://apps.apple.com/us/app/khanqah-bd/id1537836388",
  address: "Khanqah Imdadia Ashrafia Akhtaria, 44/6 DhalkaNagar, Ganderia, Dhaka 1204, Bangladesh",
  mapEmbed: "https://www.google.com/maps?q=Baitul+Haque+Jame+Masjid+Dhalka+Nagar+Dhaka&output=embed",
  banner2: "https://api.khanqahbd.com/storage/others/5ea82a865d712-banner-2.jpg",
  // original header artwork from khanqahbd.com (verified live 2026-12-20)
  logo: "https://khanqahbd.com/assets/images/logo.png",
  shaikhName: "https://khanqahbd.com/assets/images/hazrat-shaikh-name.png",
  khalifa: "https://khanqahbd.com/assets/images/khalifa-mijaaz-e-bait.png",
  walaName: "https://khanqahbd.com/assets/images/hazrat-wala-name.png",
  original: "https://khanqahbd.com",
};
export type NavItem = { label: string; href: string; children?: {label:string;href:string}[] };
const cat = (s:string)=>`/bayanaat/category/${s}`;
export const NAV: NavItem[] = [
  {label:"HOME",href:"/"},
  {label:"BAYAN",href:"/bayanaat/waiz/maulana-shah-abdul-mateen-sahib",children:[
    {label:"All Bayan",href:"/bayanaat/waiz/maulana-shah-abdul-mateen-sahib"},
    {label:"Juma Bayan",href:cat("juma-bayan")},{label:"Monthly / Mashik Ijtima",href:cat("mashik-ijtima")},
    {label:"Khanqah Majlis",href:cat("khanqah-majlis")},{label:"Important Audios",href:cat("important-audios")},
    {label:"Weekly / Tuesday Majlis",href:cat("tuesday-majlis")},{label:"Mp4 Clips",href:"/clips/category/mp4-clips"}]},
  {label:"SAFAR BAYAN",href:cat("safar-bayan"),children:[
    {label:"All Safar Bayan",href:cat("safar-bayan")},{label:"Umra 2019",href:cat("umra-2019")},
    {label:"Umra 2018",href:cat("umra-2018")},{label:"Hajj",href:cat("safar-hajj")},
    {label:"Chatgam",href:cat("safar-chatgam")},{label:"Sandwip",href:cat("safar-sandwip")},
    {label:"Others",href:cat("safar-others")}]},
  {label:"RAMAZAN",href:cat("ramazan-2022"),children:[2022,2021,2020,2019,2018,2017,2016,2015].map(y=>({label:`Ramazan ${y}`,href:cat(`ramazan-${y}`)}))},
  {label:"URDU BAYAN",href:"/selected-bayanaat/urdu-bayan"},
  {label:"KOBITA",href:"/ashaars"},
  {label:"BOOKS",href:"/books/category/bangla-books",children:[
    {label:"Bangla Books",href:"/books/category/bangla-books"},{label:"Urdu Books",href:"/books/category/urdu-books"},
    {label:"English Books",href:"/books/category/english-books"},{label:"French Books",href:"/books/category/french-books"},
    {label:"Pushto Books",href:"/books/category/pushto-books"},{label:"Sindhi Books",href:"/books/category/sindhi-books"}]},
  {label:"POSTERS",href:"/documents/bangla",children:[
    {label:"Bangla Posters",href:"/documents/bangla"},{label:"Urdu Posters",href:"/documents/urdu"},
    {label:"English Posters",href:"/documents/english"}]},
  {label:"ASK HAZRAT",href:"/ask-hazrat"},
];
export const CATEGORIES: Record<string,{title:string;bn:string;desc?:string}> = {
  "juma-bayan":{title:"Juma Lectures",bn:"জুমার বয়ান",desc:"Before Juma Bayan and After Juma Majlis"},
  "mashik-ijtima":{title:"Monthly Ijtima Lectures",bn:"মাসিক ইজতেমা"},
  "khanqah-majlis":{title:"Khanqah Majalis",bn:"খানকাহ মজলিস"},
  "safar-bayan":{title:"Safar Lectures",bn:"সফরের বয়ান"},
  "important-audios":{title:"Important Lectures",bn:"গুরুত্বপূর্ণ বয়ান"},
  "tuesday-majlis":{title:"Weekly Majalis",bn:"সাপ্তাহিক মজলিস",desc:"Tuesday Majlis"},
  "urdu-bayan":{title:"Urdu Bayan",bn:"উর্দু বয়ান"},
  "bangla-kobita":{title:"Bangla Kobita",bn:"বাংলা কবিতা"},
  "urdu-ashar":{title:"Urdu Ashaar",bn:"উর্দু আশআর"},
  "zikr-majlis":{title:"Zikr Majalis",bn:"যিকির মজলিস"},
  "malfuzat":{title:"Malfuzat",bn:"মালফুজাত"},
  "umra-2019":{title:"Umra 2019",bn:"উমরা ২০১৯"},"umra-2018":{title:"Umra 2018",bn:"উমরা ২০১৮"},
  "safar-hajj":{title:"Hajj Safar",bn:"হজের সফর"},"safar-chatgam":{title:"Chatgam Safar",bn:"চাটগাঁ সফর"},
  "safar-sandwip":{title:"Sandwip Safar",bn:"সন্দ্বীপ সফর"},"safar-others":{title:"Other Safar",bn:"অন্যান্য সফর"},
};
for(let y=2015;y<=2022;y++) CATEGORIES[`ramazan-${y}`]={title:`Ramazan ${y}`,bn:`রমজান ${y}`};
export const catTitle=(s:string)=>CATEGORIES[s]||{title:s.split("-").map(w=>w[0]?.toUpperCase()+w.slice(1)).join(" "),bn:""};
export const SAFAR = ["Umra 2019","Dhaka","Barisal","Umra 2018","Others","Chatgam","Sandwip","Hajj"];
export const SCHEDULE = [
  {day:"Friday Bayan",place:"Bait ul Haq Jamia Masjid",items:["Before Juma Bayan (1pm BST)","After Juma Majlis (2:15pm BST)"]},
  {day:"Tuesday Bayan",place:"Khanqah Majlis",items:["After Asar Namaz"]},
  {day:"Monthly Ijtima",place:"Second Thursday of Every Month",items:["After Asar"]},
];
