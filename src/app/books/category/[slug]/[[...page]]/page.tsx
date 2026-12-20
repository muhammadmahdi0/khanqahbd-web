import { BooksPage } from "@/components/books-page";
import { pageNum } from "@/components/list-page";
export const dynamic="force-dynamic";
export default async function Page({params,searchParams}:{params:Promise<{slug:string;page?:string[]}>;searchParams:Promise<{q?:string}>}){
  const {slug,page}=await params; const {q=""}=await searchParams;
  return <BooksPage slug={slug} page={pageNum(page)} q={q}/>;
}
