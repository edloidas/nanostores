import { mapCreator } from '../index.js'

let User = mapCreator<
  { name: string },
  [boolean],
  { rename(name: string): void }
>((store, id, admin) => {
  store.set({ id, name: admin ? 'Admin' : 'User' })
  store.rename = name => {
    store.setKey('name', name)
  }
})

let user = User('1', true)
let id: string = user.get().id
let name: string = user.get().name
user.rename('New name')

let built = User.build('2', false)
let builtId: string = built.get().id
built.rename('Built name')

let cached = User.cache['1']
cached?.rename('Cached name')

let DefaultUser = mapCreator<{ name: string }>((store, defaultId) => {
  store.set({ id: defaultId, name: 'User' })
})
// THROWS Property 'notAThing' does not exist
DefaultUser('1').notAThing

console.log(id, name, builtId)
