import { PageHead } from "@/components/ui";
import { SITE } from "@/lib/site";
export const metadata={title:"Privacy Policy"};
const SECTIONS:[string,string][]=[
["Information Collection and Use","KhanqahBD provides bayan, kobita, books, posters and live majlis audio. We do not ask you to create an account to listen or read. If you contact us by email, WhatsApp or Telegram, we use the details you share only to reply to you."],
["Log Data","Like most websites, our hosting provider may record basic technical information when you visit — such as your browser type, device, pages visited and time of visit — to keep the service secure and understand general usage."],
["Cookies","This site may use small cookies or local storage to remember preferences such as dark or light mode. You can clear these at any time in your browser settings; the site will continue to work."],
["Service Providers","We rely on third-party services for hosting, media delivery, maps and app distribution (for example Vercel, Google Maps, Google Play and the Apple App Store). Those providers handle data under their own privacy policies."],
["Security","We take reasonable steps to protect the service and any information you send us. No method of transmission over the internet is completely secure, so please avoid sending sensitive personal information through contact channels."],
["Changes to This Privacy Policy","We may update this policy from time to time. Any change will be published on this page, and continued use of the site after a change means you accept the updated policy."],
];
export default function Page(){
  return <div className="mx-auto max-w-3xl pt-3 md:pt-4"><PageHead title="Privacy Policy" bn="গোপনীয়তা নীতি"/>
    <div className="card space-y-7 p-6 md:p-9">
      {SECTIONS.map(([h,b])=><section key={h}><h2 className="text-lg font-extrabold" style={{color:"var(--teal)"}}>{h}</h2>
        <p className="mt-1.5 leading-relaxed" style={{color:"var(--muted)"}}>{b}</p></section>)}
      <section><h2 className="text-lg font-extrabold" style={{color:"var(--teal)"}}>Contact Us</h2>
        <p className="mt-1.5 leading-relaxed" style={{color:"var(--muted)"}}>
          Questions about this policy: <a className="font-bold underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> · {SITE.address}</p></section>
    </div>
  </div>;
}
