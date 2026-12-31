import { useSyncExternalStore } from "react";
import { getSaved, subscribeToSaved } from "../lib/saved";

const notKnownYet = () => null;

/** The saved company numbers. Null on the server and for a moment after, when they aren't known yet. */
export const useSaved = () => useSyncExternalStore<string[] | null>(subscribeToSaved, getSaved, notKnownYet);
