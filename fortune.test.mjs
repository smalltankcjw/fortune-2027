import test from 'node:test'
import assert from 'node:assert/strict'
import {format,validate,fortune} from './app/fortune.mjs'
test('숫자와 붙여넣기',()=>{
 for(const s of ['19900315','1990-03-15','１９９００３１５'])assert.equal(format(s),'1990.03.15')
})
test('윤년, 잘못된 날짜, 미래 날짜',()=>{
 const now=new Date(2027,0,1)
 for(const s of ['2000.02.29','2027.01.01'])assert.equal(validate(s,now),'')
 for(const s of ['1900.02.29','2027.01.02','2024.04.31','2020.13.01','2020.00.10','2020.01.00','202'])assert.ok(validate(s,now))
})
test('같은 날짜의 결과 유지',()=>assert.deepEqual(fortune('1990.03.15'),fortune('1990.03.15')))
