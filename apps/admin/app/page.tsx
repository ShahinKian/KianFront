"use client";
import {useState} from "react";
import {LayoutGrid,Building2,Users,Clapperboard,RadioTower,GraduationCap,Megaphone,Wallet,HardDrive,Palette,ChartNoAxesCombined,Bell,Settings,Search,Sun,Moon,ArrowUpLeft,ArrowRight,Globe} from "lucide-react";
const modules=[
{title:"مدیریت مشتریان",en:"Tenants",icon:Building2,color:"#2563eb",desc:"سازمان‌ها و مراکز رسانه‌ای",sections:["مشتریان","مراکز رسانه‌ای"]},
{title:"کاربران و دسترسی‌ها",en:"Access",icon:Users,color:"#7c3aed",desc:"نقش‌ها و مجوزها",sections:["کاربران","نقش‌ها","مجوزها"]},
{title:"مرکز رسانه",en:"Media",icon:Clapperboard,color:"#db2777",desc:"فیلم، صوت، مجموعه و سریال",sections:["محتوا","دسته‌بندی","انتشار"]},
{title:"پخش زنده",en:"Live",icon:RadioTower,color:"#dc2626",desc:"کانال‌ها و جدول پخش",sections:["کانال‌ها","جدول پخش","ضبط"]},
{title:"آموزش",en:"Learning",icon:GraduationCap,color:"#059669",desc:"دوره، کلاس و آزمون",sections:["دوره‌ها","کلاس‌ها","آزمون‌ها"]},
{title:"تبلیغات",en:"Advertising",icon:Megaphone,color:"#ea580c",desc:"کمپین‌ها و آگهی‌ها",sections:["کمپین‌ها","آگهی‌دهندگان"]},
{title:"امور مالی",en:"Commerce",icon:Wallet,color:"#0891b2",desc:"اشتراک و صورتحساب",sections:["طرح‌ها","اشتراک‌ها","صورتحساب‌ها"]},
{title:"زیرساخت رسانه",en:"Storage",icon:HardDrive,color:"#475569",desc:"فایل‌ها و فضای ذخیره‌سازی",sections:["فایل‌ها","پردازش","ذخیره‌سازی"]},
{title:"طراحی پورتال",en:"Branding",icon:Palette,color:"#9333ea",desc:"برند و قالب اختصاصی",sections:["ظاهر","صفحات","دامنه‌ها"]},
{title:"آمار و تحلیل",en:"Analytics",icon:ChartNoAxesCombined,color:"#0284c7",desc:"گزارش‌ها و عملکرد",sections:["گزارش‌ها"]},
{title:"مرکز اعلان‌ها",en:"Inbox",icon:Bell,color:"#ca8a04",desc:"پیام‌ها و اطلاع‌رسانی",sections:["صندوق پیام"]},
{title:"تنظیمات",en:"Settings",icon:Settings,color:"#64748b",desc:"پیکربندی پلتفرم",sections:["زبان و منطقه","تنظیمات عمومی"]}];
export default function Home(){
 const [query,setQuery]=useState("");const [dark,setDark]=useState(false);const [selected,setSelected]=useState<number|null>(null);
 const item=selected===null?null:modules[selected];
 return <div className={"workspace "+(dark?"dark":"")}><header className="top"><button className="brand" onClick={()=>{setSelected(null);setQuery("")}}><span className="brand-icon"><LayoutGrid/></span><span>KIAN<small>مرکز مدیریت</small></span></button><span className="preview">محیط طراحی اولیه</span><div className="actions"><button aria-label="تغییر پوسته" onClick={()=>setDark(!dark)}>{dark?<Sun/>:<Moon/>}</button><span className="avatar" aria-label="پروفایل نمونه">K</span></div></header>
 <main><div className="intro"><div><p className="eyebrow">KIAN WORKSPACE</p><h1>{item?item.title:"فضای کاری من"}</h1><p>{item?item.desc:"ماژول مورد نظر خود را انتخاب کنید."}</p></div>{item?<button className="back" onClick={()=>setSelected(null)}><ArrowRight size={18}/> بازگشت به فضای کاری</button>:<label className="search"><Search size={20}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جست‌وجوی ماژول..." /></label>}</div>
 {item?<><div className="crumb">فضای کاری / {item.title}</div><div className="grid">{item.sections.map(s=><div className="tile" key={s}><span className="tileicon" style={{background:item.color}}><item.icon/></span><h2>{s}</h2><p>اتصال به API در مراحل بعدی</p></div>)}</div></>:<div className="grid">{modules.map((m,i)=>({m,i})).filter(({m})=>(m.title+" "+m.en+" "+m.desc).toLowerCase().includes(query.toLowerCase())).map(({m,i})=><button className="tile" key={m.en} onClick={()=>setSelected(i)}><div className="tilehead"><span className="tileicon" style={{background:m.color}}><m.icon size={26}/></span><ArrowUpLeft size={18}/></div><h2>{m.title}</h2><p>{m.desc}</p><small>{m.en}</small></button>)}</div>}
 <p className="note">این نسخه پیش‌نمایش رابط کاربری است؛ داده و مجوز واقعی هنوز متصل نیست.</p></main><footer><Globe size={16}/> Kian Platform · نسخه توسعه</footer></div>
}
