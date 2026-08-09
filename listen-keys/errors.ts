import { map, WritableAtom } from '../index.js'
import { listenKeys, subscribeKeys } from './index.js'

type TestType =
  | { id: string; isLoading: true }
  | { isLoading: false; a: string; b: number; c?: number }

let test = map<TestType>({ id: '', isLoading: true })

listenKeys(test, ['a', 'b', 'c'], (_, oldValue, changed) => {
  let old: TestType = oldValue
  // THROWS is possibly 'undefined'
  changed.toUpperCase()
  console.log(old)
})

subscribeKeys(test, ['a'], (_, oldValue, changed) => {
  // THROWS is possibly 'undefined'
  oldValue.isLoading
  // THROWS is possibly 'undefined'
  changed.toUpperCase()
})

// THROWS is not assignable
listenKeys(test, ['unknownKey'], () => {})

declare let $fakeStore: {
  setKey: (key: 'hey' | 'you', value?: boolean | string) => void
} & WritableAtom<null>

listenKeys($fakeStore, ['hey', 'you'], () => {})

// THROWS is not assignable
listenKeys($fakeStore, ['unknownKey'], () => {})
