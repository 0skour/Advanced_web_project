// store = data shared between all the pages
import { reactive } from "vue";

export const store = reactive({
  driver: null,
  seasons: [],
  records: []
});

// get the data from the backend (only one time)
export async function loadData() {
  if (store.driver !== null) {
    return;
  }

  const res1 = await fetch("/api/driver");
  store.driver = await res1.json();

  const res2 = await fetch("/api/seasons");
  store.seasons = await res2.json();

  const res3 = await fetch("/api/records");
  store.records = await res3.json();
}
