// Reutiliza integralmente o mapa antigo de dois pisos do Shopping Veredas Douradas.
// As lojas, suas posições, o mapa e as distâncias são dados fictícios de demonstração.
import {readFileSync, writeFileSync} from "node:fs";
import {indexMall} from "../../frontend/src/features/mall-map/models/map-document.js";
import {buildGraph, distancesFrom} from "../../frontend/src/features/mall-map/models/pathfinding.js";

const root = new URL("../../", import.meta.url);
const sql = readFileSync(new URL("backend/supabase/migrations/0021_veredas_douradas_map.sql", root), "utf8");
const match = sql.match(/'coordination','(.*)'(?:::jsonb)?,(?:true|false)\);/);
if (!match) throw new Error("Mapa original de Veredas Douradas não encontrado.");
const document = JSON.parse(match[1].replace(/''/g, "'"));
if (document.floors.length !== 2) throw new Error("O mapa original deve possuir dois pisos.");

// As oito posições previamente existentes mantêm suas unidades. As duas lojas novas usam
// unidades livres na demonstração atual, dentro do mapa original, com nomes fictícios.
const stores = [
  {id:"moda-leve", name:"Moda Leve", categoryId:"moda", unitId:"t-u-35"},
  {id:"passo-firme", name:"Passo Firme", categoryId:"tenis", unitId:"t-u-65"},
  {id:"pixel-house", name:"Pixel House", categoryId:"eletronicos", unitId:"t-u-02-a"},
  {id:"brilho-beleza", name:"Brilho Beleza", categoryId:"beleza", unitId:"t-u-79"},
  {id:"pagina-viva", name:"Página Viva", categoryId:"livros", unitId:"t-u-141a"},
  {id:"ponto-esporte", name:"Ponto Esporte", categoryId:"esporte", unitId:"t-u-anc-05"},
  {id:"arena-games", name:"Arena Games", categoryId:"games", unitId:"t-u-84"},
  {id:"grao-fino", name:"Grão Fino", categoryId:"cafe-doces", unitId:"t-u-36"},
  {id:"cantinho-das-letras", name:"Presente Vivo", categoryId:"presentes", unitId:"t-u-20"},
  {id:"universo-pixel", name:"Amigo Pet", categoryId:"pets", unitId:"t-u-132"},
];
const index = indexMall({mall: {}, map: {document}, stores: []});
const entrance = index.pointById.get("t-entrada-sul");
if (!entrance) throw new Error("Entrada original do mapa não encontrada.");
const distances = distancesFrom(buildGraph(index), entrance.node);
const placement = Object.fromEntries(stores.map(store => {
  const unit = index.unitById.get(store.unitId);
  const distanceM = distances.get(unit?.door);
  if (!unit || !Number.isFinite(distanceM)) throw new Error(`Posição indisponível para ${store.id}`);
  return [store.id, {unitId: store.unitId, floor: index.floorById.get(unit.floorId).name, distanceM: Math.round(distanceM)}];
}));
writeFileSync(new URL("backend/src/infrastructure/demo/veredas-seed.ts", root),
  "// Gerado por backend/scripts/generate-demo-veredas.mjs. Mapa e lojas fictícios.\n" +
  "export const VEREDAS_MAP_DOCUMENT: unknown = " + JSON.stringify(document) + ";\n\n" +
  "export const VEREDAS_STORES: ReadonlyArray<{id: string; name: string; categoryId: string; unitId: string | null}> = " + JSON.stringify(stores, null, 1) + ";\n");
writeFileSync(new URL("frontend/src/features/demo/data/store-placement.js", root),
  "// Gerado por backend/scripts/generate-demo-veredas.mjs. Distâncias simuladas a partir da entrada sul.\n" +
  "export const STORE_PLACEMENT = " + JSON.stringify(placement, null, 1) + ";\n");
console.log(`Mapa original: ${document.floors.length} pisos; ${stores.length} lojas fictícias.`);
