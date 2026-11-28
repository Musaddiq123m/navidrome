import { NumberField, useListContext } from 'react-admin'
import { useDispatch } from 'react-redux'
import { useMediaQuery } from '@material-ui/core'
import { playTracks } from '../actions'
import {
  ArtistLinkField,
  DurationField,
  RatingField,
  SongContextMenu,
  SongDatagrid,
  SongInfo,
  SongSimpleList,
  SongTitleField,
} from '../common'
import config from '../config'
import ExpandInfoDialog from '../dialogs/ExpandInfoDialog'

// The artist page lists the artist's songs directly (this fork has no album step).
// Clicking a song plays the artist's songs from that one on.
const ArtistSongs = () => {
  const dispatch = useDispatch()
  const { data, ids, loaded } = useListContext()
  const isXsmall = useMediaQuery((theme) => theme.breakpoints.down('xs'))
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('md'))
  if (!loaded) {
    return null
  }
  return (
    <>
      {isXsmall ? (
        <SongSimpleList />
      ) : (
        <SongDatagrid
          rowClick={(id) => dispatch(playTracks(data, ids, id))}
          contextAlwaysVisible
        >
          <SongTitleField source="title" showTrackNumbers={false} />
          <ArtistLinkField source="artist" />
          {isDesktop && <NumberField source="playCount" />}
          <DurationField source="duration" />
          {config.enableStarRating && (
            <RatingField source="rating" resource={'song'} />
          )}
          <SongContextMenu source={'starred_at'} sortable={false} />
        </SongDatagrid>
      )}
      <ExpandInfoDialog content={<SongInfo />} />
    </>
  )
}

export default ArtistSongs
