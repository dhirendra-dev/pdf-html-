import { create } from "zustand";

export type OpenDocument = {
  id: string;
  name: string;
  title: string;
  bytes: Uint8Array;
};

type ReaderState = {
  doc: OpenDocument | null;
  openDoc: (doc: { name: string; title: string; bytes: Uint8Array }) => void;
  closeDoc: () => void;
};

export const useReader = create<ReaderState>((set) => ({
  doc: null,
  openDoc: (doc) =>
    set({
      doc: {
        ...doc,
        id: crypto.randomUUID(),
        bytes: doc.bytes.slice(),
      },
    }),
  closeDoc: () => set({ doc: null }),
}));
