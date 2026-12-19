import { createPublicRepository } from '~/modules/core/repository/public.repository'
export async function useMenus(){
  const repo=createPublicRepository('menus')
  const {data,pending,error,refresh}=await useAsyncData('gdcss-public-menus',()=>repo.list(),{default:()=>[]})
  const header=computed(()=>[...(data.value||[])].filter(x=>x.location==='header'&&x.status==='active').sort((a,b)=>(a.order||0)-(b.order||0)))
  const footer=computed(()=>{
    const items=[...(data.value||[])].filter(x=>x.location==='footer'&&x.status==='active').sort((a,b)=>(a.order||0)-(b.order||0))
    return items.length ? items : [
      { label:'Sobre', url:'/sobre/', target:'_self' },
      { label:'Equipa', url:'/equipa/', target:'_self' },
      { label:'Calendário', url:'/calendario/', target:'_self' },
      { label:'Eventos', url:'/eventos/', target:'_self' },
    ]
  })
  return {menus:data,header,footer,pending,error,refresh}
}
