// Associações explícitas apenas para os exemplos fictícios presentes no repositório.
const productImages={
 "estrela-preto":"tenis-estrela-preto.png",
 "camiseta-areia-padrao-demo":"camiseta-areia.png"
};
const offerVariants={
 "estrela-preto-passo":"estrela-preto",
 "estrela-preto-corre":"estrela-preto",
 "camiseta-areia-moda-leve-demo":"camiseta-areia-padrao-demo"
};
const storeImages={"passo-firme":"passo-firme.png","moda-leve":"moda-leve.png"};
const storefrontImages={
 moda:"loja-moda.png",calcados:"loja-calcados.png",beleza:"loja-beleza.png",
 tecnologia:"loja-tecnologia.png",casa:"loja-casa.png",livros:"loja-livros.png",
 cafe:"loja-cafe.png",acessorios:"loja-acessorios.png",pets:"loja-pets.png",
 saude:"loja-saude.png",musica:"loja-musica.png",presentes:"loja-presentes.png",
 alimentacao:"loja-alimentacao.png"
};
const categoryImages={
 moda:"categoria-moda.png",calcados:"categoria-calcados.png",beleza:"categoria-beleza.png",
 tecnologia:"categoria-tecnologia.png",casa:"categoria-casa.png",livros:"categoria-livros.png",
 cafe:"categoria-cafe.png",acessorios:"categoria-acessorios.png",pets:"categoria-pets.png",
 saude:"categoria-saude.png",musica:"categoria-musica.png",presentes:"categoria-presentes.png",
 alimentacao:"categoria-alimentacao.png"
};

export function demoProductImage(variantId,isDemo){return isDemo?productImages[variantId]||null:null;}
export function demoOfferImage(offerId,isDemo){return demoProductImage(offerVariants[offerId],isDemo);}
export function demoStoreImage(storeId,isDemo){return isDemo?storeImages[storeId]||null:null;}
export function demoStoreCategoryImage(key,isDemo){return isDemo&&Object.hasOwn(storefrontImages,key)?storefrontImages[key]:null;}
export function demoCategoryImage(key,isDemo){return isDemo&&Object.hasOwn(categoryImages,key)?categoryImages[key]:null;}
export function DemoImage({file,alt,className}){
 if(!file)return null;
 return <img key={file} className={className} src={`${import.meta.env.BASE_URL}demo/${file}`} alt={alt} loading="lazy" onError={event=>{event.currentTarget.style.display="none";}}/>;
}
