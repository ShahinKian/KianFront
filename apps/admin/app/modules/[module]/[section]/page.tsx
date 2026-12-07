import {requireContext} from "../../../../lib/session";
import {notFound} from "next/navigation";
import {modules} from "../../../../components/modules";
import {Workspace} from "../../../../components/workspace";
export default async function Page({params}:{params:Promise<{module:string;section:string}>}){
 const {module,section}=await params;
 const item=modules.find(m=>m.en.toLowerCase()===module);
 if(!item||!item.sections.some((_,i)=>String(i+1)===section))notFound();
 const {session,context}=await requireContext();
 return <Workspace account={session.displayName} access={context.roleHints} enabled={context.modules} moduleId={module} sectionId={section}/>;
}
