import Link from "next/link";
import {notFound} from "next/navigation";
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;if(!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id))notFound();return <section className="container kian-message"><h1>جزئیات محتوا</h1><p>دسترسی به جزئیات نیازمند اتصال حساب و مرکز رسانه است.</p><Link className="theme-btn" href="/browse">بازگشت به کتابخانه</Link></section>}
