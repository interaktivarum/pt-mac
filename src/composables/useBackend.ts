import PocketBase from 'pocketbase'
import { ref } from 'vue'
import Parse from 'parse';
// import { TaleAttributes } from 'src/ts/classes/Tale';

const pb = ref(new PocketBase(process.env.POCKETBASE_URL))

// Initialize with your Back4app keys
Parse.initialize("nW8clHEIhI9bLFI9MSv1DEzqS6qVySEmaez3U1W4", "9YLJtsG9sby7B4aikZbVJ17qsPDRDmtuuWDMnlVK");  // Replace with your App ID and JS Key
Parse.serverURL = 'https://parseapi.back4app.com';
Parse.liveQueryServerURL = 'wss://playtale.b4a.io'

export class ParseObjectExtended<T extends Parse.Attributes> extends Parse.Object<T> {

  constructor(name: string, value: T) {
    super(name, value);

    // for (const key of Object.keys()) {
    //   console.log(key)
    // }

  }

  makeReactive(attributeName: string, suffix = '_reactive') {
    Object.defineProperty(this, attributeName + suffix, {
      get() {
        return this.attributes[attributeName]
      },
      set(value) {
        this.set(attributeName, value)
      }
    });
  }

  log() {
    console.log('Attributes', this.attributes)
  }

}

export default function useBackend() {

  // function reactiveAttribute<T extends ParseObjectExtended<U>, U extends Parse.Attributes>(object: Ref<T>, attributeName: Extract<keyof U, string>) {
  //   return computed({
  //     get() {
  //       return object.value.attributes[attributeName]
  //     },
  //     set(value) {
  //       object.value.set(attributeName,value);
  //       triggerRef(object)
  //     }
  //   })
  // }

  return {
    pb,
    // reactiveAttribute
  }
}
