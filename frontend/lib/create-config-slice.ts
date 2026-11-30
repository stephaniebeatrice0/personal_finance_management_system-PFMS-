import { createSlice, type AsyncThunk } from "@reduxjs/toolkit";

export const toRows = (payload: any): any[] =>
  Array.isArray(payload)
    ? payload
    : (payload?.data?.data ?? payload?.data ?? []);

type AnyThunk = AsyncThunk<any, any, any>;

export function createConfigSlice(
  name: string,
  thunks: {
    fetchAll: AnyThunk;
    create: AnyThunk;
    update: AnyThunk;
    remove: AnyThunk;
  },
) {
  const mutations = [thunks.create, thunks.update, thunks.remove];

  return createSlice({
    name,
    initialState: {
      items: [] as any[],
      loading: false,
      saving: false,
      error: null as string | null,
    },
    reducers: {},
    extraReducers: (b) => {
      b.addCase(thunks.fetchAll.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
        .addCase(thunks.fetchAll.fulfilled, (s, a) => {
          s.items = toRows(a.payload);
          s.loading = false;
        })
        .addCase(thunks.fetchAll.rejected, (s, a) => {
          s.error = a.error?.message ?? "Failed to load records";
          s.loading = false;
        });

      mutations.forEach((t) =>
        b
          .addCase(t.pending, (s) => {
            s.saving = true;
            s.error = null;
          })
          .addCase(t.fulfilled, (s) => {
            s.saving = false;
          })
          .addCase(t.rejected, (s, a) => {
            s.saving = false;
            s.error = a.error?.message ?? "Request failed";
          }),
      );
    },
  });
}
