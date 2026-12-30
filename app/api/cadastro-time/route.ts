import {NextResponse} from "next/server";
export async function POST(request:Request){
 try{
  const payload=await request.json();
  if(!payload.teamName||!payload.state||!payload.city||!payload.responsible||!payload.email)return NextResponse.json({error:"Preencha os campos obrigatórios."},{status:400});
  const endpoint=process.env.GOOGLE_APPS_SCRIPT_URL;
  if(!endpoint)return NextResponse.json({error:"O formulário está pronto, mas falta conectar a planilha. O administrador precisa configurar GOOGLE_APPS_SCRIPT_URL na Vercel."},{status:503});
  const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload),redirect:"follow",cache:"no-store"});
  const result=await response.json().catch(()=>({}));
  if(!response.ok||result.ok===false)throw new Error(result.error||"Falha ao registrar na planilha.");
  return NextResponse.json({ok:true});
 }catch(error){return NextResponse.json({error:error instanceof Error?error.message:"Erro interno ao processar cadastro."},{status:500})}
}
