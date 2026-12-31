'use client'
import {useState,useRef} from 'react'
import Image from 'next/image'
import {format,validate,fortune} from './fortune.mjs'

export default function Home(){
 const [birth,setBirth]=useState('')
 const [error,setError]=useState('')
 const [result,setResult]=useState(null)
 const input=useRef(null)
 function submit(e){
   e.preventDefault()
   const message=validate(birth)
   setError(message)
   if(message)return input.current.focus()
   setResult(fortune(birth))
   window.scrollTo(0,0)
 }
 function edit(e){
   const el=e.target
   const position=format(el.value.slice(0,el.selectionStart)).length
   const value=format(el.value)
   el.value=value
   el.setSelectionRange(position,position)
   setBirth(value)
   setError('')
 }
 return <>
 <header><a href="./"><b>福</b> 새해담</a><small>二〇二七　 ·　 丁未年</small></header>
 <main className={result?'reading':''}>
 <Image src="/red-sheep.png" width={1536} height={1024} sizes="(max-width: 760px) 89vw, (max-width: 1270px) 45vw, 554px" preload alt="금빛 보름달과 소나무 아래 복주머니를 달고 걷는 붉은 양"/>
 <section aria-live="polite">
 <div className="tag">정미년　丁未年</div>
 {result ? <>
 <p>{birth} 출생 · 2027년 총운</p>
 <h2>{result.title}</h2>
 <dl>{['재물운','애정운','직장운','건강운','행운'].map((label,i)=><div key={label}><dt>{label}</dt><dd>{result.items[i]}{i===4 && '　·　'+result.month+'월'}</dd></div>)}</dl>
 <button onClick={()=>{setResult(null);setBirth('');requestAnimationFrame(()=>input.current?.focus())}}>다시 보기</button>
 </>:<>
 <h1><em>2027</em> 신년운세</h1>
 <p>붉은 양의 해, 나에게 찾아올 복은 무엇일까요?</p>
 <form onSubmit={submit} noValidate>
 <label htmlFor="birth">생년월일 <span>양력</span></label>
 <input id="birth" ref={input} type="text" inputMode="numeric" autoComplete="off" placeholder="YYYY.MM.DD" value={birth} onChange={edit} aria-invalid={!!error} aria-describedby="hint"/>
 <div id="hint" className={error?'error':''}>{error||'숫자 8자리를 입력해 주세요. 예) 19900315'}</div>
 <button>나의 신년운세 보기 <span>→</span></button>
 </form>
 <aside><svg width="14" height="15" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="8" width="12" height="9" rx="2"/><path d="M5 8V5a3 3 0 016 0v3M8 11v3"/></svg>입력한 생년월일은 저장되지 않아요.</aside>
 </>}
 </section></main>
 <footer>재미로 즐기는 2027년 신년운세입니다.</footer>
 </>
}
