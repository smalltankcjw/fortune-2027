'use client'
import {useState,useRef,useEffect} from 'react'
import Image from 'next/image'
import {format,validate,fortune} from './fortune.mjs'

export default function Home({initialLanguage='ko'}){
 const [lang,setLang]=useState(initialLanguage)
 const en=lang==='en'
 useEffect(()=>{
   document.documentElement.lang=lang
   document.title=en?'2027 New Year Fortune | Saehaedam':'새해담 | 2027 정미년 신년운세'
 },[lang,en])
 function switchTo(next){
   if(next===lang)return
   window.history.replaceState(null,'',next==='en'?'/en':'/')
   setLang(next)
 }
 const [birth,setBirth]=useState('')
 const [invalid,setError]=useState(false)
 const error=invalid?validate(birth,new Date(),lang):''
 const [reading,setResult]=useState(false)
 const result=reading?fortune(birth,lang):null
 const input=useRef(null)
 function submit(e){
   e.preventDefault()
   const message=validate(birth)
   setError(Boolean(message))
   if(message)return input.current.focus()
   setResult(true)
   window.scrollTo(0,0)
 }
 function edit(e){
   const el=e.target
   const position=format(el.value.slice(0,el.selectionStart)).length
   const value=format(el.value)
   el.value=value
   el.setSelectionRange(position,position)
   setBirth(value)
   setError(false)
 }
 return <>
 <header><a href={en?'/en':'/'}><b>福</b> {en?'Saehaedam':'새해담'}</a>
 <div className="languages" role="group" aria-label={en?'Language':'언어 선택'}>
 <button lang="ko" aria-pressed={!en} onClick={()=>switchTo('ko')}>한국어</button>
 <button lang="en" aria-pressed={en} onClick={()=>switchTo('en')}>English</button>
 </div></header>
 <main lang={lang} className={result?'reading':''}>
 <Image src="/red-sheep.png" width={1536} height={1024} sizes="(max-width: 760px) 89vw, (max-width: 1270px) 45vw, 554px" preload alt={en?"A red sheep carrying a lucky pouch beneath a golden moon and pine branches":"금빛 보름달과 소나무 아래 복주머니를 달고 걷는 붉은 양"}/>
 <section aria-live="polite">
 <div className="tag">{en?'Year of the Red Sheep':'정미년　丁未年'}</div>
 {result ? <>
 <p>{en?'Born '+birth+' · Your 2027 fortune':birth+' 출생 · 2027년 총운'}</p>
 <h2>{result.title}</h2>
 <dl>{(en?['Money','Love','Career','Wellness','Luck']:['재물운','애정운','직장운','건강운','행운']).map((label,i)=><div key={label}><dt>{label}</dt><dd>{result.items[i]}{i===4 && '　·　'+(en?new Intl.DateTimeFormat('en',{month:'long'}).format(new Date(2027,result.month-1,1)):result.month+'월')}</dd></div>)}</dl>
 <button onClick={()=>{setResult(false);setBirth('');requestAnimationFrame(()=>input.current?.focus())}}>{en?'Try another date':'다시 보기'}</button>
 </>:<>
 <h1><em>2027</em> {en?'New Year Fortune':'신년운세'}</h1>
 <p>{en?'What will the Year of the Red Sheep bring you?':'붉은 양의 해, 나에게 찾아올 복은 무엇일까요?'}</p>
 <form onSubmit={submit} noValidate>
 <label htmlFor="birth">{en?'Date of birth':'생년월일'} <span>{en?'Gregorian calendar':'양력'}</span></label>
 <input id="birth" ref={input} type="text" inputMode="numeric" autoComplete="off" placeholder="YYYY.MM.DD" value={birth} onChange={edit} aria-invalid={!!error} aria-describedby="hint"/>
 <div id="hint" className={error?'error':''}>{error||(en?'Enter 8 digits in YYYYMMDD order, e.g. 19900315.':'숫자 8자리를 입력해 주세요. 예) 19900315')}</div>
 <button>{en?'Reveal my fortune':'나의 신년운세 보기'} <span>→</span></button>
 </form>
 <aside><svg width="14" height="15" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="8" width="12" height="9" rx="2"/><path d="M5 8V5a3 3 0 016 0v3M8 11v3"/></svg>{en?'Your birth date is never saved.':'입력한 생년월일은 저장되지 않아요.'}</aside>
 </>}
 </section></main>
 <footer>{en?'2027 fortunes are for entertainment only.':'재미로 즐기는 2027년 신년운세입니다.'}</footer>
 </>
}
