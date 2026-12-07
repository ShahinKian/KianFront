import {notFound} from "next/navigation";
import {modules} from "../../../../components/modules";
import {Workspace} from "../../../../components/workspace";
export default async function Page({params}:{params:Promise<{module:string;section:string}>}){
 const {module,section}=await params;
 const item=modules.find(m=>m.en.toLowerCase()===module);
 if(!item||!item.sections.some((_,i)=>String(i+1)===section))notFound();
 return <Workspace moduleId={module} sectionId={section}/>;
}
export function generateStaticParams(){return modules.flatMap(m=>m.sections.map((_,i)=>({module:m.en.toLowerCase(),section:String(i+1)})))}
