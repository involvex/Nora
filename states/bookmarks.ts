import { observable } from '@legendapp/state'
import { syncObservable } from '@legendapp/state/sync'
import { PersistPlugin as ObservablePersistMMKV } from '@/lib/persist-plugin'

export interface Bookmark {
  url: string
  title?: string
  icon?: string
}

export interface Bookmarks {
  bookmarks: Bookmark[]
}

interface Store extends Bookmarks {
  addBookmark: (bookmark: Bookmark) => void
  deleteBookmark: (index: number) => void
}

export const bookmarks$ = observable<Store>({
  bookmarks: [],
  addBookmark: (bookmark) => {
    bookmarks$.bookmarks.push(bookmark)
  },

  deleteBookmark: (index) => {
    bookmarks$.bookmarks.splice(index, 1)
  },
})

syncObservable(bookmarks$, {
  persist: {
    name: 'bookmarks',
    plugin: ObservablePersistMMKV,
  },
})
