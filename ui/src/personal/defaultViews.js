import songLists, { defaultSongList } from '../song/songLists'

// 'song' itself is not here: the "All" song list is the same page.
export const resourceDefaultViews = ['artist', 'playlist', 'radio']

export const isResourceDefaultView = (defaultView) =>
  resourceDefaultViews.includes(defaultView)

export const getDefaultViewChoices = (translate) => [
  ...Object.keys(songLists).map((type) => ({
    id: type,
    name: translate(`resources.album.lists.${type}`),
  })),
  ...resourceDefaultViews.map((resource) => ({
    id: resource,
    name: translate(`resources.${resource}.name`, { smart_count: 2 }),
  })),
]

export const getStoredDefaultView = () =>
  localStorage.getItem('defaultView') || defaultSongList
