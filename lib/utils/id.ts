import { ulid } from "ulid";

export function newParticipantCode() {
  return ulid();
}
