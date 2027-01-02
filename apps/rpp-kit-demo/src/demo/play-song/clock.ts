import { String as Str } from "effect";

/** @hime5 rpp-kit-demo.clock.seconds-per-minute */
const SECONDS_PER_MINUTE = 60;

/** @hime5 rpp-kit-demo.clock.seconds-width */
const SECONDS_WIDTH = 2;

/** @hime5 rpp-kit-demo.clock.origin */
const ORIGIN = 0;

export const clockOf = (time: number): string => {
  const whole = Math.max(ORIGIN, Math.floor(time));
  const seconds = Str.padStart(SECONDS_WIDTH, "0")(String(whole % SECONDS_PER_MINUTE));
  return `${String(Math.floor(whole / SECONDS_PER_MINUTE))}:${seconds}`;
};
