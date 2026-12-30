import {notFound} from "next/navigation";
import teams from "@/data/teams.json";
import TeamProfile from "./TeamProfile";
type Team={name:string;state:string;city:string;url:string|null;logo:string|null;slug:string};
const all=teams as Team[];
const names:Record<string,string>={AC:"Acre",AL:"Alagoas",AP:"Amapá",AM:"Amazonas",BA:"Bahia",CE:"Ceará",DF:"Distrito Federal",ES:"Espírito Santo",GO:"Goiás",MA:"Maranhão",MT:"Mato Grosso",MS:"Mato Grosso do Sul",MG:"Minas Gerais",PA:"Pará",PB:"Paraíba",PR:"Paraná",PE:"Pernambuco",PI:"Piauí",RJ:"Rio de Janeiro",RN:"Rio Grande do Norte",RS:"Rio Grande do Sul",RO:"Rondônia",RR:"Roraima",SC:"Santa Catarina",SP:"São Paulo",SE:"Sergipe",TO:"Tocantins"};
export function generateStaticParams(){return all.map(t=>({slug:t.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const t=all.find(x=>x.slug===slug);return {title:t?t.name+" | Beisebol & Softbol Brasil":"Time não encontrado",description:t?t.name+" — perfil, localização e canais públicos da equipe em "+(t.city||names[t.state])+".":"Diretório nacional de equipes brasileiras."};}
export default async function TeamPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const t=all.find(x=>x.slug===slug);if(!t)notFound();return <TeamProfile name={t.name} state={t.state} stateName={names[t.state]||t.state} city={t.city} url={t.url} logo={t.logo} slug={t.slug}/>;}
