import {requireContext} from "../../../../lib/session";
import Link from "next/link";
import {centers,pageNumber,members,roles,permissions} from "../../../../lib/management";
import {notFound} from "next/navigation";
import {modules} from "../../../../components/modules";
import {CenterForm,MemberForm,RoleForm} from "../../../../components/access-forms";
import {Workspace} from "../../../../components/workspace";
export default async function Page({params,searchParams}:{params:Promise<{module:string;section:string}>;searchParams:Promise<{page?:string}>}){
 const {module,section}=await params;
 const item=modules.find(m=>m.en.toLowerCase()===module);
 if(!item||!item.sections.some((_,i)=>String(i+1)===section))notFound();
 const {session,context}=await requireContext();
 const page=pageNumber((await searchParams).page);
 const admin=context.roleHints.platformAdmin,owner=context.roleHints.owner;
 let content:React.ReactNode=undefined;
 if(module==="tenants"&&(admin||owner)){if(section==="1"&&admin)content=<Link className="tile section-tile" href="/management">ورود به مدیریت مرکزی مشتریان</Link>;if(section==="2")content=<><CenterList items={await centers(session,context.tenantId,page)} page={page}/><section className="management-card"><CenterForm/></section></>}
 if(module==="access"&&(admin||owner)){
 if(section==="1"&&admin){const list=await members(session,context.tenantId,page);content=<><section className="management-card"><h2>اعضای مشتری فعال</h2><div className="management-table-wrap"><table className="management-table"><thead><tr><th>شناسه کاربر</th><th>نقش</th><th>عملیات</th></tr></thead><tbody>{list.map(m=><tr key={m.userId}><td>{m.userId}</td><td>{m.tenantRole}</td><td><MemberForm user={m.userId} role={m.tenantRole}/></td></tr>)}</tbody></table>{list.length===0&&<p>موردی برای نمایش نیست.</p>}</div><Pagination page={page} count={list.length}/></section><section className="management-card"><h2>افزودن عضو</h2><MemberForm/></section></>}
 if(context.modules.accessControl===true&&section==="2"){const [list,known]=await Promise.all([roles(session,context.tenantId),permissions(session,context.tenantId)]);content=<><section className="management-card"><h2>نقش‌های اختصاصی (حداکثر ۲۰۰ مورد)</h2><div className="permission-grid">{list.map(r=><div className="permission-tile" key={r.id}><strong>{r.name}</strong><span>{r.permissions.map(p=>p.permission).join("، ")}</span></div>)}</div>{list.length===0&&<p>موردی برای نمایش نیست.</p>}</section><section className="management-card"><RoleForm known={known}/></section></>}
 if(context.modules.accessControl===true&&section==="3"){const known=await permissions(session,context.tenantId);content=<section className="management-card"><h2>فهرست مجوزهای سامانه</h2><div className="permission-grid">{known.map(p=><div className="permission-tile" dir="ltr" key={p}>{p}</div>)}</div></section>}
 }
 return <Workspace account={session.displayName} access={context.roleHints} enabled={context.modules} moduleId={module} sectionId={section}>{content}</Workspace>;
}

function CenterList({items,page}:{items:Awaited<ReturnType<typeof centers>>;page:number}){return <section className="management-card"><h2>مراکز رسانه‌ای مشتری فعال</h2><div className="management-table-wrap"><table className="management-table"><thead><tr><th>نام</th><th>توضیحات</th><th>نوع (کد)</th></tr></thead><tbody>{items.map(c=><tr key={c.publicId}><td>{c.name}</td><td>{c.description}</td><td>{c.vodType===10?"VOD":c.vodType===20?"AOD":c.vodType}</td></tr>)}</tbody></table>{items.length===0&&<p>موردی برای نمایش نیست.</p>}</div><nav className="tenant-pagination" aria-label="صفحه بندی مراکز">{page>1&&<Link href={"?page="+(page-1)}>صفحه قبل</Link>}{items.length===25&&page<100000&&<Link href={"?page="+(page+1)}>صفحه بعد</Link>}</nav></section>}

function Pagination({page,count}:{page:number;count:number}){return <nav className="tenant-pagination" aria-label="صفحه بندی">{page>1&&<Link href={"?page="+(page-1)}>صفحه قبل</Link>}{count===25&&page<100000&&<Link href={"?page="+(page+1)}>صفحه بعد</Link>}</nav>}
