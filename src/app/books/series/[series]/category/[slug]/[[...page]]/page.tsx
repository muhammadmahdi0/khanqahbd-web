import { BooksPage } from "@/components/books-page";
import { pageNum } from "@/components/list-page";
export const dynamic="force-dynamic";
export default async function Page({params,searchParams}:{params:Promise<{series:string;slug:string;page?:string[]}>;searchParams:Promise<{q?:string}>}){
  const {series,slug,page}=await params; const {q=""}=await searchParams;
  return <BooksPage slug={slug} page={pageNum(page)} q={q} series={series}/>;
}
