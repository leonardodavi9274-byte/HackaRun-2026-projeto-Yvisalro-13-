import {useEffect,useState} from "react";
import {catalogRepository} from "../repositories/catalog.repository.js";
import {isNetworkFailure} from "../../../shared/services/http-client.js";
import {buildFilters} from "../models/search-filters.js";
import {navigate,useSearch} from "../../../app/navigation.js";
const initial={q:"",categoryId:"",typeId:"",storeId:"",minPrice:"",maxPrice:""};
function fromUrl(search){const params=new URLSearchParams(search);return Object.fromEntries(Object.keys(initial).map(key=>[key,params.get(key)??""]));}
export function useCatalogSearchViewModel(){
 const search=useSearch(),[draft,setDraft]=useState(()=>fromUrl(location.search)),[applied,setApplied]=useState(null),[attempt,setAttempt]=useState(0);
 const [categories,setCategories]=useState([]),[categoryError,setCategoryError]=useState(null);
 const [state,setState]=useState({loading:true,offers:[],suggestion:null,error:null}),[formError,setFormError]=useState(null);
 useEffect(()=>{
  const next=fromUrl(search);setDraft(next);
  try{setApplied(buildFilters(next,[]));setFormError(null);}
  catch(error){setApplied(null);setFormError(error.message);setState({loading:false,offers:[],suggestion:null,error:null});}
 },[search]);
 useEffect(()=>{
  const controller=new AbortController();
  catalogRepository.categories({signal:controller.signal}).then(data=>{if(!controller.signal.aborted){setCategories(data.categories);setCategoryError(null);}})
   .catch(error=>{if(!controller.signal.aborted)setCategoryError(isNetworkFailure(error)?"Sem conexão.":error.message);});
  return()=>controller.abort();
 },[attempt]);
 useEffect(()=>{
  if(!applied)return;
  const controller=new AbortController();setState({loading:true,offers:[],suggestion:null,error:null});
  catalogRepository.search(applied,{signal:controller.signal}).then(data=>{
   if(!controller.signal.aborted)setState({loading:false,offers:data.offers,suggestion:data.suggestion,error:null});
  }).catch(error=>{if(!controller.signal.aborted)setState({loading:false,offers:[],suggestion:null,error:isNetworkFailure(error)?"Sem conexão. Verifique sua rede.":error.message});});
  return()=>controller.abort();
 },[applied,attempt]);
 function submit(next=draft){
  try{const filters=buildFilters(next,categories),params=new URLSearchParams();for(const [key,value] of Object.entries(next))if(value)params.set(key,value);const url="/buscar"+(params.size?"?"+params.toString():"");setDraft(next);setApplied(filters);setFormError(null);navigate(url);}
  catch(error){setFormError(error.message);}
 }
 function change(field,value){setDraft(old=>({...old,[field]:value,...(field==="categoryId"?{typeId:""}:{})}));}
 function clear(){setDraft(initial);setApplied(buildFilters(initial,[]));setFormError(null);navigate("/buscar");}
 function chooseSuggestion(){
  if(!state.suggestion)return;
  submit({...draft,q:state.suggestion});
 }
 return {draft,applied,categories,categoryError,state,formError,change,submit,clear,chooseSuggestion,retry:()=>setAttempt(x=>x+1)};
}
