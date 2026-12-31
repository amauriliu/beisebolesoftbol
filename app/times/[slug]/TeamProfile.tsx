"use client";
import {useState} from "react";
import Link from "next/link";
import {ArrowLeft,ArrowRight,ArrowUpRight,ExternalLink,MapPin,Instagram,Globe2,Search,ShieldCheck} from "lucide-react";

type Props={name:string;state:string;stateName:string;city:string;url:string|null;logo:string|null;slug:string};
const slides=["Equipe","Localização","Conecte-se"];
export default function TeamProfile({name,state,stateName,city,url,logo,slug}:Props){
 const [active,setActive]=useState(0);
 const place=[city,stateName,"Brasil"].filter(Boolean).join(", ");
 const mapUrl="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(name+" "+place);
 const platform=url?.includes("instagram.com")?"Instagram":url?.includes("facebook.com")?"Facebook":url?.includes("wa.me")?"WhatsApp":url?"Canal oficial":"Aguardando cadastro";
 return <div className="club-page">
  <header className="club-nav"><Link href="/" className="club-back"><ArrowLeft size={16}/> Diretório nacional</Link><span>GUIA DE CLUBES · BRASIL</span></header>
  <section className="club-cover">
   <div className="club-cover-glow"/><div className="club-cover-inner">
    <div className="club-identity">
     <div className="club-crest">{logo?<img src={logo} alt={"Escudo "+name}/>:<span>{name.slice(0,2).toUpperCase()}</span>}</div>
     <div className="club-heading"><div className="club-kicker">Perfil oficial da equipe <i/> {state}</div><h1>{name}</h1><p><MapPin size={16}/>{place}</p></div>
    </div>
    <div className="club-cover-bottom"><span>BEISEBOL & SOFTBOL BRASIL</span><span>CONHEÇA · CONECTE-SE · JOGUE</span></div>
   </div>
  </section>
  <main className="club-main">
   <section className="club-slider-wrap">
    <div className="club-section-title"><div><span>EM DESTAQUE</span><h2>Conheça a equipe</h2></div><div className="club-slider-controls"><button aria-label="Slide anterior" onClick={()=>setActive((active+2)%3)}><ArrowLeft size={18}/></button><button aria-label="Próximo slide" onClick={()=>setActive((active+1)%3)}><ArrowRight size={18}/></button></div></div>
    <div className="club-slider" key={active}>
     <div className="club-slide-number">0{active+1} <span>/ 03</span></div>
     {active===0?<div className="club-slide-content"><div className="club-slide-icon">⚾</div><div><span className="club-slide-eyebrow">IDENTIDADE</span><h3>{name}</h3><p>Uma equipe da comunidade brasileira de beisebol e softbol, localizada em {place}. Este perfil reúne os dados públicos disponíveis no diretório.</p><div className="club-pills"><span>Equipe cadastrada</span><span>{stateName}</span></div></div></div>:active===1?<div className="club-slide-content"><div className="club-slide-icon"><MapPin size={35}/></div><div><span className="club-slide-eyebrow">LOCALIZAÇÃO</span><h3>{city||"Cidade não informada"}</h3><p>{stateName}, Brasil. Consulte o mapa para localizar referências públicas e obter rotas até a região da equipe.</p><a className="club-slide-cta" href={mapUrl} target="_blank" rel="noreferrer">Pesquisar no Google Maps <ArrowUpRight size={16}/></a></div></div>:<div className="club-slide-content"><div className="club-slide-icon"><Globe2 size={35}/></div><div><span className="club-slide-eyebrow">CANAIS DE CONTATO</span><h3>{platform}</h3><p>{url?"Acesse o canal divulgado na lista-base para conhecer as atividades e entrar em contato com a equipe.":"Ainda não há um canal de contato disponível na lista-base."}</p>{url&&<a className="club-slide-cta" href={url} target="_blank" rel="noreferrer">Visitar canal oficial <ArrowUpRight size={16}/></a>}</div></div>}
    </div><div className="club-slider-dots">{slides.map((s,i)=><button key={s} aria-label={"Abrir slide "+s} className={active===i?"is-active":""} onClick={()=>setActive(i)}/>)}</div>
   </section>
   <section className="club-info-grid">
    <article className="club-info-card club-about"><span className="club-card-label">01 / APRESENTAÇÃO</span><h2>Sobre o clube</h2><p>O {name} integra o diretório nacional de equipes de beisebol e softbol. A página foi criada para facilitar a descoberta da equipe e reunir, em um só lugar, as informações públicas disponíveis.</p><p>Detalhes como ano de fundação, categorias, modalidades ativas, comissão técnica, dirigentes, horários de treino e história serão apresentados quando houver fontes confiáveis para confirmação.</p><div className="club-note"><ShieldCheck size={17}/><span>Informações não confirmadas não são preenchidas por suposição.</span></div></article>
    <aside className="club-info-card club-facts"><span className="club-card-label">02 / FICHA DA EQUIPE</span><h2>Informações</h2><dl><div><dt>Equipe</dt><dd>{name}</dd></div><div><dt>Estado</dt><dd>{stateName} ({state})</dd></div><div><dt>Cidade</dt><dd>{city||"Não informada na base"}</dd></div><div><dt>Canal cadastrado</dt><dd>{platform}</dd></div><div><dt>Fundação</dt><dd>A confirmar</dd></div><div><dt>Modalidades e categorias</dt><dd>A confirmar</dd></div></dl></aside>
   </section>
   <section className="club-location"><div className="club-location-copy"><span className="club-card-label">03 / COMO ENCONTRAR</span><h2>Localização da equipe</h2><p>{place}</p><p className="club-location-small">O endereço exato do campo ou local de treinamento ainda precisa ser confirmado diretamente com a equipe.</p><a className="club-slide-cta" href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={16}/> Ver região no mapa <ArrowUpRight size={16}/></a></div><div className="club-map-placeholder"><MapPin size={34}/><strong>{city||stateName}</strong><span>Mapa da região · {state}</span><a href={mapUrl} target="_blank" rel="noreferrer">Abrir Google Maps</a></div></section>
   <section className="club-contact"><div><span className="club-card-label">04 / FALE COM A EQUIPE</span><h2>Entre em contato</h2><p>Consulte o canal público cadastrado para saber mais sobre treinos, inscrições e atividades.</p></div>{url?<a className="club-contact-button" href={url} target="_blank" rel="noreferrer">Acessar {platform} <ExternalLink size={17}/></a>:<span className="club-contact-pending">Contato ainda não cadastrado</span>}</section>
   <section className="club-contact" style={{marginTop:22}}><div><span className="club-card-label">05 / MANTENHA O PERFIL ATUALIZADO</span><h2>Encontrou alguma informação incorreta?</h2><p>Avise a administração para solicitar atualização ou correção dos dados desta equipe.</p></div><Link className="club-contact-button" href={"/cadastrar?tipo=correcao&time="+encodeURIComponent(name)+"&cidade="+encodeURIComponent(city)+"&estado="+encodeURIComponent(state)}>Solicitar atualização ou correção <ArrowUpRight size={17}/></Link></section>
   <div className="club-bottom-nav"><Link href="/"> <ArrowLeft size={15}/> Voltar ao mapa de equipes</Link><span>Perfil: {slug}</span></div>
  </main>
  <footer className="club-footer"><strong>BEISEBOL <i>&</i> SOFTBOL BRASIL</strong><span>Diretório independente de equipes · Dados sujeitos a confirmação</span></footer>
 </div>
}
