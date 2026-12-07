import "server-only";
import {array} from "./management";
import {guid,type Session} from "./session";
export const statuses=["Draft","InReview","Approved","Published","Archived"] as const;
export type Content={id:string;title:string;description:string;kind:string;structure:string;mediaKind:string;language:string;status:string;rowVersion:string;classroomPrivate:boolean;durationMilliseconds:number|null};
export type Category={id:string;name:string;slug:string;parentId:string|null};
export async function contents(s:Session,tenant:string,page:number,status:string):Promise<Content[]>{if(!guid(tenant))throw Error("Invalid tenant");const rows=await array(s,"/tenants/"+tenant+"/library/contents?page="+page+"&size=25"+(statuses.some(x=>x===status)?"&status="+status:""));if(!rows.every(x=>x&&guid(x.id)&&typeof x.title==="string"&&typeof x.description==="string"&&typeof x.kind==="string"&&typeof x.structure==="string"&&typeof x.mediaKind==="string"&&typeof x.language==="string"&&statuses.some(v=>v===x.status)&&typeof x.rowVersion==="string"&&typeof x.classroomPrivate==="boolean"))throw Error("Invalid content list");return rows}
export async function categories(s:Session,tenant:string,page:number):Promise<Category[]>{if(!guid(tenant))throw Error("Invalid tenant");const rows=await array(s,"/tenants/"+tenant+"/library/categories?page="+page+"&size=25");if(!rows.every(x=>x&&guid(x.id)&&typeof x.name==="string"&&typeof x.slug==="string"&&(x.parentId===null||guid(x.parentId))))throw Error("Invalid categories");return rows}
