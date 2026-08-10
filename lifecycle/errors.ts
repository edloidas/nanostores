import { atom, map, onMount, onNotify, onSet } from '../index.js'

type TestType =
  | { id: string; isLoading: true }
  | { isLoading: false; a: string; b: number; c?: number }

let $store = atom(0)
let $map = map({ count: 0 })
let $unionMap = map<TestType>({ id: '', isLoading: true })

onMount($store, () => {})
onMount<{ mounts: number }>($store, ({ shared }) => {
  let mounts: number = shared.mounts
  console.log(mounts)
  return () => {}
})

// THROWS Expected 2 arguments, but got 1
onMount($store)

onSet($store, ({ abort, changed, newValue }) => {
  abort()
  let key: undefined = changed
  let value: number = newValue
  console.log(key, value)
})

onNotify($store, ({ abort, changed, oldValue }) => {
  abort()
  let key: undefined = changed
  let value: number = oldValue
  console.log(key, value)
})

onSet($map, ({ abort, changed, newValue }) => {
  abort()
  let value: number = newValue.count
  // THROWS is possibly 'undefined'
  changed.toString()
  console.log(value)
})

onNotify($map, ({ abort, changed, oldValue }) => {
  abort()
  let value: number = oldValue.count
  // THROWS is possibly 'undefined'
  changed.toString()
  console.log(value)
})

onSet($unionMap, ({ changed }) => {
  if (changed === 'a') {
    let key: 'a' = changed
    console.log(key)
  }
  // THROWS have no overlap
  if (changed === 'z') {
  }
})

onNotify($unionMap, ({ changed }) => {
  if (changed === 'b') {
    let key: 'b' = changed
    console.log(key)
  }
  // THROWS have no overlap
  if (changed === 'z') {
  }
})
