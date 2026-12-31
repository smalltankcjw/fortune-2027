export function format(value){
  const s=value.normalize('NFKC').replace(/\D/g,'').slice(0,8)
  return [s.slice(0,4),s.slice(4,6),s.slice(6)].filter(Boolean).join('.')
}
export function validate(value,now=new Date(),lang='ko'){
  const en=lang==='en'
  if(!/^\d{4}\.\d{2}\.\d{2}$/.test(value))return en?'Enter your birth date as eight digits.':'생년월일을 숫자 8자리로 입력해 주세요.'
  const [y,m,d]=value.split('.').map(Number)
  const date=new Date(y,m-1,d)
  if(y<1000||date.getFullYear()!==y||date.getMonth()!==m-1||date.getDate()!==d)return en?'Enter a valid calendar date.':'달력에 있는 날짜인지 확인해 주세요.'
  if(date>now)return en?'Your birth date cannot be in the future.':'오늘까지의 날짜를 입력해 주세요.'
  return ''
}
const messages=[
 ['작은 시작이 큰 결실로 이어져요','익숙한 곳에서 새 기회를 발견해요','좋은 인연이 새로운 길을 열어요','내 속도를 찾을수록 일이 잘 풀려요','오래 준비한 일이 빛을 봐요'],
 ['매달 작은 금액을 따로 모아 보세요. 가을에는 하고 싶던 일을 시작할 여유가 생겨요.','잊고 있던 재능이 부수입으로 이어질 수 있어요. 가까운 사람에게 작품을 보여 주세요.','새는 돈을 찾기 좋은 해예요. 새해 첫 주에 정기 결제부터 살펴보세요.'],
 ['먼저 건넨 안부가 반가운 만남으로 이어져요. 문득 떠오른 사람에게 연락해 보세요.','같은 취미를 즐기는 사람과 가까워져요. 봄에는 작은 모임에 나가 보세요.','마음을 말로 표현할수록 사이가 깊어져요. 고마웠던 순간을 구체적으로 전해 보세요.'],
 ['그동안 해낸 일을 기록해 두세요. 여름에 실력을 보여 줄 기회가 찾아와요.','혼자 풀기 어려웠던 일이 협업으로 풀려요. 다른 분야의 동료에게 의견을 구해 보세요.','배우고 싶던 분야에 도전하기 좋은 해예요. 짧은 수업 하나부터 시작해 보세요.'],
 ['하루의 첫 시간을 가볍게 비워 두세요. 아침 산책이 기분 좋은 리듬을 만들어 줘요.','바쁠수록 쉬는 시간을 먼저 일정에 넣어 보세요. 꾸준히 해 온 일에 다시 힘이 붙어요.','잠들기 전 화면을 내려놓고 조용히 하루를 마무리해 보세요.'],
 ['주홍색','옥색','금빛','연분홍색','하늘색','풀빛']
]
const english=[
 ["Small beginnings will bring big rewards","You’ll find a new opportunity in a familiar place","Someone you meet will open a new door","You’ll find your stride at your own pace","Your hard work is about to pay off"],
 ["Set a little money aside each month. By autumn, you could have enough to start a project you’ve been dreaming of.","A talent you’ve forgotten could bring in extra income. Try showing your work to a friend.","This is a good year to spot hidden expenses. Review your subscriptions in the first week of January."],
 ["A simple hello could lead to a happy reunion. Reach out to someone who’s been on your mind.","A shared hobby could bring you closer to someone. Try joining a small group this spring.","Putting your feelings into words will deepen your relationships. Tell someone about a moment when you appreciated them."],
 ["Keep a record of your accomplishments. Summer will bring a chance to show what you can do.","Teamwork will help you solve a stubborn problem. Ask a colleague in another field for a fresh perspective.","This is a good year to explore a subject you’ve been curious about. Start with a short course."],
 ["Leave a little room at the start of your day. A morning walk could set a pleasant rhythm.","When life gets busy, schedule breaks first. Rest will help you return to your routines with fresh energy.","Put your screen away before bed and give yourself a quiet moment to unwind."],
 ["Vermilion","Jade green","Gold","Soft pink","Sky blue","Grass green"]
]

export function fortune(value,lang='ko'){
  const choices=lang==='en'?english:messages
  let n=Number(value.replaceAll('.','')) ^ 2027
  function pick(length){
    n=(Math.imul(n,1664525)+1013904223)>>>0
    return Math.floor(n/4294967296*length)
  }
  const [title,...items]=choices.map(a=>a[pick(a.length)])
  return {title,items,month:pick(12)+1}
}
