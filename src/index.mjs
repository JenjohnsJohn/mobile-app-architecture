export function reduce(state,event) {
  if(event.kind==='load')return {...state,active:event.id,loading:true};
  if(!state.loading||event.id!==state.active)return state;
  if(event.kind==='cancel')return {...state,loading:false};
  if(event.kind==='result')return {data:event.data,loading:false};
  throw Error('Unsupported event');
}
