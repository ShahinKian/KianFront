"use server";
import {revalidatePath} from "next/cache";
import {api,guid,requireContext} from "../lib/session";
import type {ManagementState} from "./management-actions";
const err=(error:string):ManagementState=>({error,success:""});
async function access(){const c=await requireContext();return (c.context.roleHints.owner||c.context.roleHints.platformAdmin)&&c.context.modules.library===true?c:null}
function version(v:unknown):v is string{return typeof v==="string"&&/^[A-Za-z0-9+/]{11}=$/.test(v)&&Buffer.from(v,"base64").length===8}
export async function createContent(_:ManagementState,form:FormData):Promise<ManagementState>{
 const c=await access();if(!c)return err("دسترسی مجاز نیست.");
 const title=form.get("title"),description=form.get("description"),kind=form.get("kind"),structure=form.get("structure"),mediaKind=form.get("mediaKind"),language=form.get("language");
 if(typeof title!=="string"||!title.trim()||title.length>300||typeof description!=="string"||description.length>4000||typeof kind!=="string"||!kind.trim()||kind.length>40||typeof structure!=="string"||!["Single","Series","Season","Episode","Collection"].includes(structure)||typeof mediaKind!=="string"||!["Audio","Video","Image","Mixed"].includes(mediaKind)||typeof language!=="string"||!language.trim()||language.length>15)return err("اطلاعات محتوا را بررسی کنید.");
 try{const r=await api("/tenants/"+c.context.tenantId+"/library/contents","POST",{title:title.trim(),description,kind:kind.trim(),structure,mediaKind,language:language.trim(),durationMilliseconds:null,classroomPrivate:false},c.session.access);if(r.status!==200)return err("ثبت محتوا انجام نشد.")}catch{return err("ارتباط قطع شد؛ پیش از تکرار فهرست را بررسی کنید.")}
 revalidatePath("/modules/media/1");return {error:"",success:"پیش‌نویس محتوا ایجاد شد."}
}
export async function editContent(_:ManagementState,form:FormData):Promise<ManagementState>{
 const c=await access();if(!c)return err("دسترسی مجاز نیست.");
 const id=form.get("id"),rowVersion=form.get("rowVersion"),title=form.get("title"),description=form.get("description");
 if(!guid(id)||!version(rowVersion)||typeof title!=="string"||!title.trim()||title.length>300||typeof description!=="string"||description.length>4000)return err("اطلاعات و نسخه محتوا معتبر نیست.");
 try{const r=await api("/tenants/"+c.context.tenantId+"/library/contents/"+id,"PUT",{title:title.trim(),description,rowVersion},c.session.access);if(r.status!==200)return err(r.status===409?"محتوا تغییر کرده یا دیگر پیش‌نویس نیست؛ صفحه را تازه‌سازی کنید.":"ویرایش انجام نشد.")}catch{return err("ارتباط برقرار نشد.")}
 revalidatePath("/modules/media/1");return {error:"",success:"تغییرات ذخیره شد."}
}
export async function transitionContent(_:ManagementState,form:FormData):Promise<ManagementState>{
 const c=await access();if(!c)return err("دسترسی مجاز نیست.");
 const id=form.get("id"),rowVersion=form.get("rowVersion"),target=form.get("target"),note=form.get("note");
 if(!guid(id)||!version(rowVersion)||typeof target!=="string"||!["Draft","InReview","Approved","Archived"].includes(target)||typeof note!=="string"||note.length>1000)return err("درخواست معتبر نیست.");
 try{const r=await api("/tenants/"+c.context.tenantId+"/library/contents/"+id+"/transition","POST",{target,note,rowVersion},c.session.access);if(r.status!==200)return err(r.status===409?"تغییر وضعیت مجاز نیست یا نسخه محتوا تغییر کرده است.":"عملیات انجام نشد.")}catch{return err("ارتباط قطع شد؛ وضعیت محتوا را بررسی کنید.")}
 revalidatePath("/modules/media/1");return {error:"",success:"وضعیت محتوا تغییر کرد."}
}
export async function createCategory(_:ManagementState,form:FormData):Promise<ManagementState>{
 const c=await access();if(!c)return err("دسترسی مجاز نیست.");
 const name=form.get("name"),slug=form.get("slug"),parent=form.get("parent");
 if(typeof name!=="string"||!name.trim()||name.length>200||typeof slug!=="string"||!/^[a-zA-Z0-9-]{1,100}$/.test(slug)||(parent!==""&&!guid(parent)))return err("نام، نامک و دسته والد را بررسی کنید.");
 try{const r=await api("/tenants/"+c.context.tenantId+"/library/categories","POST",{name:name.trim(),slug,parentId:parent||null},c.session.access);if(r.status!==200)return err(r.status===409?"نامک تکراری است.":"ثبت دسته انجام نشد.")}catch{return err("ارتباط قطع شد؛ فهرست دسته‌ها را بررسی کنید.")}
 revalidatePath("/modules/media/2");return {error:"",success:"دسته ثبت شد."}
}
