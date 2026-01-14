// import { api } from 'src/boot/axios'
import type { RecordSubscription, RecordModel, ClientResponseError } from 'pocketbase'
// import type { User, UserData } from '../models'
import _ from 'lodash'

import useBackend from 'src/composables/useBackend'
const pb = useBackend().pb.value

const collections = {
  userData: 'userData'
}

export type ID = string;

export type Expand<T> = {
  expand?: T
}

// Auth

// const auth = async () => {
//   try {
//     const authData = await pb.admins.authWithPassword('', '')
//     console.log(authData)

//     // after the above you can also access the auth data from the authStore
//     console.log(pb.authStore.isValid)
//     console.log(pb.authStore.token)
//     console.log(pb.authStore.model?.id)
//   } catch (err) {
//     throw new Error()
//   }
// }

// const createUser = async (firstName: string, lastName: string, email: string, password: string, passwordConfirm: string) => {
//   try {
//     const data = {
//       email,
//       emailVisibility: true,
//       firstName,
//       lastName,
//       password,
//       passwordConfirm
//     }

//     console.log(data)

//     const record = await pb.collection('users').create(data)

//     await requestVerificationEmail(email)

//     console.log('User created', record)
//     return record as User
//   } catch (err) {
//     throw new Error()
//   }
// }

// const requestVerificationEmail = async (email: string) => {
//   return await pb.collection('users').requestVerification(email)
// }

// const verifyEmail = async (token: string) => {
//   console.log('Verify email', token)
//   try {
//     return await pb.collection('users').confirmVerification(token)
//   } catch (err) {
//     // throw new Error()
//     return false
//   }
// }

// const login = async (username: string, password: string) => {
//   try {
//     const authData = await pb.collection('users').authWithPassword(username, password)

//     // after the above you can also access the auth data from the authStore
//     console.log(pb.authStore.isValid)
//     console.log(pb.authStore.token)
//     console.log(pb.authStore.model?.id)

//     return authData.record as User
//   } catch (err) {
//     throw new Error()
//   }
// }

// const autoLogin = async () => {
//   try {
//     return pb.authStore.model as User
//   } catch (err) {
//     throw new Error()
//   }
// }

// const logout = async () => {
//   try {
//     pb.authStore.clear()
//   } catch (err) {
//     throw new Error()
//   }
// }

// // User

// const getUserData = async (expand: string[] = []) => {
//   console.log('Get user data', pb.authStore.model?.id)
//   try {
//     const userData = await pb.collection(collections.userData).getFirstListItem('user = "' + pb.authStore.model?.id + '"', {
//       expand: expand.join(',')
//     })
//     return userData as UserData
//   } catch (err) {
//     console.error((err as ClientResponseError))
//     return await createUserData()
//   }
// }

// const createUserData = async () => {
//   console.log('Create self user data', pb.authStore.model?.id)
//   try {
//     const data = {
//       user: pb.authStore.model?.id
//     }

//     const userData = await pb.collection(collections.userData).create(data)

//     console.log('User data created', userData)
//     return userData as UserData
//   } catch (err) {
//     console.error((err as ClientResponseError))
//     // throw new Error()
//   }
// }

// const updateUser = async (data: object) => {
//   const formData = new FormData()
//   Object.entries(data).forEach(entry => {
//     const [key, value] = entry
//     formData.append(key, value)
//   })
//   await updateRecord('users', pb.authStore.model?.id as string, formData)
// }

// const updateUserData = async (data: object) => {
//   const formData = new FormData()
//   Object.entries(data).forEach(entry => {
//     const [key, value] = entry
//     formData.append(key, value)
//   })
//   await updateRecord(collections.userData, pb.authStore.model?.id as string, formData)
// }

// Collections

const getCollection = async <T>(args: { collection: string, n?: number, expand?: string[] }) => {
  try {
    const resultList = await pb.collection<T>(args.collection).getList(1, args.n, {
      expand: args.expand?.join(',') ||''
    })
    console.log(args.collection, resultList)
    return resultList
  } catch (err) {
    // throw new Error()
    console.error((err as ClientResponseError))
  }
}

const getCollectionFull = async <T>(args: { collection: string, expand?: string[] }) => {
  try {
    const resultList = await pb.collection<T>(args.collection).getFullList(1, {
      expand: args.expand?.join(',') ||''
    })
    console.log(args.collection, resultList)
    return resultList
  } catch (err) {
    // throw new Error()
    console.error((err as ClientResponseError))
  }
}

const getCollectionFirst = async <T>(args: { collection: string, filter?: string, expand?: string[] }) => {
  try {
    const resultList = await pb.collection<T>(args.collection).getFirstListItem(args.filter || '', {
      expand: args.expand?.join(',') ||''
    })
    console.log(args.collection, resultList)
    return resultList
  } catch (err) {
    // throw new Error()
    console.error((err as ClientResponseError))
  }
}

const getRecord = async <T>(args: { collection: string, id: ID, expand?: string[] }) => {
  try {
    const result = await pb.collection<T>(args.collection).getOne(args.id, {
      expand: args.expand?.join(',') ||''
    })
    console.log(args.collection, result)
    return result
  } catch (err) {
    // throw new Error()
    console.error((err as ClientResponseError))
  }
}

const createRecord = async <T>(args: {collection: string, data: object}) => {
  console.log('Create record', args.data)
  try {
    const userData = await pb.collection(args.collection).create<T>(args.data)

    console.log(args.collection + ' record created', args.data)
    return userData
  } catch (err) {
    // throw new Error()
    console.error((err as ClientResponseError))
  }
}

const updateRecord = async <T>(args: {collection: string, id: ID, data: object}) => {
  try {
    console.log('Update record', args.collection, args.id, args.data)
    return await pb.collection(args.collection).update(args.id, args.data) as T
  } catch (err) {
    // throw new Error()
    console.error((err as ClientResponseError))
  }
}

const deleteRecord = async (args: {collection: string, id: ID}) => {
  try {
    console.log('Delete record', args.collection, args.id)
    return await pb.collection(args.collection).delete(args.id)
  } catch (err) {
    // throw new Error()
    console.error((err as ClientResponseError))
  }
}

const toggleRelation = async (collection: string, idRecord: string, relationField: string, idRelation: string) => {
  try {
    const record = await pb.collection(collection).getOne(idRecord)
    const relations: Array<string> = record[relationField]
    const relationsToggled = _.xor(relations, [idRelation])
    // console.log('Toggle relation', collection, idRecord, relationField, idRelation, relations, relationsToggled)

    return await pb.collection(collection).update(idRecord, { [relationField]: relationsToggled })
  } catch (err) {
    // throw new Error()
    console.error((err as ClientResponseError))
  }
}

const subscribeToRecord = (collection: string, id: string, callback: (e: RecordSubscription<RecordModel>) => void) => {
  pb.collection(collection).subscribe(id, callback)
}

export default {
  // pb,
  collections,
  // auth,
  // createUser,
  // requestVerificationEmail,
  // verifyEmail,
  // login,
  // autoLogin,
  // logout,
  // updateUser,
  // getUserData,
  // updateUserData,
  getCollection,
  getCollectionFirst,
  getCollectionFull,
  getRecord,
  createRecord,
  updateRecord,
  deleteRecord,
  subscribeToRecord,
  toggleRelation
}
