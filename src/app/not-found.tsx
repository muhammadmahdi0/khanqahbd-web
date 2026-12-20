import Link from "next/link";
export default function NotFound(){
  return <div className="card pattern mx-auto mt-10 max-w-xl px-6 py-16 text-center">
    <p className="ar text-3xl" style={{color:"var(--gold)"}}>السلام عليكم</p>
    <h1 className="mt-3 text-3xl font-extrabold">Page Not Found</h1>
    <p className="bn mt-2" style={{color:"var(--muted)"}}>আপনি যে পেজটি খুঁজছেন তা পাওয়া যায়নি।</p>
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      <Link href="/" className="btn btn-teal">Home</Link>
      <Link href="/bayanaat/waiz/maulana-shah-abdul-mateen-sahib" className="btn btn-ghost">All Bayan</Link>
      <Link href="/books/category/bangla-books" className="btn btn-ghost">Books</Link>
    </div>
  </div>;
}
