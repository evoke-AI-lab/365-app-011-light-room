import {notebook,limit,exact} from './work.mjs'

// The press desk and editor share one downloadable file. Their undo histories
// are separate: undoing a headline must never erase a stamped decision.
export function newsbook({key,codes,initial,valid}){
 const code='Check',index=codes.indexOf(code),topics=codes.filter(k=>k!==code)
 const editor=notebook({key,codes:topics,initial,valid})
 const desk=notebook({key,codes:[code],initial:()=>initial(index),valid:s=>valid(s,index)})
 const owner=task=>task===code?desk:editor
 const revision=()=>desk.revision()+editor.revision()
 function unpack(text){
  if(typeof text!=='string'||text.length>limit||new TextEncoder().encode(text).length>limit)throw Error('Invalid work size')
  const object=JSON.parse(text)
  const legacy=exact(object?.data,topics)
  if(!legacy&&!exact(object?.data,codes))throw Error('Wrong tasks')
  const {Check,...old}=object.data
  const sheet=JSON.stringify({...object,data:old})
  const game=JSON.stringify({...object,data:{Check:legacy?initial(index):Check}})
  editor.read(sheet)
  desk.read(game)
  return {sheet,game,legacy}
 }
 return {
  ...editor,revision,
  get:task=>owner(task).get(task),
  set:(task,value)=>owner(task).set(task,value),
  dirty:()=>desk.dirty()||editor.dirty(),
  read:unpack,
  text(){
   const item=JSON.parse(editor.text())
   item.data.Check=JSON.parse(desk.text()).data.Check
   return JSON.stringify(item)
  },
  request(){
   const a=editor.request(),b=desk.request(),rev=revision()
   const item=JSON.parse(a.text)
   item.data.Check=JSON.parse(b.text).data.Check
   return {text:JSON.stringify(item),confirm:()=>rev===revision()&&a.confirm()&&b.confirm()}
  },
  applyExercise(packet,rev){
   return rev===revision()&&editor.applyExercise(packet,editor.revision())
  },
  open(text,rev,fromFile=true){
   if(rev!==revision())return false
   const {sheet,game}=unpack(text)
   return editor.open(sheet,editor.revision(),fromFile)&&desk.open(game,desk.revision(),fromFile)
  }
 }
}
