import { map } from '../index.js'

type TestType =
  | { id: string; isLoading: true }
  | { isLoading: false; a: string; b: number; c?: number }

let $test = map<TestType>({ id: '', isLoading: true })

$test.subscribe((_, __, changedKey) => {
  if (changedKey === 'a') {
  }
  // THROWS have no overlap
  if (changedKey === 'z') {
  }
})

$test.listen((_, __, changedKey) => {
  if (changedKey === 'a') {
  }
  // THROWS have no overlap
  if (changedKey === 'z') {
  }
  // THROWS is possibly 'undefined'
  changedKey.toString()
})

$test.setKey('isLoading', true)
// THROWS 'undefined' is not assignable to parameter of type 'boolean'
$test.setKey('isLoading', undefined)
$test.setKey('id', '123')
$test.setKey('c', 5)
$test.setKey('c', undefined)
// THROWS Argument of type '"z"' is not assignable to parameter
$test.setKey('z', '123')

$test.setKey('isLoading', false)
$test.setKey('a', 'string')
$test.setKey('b', 5)
// THROWS Argument of type '"z"' is not assignable to parameter
$test.setKey('z', '123')

let $partialUnion = map<TestType>()
$partialUnion.setKey('id', '123')
$partialUnion.setKey('a', 'string')
$partialUnion.setKey('b', 5)
$partialUnion.setKey('isLoading', false)
// THROWS Argument of type '"z"' is not assignable to parameter
$partialUnion.setKey('z', 'string')

let $testIndexSignature = map<Record<string, number>>()
$testIndexSignature.setKey('a', 1)
$testIndexSignature.setKey('a', undefined)

let $preinitialized = map()
let initialValue: object = $preinitialized.value
// THROWS Argument of type '"key"' is not assignable to parameter of type 'never'
$preinitialized.setKey('key', undefined)

let $partial = map<{ a: string }>()
let partialValue: Partial<{ a: string }> = $partial.get()
// THROWS Type 'string | undefined' is not assignable to type 'string'
let missingValue: string = $partial.get().a

let $initialized = map({ a: 'value' })
let initializedValue: string = $initialized.get().a

console.log(partialValue, missingValue, initializedValue)
