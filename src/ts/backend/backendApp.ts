import backend, { type ID } from './backendGeneral'
import type { AppDataRecord } from '../classes_pb/AppData'
import type { TaleOverviewRecord } from '../classes_pb/TaleOverview'
import type { TaleRecord } from '../classes_pb/Tale'
import type { Session, SessionFields, SessionRecord } from '../classes_pb/Session'
// import { TaleState } from '../classes/TaleState'
import type { SessionState } from '../classes_pb/SessionState'
import type { SessionStory } from '../classes_pb/SessionStory'
import type { SessionPlayerFields, SessionPlayerRecord } from '../classes_pb/SessionPlayer'

// import useBackend from 'src/composables/useBackend'
// const pb = useBackend().pb.value

// App data

export const getAppData = async () => {
  return await backend.getCollectionFirst<AppDataRecord>({ collection: 'app_data' })
}

export const getTalesOverview = async () => {
  return await backend.getCollectionFull<TaleOverviewRecord>({ collection: 'tales_overview', expand: ['created_by'] })
}

export const getTale = async (id: ID) => {
  return await backend.getRecord<TaleRecord>({ collection: 'tales', id, expand: ['created_by', 'tales_rooms_via_tale.tales_challenges_via_room'] })
}

export const createSession = async (tale: ID, slug: string) => {
  console.log('Create tale session', tale)

  const data: SessionFields = {
    tale,
    slug
  }

  return await backend.createRecord<SessionRecord>({ collection: 'tales_sessions', data })
}

export const updateSession = async (session: Session, data: { state: SessionState | undefined, story: SessionStory | undefined }) => {
  console.log('Update session', data)
  return await backend.updateRecord<Session>({ collection: 'tales_sessions', id: session.record.id, data })
}

export const getSession = async (id: ID) => {
  return await backend.getRecord<SessionRecord>({ collection: 'tales_sessions', id, expand: ['tale.created_by, tale.tales_rooms_via_tale.tales_challenges_via_room'] })
  // return await backend.getRecord<SessionRecord>({ collection: 'tales_sessions', id })
}

export const getSessionBySlug = async (slug: string) => {
  return await backend.getCollectionFirst<SessionRecord>({ collection: 'tales_sessions', filter: 'slug="' + slug + '"' })
}

export const createSessionPlayer = async (session: ID, playerData: SessionPlayerFields, id?: ID) => {
  const playerDataWithID = { ...playerData, id }

  console.log('Create session player', session, playerDataWithID)

  return await backend.createRecord<SessionPlayerRecord>({ collection: 'tales_sessions_players', data: playerDataWithID })

  // if (!player) { return }

  // await backend.updateRecord('tales_sessions', session, { '+players': player.id })
}

export const getSessionPlayer = async (id: ID) => {
  return await backend.getRecord<SessionPlayerRecord>({ collection: 'tales_sessions_players', id })
  // return await backend.getRecord<SessionRecord>({ collection: 'tales_sessions', id })
}

export const deleteSessionPlayer = async (id: ID) => {
  return await backend.deleteRecord({ collection: 'tales_sessions_players', id })
  // return await backend.getRecord<SessionRecord>({ collection: 'tales_sessions', id })
}

export default {
  general: backend,
  getAppData,
  getTalesOverview,
  getTale,
  createSession,
  updateSession,
  getSession,
  getSessionBySlug,
  createSessionPlayer,
  getSessionPlayer,
  deleteSessionPlayer
}
