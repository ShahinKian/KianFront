import {notFound} from "next/navigation";
import {modules} from "../../../components/modules";
import {Workspace} from "../../../components/workspace";
export default async function Page({params}:{params:Promise<{module:string}>}){
 const {module}=await params;
 if(!modules.some(m=>m.en.toLowerCase()===module))notFound();
 return <Workspace moduleId={module}/>;
}
export function generateStaticParams(){return modules.map(m=>({module:m.en.toLowerCase()}))}
