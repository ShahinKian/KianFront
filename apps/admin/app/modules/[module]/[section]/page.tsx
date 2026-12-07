import {requireContext} from "../../../../lib/session";
import Link from "next/link";
import {centers,pageNumber} from "../../../../lib/management";
import {notFound} from "next/navigation";
import {modules} from "../../../../components/modules";
import {Workspace} from "../../../../components/workspace";
export default async function Page({params,searchParams}:{params:Promise<{module:string;section:string}>;searchParams:Promise<{page?:string}>}){
 const {module,section}=await params;
 const item=modules.find(m=>m.en.toLowerCase()===module);
 if(!item||!item.sections.some((_,i)=>String(i+1)===section))notFound();
 const {session,context}=await requireContext();
 const page=pageNumber((await searchParams).page);
 const content=module==="tenants"&&context.roleHints.platformAdmin?(section==="1"?<Link className="tile section-tile" href="/management">ورود به مدیریت مرکزی مشتریان</Link>:<CenterList items={await centers(session,context.tenantId,page)} page={page}/>):undefined;
 return <Workspace account={session.displayName} access={context.roleHints} enabled={context.modules} moduleId={module} sectionId={section}>{content}</Workspace>;
}

function CenterList({items,page}:{items:Awaited<ReturnType<typeof centers>>;page:number}){return <section className="management-card"><h2>مراکز رسانه‌ای مشتری فعال</h2><div className="management-table-wrap"><table className="management-table"><thead><tr><th>نام</th><th>توضیحات</th><th>نوع (کد)</th></tr></thead><tbody>{items.map(c=><tr key={c.publicId}><td>{c.name}</td><td>{c.description}</td><td>{c.vodType}</td></tr>)}</tbody></table>{items.length===0&&<p>موردی برای نمایش نیست.</p>}</div><nav className="tenant-pagination" aria-label="صفحه بندی مراکز">{page>1&&<Link href={"?page="+(page-1)}>صفحه قبل</Link>}{items.length===25&&page<100000&&<Link href={"?page="+(page+1)}>صفحه بعد</Link>}</nav></section>}
