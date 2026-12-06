import { createContext, useContext } from "react";

// What a hero window's story shares with the window's parts (live.tsx plays the story).
//
// A story is a list of steps played one after another without a rest, round and round. One person works in
// the window, as ClickUp's Views hero has one pointer: a step moves the pointer to a part of the window (its
// data-pt) and, as the pointer presses, switches flags on or off, types into a field or scrolls the list.
// The window's parts draw themselves from the flags: a menu is open while its flag is on, a value is the new
// one once its flag is on. A story ends where it began, so the loop has no seam.

export type Step = {
  // How long the step lasts, in ms: the pointer glides for .75s of it, then the step acts
  ms: number;
  // The part of the window the pointer moves to. Without it the pointer stays where it is and the step acts
  // at once (an upload that ends, a typed word).
  at?: string;
  // Where on that part the pointer's tip lands, in px from its top left corner; by default 40px in (or the
  // middle of a narrower part) and halfway down. A field is clicked past where its text will end, so the
  // pointer never covers what is typed.
  x?: number;
  y?: number;
  // Flags switched on and off as the step acts
  set?: string[];
  unset?: string[];
  // Flags switched off as the step begins, before the pointer moves: what showed while the pointer rested
  // on a part (a tooltip) goes as it leaves
  leave?: string[];
  // A field typed into as the step acts, one letter at a time; `clear` empties fields
  type?: [field: string, text: string];
  clear?: string[];
  // Where the window's scrolling list stands from this step on, in px
  scroll?: number;
  // The pointer only rests there: no press, no ring
  hover?: boolean;
};

export type StoryState = {
  flags: ReadonlySet<string>;
  typed: Readonly<Record<string, string>>;
  scroll: number;
};

export const StoryContext = createContext<StoryState | null>(null);

// Whether a flag is on. Outside a story none is, so a window shows how it begins.
export function useFlags() {
  const story = useContext(StoryContext);
  return (flag: string) => story?.flags.has(flag) ?? false;
}

// What has been typed into a field so far, or undefined while nothing has
export function useTyped(field: string) {
  return useContext(StoryContext)?.typed[field];
}

// Whether a window is the one telling a story, for parts that are drawn only there
export function useInStory() {
  return useContext(StoryContext) !== null;
}

export function useScroll() {
  return useContext(StoryContext)?.scroll ?? 0;
}
