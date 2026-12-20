import { PageHead } from "@/components/ui";
import { AskHazratForm } from "@/components/forms";
import { SITE } from "@/lib/site";
export const metadata={title:"Ask Hazrat"};
export default function Page(){
  return <div className="mx-auto max-w-3xl pt-3 md:pt-4">
    <PageHead title="Ask Hazrat" bn="হযরতকে প্রশ্ন করুন"
      desc={`Send your Islahi question to ${SITE.hazrat}. Please fill the form carefully — your details stay private.`}/>
    <AskHazratForm/>
  </div>;
}
