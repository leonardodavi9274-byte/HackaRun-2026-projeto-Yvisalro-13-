import { Icon } from "../../../shared/components/Icon.jsx";
import { useHomeViewModel } from "../viewmodels/useHomeViewModel.js";
import { AppLink } from "../../../app/Link.jsx";
import {useEffect,useState} from "react";
import {catalogRepository} from "../../catalog/repositories/catalog.repository.js";

function PublicCategories(){
  const [state,setState]=useState({loading:true,categories:[],error:false}),[attempt,setAttempt]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();
    setState({loading:true,categories:[],error:false});
    catalogRepository.categories({signal:controller.signal}).then(data=>{
      if(!controller.signal.aborted)setState({loading:false,categories:data.categories,error:false});
    }).catch(()=>{if(!controller.signal.aborted)setState({loading:false,categories:[],error:true});});
    return()=>controller.abort();
  },[attempt]);
  return <section className="proposal" aria-labelledby="public-categories-title">
    <div className="section-heading"><div><span className="eyebrow">Explore a vitrine</span><h2 id="public-categories-title">Categorias de produtos</h2></div></div>
    {state.loading&&<p role="status">Carregando categorias…</p>}
    {state.error&&<div role="alert"><p>Não foi possível carregar as categorias.</p><button type="button" onClick={()=>setAttempt(value=>value+1)}>Tentar novamente</button></div>}
    {!state.loading&&!state.error&&!state.categories.length&&<p>Nenhuma categoria disponível no momento.</p>}
    <div className="account-categories">{state.categories.map(category=><AppLink className="category-label" key={category.id} to={`/buscar?categoryId=${encodeURIComponent(category.id)}`}>{category.label}</AppLink>)}</div>
  </section>;
}

const steps = [
  {
    number: "01",
    icon: "search",
    title: "Descubra",
    description: "Produtos e ofertas das lojas, reunidos em um só lugar.",
  },
  {
    number: "02",
    icon: "heart",
    title: "Compare",
    description:
      "Mais clareza para escolher a oferta que faz sentido para você.",
  },
  {
    number: "03",
    icon: "pin",
    title: "Encontre",
    description: "Saiba em qual loja procurar e visualize um trajeto simulado.",
  },
];

export function ProjectHomeView() {
  const { status, data, error, retry } = useHomeViewModel();
  const connectionLabel =
    status === "loading"
      ? "Conectando ao serviço…"
      : status === "ready"
        ? "Serviço conectado"
        : "Serviço indisponível";

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <div className="app-shell">
        <header className="site-header">
          <a className="brand" href="/" aria-label="Hackarum-Yvisalro, início">
            <span className="brand-mark">
              <Icon name="bag" />
            </span>
            <span>
              Hackarum<span className="brand-subtitle">Yvisalro</span>
            </span>
          </a>
          <span className="project-stage">
            <span className="stage-dot" /> Projeto em desenvolvimento
          </span>
        </header>
        <main id="conteudo">
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-copy">
              <span className="eyebrow">
                <span /> Seu shopping, mais perto
              </span>
              <h1 id="hero-title">
                Boas descobertas.
                <br />
                <span>Melhores escolhas.</span>
              </h1>
              <p className="hero-description">
                Encontre produtos, compare ofertas e descubra o caminho até a
                loja. Sua próxima descoberta começa aqui.
              </p>
              <AppLink className="primary-link" to="/buscar">
                Buscar produtos <Icon name="arrow" size={20} />
              </AppLink>
              <p><AppLink to="/assistente">Conversar com o assistente de IA</AppLink></p>
              <p className="hero-note">
                Uma vitrine para descobrir. Compras e pagamentos acontecem fora
                do aplicativo.
              </p>
            </div>
            <div className="discovery-art" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="art-caption">
                Um lugar. Muitas possibilidades.
              </div>
              <div className="shop-card shop-card-back">
                <span className="shop-icon">
                  <Icon name="pin" size={26} />
                </span>
                <div>
                  <strong>O caminho até lá</strong>
                  <span>Trajetos simulados</span>
                </div>
              </div>
              <div className="shop-card shop-card-main">
                <div className="art-product">
                  <Icon name="bag" size={82} />
                  <span className="spark spark-one">✦</span>
                  <span className="spark spark-two">✦</span>
                </div>
                <div className="art-product-info">
                  <span>Novas descobertas</span>
                  <strong>Sua próxima escolha</strong>
                  <div>
                    <span className="art-tag">Explore possibilidades</span>
                    <Icon name="heart" size={21} />
                  </div>
                </div>
              </div>
              <div className="floating-label">
                <span>
                  <Icon name="check" size={17} />
                </span>{" "}
                Tudo começa com uma descoberta
              </div>
              <span className="art-footnote">
                Ilustração da proposta · sem ofertas reais
              </span>
            </div>
          </section>
          <PublicCategories/>
          <section
            className="proposal"
            id="proposta"
            aria-labelledby="proposal-title"
          >
            <div className="section-heading">
              <div>
                <span className="eyebrow">A experiência planejada</span>
                <h2 id="proposal-title">Da busca à loja.</h2>
              </div>
              <p>
                Menos tempo procurando.
                <br />
                Mais possibilidades para escolher.
              </p>
            </div>
            <div className="steps-grid">
              {steps.map((step) => (
                <article className="step-card" key={step.number}>
                  <div className="step-top">
                    <span className="step-icon">
                      <Icon name={step.icon} />
                    </span>
                    <span className="step-number">{step.number}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <span className="planned-label">Demonstração sujeita à disponibilidade dos dados</span>
                </article>
              ))}
            </div>
          </section>
          <section
            className="development-note"
            aria-labelledby="development-title"
          >
            <div>
              <span className="eyebrow">Primeiro passo</span>
              <h2 id="development-title">
                Estamos construindo essa experiência.
              </h2>
              <p>
                O catálogo de demonstração e o mapa dependem de dados e serviços
                configurados. As demais funcionalidades continuam em evolução.
              </p>
            </div>
            <div
              className={`connection-state connection-${status}`}
              role="status"
              aria-live="polite"
            >
              <span className="connection-dot" />
              <strong>{connectionLabel}</strong>
              {status === "loading" && <p>Aguarde um instante.</p>}
              {status === "ready" && (
                <p>
                  {data.databaseConfigured
                    ? "Configuração do banco disponível. Conexão ainda não verificada."
                    : "Banco de dados aguardando configuração."}
                </p>
              )}
              {status === "error" && (
                <>
                  <p>{error}</p>
                  <button type="button" onClick={retry}>
                    Tentar novamente <Icon name="arrow" size={16} />
                  </button>
                </>
              )}
            </div>
          </section>
        </main>
        <footer className="site-footer">
          <span>Hackarum-Yvisalro</span>
          <span>Descoberta de produtos, lojas e promoções.</span>
          <span>Base inicial · 2026</span>
        </footer>
      </div>
    </>
  );
}
